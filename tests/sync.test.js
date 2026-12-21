import test from 'node:test'
import assert from 'node:assert/strict'
import { server, Outbox } from '../development/sync.js'
import { randomUUID } from 'node:crypto'
test('local service: authorization, conflict, timeout and exactly-once retry', async (t) => {
  const { http, secret } = server()
  await new Promise((ok) => http.listen(0, '127.0.0.1', ok))
  t.after(() => http.close())
  const send = async (body, token = secret) => {
    let r = await fetch('http://127.0.0.1:' + http.address().port + '/sync', {
      method: 'POST',
      body: JSON.stringify(body),
      headers: { authorization: token },
    })
    if (!r.ok) throw Error('rejected')
    return r.json()
  }
  const item = (type, value, s = 'a', ref = 'x') => ({ type, value, s, ref, id: randomUUID() })
  const invite = await send({ type: 'invite', role: 'student', students: ['a', 'b'] })
  const user = (await send({ type: 'join', ...invite })).token
  await assert.rejects(send({ type: 'join', ...invite }))
  await assert.rejects(send({ type: 'read', kind: 'grade', s: 'c', ref: 'x' }, user))
  await assert.rejects(send({ type: 'read', kind: 'profit', s: 'a', ref: 'x' }, user))
  const p = item('payment', 35000)
  await send(p)
  assert.equal((await send(p)).status, 'ok')
  assert.equal((await send(item('payment', 22000))).status, 'conflict')
  await send(item('wallet', 500))
  await send(item('wallet', -400))
  assert.equal((await send(item('wallet', -400))).status, 'conflict')
  await send(item('seat', { left: 1, eligible: ['a', 'b'], reserved: [] }))
  await send(item('reserve', 1), user)
  assert.equal((await send(item('reserve', 1, 'b'), user)).status, 'conflict')
  await send(item('exam', { students: ['a'], start: Date.now() - 1, end: Date.now() + 60000 }))
  await send(item('attempt', [2]), user)
  await assert.rejects(send(item('attempt', [2]), user))
  await send(item('exam', { students: ['a'], start: 1, end: 2 }, 'a', 'late'))
  await assert.rejects(send(item('attempt', [2], 'a', 'late'), user))
  let queue = new Map(),
    box = new Outbox(queue)
  box.add(item('attendance', 1))
  await box.flush(async (cmd) => {
    await send(cmd)
    throw Error('disconnect')
  })
  assert.equal(queue.size, 1)
  await box.flush(send)
  assert.equal(queue.size, 0)
  assert.equal((await send(item('attendance', 3))).status, 'conflict')
  assert.equal((await send({ type: 'pending' })).length, 4)
})
test('review conflicts with the current revision and protect wallet, grades and submissions by role', async (t) => {
  const { http, secret, command } = server()
  await new Promise((ok) => http.listen(0, '127.0.0.1', ok))
  t.after(() => http.close())
  const send = (c, token = secret) => command(token, c)
  const invite = (role, financial = false) =>
    send({ type: 'join', ...send({ type: 'invite', students: ['a'], role, financial }) }, null).token
  const helper = invite('assistant'),
    parent = invite('parent'),
    payer = invite('parent', true),
    student = invite('student')
  const item = (type, value, revision = 0) => ({
    type,
    s: 'a',
    ref: 'unit',
    value,
    revision,
    id: randomUUID(),
  })
  const read = (kind, token) => send({ type: 'read', s: 'a', ref: 'unit', kind }, token)
  send(item('wallet', 512))
  for (const token of [parent, student, helper]) assert.throws(() => read('wallet', token))
  assert.equal(JSON.parse(read('wallet', payer).data), 512)
  send(item('exam', { students: ['a'], start: Date.now() - 1, end: Date.now() + 60000 }))
  assert.throws(() => send(item('attempt', [2]), parent))
  send(item('attempt', [1]), student)
  send(item('grade', { approved: false, total: 4 }))
  assert.throws(() => read('grade', student))
  const corrected = item('grade', { approved: true, total: 6 })
  assert.equal(send(corrected).status, 'conflict')
  const decision = {
    type: 'resolve',
    event: corrected.id,
    choice: 'apply',
    reviewedRevision: 1,
    reason: 'مراجعة الورقة',
  }
  assert.throws(() => send(decision, helper))
  send(item('grade', { approved: false, total: 5 }, 1))
  assert.throws(() => send(decision))
  decision.reviewedRevision = 2
  assert.equal(send(decision).status, 'accepted')
  assert.equal(send(decision).status, 'accepted')
  assert.equal(read('grade').revision, 3)
  assert.equal(JSON.parse(read('grade', student).data).total, 6)
  assert.throws(() => read('grade', helper))
  const spend = item('wallet', -1000)
  assert.equal(send(spend).status, 'conflict')
  assert.throws(() => send({ ...decision, event: spend.id }))
  assert.equal(
    send({ ...decision, event: spend.id, choice: 'keep', reason: 'رصيد غير كاف' }).status,
    'discarded',
  )
  assert.equal(JSON.parse(read('wallet', payer).data), 512)
  send(item('attendance', 1), helper)
  const queue = new Map(),
    box = new Outbox(queue)
  const event = box.add(item('attendance', 2))
  await box.flush((c) => send(c, helper))
  assert.equal(queue.get(event).status, 'conflict')
  send({ ...decision, event, reviewedRevision: 1, reason: 'تأكيد التأخير' })
  await box.flush((c) => send(c, helper))
  assert.equal(queue.size, 0)
  assert.equal(JSON.parse(read('attendance', helper).data), 2)
  assert.equal(send({ type: 'pending' }).length, 0)
})
