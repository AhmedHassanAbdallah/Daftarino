import test from 'node:test'
import assert from 'node:assert/strict'
import { Book, uid, money, quote, totals, allowed, addDays } from '../app/src/main/assets/model.js'
function base(plan = 'باقة', price = 35000) {
  let b = new Book()
  b.commit(
    'owner',
    [
      { t: 'settings', id: 'config', currency: 'EGP', tz: 'Africa/Cairo', name: 'أمل' },
      {
        t: 'group',
        id: 'g',
        capacity: 60,
        teacher: 'أمل',
        duration: 60,
        count: 8,
        price,
        plan,
        bill: [1, 2],
        room: 'أ',
      },
    ],
    'setup',
  )
  return b
}
test('offline enrollment, package, charge, receipt, repeated taps and restart', () => {
  let b = base(),
    s = b.student('آية', 'g'),
    d = b.day()
  b.subscribe(s, 'g', d, addDays(d, 30))
  let pay = () => b.payment([{ s, g: 'g', value: 35000 }], 'نقد', '', 'R1')
  pay()
  pay()
  let l = b.lesson('g')
  b.commit('attend', [l], 'start')
  const mark = (state) => b.mark(l.id, [{ s, state }])
  mark(1)
  mark(1)
  b.commit('attend', [{ ...l, closed: true }], 'close')
  b = new Book(JSON.parse(JSON.stringify(b.rows())))
  assert.equal(b.balance(s).units, 7)
  assert.equal(b.balance(s).debt, 0)
  assert.equal(b.all('receipt').length, 1)
  assert.throws(() => mark(2))
  b.commit('owner', [l], 'reopen')
  mark(2)
  assert.equal(b.balance(s).units, 7)
  mark(4)
  assert.equal(b.balance(s).units, 8)
  mark(1)
  b.mark(l.id, [{ s, state: 1 }], true)
  assert.equal(b.balance(s).units, 8)
  assert.throws(() => mark(1))
})
test('wallet', () => {
  let b = base(),
    s = b.student('س', 'g')
  const pay = (type, value) => b.payment([{ s, type, value }], 'نقد')
  pay('إيداع', 100000)
  for (let fee of [5000, 3000, 2000]) {
    b.commit('finance', [{ t: 'entry', id: uid(), s, fee }], 'item')
    pay('محفظة', fee)
  }
  assert.equal(b.balance(s).cash, 100000)
  assert.equal(b.balance(s).wallet, 90000)
  pay('استرداد محفظة', 10000)
  assert.equal(b.balance(s).wallet, 80000)
  assert.equal(b.balance(s).cash, 90000)
  assert.throws(() => pay('استرداد محفظة', 80001))
})
test('siblings and split tender', () => {
  let b = base(),
    ss = [40000, 30000].map((fee) => {
      let s = b.student('أحمد', 'g', { phone: '01001234567' })
      b.commit('finance', [{ t: 'entry', id: uid(), s, fee }], 'item')
      return s
    })
  assert.equal(b.search('٥٦٧').length, 2)
  assert.equal(b.search('احمد').length, 2)
  b.payment(
    ss.map((s, i) => ({ s, value: i ? 20000 : 30000 })),
    'نقد',
  )
  for (let s of ss) assert.equal(b.balance(s).debt, 10000)
  assert.equal(b.all('receipt').length, 1)
})
test('profit, office settlement', () => {
  let b = base('بالحصة', 6000),
    l = b.lesson('g')
  b.commit('attend', [l], 'new')
  let a = Array.from({ length: 50 }, (_, i) => ({ s: b.student('s' + i, 'g'), state: 1, value: 6000 }))
  b.mark(l.id, a)
  b.payment(a, 'نقد')
  let total = totals(b.all('entry'))
  assert.equal(total.cash, 300000)
  let due = Math.round(total.cash * 0.2)
  assert.equal(
    totals([...b.all('entry'), { due, expense: 40000 }, { settled: due, cash: -due }]).profit,
    200000,
  )
})
test('failure atomicity, date, precision and access', () => {
  let b = base(),
    before = b.rows().length
  b.save = () => {
    throw Error('disk')
  }
  assert.throws(() => b.student('س', 'g'))
  assert.equal(before, b.rows().length)
  assert.equal(money('١٢٫٣٤٥', 'KWD'), 12345)
  assert.throws(() => money('12.345'))
  assert.equal(addDays('2024-02-29', 1), '2024-03-01')
  assert.equal(quote({ plan: 'شهري', price: 31000, prorate: true }, {}, '2026-01-16'), 16000)
  assert.ok(!allowed({ role: 'مساعد' }, 'export'))
  assert.ok(!allowed({ role: 'ولي أمر', children: ['A'] }, 'read', null, 'B'))
})
import { inventory, fulfill, partner } from '../app/src/main/assets/model.js'
import {
  parseCSV,
  guessColumns,
  parseNames,
  previewImport,
  seal,
  unseal,
  csv,
} from '../app/src/main/assets/files.js'
test('20 copies, delivery, debt, return', () => {
  let b = base(),
    s = b.student('أ', 'g'),
    product = 'p'
  b.commit('owner', [{ t: 'product', id: product, initial: 20, cost: 1500, price: 3000 }], 'stock')
  for (let id of ['1', '2', '3']) fulfill(b, { id, s, product }, id === '1' ? 'تسليم آجل' : 'تسليم ودفع')
  assert.equal(inventory(b, product), 17)
  assert.equal(b.balance(s).debt, 3000)
  fulfill(b, b.get('order', '1'), 'دفع')
  assert.equal(inventory(b, product), 17)
  assert.equal(b.balance(s).debt, 0)
  fulfill(b, b.get('order', '1'), 'رد')
  assert.equal(inventory(b, product), 18)
  assert.equal(b.balance(s).profit, 3000)
  assert.equal(b.balance(s).cash, 6000)
  assert.throws(() => fulfill(b, b.get('order', '1'), 'رد'))
})
test('reservation, history, room conflict and free make-up', () => {
  let b = base(),
    g = b.get('group', 'g'),
    d = b.day(),
    s = b.student('ن', 'g')
  b.commit(
    'owner',
    [
      { ...g, id: 'B', teacher: 'آخر', capacity: 1 },
      { t: 'booking', id: 'hold', g: 'B', status: 'مؤقت', until: d },
    ],
    'hold',
  )
  assert.throws(() => b.student('طالب', 'B'))
  let l = b.lesson('g', d, '15:00')
  b.commit('attend', [l], 'new')
  assert.throws(() => b.schedule(b.lesson('B', d, '15:30')))
  let next = b.lesson('B', d, '16:30')
  b.commit(
    'owner',
    [
      next,
      { t: 'pass', id: 'pass', origin: l.id, s, until: d, uses: [], max: 1 },
      { t: 'member', id: 'future', g: 'B', s, start: addDays(d, 1) },
    ],
    'pass',
  )
  assert.equal(b.members('B', d).length, 0)
  b.subscribe(s, 'g', d, addDays(d, 10))
  b.mark(next.id, [{ s, state: 1, makeup: 'pass' }])
  b.mark(next.id, [{ s, state: 1 }])
  assert.equal(b.balance(s).units, 8)
  assert.equal(b.get('pass', 'pass').uses.length, 1)
})
test('backup integrity and portable decryption', async () => {
  let b = base(),
    s = b.student('م', 'g', { photo: 'data:image/png;base64,aQ==' })
  b.subscribe(s, 'g', b.day(), addDays(b.day(), 30))
  b.payment([{ s, g: 'g', value: 1000 }], 'نقد')
  const rows = JSON.parse(JSON.stringify(b.rows())),
    bytes = await seal(rows, 'password1')
  await assert.rejects(unseal(bytes, 'incorrect'))
  assert.deepEqual(await unseal(bytes, 'password1'), rows)
  bytes[120] ^= 1
  await assert.rejects(unseal(bytes, 'password1'))
})
test('csv repeated import and leading zero', () => {
  let rows = parseCSV(
    new TextDecoder().decode(
      csv([
        ['أ', '01012345678'],
        ['أحمد', '01012345678'],
        ['=1+1', '01012345678'],
      ]),
    ),
  )
  let map = { name: 0, phone: 1 }
  let { accepted } = previewImport(rows, map, [])
  assert.equal(accepted.length, 3)
  assert.equal(accepted[0].phone, '01012345678')
  assert.equal(accepted[2].name, "'=1+1")
  assert.equal(previewImport(rows, map, accepted).errors.length, 3)
})
import { forms, grade, rank } from '../app/src/main/assets/exams.js'
test('models, key, tie, no implicit zero', () => {
  let bank = Array.from({ length: 12 }, (_, i) => ({
    name: String(i),
    options: ['A', 'B', 'C'],
    points: 3,
    key: '2',
    mix: true,
  }))
  let models = forms(bank)
  for (let qs of Object.values(models)) {
    assert.ok(qs.every((q) => q.options[+q.key - 1] === 'B'))
    assert.equal(
      grade(
        qs,
        qs.map((q) => q.key),
      ).total,
      36,
    )
  }
  bank[0].key = '3'
  assert.equal(models.A[0].key, '2')
  assert.deepEqual(
    rank([10, 10, 9, null].map((total) => ({ total, status: 'مرصود' }))).map((x) => x.rank),
    [1, 1, 3],
  )
})
test('renewal and carry are posted once', () => {
  let b = base(),
    s = b.student('م', 'g'),
    d = b.day()
  b.subscribe(s, 'g', d, d, { carry: true })
  let l = b.lesson('g')
  b.commit('attend', [l], 'new')
  b.mark(l.id, [{ s, state: 1 }])
  let sub = b.all('sub')[0]
  b.renew(sub.id)
  b.renew(sub.id)
  assert.equal(b.all('sub').length, 2)
  assert.equal(b.balance(s).units, 15)
  assert.equal(b.balance(s).debt, 70000)
  assert.equal(b.remaining(sub), 0)
  assert.equal(b.remaining(b.all('sub')[1]), 15)
})
test('center share is computed with actual partner rule', () => {
  let b = base(),
    d = b.day()
  let ss = Array.from({ length: 50 }, (_, i) => ({ s: b.student('س' + i, 'g'), g: 'g', value: 6000 }))
  b.payment(ss, 'نقد')
  assert.equal(partner(b, { g: 'g', base: 'التحصيل', rate: 20 }, d, d), 60000)
})
test('partial refunds cannot be applied beyond the original receipt', () => {
  const b = base(),
    s = b.student('ع', 'g')
  b.payment([{ s, g: 'g', value: 10000 }], 'نقد')
  const original = b.all('entry')[0]
  const refund = (value) =>
    b.payment([{ s, g: 'g', value, reverse: original.id, type: 'رد سداد', reason: 'تصحيح' }], 'نقد')
  refund(4000)
  assert.equal(b.refundable(original), 6000)
  assert.throws(() => refund(6001))
  refund(6000)
  assert.equal(b.balance(s).cash, 0)
})
test('inventory paid by wallet and returned without cash movement', () => {
  const b = base(),
    s = b.student('ع', 'g')
  b.commit('finance', [{ t: 'product', id: 'p', name: 'الجبر', initial: 1, price: 3000, cost: 500 }], 'مخزون')
  b.payment([{ s, type: 'إيداع', value: 10000 }], 'نقد')
  fulfill(b, { s, id: 'o', product: 'p' }, 'تسليم من المحفظة')
  assert.equal(b.balance(s).wallet, 7000)
  fulfill(b, b.get('order', 'o'), 'رد')
  assert.equal(b.balance(s).wallet, 10000)
  assert.equal(b.balance(s).cash, 10000)
})
test('one family charge, rounding and renewal, wrong family is rejected atomically', () => {
  let b = base('عائلي', 10001),
    d = b.day(),
    s = b.student('أ', 'g', { family: '12' }),
    other = b.student('ب', 'g', { family: '12' }),
    wrong = b.student('ج', 'g', { family: '34' })
  assert.throws(() => b.subscribe(s, 'g', d, addDays(d, 29), { siblings: [wrong] }))
  assert.equal(b.all('entry').length, 0)
  b.subscribe(s, 'g', d, addDays(d, 29), { siblings: [other] })
  assert.equal(b.balance(s).debt, 5001)
  assert.equal(b.balance(other).debt, 5000)
  for (let x of b.all('sub')) b.renew(x.id)
  assert.equal(totals(b.all('entry')).debt, 20002)
  assert.equal(b.all('sub').length, 4)
})
test('rounding, no early debt, installments only post once, respects debt limit', () => {
  const b = base(),
    s = b.student('أ', 'g', { limit: 7000 })
  b.installments(s, 'g', 10000, '2028-02-01', 3, 14, 'قسط')
  assert.deepEqual(
    b.all('installment').map((x) => x.amount),
    [3334, 3333, 3333],
  )
  b.postDue('2028-01-31')
  assert.equal(b.balance(s).debt, 0)
  b.postDue('2028-02-15')
  b.postDue('2028-02-15')
  assert.equal(b.balance(s).debt, 6667)
  b.postDue('2028-02-29')
  assert.equal(b.balance(s).debt, 6667)
  b.payment([{ s, value: 4000 }], 'نقد')
  b.postDue('2028-03-01')
  assert.equal(b.balance(s).debt, 6000)
  assert.throws(() => b.subscribe(s, 'g', b.day(), addDays(b.day(), 20)))
})
test('indexed phone, edit, internal card revocation and role authorization', () => {
  const b = base(),
    id = b.student('أسماء', 'g', { phone: '01012121212' }),
    old = b.get('student', id)
  b.student('مها', 'g', { phone: '01012121212' })
  assert.equal(b.search('٠١٠١').length, 2)
  b.commit('owner', [{ ...old, name: 'لينا', token: uid() }], 'edit')
  assert.equal(b.search(old.token).length, 0)
  assert.equal(b.search('اسماء').length, 0)
  b.user = { id: 'family', role: 'ولي أمر', children: [id] }
  assert.equal(b.search('1212').length, 1)
  assert.throws(() => b.commit('read', [{ t: 'entry', id: uid(), s: id, cash: 150 }], 'invalid'))
  b.user = { id: 'assistant', role: 'مساعد' }
  assert.throws(() => b.commit('attend', [{ t: 'entry', id: uid(), s: id, cash: 150 }], 'invalid'))
  assert.throws(() => b.commit('export', [], 'invalid'))
})
test('branch balances and general entries do not cross scope, linked families cannot alter the roster', () => {
  const b = base()
  b.commit(
    'owner',
    [
      { ...b.get('group', 'g'), branch: 'أ' },
      { ...b.get('group', 'g'), id: 'second', branch: 'ب' },
    ],
    'branches',
  )
  const s = b.student('نور', 'g'),
    t = b.student('عبير', 'second')
  b.commit('owner', [{ t: 'member', id: uid(), s, g: 'second', start: b.day() }], 'two branches')
  b.payment([{ s, g: 'second', value: 10000, type: 'إيداع' }], 'نقد')
  b.payment([{ s, g: 'g', value: 5000, type: 'إيداع' }], 'نقد')
  b.user = { role: 'مدير فرع', id: 'manager', branch: 'أ' }
  assert.equal(b.balance(s).wallet, 5000)
  assert.throws(() => b.payment([{ s, value: 6000, type: 'استرداد محفظة' }], 'نقد'))
  assert.throws(() => b.payment([{ s: t, g: 'g', value: 2000 }], 'نقد'))
  b.payment([{ s, value: 2000 }], 'نقد')
  const last = b.all('entry').at(-1)
  assert.equal(last.branch, 'أ')
  b.user = { role: 'مدير فرع', id: 'other', branch: 'ب' }
  assert.equal(b.inScope(last), false)
  assert.equal(b.balance(s).wallet, 10000)
  b.user = { role: 'ولي أمر', id: 'guardian', children: [s] }
  assert.throws(() => b.commit('read', [{ ...b.get('student', s), name: 'جديد' }], 'rename'))
  assert.throws(() => b.commit('read', [{ t: 'result', s, id: 'fake' }], 'grade'))
  assert.throws(() => b.require('report', 'second', t))
})
test('membership return and reserved guest checks cannot overbook a class', () => {
  const b = base('بالحصة', 5000),
    date = addDays(b.day(), 5),
    s = b.student('ن', 'g')
  b.commit('owner', [{ ...b.get('group', 'g'), id: 'two', teacher: 'ريم', room: 'ب', capacity: 1 }], 'group')
  b.commit('owner', [b.lesson('g', date, '10:00'), b.lesson('two', date, '10:30')], 'lessons')
  assert.throws(() =>
    b.commit('roster', [{ t: 'member', id: uid(), s, g: 'two', start: b.day() }], 'overlap'),
  )
  const old = b.all('member')[0]
  b.commit(
    'roster',
    [
      { ...old, end: addDays(date, -1) },
      { ...old, id: uid(), start: addDays(date, 1) },
    ],
    'break',
  )
  assert.equal(b.members('g', date).length, 0)
  assert.equal(b.members('g', addDays(date, 1)).length, 1)
  b.student('هبة', 'two', {}, date)
  assert.throws(() => b.checkGuest(s, b.all('lesson')[1]))
  assert.throws(() => b.student('تكرر', 'two'))
})
test('one receipt allocates to tuition and deferred inventory with exactly one settlement and return', () => {
  const b = base(),
    s = b.student('نور', 'g')
  b.commit(
    'finance',
    [
      { t: 'product', id: 'p', name: 'الجبر', initial: 20, price: 3000, cost: 700 },
      { t: 'entry', s, id: 'fee', fee: 5000, label: 'واجب' },
    ],
    'setup',
  )
  fulfill(b, { s, id: 'deferred', product: 'p' }, 'تسليم آجل')
  const charges = b.openCharges(s)
  assert.equal(charges.length, 2)
  const items = charges.map((x) => ({ s, appliedTo: x.id, value: x.left }))
  const receipt = b.payment(items, 'نقد')
  assert.equal(b.openCharges(s).length, 0)
  assert.equal(b.balance(s).cash, 8000)
  assert.equal(b.get('order', 'deferred').status, 'مكتمل')
  assert.equal(b.get('receipt', receipt).items.length, 2)
  assert.throws(() => b.payment(items, 'نقد'))
  assert.throws(() => fulfill(b, b.get('order', 'deferred'), 'دفع'))
  fulfill(b, b.get('order', 'deferred'), 'رد')
  assert.equal(b.balance(s).cash, 5000)
  assert.equal(b.balance(s).debt, 0)
  assert.equal(inventory(b, 'p'), 20)
})
test('cancellation follows the saved plan and cannot be issued by the attendance assistant', () => {
  const b = base('بالحصة', 6000)
  const s = b.student('علي', 'g')
  const group = b.get('group', 'g')
  b.commit('owner', [{ ...group, retainOnCancel: true }], 'شروط')
  const l = b.lesson('g')
  b.commit('attend', [l], 'start')
  b.mark(l.id, [{ s, state: 1 }])
  b.commit('owner', [group], 'edit policy')
  b.user = { id: 'A', role: 'مساعد' }
  assert.throws(() => b.mark(l.id, [], true))
  b.user = { id: 'owner', role: 'مالك' }
  b.mark(l.id, [], true, 'طوارئ')
  assert.equal(b.balance(s).debt, 6000)
  assert.equal(b.get('lesson', l.id).cancelReason, 'طوارئ')
  const l2 = b.lesson('g')
  b.commit('attend', [l2], 'new')
  assert.throws(() =>
    b.mark(l2.id, [
      { s, state: 1 },
      { s, state: 2 },
    ]),
  )
  b.mark(l2.id, [{ s, state: 1 }])
  b.mark(l2.id, [], true)
  assert.equal(b.balance(s).debt, 6000)
  assert.throws(() => b.mark(l2.id, [], true))
})
test('late attendance reversal propagates through two renewals without inflating total units', () => {
  const b = base(),
    d = b.day(),
    s = b.student('هنا', 'g')
  b.subscribe(s, 'g', d, d, { carry: true })
  const l = b.lesson('g')
  b.commit('attend', [l], 'start')
  b.mark(l.id, [{ s, state: 1 }])
  const subs = () => b.all('sub', 's', s)
  b.renew(subs()[0].id)
  b.renew(subs()[1].id)
  const units = () => subs().map((x) => b.remaining(x))
  assert.deepEqual(units(), [0, 0, 23])
  b.mark(l.id, [{ s, state: 4 }])
  assert.deepEqual(units(), [0, 0, 24])
  b.mark(l.id, [{ s, state: 2 }])
  assert.deepEqual(units(), [0, 0, 23])
  b.mark(l.id, [], true)
  assert.deepEqual(units(), [0, 0, 24])
})
test('annual transfer preserves money and package expiry, filters comparisons and handles leap day', () => {
  const b = base(),
    d = b.day(),
    s = b.student('أمل', 'g')
  const date = addDays(d, 1),
    dest = 'next'
  b.commit('owner', [{ ...b.get('group', 'g'), id: dest }], 'new group')
  b.subscribe(s, 'g', d, addDays(d, 30))
  const l = b.lesson('g')
  b.commit('attend', [l], 'start')
  b.mark(l.id, [{ s, state: 1 }])
  const old = b.transferable(s, 'g', date)[0],
    m = b.members('g')[0]
  const year = { t: 'year', id: uid(), g: 'g', dest, date, selected: [s] }
  const before = b.balance(s)
  b.commit(
    'owner',
    [
      year,
      { ...m, end: date },
      { t: 'member', id: uid(), g: dest, s, start: date },
      ...b.transferPackage(old, dest, date, year.id),
    ],
    'year',
  )
  assert.deepEqual(b.balance(s), before)
  assert.throws(() => b.transferPackage(old, dest, date, year.id))
  assert.throws(() => b.renew(old.id))
  const account = b.unitAccount(b.get('sub', old.id))
  assert.equal(account.end, old.end)
  assert.equal(b.remaining(account), 7)
  const next = b.lesson(dest, date)
  b.commit('attend', [next], 'new')
  b.mark(next.id, [{ s, state: 1 }])
  assert.equal(b.remaining(account), 6)
  assert.deepEqual(
    b.compareYears(year).map((x) => x.present),
    [1, 1],
  )
  b.mark(l.id, [], true)
  assert.deepEqual(
    b.compareYears(year).map((x) => x.present),
    [0, 1],
  )
  assert.equal(b.remaining(account), 7)
  assert.equal(b.compareYears({ ...year, date: '2024-02-29' })[0].start, '2023-02-28')
  b.user = { id: 'A', role: 'مساعد' }
  assert.throws(() => b.compareYears(year))
})
import { dialNumber } from '../app/src/main/assets/model.js'
test('phone numbers become dialable international numbers', () => {
  const numbers = {
    '01001234567': '201001234567',
    '٠١٠٠١٢٣٤٥٦٧': '201001234567',
    1001234567: '201001234567',
    '+20 100 123 4567': '201001234567',
    '00201001234567': '201001234567',
    '+20 0100 123 4567': '201001234567',
    201001234567: '201001234567',
    '': '',
    12345: '',
  }
  for (const [typed, expected] of Object.entries(numbers)) assert.equal(dialNumber(typed), expected, typed)
  assert.equal(dialNumber('0551234567', 'SAR'), '966551234567')
  assert.equal(dialNumber('55123456', 'KWD'), '96555123456')
  assert.equal(dialNumber('+201001234567', 'KWD'), '201001234567')
  assert.equal(dialNumber('+966 055 123 4567'), '966551234567')
})
test('a package used up early renews at once and follows an uncharged mark', () => {
  const b = base(),
    d = b.day(),
    from = addDays(d, -10)
  b.commit('owner', [{ ...b.get('group', 'g'), count: 2 }], 'two lessons')
  const s = b.student('م', 'g', {}, from)
  b.subscribe(s, 'g', from, addDays(d, 20))
  const first = b.all('sub')[0]
  const attend = (date) => {
    const l = b.lesson('g', date, '10:00')
    b.commit('attend', [l], 'new')
    return l
  }
  b.mark(attend(addDays(d, -7)).id, [{ s, state: 1 }])
  assert.equal(b.usedUp(first), false)
  assert.throws(() => b.renew(first.id, true))
  b.mark(attend(addDays(d, -3)).id, [{ s, state: 1 }])
  assert.equal(b.usedUp(first), true)
  const today = attend(d)
  assert.throws(() => b.mark(today.id, [{ s, state: 1 }]), /انتهت الحصص/)
  b.mark(today.id, [{ s, state: 4 }])
  b.renew(first.id, false, d)
  b.renew(first.id, false, d)
  const [old, next] = b.all('sub')
  assert.deepEqual([old.end, old.plannedEnd], [addDays(d, -1), addDays(d, 20)])
  assert.deepEqual([next.start, next.end, next.plannedEnd], [d, addDays(d, 30), undefined])
  assert.equal(b.all('sub').length, 2)
  b.mark(today.id, [{ s, state: 1 }])
  assert.equal(b.get('attendance', today.id + '_' + s).subscription, next.id)
  assert.equal(b.remaining(next), 1)
  assert.equal(b.remaining(b.get('sub', first.id)), 0)
  assert.equal(b.balance(s).debt, 70000)
  // The lesson that used the last unit today keeps its own package.
  b.mark(attend(d).id, [{ s, state: 1 }])
  b.renew(next.id, false, d)
  assert.equal(b.all('sub')[2].start, addDays(d, 1))
})
test('attendance can be prepared without saving, and excused from charging', () => {
  const b = base(),
    paid = b.student('أ', 'g'),
    unpaid = b.student('ب', 'g'),
    l = b.lesson('g')
  b.subscribe(paid, 'g', b.day(), addDays(b.day(), 30))
  b.commit('attend', [l], 'new')
  assert.throws(() => b.marking(l.id, [{ s: unpaid, state: 1 }]), /فعّل الاشتراك/)
  assert.equal(b.marking(l.id, [{ s: paid, state: 1 }]).length, 2)
  assert.equal(b.all('attendance').length, 0)
  b.mark(l.id, [
    { s: unpaid, state: 1, free: true },
    { s: paid, state: 1 },
  ])
  const row = () => b.get('attendance', l.id + '_' + unpaid)
  assert.deepEqual([row().state, row().free, row().fee, row().units], [1, true, 0, 0])
  assert.equal(b.balance(unpaid).units, 0)
  // Changing the state keeps the exemption until it is removed on purpose.
  b.mark(l.id, [{ s: unpaid, state: 2 }])
  assert.deepEqual([row().state, row().free, row().units], [2, true, 0])
  b.subscribe(unpaid, 'g', b.day(), addDays(b.day(), 30))
  b.mark(l.id, [{ s: unpaid, state: 2, free: false }])
  assert.deepEqual([row().free, row().units], [undefined, -1])
  assert.equal(b.balance(unpaid).units, 7)
  b.mark(l.id, [{ s: paid, state: 1, free: true }])
  assert.equal(b.balance(paid).units, 8)
})
test('a payment can carry an earlier date but never a future one', () => {
  const b = base(),
    s = b.student('ع', 'g'),
    before = addDays(b.day(), -2)
  const pay = (date) => b.payment([{ s, g: 'g', value: 500, date }], 'نقد')
  const receipt = b.get('receipt', pay(before))
  assert.equal(receipt.date, before)
  assert.equal(receipt.items[0].date, before)
  assert.equal(b.get('receipt', pay()).items[0].date, b.day())
  assert.throws(() => pay(addDays(b.day(), 1)))
  assert.throws(() => pay('2026-1-1'))
})
test('open weekly appointments continue once, skip missed weeks and keep clashes visible', () => {
  const b = base(),
    d = b.day(),
    slot = { date: addDays(d, -8), time: '17:00' }
  const seed = b.lesson('g', addDays(d, -7), '18:00', { series: 'S', repeat: true, slot })
  b.commit('teach', [seed, b.lesson('g', addDays(d, 13), '17:30')], 'seed')
  const added = b.continueWeekly()
  assert.deepEqual(
    added.map((x) => [x.date, x.time, !!x.cancel]),
    [
      [addDays(d, 6), '17:00', false],
      [addDays(d, 13), '17:00', true],
      [addDays(d, 20), '17:00', false],
      [addDays(d, 27), '17:00', false],
    ],
  )
  assert.ok(added[1].cancelReason && added.every((x) => x.repeat && x.slot.time === '17:00'))
  assert.equal(b.continueWeekly().length, 0)
  const last = b.all('lesson').find((x) => x.date === addDays(d, 27))
  b.commit('teach', [{ ...last, slot: { ...last.slot, date: addDays(d, 27) }, repeat: false }], 'stop')
  assert.equal(b.continueWeekly(40, 60).length, 0)
  b.user = { id: 'x', role: 'مدرس' }
  assert.deepEqual(b.continueWeekly(400, 500), [])
})
test('spreadsheet import restores the zero that Excel removes', () => {
  const rows = [
    ['الاسم', 'الهاتف'],
    ['منى', '1012345678'],
    ['سعاد', '٠١٢٣٤٥٦٧٨٩'],
  ].slice(1)
  const { accepted } = previewImport(rows, { name: 0, phone: 1 }, [])
  assert.deepEqual(
    accepted.map((x) => x.phone),
    ['01012345678', '0123456789'],
  )
  assert.equal(previewImport(rows, { name: 0, phone: 1 }, accepted).errors.length, 2)
})
test('columns are found by their titles or their contents, and old codes are kept once', () => {
  const guess = (heads, ...rows) => guessColumns(heads, rows)
  assert.deepEqual(
    guess(
      ['م', 'اسم الطالب', 'رقم الطالب', 'رقم ولي الأمر', 'الصف', 'المجموعة'],
      ['1', 'منى حسام', '01111112222', '01011112222', 'تانية ثانوي', 'سبت'],
    ),
    { name: 1, phone: 3, studentPhone: 2, grade: 4, code: '' },
  )
  assert.deepEqual(guess(['رقم الطالب', 'الاسم', 'موبايل'], ['205', 'علي', '01011112222']), {
    name: 1,
    phone: 2,
    studentPhone: '',
    grade: '',
    code: 0,
  })
  assert.deepEqual(guess(['', ''], ['1011112222', 'سارة']), {
    name: 1,
    phone: 0,
    studentPhone: '',
    grade: '',
    code: '',
  })
  assert.equal(guess(['اسم ولي الأمر', 'الاسم'], ['حسام', 'منى']).name, 1)
  const map = { name: 0, phone: 1, studentPhone: 2, grade: '', code: 3 },
    { accepted, errors } = previewImport(
      [
        ['منى', 'لا يوجد', '1111112222', '٢٠٥'],
        ['علي', '01011112222', '', '205'],
        ['سعاد', '', '', '1001'],
        ['هدى', '', '123', ''],
      ],
      map,
      [{ name: 'نور', code: '1001' }],
    )
  assert.deepEqual(
    accepted.map((x) => [x.name, x.phone, x.studentPhone, x.code, x.renumbered]),
    [
      ['منى', '', '01111112222', '205', false],
      ['علي', '01011112222', undefined, undefined, true],
      ['سعاد', '', undefined, undefined, true],
    ],
  )
  assert.equal(errors.length, 1)
})
test('a pasted list separates names from numbers however it is written', () => {
  const line = (text) => parseNames(text)[0]
  assert.deepEqual(line('1- أحمد محمد 01012345678'), ['أحمد محمد', '01012345678', ''])
  assert.deepEqual(line('٢) منى حسام ٠١١١٢٣٤٥٦٧٨'), ['منى حسام', '01112345678', ''])
  assert.deepEqual(line('3 سارة علي'), ['سارة علي', '', ''])
  assert.deepEqual(line('5 01012345678 علي'), ['علي', '01012345678', ''])
  assert.deepEqual(line('010 1234 5678 علي'), ['علي', '010 1234 5678', ''])
  assert.deepEqual(line('كريم أشرف 0100'), ['كريم أشرف', '0100', ''])
  assert.deepEqual(line('هدى\t01012345678\t01198765432'), ['هدى', '01012345678', '01198765432'])
  assert.deepEqual(line('نور، 01012345678 / 01198765432'), ['نور', '01012345678', '01198765432'])
  assert.deepEqual(line('علي +20 101 234 5678'), ['علي', '+20 101 234 5678', ''])
  assert.deepEqual(line('علي +2 01012345678'), ['علي', '+2 01012345678', ''])
  assert.deepEqual(line('2 01012345678 علي'), ['علي', '01012345678', ''])
  assert.deepEqual(line('سلمى +966501234567'), ['سلمى', '+966501234567', ''])
  assert.deepEqual(line('أحمد محمد 2'), ['أحمد محمد 2', '', ''])
  assert.deepEqual(parseNames('\n  \n• محمود'), [['محمود', '', '']])
  assert.equal(previewImport(parseNames('كريم أشرف 0100'), { name: 0, phone: 1 }, []).errors.length, 1)
  assert.equal(
    previewImport(parseNames('علي 010 1234 5678'), { name: 0, phone: 1 }, []).accepted[0].phone,
    '01012345678',
  )
})
test('a new student never takes a code that an imported one already has', () => {
  const b = base('شهري', 30000),
    g = b.all('group')[0],
    row = (code) => ({ t: 'student', id: 'old' + code, code: String(code), name: 'قديم', start: b.day() }),
    next = 1001 + (b.cfg.serial || 0)
  b.commit('roster', [{ ...g, capacity: 100 }, row(next), row(next + 1)], 'import')
  const id = b.student('جديد', g.id)
  assert.equal(b.get('student', id).code, String(next + 2))
  assert.equal(b.nextSerial(b.cfg.serial, new Set([String(next + 3)])), next + 4 - 1000)
})
test('one payment clears the oldest dues, bills the taught months and keeps the rest as credit', () => {
  const b = base('شهري', 30000),
    d = b.day(),
    month = (n) => {
      const first = new Date(Date.UTC(+d.slice(0, 4), +d.slice(5, 7) - 1 + n, 1))
      return first.toISOString().slice(0, 7)
    },
    s = b.student('منى', 'g', {}, month(-2) + '-10'),
    other = b.student('سعاد', 'g', {}, month(-2) + '-10')
  for (const n of [-2, -1, 0])
    b.commit('attend', [b.lesson('g', month(n) + '-15', '10:00', { closed: n < 0 })], 'lesson')
  assert.deepEqual(
    b.owed(s).map((x) => [x.month, x.left, x.unbilled]),
    [-2, -1, 0].map((n) => [month(n), 30000, true]),
  )
  const plan = b.settling([{ s, value: 45000 }])
  assert.equal(b.all('entry').length, 0)
  assert.deepEqual(
    plan.items.map((x) => [x.paid, x.after, x.detail]),
    [
      [30000, 30000, 'اشتراك شهر ' + +month(-2).slice(5) + '/' + month(-2).slice(0, 4)],
      [15000, 15000, 'اشتراك شهر ' + +month(-1).slice(5) + '/' + month(-1).slice(0, 4)],
    ],
  )
  assert.equal(b.settle([{ s, value: 45000 }], { method: 'InstaPay' }, 'P1'), 'P1')
  assert.equal(b.settle([{ s, value: 45000 }], { method: 'InstaPay' }, 'P1'), undefined)
  assert.equal(b.all('receipt').length, 1)
  assert.equal(b.all('sub', 's', s).length, 2)
  assert.deepEqual(
    b.owed(s).map((x) => [x.month, x.left, !!x.unbilled]),
    [
      [month(-1), 15000, false],
      [month(0), 30000, true],
    ],
  )
  // Every part of the payment is attached to the month it paid.
  const paid = b.all('entry', 's', s).filter((x) => x.paid)
  assert.deepEqual(
    paid.map((x) => [b.billedMonth(x), x.paid]),
    [
      [month(-2), 30000],
      [month(-1), 15000],
    ],
  )
  b.settle([{ s, value: 60000 }])
  assert.deepEqual(b.owed(s), [])
  assert.equal(b.balance(s).debt, -15000)
  assert.equal(b.owed(other).length, 3)
  // A collector may record money but may not bill new months.
  b.commit('owner', [{ t: 'user', id: 'c', name: 'محصل', role: 'مساعد', collect: true }], 'collector')
  b.user = b.get('user', 'c')
  b.settle([{ s: other, value: 30000 }])
  assert.equal(b.all('sub', 's', other).length, 0)
  b.user = { role: 'مالك', id: 'owner' }
  assert.equal(b.balance(other).debt, -30000)
  assert.equal(b.owed(other).length, 2)
})
test('dues ignore months without lessons, paused members, full grants and cancelled fees', () => {
  const b = base('شهري', 30000),
    d = b.day(),
    first = d.slice(0, 8) + '01',
    before = addDays(first, -1).slice(0, 7)
  const s = b.student('أ', 'g', {}, before + '-01'),
    grant = b.student('ب', 'g', { pct: 100 }, before + '-01')
  // No timetable at all: only the current month is expected.
  assert.deepEqual(
    b.owed(s).map((x) => x.month),
    [d.slice(0, 7)],
  )
  assert.deepEqual(b.owed(grant), [])
  b.commit('attend', [b.lesson('g', before + '-12', '10:00', { closed: true })], 'lesson')
  assert.deepEqual(
    b.owed(s).map((x) => x.month),
    [before],
  )
  b.commit(
    'finance',
    [{ t: 'entry', id: 'f', s, g: 'g', fee: 5000, billMonth: before, label: 'رسوم' }],
    'fee',
  )
  assert.deepEqual(
    b.owed(s).map((x) => [x.charge, x.left]),
    [['f', 5000]],
  )
  b.commit('finance', [{ t: 'entry', id: 'r', s, g: 'g', fee: -5000, reverse: 'f', label: 'عكس' }], 'undo')
  assert.deepEqual(
    b.owed(s).map((x) => [x.month, x.left, x.unbilled]),
    [[before, 30000, true]],
  )
  assert.equal(b.unbilled('g', d, 0).size, 0)
})
test('a printed book is paid in full or left for later, and a debt limit judges the whole payment', () => {
  const b = base('شهري', 30000),
    d = b.day(),
    s = b.student('م', 'g', { limit: 0 })
  b.commit('finance', [{ t: 'product', id: 'p', name: 'الجبر', initial: 5, price: 4000, cost: 1000 }], 'book')
  b.settle([{ s, value: 30000 }])
  assert.equal(b.balance(s).debt, 0)
  b.commit('owner', [{ ...b.get('student', s), limit: null }], 'no limit')
  fulfill(b, { id: 'o', s, g: 'g', product: 'p' }, 'تسليم آجل')
  assert.deepEqual(
    b.owed(s).map((x) => [x.item, x.left]),
    [['o', 4000]],
  )
  b.settle([{ s, value: 1000 }])
  assert.equal(b.get('order', 'o').status, 'استلم ولم يدفع')
  b.settle([{ s, value: 4000 }])
  assert.equal(b.get('order', 'o').status, 'مكتمل')
  assert.equal(b.all('sub', 's', s)[0].start, d)
  assert.equal(b.balance(s).debt, -1000)
})
test('a manual renewal suggests a fair start and accepts another one', () => {
  const b = base(),
    d = b.day(),
    s = b.student('ن', 'g', {}, addDays(d, -90))
  b.subscribe(s, 'g', addDays(d, -60), addDays(d, -31))
  const old = b.all('sub')[0]
  assert.equal(b.renewalStart(old), d)
  assert.equal(b.renewalStart({ ...old, end: addDays(d, -3) }), addDays(d, -2))
  assert.equal(b.renewalStart({ ...old, end: addDays(d, 3) }), addDays(d, 4))
  b.renew(old.id, false, d)
  assert.deepEqual([b.all('sub')[1].start, b.all('sub')[1].end], [d, addDays(d, 29)])
})
test('one month can be paid, discounted or billed ahead, and siblings share one receipt', () => {
  const b = base('شهري', 30000),
    d = b.day(),
    month = d.slice(0, 7),
    first = month + '-01',
    next = addDays(first, 32).slice(0, 7),
    a = b.student('أ', 'g', {}, first),
    c = b.student('ب', 'g', {}, first)
  const bill = (m) => ({
    g: 'g',
    from: m + '-01',
    end: addDays(addDays(m + '-01', 32).slice(0, 8) + '01', -1),
  })
  b.settle([{ s: a, value: 0, bill: bill(month) }], { g: 'g', month })
  assert.equal(b.all('receipt').length, 0)
  assert.equal(b.balance(a).debt, 30000)
  // Paying next month in advance leaves this month open.
  b.settle([{ s: a, value: 20000, discount: 3000, bill: bill(next) }], { g: 'g', month: next })
  assert.deepEqual(
    b.owed(a).map((x) => [x.month, x.left]),
    [
      [month, 30000],
      [next, 7000],
    ],
  )
  // Older records that name a month without naming the fee are matched to that month too.
  const row = { t: 'entry', id: 'old', s: a, g: 'g', paid: 7000, cash: 7000, billMonth: next, label: 'سداد' }
  b.commit('finance', [row], 'old payment')
  assert.deepEqual(
    b.owed(a).map((x) => [x.month, x.left]),
    [[month, 30000]],
  )
  const parts = [
    { s: a, value: 30000 },
    { s: c, value: 10000 },
  ]
  const id = b.settle(parts, { method: 'نقد' })
  assert.deepEqual(
    b.get('receipt', id).items.map((x) => [x.s, x.cash]),
    [
      [a, 30000],
      [c, 10000],
    ],
  )
  assert.equal(b.all('receipt').length, 2)
  assert.deepEqual([b.balance(a).debt, b.balance(c).debt], [0, 20000])
  assert.throws(() => b.settle([parts[0], parts[0]]))
  assert.throws(() => b.settle([{ s: a, value: 100 }], { type: 'محفظة' }))
})
test('a reversed fee frees the money that paid it, and a refund opens the month again', () => {
  const b = base('شهري', 30000),
    d = b.day(),
    month = d.slice(0, 7),
    s = b.student('هـ', 'g', {}, month + '-01'),
    end = addDays(addDays(month + '-01', 32).slice(0, 8) + '01', -1)
  b.settle([{ s, value: 30000, bill: { g: 'g', from: month + '-01', end } }], { g: 'g', month }, 'M')
  assert.deepEqual(b.owed(s), [])
  const paid = b.all('entry', 's', s).find((x) => x.paid)
  const refund = { s, g: 'g', value: 30000, type: 'رد سداد', reverse: paid.id, reason: 'خطأ' }
  b.payment([refund], 'نقد', '', 'U', [], 'تصحيح', 'refund')
  assert.deepEqual(
    b.owed(s).map((x) => [x.month, x.left, !!x.unbilled]),
    [[month, 30000, false]],
  )
  b.commit(
    'finance',
    [
      { t: 'entry', id: 'x', s, g: 'g', fee: 4000, label: 'امتحان' },
      { t: 'entry', id: 'y', s, g: 'g', fee: 1000, label: 'مذكرة' },
    ],
    'fees',
  )
  b.payment([{ s, g: 'g', value: 4000, appliedTo: 'x' }], 'نقد')
  b.commit('finance', [{ t: 'entry', id: 'z', s, g: 'g', fee: -4000, reverse: 'x', label: 'عكس' }], 'undo')
  assert.deepEqual(
    b.owed(s).map((x) => [x.charge === 'y' ? 'y' : x.month, x.left]),
    [
      [month, 26000],
      ['y', 1000],
    ],
  )
  assert.equal(
    b.owed(s).reduce((n, x) => n + x.left, 0),
    b.balance(s).debt,
  )
})
test('a renewal can take the new price of the group without touching the old one', () => {
  const b = base(),
    d = b.day(),
    s = b.student('ي', 'g', {}, addDays(d, -40))
  b.subscribe(s, 'g', addDays(d, -30), addDays(d, -1))
  const old = b.all('sub')[0],
    group = { ...b.get('group', 'g'), price: 40000, count: 10 }
  b.commit('owner', [group], 'new price')
  b.renew(old.id, false, '', group)
  const next = b.all('sub')[1]
  assert.deepEqual([next.start, next.plan.price, next.share, b.remaining(next)], [d, 40000, 40000, 10])
  assert.deepEqual([b.get('sub', old.id).plan.price, b.balance(s).debt], [35000, 75000])
  assert.throws(() => b.renew(next.id, false, '', { ...group, plan: 'شهري' }))
})
import { readFileSync } from 'node:fs'
test('screen heights have a fallback for phones without WebView updates', () => {
  const css = readFileSync(new URL('../app/src/main/assets/style.css', import.meta.url), 'utf8')
  const lines = css.split('\n').map((x) => x.trim())
  for (const [i, line] of lines.entries()) {
    const unit = /^([a-z-]+): .*\d[ds]vh/.exec(line)
    if (unit) assert.match(lines[i - 1], new RegExp('^' + unit[1] + ': .*\\dvh'), line)
  }
  assert.match(css, /max-height: 92vh;\s+max-height: 92dvh;\s+overflow: auto;/)
})
