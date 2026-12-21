import test from 'node:test'
import assert from 'node:assert/strict'
import { mkdtempSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { spawnSync } from 'node:child_process'
import { DatabaseSync } from 'node:sqlite'
import { Book, money } from '../app/src/main/assets/model.js'

function createLedger() {
  const b = new Book()
  b.commit(
    'owner',
    [
      { t: 'settings', id: 'config', name: 'مدرس', currency: 'KWD', tz: 'Africa/Cairo' },
      { t: 'group', id: 'g', capacity: 8, plan: 'شهري', price: 28000, prorate: true, bill: [1, 2] },
    ],
    'start',
  )
  const s = b.student('منى', 'g')
  return { b, s }
}

test('Cairo midnight, February renewal and a backward clock do not duplicate dues or receipts', (t) => {
  t.mock.timers.enable({ apis: ['Date'], now: Date.parse('2026-01-31T21:59:59Z') })
  const { b, s } = createLedger()
  assert.equal(b.day(), '2026-01-31')
  b.subscribe(s, 'g', b.day(), b.day(), { auto: true })
  const first = b.all('sub')[0]
  b.installments(s, 'g', 1001, '2026-02-01', 2, 1, 'كتاب')
  b.postDue()
  assert.equal(b.balance(s).fee, 903)
  const pay = () => b.payment([{ s, g: 'g', value: money('٠٫٩٠٣', 'KWD') }], 'نقد', '', 'midnight')
  pay()
  t.mock.timers.tick(1000)
  assert.equal(b.day(), '2026-02-01')
  b.renew(first.id, true)
  b.postDue()
  assert.equal(b.all('sub')[1].end, '2026-02-28')
  assert.equal(b.balance(s).debt, 28501)
  t.mock.timers.setTime(Date.parse('2026-01-30T21:30:00Z'))
  b.postDue()
  pay()
  t.mock.timers.setTime(Date.parse('2026-02-02T03:30:00Z'))
  b.postDue()
  b.renew(first.id, true)
  pay()
  assert.equal(b.balance(s).debt, 29001)
  assert.equal(b.all('receipt').length, 1)
  assert.equal(b.all('entry').find((r) => r.receipt).date, '2026-01-31')
  assert.equal(b.all('sub').length, 2)
})

// Use a separate process and temporary SQLite fixture. Android Keystore is covered by Smoke.java.
test('exit in the middle of a split collection and after commit before acknowledgment', () => {
  const dir = mkdtempSync(join(tmpdir(), 'lessonbook-fixture-'))
  const dbPath = join(dir, 'test.sqlite')
  const child = `
    import { DatabaseSync } from 'node:sqlite'
    import { Book } from './app/src/main/assets/model.js'
    const db = new DatabaseSync(process.argv[1])
    const b = new Book(db.prepare("SELECT body FROM entries").all().map(r=>JSON.parse(r.body)), rows=>{
      db.exec("BEGIN IMMEDIATE")
      for(const r of rows) {
        db.prepare("INSERT INTO entries(body) VALUES(?)").run(JSON.stringify(r))
        if(process.argv[2]==='partial') process.exit(42)
      }
      db.exec("COMMIT")
      if(process.argv[2]==='ack') process.exit(43)
    })
    const [x,y]=b.all('student')
    b.payment([{s:x.id,g:'g',value:30000},{s:y.id,g:'g',value:20000}],'نقد','','stable-request')
    db.close()
  `
  const collect = (mode) =>
    spawnSync(process.execPath, ['--input-type=module', '-e', child, dbPath, mode], { encoding: 'utf8' })
  function read() {
    const db = new DatabaseSync(dbPath)
    const rows = db
      .prepare('SELECT body FROM entries')
      .all()
      .map((r) => JSON.parse(r.body))
    db.close()
    return new Book(rows)
  }
  try {
    const { b, s } = createLedger()
    const sibling = b.student('عمر', 'g')
    const db = new DatabaseSync(dbPath)
    db.exec('CREATE TABLE entries(body TEXT NOT NULL)')
    for (const row of b.rows()) db.prepare('INSERT INTO entries(body) VALUES(?)').run(JSON.stringify(row))
    db.close()
    assert.equal(collect('partial').status, 42)
    assert.equal(read().all('entry').length, 0)
    assert.equal(read().all('receipt').length, 0)
    assert.equal(collect('ack').status, 43)
    assert.equal(collect('retry').status, 0)
    const reopened = read()
    assert.equal(reopened.all('receipt').length, 1)
    assert.equal(reopened.all('entry').length, 2)
    assert.equal(reopened.balance(s).cash, 30000)
    assert.equal(reopened.balance(sibling).cash, 20000)
  } finally {
    rmSync(dir, { recursive: true, force: true })
  }
})
