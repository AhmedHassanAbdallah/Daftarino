// Local development only. No transport or identity provider is enabled in Android builds.
import { DatabaseSync } from 'node:sqlite'
import { createServer } from 'node:http'
import { randomUUID, createHash } from 'node:crypto'
import { check } from '../app/src/main/assets/model.js'

export class Outbox {
  constructor(storage) {
    this.storage = storage
  }
  add(command) {
    const id = randomUUID()
    this.storage.set(id, { ...command, id })
    return id
  }
  async flush(send) {
    for (const [id, op] of this.storage) {
      try {
        let result = await send(op)
        if (['ok', 'accepted', 'discarded'].includes(result.status)) this.storage.delete(id)
        else this.storage.set(id, { ...op, status: result.status })
      } catch {
        break
      }
    }
  }
}
export function server(path = ':memory:') {
  const db = new DatabaseSync(path)
  db.exec(
    'PRAGMA foreign_keys=ON; CREATE TABLE IF NOT EXISTS events(id TEXT PRIMARY KEY,actor TEXT,body TEXT,status TEXT);CREATE TABLE IF NOT EXISTS docs(id TEXT PRIMARY KEY,revision INTEGER,data TEXT);',
  )
  const get = (id) => db.prepare('SELECT * FROM docs WHERE id=?').get(id)
  const secret = randomUUID(),
    sessions = new Map([[secret, { role: 'owner', id: 'owner' }]]),
    tickets = new Map()
  const owner = (u) => check(u.role === 'owner', 'permission')
  function access(u, s) {
    if (u.role !== 'owner') check(u.students?.includes(s), 'permission')
  }
  function command(token, c) {
    const u = sessions.get(token)
    if (c.type === 'join') {
      const invite = tickets.get(c.token)
      check(invite && invite.until > Date.now(), 'invalid')
      tickets.delete(c.token)
      let key = randomUUID()
      sessions.set(key, invite)
      return { token: key }
    }
    check(u, 'unauthorized')
    if (c.type === 'invite') {
      owner(u)
      check(['student', 'parent', 'assistant'].includes(c.role) && Array.isArray(c.students), 'role')
      let key = randomUUID()
      tickets.set(key, {
        id: randomUUID(),
        role: c.role,
        students: [...c.students],
        financial: c.role === 'parent' && c.financial === true,
        until: Date.now() + 3600000,
      })
      return { token: key }
    }
    if (c.type === 'revoke') {
      owner(u)
      tickets.delete(c.token)
      sessions.delete(c.token)
      return { status: 'ok' }
    }
    if (c.type === 'pending') {
      owner(u)
      return db.prepare("SELECT * FROM events WHERE status='conflict'").all()
    }
    if (c.type === 'resolve') {
      owner(u)
      check(
        typeof c.reason === 'string' && c.reason.trim() && ['keep', 'apply'].includes(c.choice),
        'decision',
      )
      db.exec('BEGIN IMMEDIATE')
      try {
        const event = db.prepare('SELECT * FROM events WHERE id=?').get(c.event)
        check(event, 'unknown')
        const body = JSON.parse(event.body)
        if (event.status !== 'conflict') {
          check(
            body.resolution?.choice === c.choice && body.resolution.reason === c.reason,
            'different decision',
          )
          db.exec('COMMIT')
          return { status: event.status }
        }
        const proposed = body.c
        const status = c.choice === 'keep' ? 'discarded' : 'accepted'
        if (c.choice === 'apply') {
          // A disputed financial movement or seat is never overwritten. Submit a fresh, validated operation instead.
          check(['attendance', 'grade'].includes(proposed.type), 'not editable')
          const key = JSON.stringify([proposed.type, proposed.s, proposed.ref])
          const current = get(key)
          check(current && current.revision === c.reviewedRevision, 'review again')
          body.previous = JSON.parse(current.data)
          db.prepare('UPDATE docs SET revision=revision+1,data=? WHERE id=?').run(
            JSON.stringify(proposed.value),
            key,
          )
        }
        body.resolution = {
          choice: c.choice,
          reason: c.reason,
          reviewedRevision: c.reviewedRevision,
          at: new Date().toISOString(),
          by: u.id,
        }
        db.prepare('UPDATE events SET status=?,body=? WHERE id=?').run(status, JSON.stringify(body), c.event)
        db.exec('COMMIT')
        return { status }
      } catch (err) {
        db.exec('ROLLBACK')
        throw err
      }
    }
    if (c.type === 'read') {
      access(u, c.s)
      if (u.role === 'assistant') check(c.kind === 'attendance', 'permission')
      if (c.kind === 'wallet') check(u.role === 'owner' || u.financial, 'permission')
      if (c.kind === 'profit') owner(u)
      check(['grade', 'attendance', 'profit', 'wallet', 'attempt'].includes(c.kind), 'kind')
      let row = get(JSON.stringify([c.kind, c.s, c.ref]))
      if (!row) return null
      if (c.kind === 'grade' && u.role !== 'owner') check(JSON.parse(row.data).approved, 'private')
      return row
    }
    const { id, type, s, ref, value, revision = 0 } = c
    check(typeof id === 'string' && id && typeof ref === 'string' && typeof s === 'string', 'fields')
    const digest = createHash('sha256')
      .update(JSON.stringify([type, s, ref, value, revision]))
      .digest('hex')
    db.exec('BEGIN IMMEDIATE')
    try {
      let prior = db.prepare('SELECT * FROM events WHERE id=?').get(id)
      if (prior) {
        check(prior.actor === u.id && JSON.parse(prior.body).digest === digest, 'different retry')
        db.exec('COMMIT')
        return { status: prior.status }
      }
      let kind = type,
        target = s,
        conflict = false
      access(u, s)
      if (type === 'attendance')
        check(
          ['owner', 'assistant'].includes(u.role) && Number.isInteger(value) && value >= 0 && value <= 4,
          'permission',
        )
      else if (type === 'attempt' || type === 'reserve')
        check(['owner', 'student', 'parent'].includes(u.role), 'permission')
      else owner(u)
      check(
        ['attendance', 'grade', 'wallet', 'seat', 'reserve', 'attempt', 'exam', 'payment', 'profit'].includes(
          type,
        ),
        'type',
      )
      if (type === 'seat' || type === 'reserve') {
        kind = 'seat'
        target = 'capacity'
      }
      if (type === 'exam') target = 'exam'
      const key = JSON.stringify([kind, target, ref]),
        current = get(key),
        prev = current ? JSON.parse(current.data) : null
      let next = value
      if (type === 'attempt') {
        check(['owner', 'student'].includes(u.role), 'permission')
        let exam = get(JSON.stringify(['exam', 'exam', ref]))
        check(exam, 'unknown')
        let rules = JSON.parse(exam.data)
        check(rules.students.includes(s) && Date.now() >= rules.start && Date.now() <= rules.end, 'closed')
        check(!current, 'already submitted')
      } else if (type === 'reserve') {
        check(prev && prev.eligible.includes(s), 'no access')
        conflict = prev.left <= 0 || prev.reserved.includes(s)
        next = { ...prev, left: prev.left - 1, reserved: [...prev.reserved, s] }
      } else if (type === 'wallet') {
        check(Number.isSafeInteger(value), 'integer')
        next = (prev || 0) + value
        check(Number.isSafeInteger(next), 'overflow')
        conflict = next < 0
      } else if (type === 'payment') {
        check(Number.isSafeInteger(value) && value > 0, 'invalid amount')
        conflict = !!current
      } else conflict = (current?.revision || 0) !== revision
      if (!conflict)
        db.prepare('INSERT OR REPLACE INTO docs VALUES(?,?,?)').run(
          key,
          (current?.revision || 0) + 1,
          JSON.stringify(next),
        )
      const status = conflict ? 'conflict' : 'ok'
      db.prepare('INSERT INTO events VALUES(?,?,?,?)').run(id, u.id, JSON.stringify({ digest, c }), status)
      db.exec('COMMIT')
      return { status }
    } catch (err) {
      db.exec('ROLLBACK')
      throw err
    }
  }
  const http = createServer(async (req, res) => {
    res.setHeader('Content-Type', 'application/json')
    try {
      check(req.method === 'POST' && req.url === '/sync', 'route')
      let raw = ''
      for await (const chunk of req) {
        raw += chunk
        check(raw.length < 150000, 'size')
      }
      let result = command(req.headers.authorization, JSON.parse(raw))
      res.end(JSON.stringify(result))
    } catch {
      res.writeHead(403)
      res.end('{"error":"rejected"}')
    }
  })
  http.on('close', () => db.close())
  return { http, secret, command }
}
