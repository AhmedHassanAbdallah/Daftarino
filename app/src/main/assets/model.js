export function uid() {
  if (crypto.randomUUID) return crypto.randomUUID()
  const bytes = crypto.getRandomValues(new Uint8Array(16))
  bytes[6] = 64 | (bytes[6] & 15)
  bytes[8] = 128 | (bytes[8] & 63)
  return Array.from(
    bytes,
    (byte, i) => ([4, 6, 8, 10].includes(i) ? '-' : '') + byte.toString(16).padStart(2, '0'),
  ).join('')
}
export const digits = (s) =>
  String(s ?? '')
    .replace(/[٠-٩۰-۹]/g, (c) => c.charCodeAt(0) & 15)
    .replace('٫', '.')
export const norm = (s) =>
  digits(s)
    .normalize('NFKD')
    .replace(/[\u0640\u064B-\u065F]/g, '')
    .replace(/ى/g, 'ي')
    .replace(/ة/g, 'ه')
    .toLowerCase()
    .trim()
export const check = (ok, msg) => {
  if (!ok) throw Error(msg)
}
const dialCodes = {
  EGP: '20',
  SAR: '966',
  AED: '971',
  KWD: '965',
  BHD: '973',
  OMR: '968',
  JOD: '962',
  QAR: '974',
  TND: '216',
  MAD: '212',
  IQD: '964',
  LYD: '218',
}
// International digits without "+", or an empty string when the number cannot be dialled.
export function dialNumber(value, currency = 'EGP') {
  const text = digits(value).replace(/[^\d+]/g, '')
  let number = text.replace(/\D/g, '')
  if (text[0] !== '+') {
    const code = dialCodes[currency] || '20'
    if (number.slice(0, 2) === '00') number = number.slice(2)
    else if (number[0] === '0') number = code + number.slice(1)
    else if (code === '20' && /^1[0125]\d{8}$/.test(number)) number = code + number
    else if (code !== '20' && number.length <= 9) number = code + number
  }
  // "+20 010…" keeps the local zero by mistake, and no such number can be reached.
  const code = Object.values(dialCodes).find((x) => number.startsWith(x + '0'))
  if (code) number = code + number.slice(code.length + 1)
  return /^[1-9]\d{8,14}$/.test(number) ? number : ''
}
export const places = (c) => (['KWD', 'BHD', 'OMR', 'JOD', 'TND', 'IQD', 'LYD'].includes(c) ? 3 : 2)
export function money(s, c = 'EGP') {
  const n = places(c),
    v = digits(s || 0).trim()
  check(new RegExp('^\\d+(?:\\.\\d{1,' + n + '})?$').test(v), 'راجع المبلغ وعدد المنازل العشرية')
  const [a, b = ''] = v.split('.'),
    value = Number(a + b.padEnd(n, '0'))
  check(Number.isSafeInteger(value) && value <= 1e12, 'المبلغ كبير جدًا')
  return value
}
export const sum = (a, k) => a.reduce((v, r) => v + (+r[k] || 0), 0)
export const addDays = (d, n) =>
  new Date(Date.parse(d + 'T12:00:00Z') + n * 86400000).toISOString().slice(0, 10)
const calendars = new Map()
export function today(tz = 'Africa/Cairo') {
  if (!calendars.has(tz)) calendars.set(tz, new Intl.DateTimeFormat('sv-SE', { timeZone: tz }))
  return calendars.get(tz).format(new Date())
}
export function monthEnd(d) {
  return new Date(Date.UTC(+d.slice(0, 4), +d.slice(5, 7), 0)).toISOString().slice(0, 10)
}
// Equal minor-unit shares. The first shares receive any indivisible remainder.
export function shares(total, count) {
  check(
    Number.isSafeInteger(total) && total >= 0 && Number.isInteger(count) && count > 0 && count <= 5000,
    'راجع المبلغ وعدد الأنصبة',
  )
  return Array.from({ length: count }, (_, i) => Math.floor(total / count) + (i < total % count ? 1 : 0))
}
export function installmentSchedule(total, due, count, interval) {
  check(
    Number.isInteger(count) && count >= 1 && count <= 120 && interval > 0 && interval <= 366,
    'راجع عدد الأقساط والفاصل',
  )
  return shares(total, count).map((amount, i) => ({ amount, date: addDays(due, i * interval) }))
}
function normalizedStudent(s) {
  return norm(
    [
      s.name,
      s.code,
      s.phone,
      s.studentPhone,
      ...(s.parents || []).map((p) => p.phone),
      s.token,
      s.token?.split('-').join(''),
    ].join(' '),
  )
}
const grams = (value) =>
  new Set(Array.from({ length: Math.max(value.length - 2, 0) }, (_, i) => value.slice(i, i + 3)))
export const clock = (tz) =>
  new Intl.DateTimeFormat('en-GB', { timeZone: tz, hour: '2-digit', minute: '2-digit' }).format(new Date())
export const mins = (t) => +t.slice(0, 2) * 60 + +t.slice(3, 5)
export const statuses = ['لم يُسجّل', 'حاضر', 'متأخر', 'غائب', 'غياب بعذر']
export const plans = [
  'بالحصة',
  'بالساعة',
  'باقة',
  'شهري',
  'فترة متجددة',
  'ترم',
  'سنة',
  'درس خاص',
  'مراجعة',
  'كورس مكثف',
  'عائلي',
]
// Reasons that stop an attendance mark until somebody decides about the student's plan.
export const stops = {
  none: 'فعّل الاشتراك أولًا',
  used: 'انتهت الحصص • راجع الباقة',
  cycle: 'انتهت حصص الدورة الأصلية',
  frozen: 'الاشتراك مجمد',
  limit: 'تجاوز حد الدين',
}
export const rights = {
  مالك: '*',
  مدرس: 'read roster attend teach grade report',
  سكرتير: 'read roster book',
  مساعد: 'read attend',
  محاسب: 'read finance pay refund export',
  مصحح: 'read grade',
  'مدير فرع': 'read roster attend teach grade report book finance pay refund export',
  طالب: 'read self',
  'ولي أمر': 'read self',
}
export function allowed(user, p, g, s) {
  if (user.role === 'مالك') return true
  if (g && user.branch && user.branch !== g.branch) return false
  if (g && user.groups?.length && !user.groups.includes(g.id)) return false
  if (user.children && s && !user.children.includes(s)) return false
  return rights[user.role]?.split(' ').includes(p) || !!(p === 'pay' && user.collect)
}
export const active = (m, d) => m.start <= d && (!m.end || m.end > d)
export const attending = (n) => n === 1 || n === 2
export const shuffle = (rows) => {
  const a = rows.slice()
  for (let i = a.length - 1; i > 0; i--) {
    let j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}
export function totals(rows) {
  const a = {}
  for (const k of ['fee', 'paid', 'cash', 'wallet', 'cost', 'expense', 'units', 'due', 'settled'])
    a[k] = sum(rows, k)
  return {
    ...a,
    debt: a.fee - a.paid,
    profit: a.fee - a.cost - a.expense - a.due,
    outstanding: a.due - a.settled,
  }
}
export function quote(g, s, d, minutes = g.duration) {
  let v = g.price
  if (s.special != null && s.from <= d) v = s.special
  if (g.plan === 'بالساعة') v = Math.round((v * minutes) / 60)
  if (g.plan === 'شهري' && g.prorate) {
    const last = new Date(Date.UTC(+d.slice(0, 4), +d.slice(5, 7), 0)).getUTCDate()
    v = Math.round((v * (last - Number(d.slice(-2)) + 1)) / last)
  }
  return Math.max(0, Math.round((v * (100 - (+s.pct || 0))) / 100) - (s.off || 0))
}
export function overlaps(x, y) {
  const delta = ((Date.parse(y.date) - Date.parse(x.date)) / 86400000) * 1440 + mins(y.time) - mins(x.time)
  const gap = delta >= 0 ? delta - x.duration : -delta - y.duration
  return gap < (x.branch === y.branch ? 0 : Math.max(x.travel || 0, y.travel || 0))
}
export class Book {
  constructor(rows = [], save = () => {}) {
    this.save = save
    this.data = Object.create(null)
    this.index = new Map()
    this.studentTerms = new Map()
    this.searchIndex = new Map()
    rows.forEach((r) => this.apply(r))
    this.user = { role: 'مالك', id: 'owner' }
  }
  apply(r) {
    const table = this.data[r.t] || (this.data[r.t] = new Map())
    const old = table.get(r.id)
    if (old) for (const k of ['s', 'g', 'l']) if (old[k]) this.index.get(old.t + k + old[k])?.delete(r.id)
    if (r.t === 'student') {
      for (const term of grams(this.studentTerms.get(r.id) || '')) {
        const hits = this.searchIndex.get(term)
        hits?.delete(r.id)
        if (!hits?.size) this.searchIndex.delete(term)
      }
      this.studentTerms.delete(r.id)
      if (!r.deleted) {
        let text = normalizedStudent(r)
        this.studentTerms.set(r.id, text)
        for (const term of grams(text)) {
          if (!this.searchIndex.has(term)) this.searchIndex.set(term, new Set())
          this.searchIndex.get(term).add(r.id)
        }
      }
    }
    if (r.deleted) {
      table.delete(r.id)
      return
    }
    table.set(r.id, r)
    for (const k of ['s', 'g', 'l'])
      if (r[k]) {
        const key = r.t + k + r[k]
        if (!this.index.has(key)) this.index.set(key, new Map())
        this.index.get(key).set(r.id, r)
      }
  }
  all(t, k, id) {
    return [...((k ? this.index.get(t + k + id) : this.data[t])?.values() || [])]
  }
  get(t, id) {
    return this.data[t]?.get(id)
  }
  rows() {
    return Object.values(this.data).flatMap((t) => [...t.values()])
  }
  get cfg() {
    return this.get('settings', 'config') || { currency: 'EGP', tz: 'Africa/Cairo' }
  }
  day() {
    return today(this.cfg.tz)
  }
  require(p, g, s) {
    check(allowed(this.user, p, g ? this.get('group', g) : null, s), 'غير مصرح بهذا الإجراء')
  }
  checkMemberships(rows) {
    const changes = rows.filter((x) => x.t === 'member')
    if (!changes.length) return
    const touched = new Set(changes.map((x) => x.id))
    const original = this.all('member').filter((x) => !touched.has(x.id))
    let held = new Map(this.all('booking').map((x) => [x.id, x]))
    for (const x of rows) if (x.t === 'booking') held.set(x.id, x)
    let membership = [...original, ...changes]
    let now = this.day()
    for (const g of new Set(changes.map((m) => m.g))) {
      const people = membership.filter((m) => m.g === g)
      const group = this.get('group', g)
      if (!group) continue
      const dates = new Map()
      const count = (day, value) => dates.set(day, (dates.get(day) || 0) + value)
      for (const m of people) {
        count(m.start, 1)
        if (m.end) count(m.end, -1)
      }
      for (const h of held.values())
        if (h.g === g && h.status === 'مؤقت' && h.until >= now) {
          count(now, 1)
          count(addDays(h.until, 1), -1)
        }
      count(now, 0)
      let total = 0
      for (const date of [...dates.keys()].sort()) {
        total += dates.get(date)
        if (date >= now) check(total <= group.capacity, 'تجاوز السعة في ' + date)
      }
    }
    const byStudent = new Map()
    for (const m of membership) {
      if (!byStudent.has(m.s)) byStudent.set(m.s, [])
      byStudent.get(m.s).push(m)
    }
    for (const next of changes) {
      if (next.end && next.end <= now) continue
      for (const old of byStudent.get(next.s)) {
        if (next.id === old.id || (old.end && old.end <= next.start) || (next.end && next.end <= old.start))
          continue
        check(next.g !== old.g, 'توجد عضوية أخرى في نفس الفترة')
        const future = this.all('lesson', 'g', old.g).filter((x) => !x.cancel && active(old, x.date))
        for (const lesson of this.all('lesson', 'g', next.g)) {
          if (lesson.cancel || !active(next, lesson.date)) continue
          check(
            !future.some((x) => overlaps(x, lesson)),
            'الطالب عنده حصة تانية في نفس الوقت • ' + lesson.date + ' ' + lesson.time,
          )
        }
      }
    }
  }
  checkGuest(s, lesson, passId) {
    const id = lesson.id
    const ids = new Set([
      ...this.members(lesson.g, lesson.date).map((x) => x.s),
      ...this.all('attendance', 'l', id)
        .filter((x) => x.state !== 0)
        .map((x) => x.s),
      ...this.all('pass')
        .filter((x) => x.booked === id && x.id !== passId)
        .map((x) => x.s),
    ])
    check(ids.has(s) || ids.size < lesson.terms.capacity, 'اكتمل عدد الحصة')
    for (const m of this.all('member', 's', s)) {
      check(
        !this.all('lesson', 'g', m.g).some(
          (x) => x.id !== id && !x.cancel && active(m, x.date) && overlaps(x, lesson),
        ),
        'تعارض مع موعد آخر للطالب',
      )
    }
    for (const p of this.all('pass', 's', s)) {
      const other = this.get('lesson', p.booked)
      if (other && !other.cancel && p.id !== passId) check(!overlaps(lesson, other), 'تعارض مع تعويض محجوز')
    }
  }
  inScope(row) {
    if (this.user.role === 'مالك') return true
    if (row.g) {
      const group = this.get('group', row.g)
      if (!group || !allowed(this.user, 'read', group, row.s)) return false
    } else {
      if (this.user.groups?.length && ['entry', 'installment'].includes(row.t)) return false
      if (this.user.branch && ['entry', 'installment'].includes(row.t) && row.branch !== this.user.branch)
        return false
    }
    return !row.s || this.visible(row.s)
  }
  validateBatch(rows, p) {
    this.checkMemberships(rows)

    let added = new Set(),
      ledger = new Map(),
      numbers = new Set()
    for (let r of rows) added.add(r.t + '/' + r.id)
    const exists = (t, id) => !!this.get(t, id) || added.has(t + '/' + id)
    for (let r of rows) {
      if (this.user.role !== 'مالك') {
        const allowedChanges = {
          read: ['follow', 'user'],
          roster: ['group', 'student', 'member', 'booking', 'settings', 'entry', 'lesson'],
          attend: ['lesson', 'attendance', 'layout', 'note', 'pass', 'participation', 'entry'],
          teach: ['quick', 'unit', 'hw', 'task', 'lesson', 'reward', 'pass'],
          finance: [
            'student',
            'entry',
            'receipt',
            'order',
            'product',
            'movement',
            'sub',
            'agreement',
            'installment',
          ],
          grade: ['pdf', 'question', 'exam', 'result'],
          pay: ['entry', 'receipt', 'order'],
          book: ['booking', 'entry', 'receipt'],
          refund: ['entry', 'receipt'],
        }
        check(allowedChanges[p]?.includes(r.t), 'غير مصرح بتعديل هذا السجل')
        if (r.t === 'user') {
          const old = this.get('user', r.id)
          check(
            old?.invite &&
              !old.disabled &&
              old.expires > Date.now() &&
              r.invite === null &&
              r.pin &&
              Object.keys(old).every((k) => ['invite', 'pin'].includes(k) || r[k] === old[k]),
            'دعوة غير صالحة',
          )
        }
        if (r.t === 'follow') check(!this.user.children, 'غير مصرح')
        if (r.t === 'student' && this.get('student', r.id)) check(this.visible(r.id), 'طالب خارج النطاق')
        if (r.s && r.t !== 'user' && !added.has('student/' + r.s))
          check(this.visible(r.s), 'طالب خارج النطاق')
        if (p === 'pay' && r.t === 'order') {
          this.require('finance', r.g, r.s)
          check(
            rows.some((x) => x.t === 'entry' && x.item === r.id && x.paid === r.price && x.s === r.s),
            'تسوية غير صحيحة',
          )
        }
        if (r.t === 'product' && this.user.branch) check(r.branch === this.user.branch, 'صنف خارج الفرع')
        if (['order', 'movement'].includes(r.t) && this.user.branch)
          check(this.get('product', r.product)?.branch === this.user.branch, 'صنف خارج الفرع')
        if (['entry', 'installment'].includes(r.t)) {
          check(!this.user.groups?.length || r.g, 'اختر مجموعة ضمن نطاق حسابك')
          if (this.user.branch && !r.g) {
            check(!r.branch || r.branch === this.user.branch, 'خارج الفرع')
            r.branch = this.user.branch
          }
        }
        const old = this.get(r.t, r.id)
        if (old?.g) this.require(p, old.g, old.s)
      }
      for (const [field, kind] of [
        ['s', 'student'],
        ['g', 'group'],
        ['l', 'lesson'],
      ]) {
        if (r[field]) check(exists(kind, r[field]), 'مرجع غير موجود • ' + field)
      }
      if (r.t === 'layout') {
        const occupied = Object.values(r.map).filter((x) => x && x !== 'X')
        check(occupied.length === new Set(occupied).size, 'الطالب مكرر في المقاعد')
        check(
          !Object.keys(r.map).some((k) => r.map[k] && +k >= r.cols * r.rows),
          'أفرغ المقاعد خارج الأبعاد الجديدة أولًا',
        )
      }
      if (r.t === 'pass' && r.booked) {
        const lesson = this.get('lesson', r.booked)
        check(
          lesson && !lesson.closed && !lesson.cancel && r.until >= lesson.date && r.uses.length < r.max,
          'التعويض غير متاح',
        )
        this.require('attend', lesson.g, r.s)
        this.checkGuest(r.s, lesson, r.id)
      }
      if (r.t === 'lesson' && p === 'roster') this.require('teach', r.g)
      if (r.t === 'lesson' && r.cancel) this.require('teach', r.g)
      if (r.t === 'attendance') {
        check(
          r.id === r.l + '_' + r.s && Number.isInteger(r.state) && r.state >= 0 && r.state <= 4,
          'بيانات الحضور غير صالحة',
        )
      }
      if (r.t === 'receipt') {
        check(
          r.number > 0 && !numbers.has(r.number) && !this.all('receipt').some((x) => x.number === r.number),
          'رقم إيصال مكرر',
        )
        numbers.add(r.number)
        this.require('pay')
      }
      if (r.t === 'entry') {
        if (r.source && p === 'attend') {
          check(
            added.has('attendance/' + r.source) && r.l && r.s && !r.paid && !r.cash && !r.wallet,
            'تسوية غير مرتبطة بحضور',
          )
        } else if (r.booking && p === 'roster') {
          check(
            added.has('booking/' + r.booking) &&
              r.wallet === this.get('booking', r.booking)?.deposit &&
              !r.cash,
            'عربون غير مطابق',
          )
        } else if (p === 'pay' || p === 'book') this.require('pay', r.g, r.s)
        else this.require('finance', r.g, r.s)
        if (r.s) {
          if (!ledger.has(r.s)) ledger.set(r.s, [])
          ledger.get(r.s).push(r)
        }
      }
    }
    for (let [id, a] of ledger) {
      let profile = this.get('student', id),
        delta = totals(a)
      if (profile?.limit != null && delta.debt > 0 && a.some((x) => x.fee > 0))
        check(this.balance(id).debt + delta.debt <= profile.limit, stops.limit)
      if (delta.wallet < 0) check(this.balance(id).wallet + delta.wallet >= 0, 'رصيد المحفظة لا يكفي')
    }
  }
  commit(p, rows, label, key = uid()) {
    this.require(p)
    if (this.get('log', key)) return false
    this.validateBatch(rows, p)
    const at = new Date().toISOString(),
      by = this.user.id,
      seen = new Set()
    for (const r of rows) {
      this.require(p, r.g, r.s)
      if (this.user.role !== 'مالك') {
        if (r.t === 'group') {
          check(!this.user.branch || this.user.branch === r.branch, 'خارج الفرع')
          this.require(p, r.id)
        }
        if (r.t === 'user')
          check(r.id === this.user.id || (this.get('user', r.id)?.invite && r.invite === null), 'غير مصرح')
        if (r.t === 'settings')
          check(
            p === 'roster' && Object.keys(r).every((k) => k === 'serial' || r[k] === this.cfg[k]),
            'إعدادات المالك فقط',
          )
      }
      check(!seen.has(r.t + r.id), 'عملية مكررة')
      seen.add(r.t + r.id)
      if (['entry', 'receipt', 'log', 'movement'].includes(r.t))
        check(!this.get(r.t, r.id), 'تم التسجيل من قبل')
      if (r.t === 'entry')
        for (const k of ['cash', 'wallet', 'fee', 'cost', 'due', 'settled', 'expense', 'paid', 'units'])
          check(r[k] == null || Number.isSafeInteger(r[k]), 'قيمة غير صالحة')
      if (r.t === 'entry')
        Object.assign(r, {
          date: r.date || this.day(),
          currency: this.cfg.currency,
          box: r.box || this.user.box || 'الرئيسية',
        })
      Object.assign(r, { at, by, op: key })
    }
    const batch = [
      ...rows,
      { t: 'log', id: key, label, at, by, refs: rows.map((r) => [r.t, r.id, r.s || '', r.g || '']) },
    ]
    this.save(batch)
    batch.forEach((r) => this.apply(r))
    return true
  }
  members(g, d = this.day()) {
    return this.all('member', 'g', g).filter((m) => active(m, d))
  }
  capacity(g, d, skip = '') {
    let group = this.get('group', g)
    let held = this.all('booking', 'g', g).filter(
      (b) => b.id !== skip && b.status === 'مؤقت' && b.until >= d,
    ).length
    check(this.members(g, d).length + held < group.capacity, 'اكتمل العدد • راجع الانتظار')
  }
  // Codes brought from an older register may already hold the next numbers.
  nextSerial(serial = this.cfg.serial || 0, taken = new Set()) {
    const used = new Set(this.all('student').map((s) => s.code))
    do serial++
    while (used.has(String(1000 + serial)) || taken.has(String(1000 + serial)))
    return serial
  }
  student(name, g, info = {}, start = this.day(), booking) {
    this.require('roster', g)
    this.capacity(g, start, booking?.id)
    check(name.trim(), 'اكتب الاسم')
    const s = uid(),
      code = String(1000 + this.nextSerial())
    const rows = [
      { ...this.cfg, t: 'settings', id: 'config', serial: +code - 1000 },
      { ...info, t: 'student', id: s, name: name.trim(), code, start, token: uid() },
      { t: 'member', id: uid(), g, s, start },
    ]
    if (booking) {
      check(booking.status === 'مؤقت' && booking.until >= start, 'راجع صلاحية الحجز')
      rows.push({ ...booking, status: 'مؤكد', s })
      if (booking.deposit)
        rows.push({
          t: 'entry',
          id: booking.id + '-link',
          s,
          g,
          wallet: booking.deposit,
          booking: booking.id,
          label: 'تحويل العربون للمحفظة',
        })
    }
    this.commit('roster', rows, 'تسجيل ' + code)
    return s
  }
  visible(s) {
    if (this.user.role === 'مالك') return true
    return (
      allowed(this.user, 'read', null, s) &&
      this.all('member', 's', s).some((m) => allowed(this.user, 'read', this.get('group', m.g), s))
    )
  }
  search(q, list) {
    const text = norm(q)
    let narrow
    for (const term of grams(text)) {
      const hits = this.searchIndex.get(term)
      if (!hits) return []
      if (!narrow || hits.size < narrow.size) narrow = hits
    }
    const source =
      list || (narrow ? Array.from(narrow, (id) => this.get('student', id)) : this.all('student'))
    return source.filter(
      (s) =>
        s &&
        !s.trash &&
        (!narrow || narrow.has(s.id)) &&
        this.visible(s.id) &&
        this.studentTerms.get(s.id)?.includes(text),
    )
  }
  schedule(x, extra = [], skip = []) {
    let members = new Set(this.members(x.g, x.date).map((m) => m.s))
    for (let y of [...this.all('lesson'), ...extra]) {
      if (y.id === x.id || y.cancel || skip.includes(y.id)) continue
      let delta = ((Date.parse(y.date) - Date.parse(x.date)) / 86400000) * 1440 + mins(y.time) - mins(x.time)
      let gap = delta >= 0 ? delta - x.duration : -delta - y.duration
      let travel = x.branch !== y.branch ? Math.max(x.travel || 0, y.travel || 0) : 0
      if (gap >= travel) continue
      const other = '«' + (this.get('group', y.g)?.name || '') + '» ' + y.date + ' ' + y.time
      check(
        !(gap < 0 && x.branch === y.branch && x.room && x.room === y.room),
        'القاعة محجوزة لمجموعة ' + other,
      )
      check(x.teacher !== y.teacher && x.g !== y.g, 'الميعاد متعارض مع حصة ' + other)
      check(!this.members(y.g, y.date).some((m) => members.has(m.s)), 'فيه طالب مشترك مع حصة ' + other)
    }
    return x
  }
  lesson(g, date = this.day(), time = clock(this.cfg.tz), more = {}) {
    let a = this.get('group', g)
    return {
      t: 'lesson',
      id: uid(),
      g,
      date,
      time,
      tz: this.cfg.tz,
      teacher: a.teacher || this.cfg.name,
      branch: a.branch,
      room: a.room,
      travel: a.travel,
      duration: a.duration,
      terms: { ...a },
      ...more,
    }
  }
  // Open-ended weekly appointments always keep the coming weeks on the calendar.
  // A slot that clashes with another booking is kept as a cancelled lesson, never dropped silently.
  continueWeekly(keep = 14, ahead = 28) {
    if (this.user.role !== 'مالك') return []
    const now = this.day(),
      latest = new Map(),
      added = []
    for (const x of this.all('lesson')) {
      if (!x.series || !x.slot) continue
      const last = latest.get(x.series)
      if (!last || x.slot.date > last.slot.date) latest.set(x.series, x)
    }
    for (const last of latest.values()) {
      const group = this.get('group', last.g)
      if (!last.repeat || !group || group.archived || last.slot.date >= addDays(now, keep)) continue
      const rows = [],
        time = last.slot.time
      for (let date = addDays(last.slot.date, 7); date <= addDays(now, ahead); date = addDays(date, 7)) {
        if (date < now) continue
        const next = this.lesson(last.g, date, time, {
          series: last.series,
          repeat: true,
          slot: { date, time },
        })
        try {
          rows.push(this.schedule(next, rows))
        } catch (err) {
          rows.push({ ...next, cancel: true, cancelReason: err.message, clash: true })
        }
      }
      if (rows.length) {
        const key = 'weekly-' + last.series + '-' + last.slot.date
        if (this.commit('teach', rows, 'استكمال الجدول الأسبوعي', key)) added.push(...rows)
      }
    }
    return added
  }
  balance(s, g) {
    check(this.visible(s), 'طالب خارج النطاق')
    return totals(this.all('entry', 's', s).filter((x) => this.inScope(x) && (!g || x.g === g)))
  }
  subscribe(s, g, start, end, details = {}) {
    this.require('finance', g, s)
    const plan = this.get('group', g),
      student = this.get('student', s)
    check(start <= end, 'تاريخ النهاية قبل البداية')
    const family = plan.plan === 'عائلي'
    const ids = family ? [...new Set([s, ...(details.siblings || [])])] : [s]
    if (family) check(ids.length > 1 && student.family, 'اختر فردين على الأقل بنفس رمز الأسرة')
    check(!details.auto || this.user.role === 'مالك', 'التجديد التلقائي للمالك')
    const total = quote(plan, student, start),
      parts = shares(total, ids.length),
      batch = [],
      familyId = family ? uid() : null
    ids.forEach((studentId, i) => {
      const person = this.get('student', studentId)
      check(person && (!family || person.family === student.family), 'رمز الأسرة غير مطابق')
      check(
        this.all('member', 's', studentId).some((m) => m.g === g && active(m, start)),
        'راجع تاريخ العضوية • ' + person.name,
      )
      check(
        !this.all('sub', 's', studentId).some((x) => x.g === g && x.start <= end && x.end >= start),
        'يوجد اشتراك متداخل • ' + person.name,
      )
      const id = uid(),
        units = plan.plan === 'باقة' ? plan.count : 0
      const base = { s: studentId, g }
      batch.push(
        { ...details, t: 'sub', id, ...base, start, end, familyId, share: parts[i], plan: { ...plan } },
        { t: 'entry', id, ...base, fee: parts[i], units, sub: id, label: 'اشتراك ' + plan.plan, terms: plan },
      )
    })
    this.commit('finance', batch, 'اشتراك')
  }
  installments(s, g, fee, due, count, interval, label) {
    this.require('finance', g, s)
    check(fee >= count, 'قيمة القسط أقل من أصغر وحدة')
    const series = uid()
    let rows = installmentSchedule(fee, due, count, interval).map(({ date, amount }, i) => ({
      t: 'installment',
      id: uid(),
      g,
      s,
      amount,
      date,
      series,
      label: label + ' • ' + (i + 1) + ' / ' + count,
    }))
    this.commit('finance', rows, 'جدولة أقساط', series)
  }
  postDue(date = this.day()) {
    this.require('finance')
    const rows = this.all('installment').filter(
      (x) =>
        !x.cancel &&
        x.date <= date &&
        !this.get('entry', x.id) &&
        allowed(this.user, 'finance', this.get('group', x.g), x.s) &&
        this.inScope(x),
    )
    for (const x of rows) {
      try {
        this.commit(
          'finance',
          [
            {
              t: 'entry',
              id: x.id,
              series: x.series,
              fee: x.amount,
              s: x.s,
              g: x.g,
              label: x.label,
              date: x.date,
            },
          ],
          'استحقاق قسط',
          'due-' + x.id,
        )
      } catch (err) {
        if (err.message !== stops.limit) throw err
      }
    }
  }
  usedUp(sub) {
    return (
      sub?.plan.plan === 'باقة' &&
      !sub.transferredTo &&
      !this.get('log', 'renew-' + sub.id) &&
      this.remaining(sub) <= 0
    )
  }
  // Where a manual renewal starts when no other date is chosen.
  renewalStart(sub) {
    const now = this.day(),
      next = addDays(sub.end, 1)
    if (now <= sub.end && !this.usedUp(sub)) return next
    const last = this.all('attendance', 's', sub.s)
      .filter((x) => x.g === sub.g && (x.units || x.fee) && x.date >= sub.start)
      .reduce((d, x) => (x.date > d ? x.date : d), '')
    if (now <= sub.end) return last < now ? now : addDays(last, 1)
    // A pupil who comes back after a long break should not pay for the weeks of absence.
    return now <= addDays(sub.end, 7) ? next : now
  }
  // `from` moves a manual renewal later; `terms` replaces the old price and count of the same plan.
  renew(id, automatic = false, from = '', terms) {
    const sub = this.get('sub', id)
    this.require('finance', sub.g, sub.s)
    check(!sub.transferredTo, 'نُقلت حقوق الباقة إلى مجموعة أخرى')
    if (this.get('log', 'renew-' + id) || (sub.familyId && this.get('log', 'family-' + sub.familyId)))
      return false
    if (sub.familyId) {
      const family = this.all('sub').filter((x) => x.familyId === sub.familyId && x.start === sub.start)
      const start = addDays(sub.end, 1),
        end = addDays(start, (Date.parse(sub.end) - Date.parse(sub.start)) / 86400000)
      check(
        !automatic ||
          (start <= this.day() && family.every((x) => x.auto && (!x.freeze || x.freeze < this.day()))),
        'راجع تجميد الأسرة',
      )
      const familyId = uid()
      let rows = []
      for (const old of family) {
        const s = old.s,
          g = old.g,
          next = uid()
        check(
          this.members(g, start).some((m) => m.s === s) &&
            !this.all('sub', 's', s).some((x) => x.g === g && x.start >= start),
          'راجع عضويات واشتراكات الأسرة',
        )
        rows.push(
          { ...old, id: next, familyId, start, end, due: start, previous: old.id, freeze: null },
          { t: 'entry', id: next, s, g, sub: next, fee: old.share, terms: old.plan, label: 'تجديد عائلي' },
        )
      }
      return this.commit('finance', rows, 'تجديد الأسرة', 'family-' + sub.familyId)
    }
    const plan = terms ? { ...terms } : sub.plan
    check(plan.plan === sub.plan.plan, 'نظام المجموعة اتغيّر، سجّل اشتراك جديد')
    let start = addDays(sub.end, 1)
    // A package that ran out early restarts right after its last counted lesson.
    const wanted = from || this.day(),
      early = !automatic && wanted <= sub.end && this.usedUp(sub)
    if (early) {
      const last = this.all('attendance', 's', sub.s)
        .filter((x) => x.subscription === id && x.units)
        .reduce((latest, x) => (x.date > latest ? x.date : latest), sub.start)
      start = last < wanted ? wanted : addDays(last, 1)
    } else if (!automatic && from > start) start = from
    check(!automatic || (sub.auto && start <= this.day()), 'لم يحن الموعد')
    check(
      this.members(sub.g, start).some((m) => m.s === sub.s),
      'انتهت العضوية',
    )
    check(!this.all('sub', 's', sub.s).some((x) => x.g === sub.g && x.start >= start), 'يوجد اشتراك أحدث')
    const days = (Date.parse(sub.end) - Date.parse(sub.start)) / 86400000
    const end =
      sub.plan.plan === 'شهري'
        ? new Date(Date.UTC(+start.slice(0, 4), +start.slice(5, 7), 0)).toISOString().slice(0, 10)
        : addDays(start, days)
    const fee = quote(plan, this.get('student', sub.s), start),
      next = uid()
    const carried = sub.carry ? Math.max(0, this.remaining(sub)) : 0
    const units = plan.plan === 'باقة' ? plan.count : 0
    const shared = { s: sub.s, g: sub.g }
    const rows = [
      {
        ...sub,
        id: next,
        previous: id,
        start,
        end,
        due: start,
        freeze: null,
        plannedEnd: undefined,
        plan,
        share: fee,
      },
      {
        ...shared,
        t: 'entry',
        id: next,
        sub: next,
        fee,
        units: units + carried,
        label: 'تجديد ' + plan.plan,
        terms: plan,
      },
    ]
    if (carried)
      rows.push({
        ...shared,
        t: 'entry',
        id: uid(),
        sub: id,
        units: -carried,
        label: 'ترحيل المتبقي',
        target: next,
      })
    if (early) rows.push({ ...sub, end: addDays(start, -1), plannedEnd: sub.end })
    return this.commit('finance', rows, 'تجديد', 'renew-' + id)
  }
  remaining(sub) {
    return sum(
      this.all('entry', 's', sub.s).filter((e) => e.sub === sub.id),
      'units',
    )
  }
  unitAccount(sub) {
    if (sub?.plan.plan !== 'باقة') return sub
    const seen = new Set()
    while (sub.transferredTo || (sub.carry && this.get('log', 'renew-' + sub.id))) {
      check(!seen.has(sub.id), 'ترحيل دائري')
      seen.add(sub.id)
      const next = sub.transferredTo
        ? this.get('sub', sub.transferredTo)
        : this.all('sub', 's', sub.s).find((x) => x.previous === sub.id)
      check(next && next.s === sub.s && next.plan.plan === 'باقة', 'تحقق من الاشتراك المرحّل')
      sub = next
    }
    return sub
  }
  transferable(s, g, date) {
    this.require('owner')
    return this.all('sub', 's', s).filter(
      (x) =>
        x.g === g &&
        x.plan.plan === 'باقة' &&
        !x.transferredTo &&
        x.start <= date &&
        x.end >= date &&
        !this.get('log', 'renew-' + x.id) &&
        this.remaining(x) > 0,
    )
  }
  transferPackage(sub, dest, date, year) {
    this.require('owner')
    const { s, g } = sub
    const plan = this.get('group', dest)
    check(dest !== g && plan?.plan === 'باقة', 'اختر مجموعة جديدة بخطة باقة لترحيل الحصص')
    check(this.transferable(s, g, date).includes(sub), 'الباقة غير متاحة للترحيل')
    check(
      !this.all('sub', 's', s).some((x) => x.g === dest && x.start <= sub.end && x.end >= date),
      'يوجد اشتراك متداخل بالمجموعة الجديدة',
    )
    check(
      !this.all('attendance', 's', s).some(
        (x) => x.g === g && x.date >= date && x.state && !this.get('lesson', x.l).cancel,
      ),
      'يوجد حضور بعد تاريخ الترحيل، راجع التاريخ',
    )
    const id = uid(),
      units = this.remaining(sub)
    const shared = { t: 'entry', year, s, label: 'نقل حصص العام السابق' }
    return [
      { ...sub, transferredTo: id, transferredOn: date, auto: false },
      {
        t: 'sub',
        id,
        s,
        g: dest,
        start: date,
        end: sub.end,
        due: date,
        plan: { ...plan },
        share: 0,
        auto: false,
        carry: sub.carry,
        freeze: sub.freeze,
        previous: sub.id,
        year,
      },
      { ...shared, id: uid(), g, sub: sub.id, units: -units, target: id },
      { ...shared, id: uid(), g: dest, sub: id, units, sourceSub: sub.id },
    ]
  }
  compareYears(year) {
    this.require('owner')
    const cutoff = year.date
    const shift = (delta) => {
      const y = Number(cutoff.slice(0, 4)) + delta
      const first = y + cutoff.slice(4, 8) + '01'
      return (
        first.slice(0, 8) +
        (cutoff.slice(8) < monthEnd(first).slice(8) ? cutoff.slice(8) : monthEnd(first).slice(8))
      )
    }
    const ids = new Set(year.selected)
    const period = (g, start, end) => {
      const matches = (x) => ids.has(x.s) && x.date >= start && x.date < end
      const attendance = this.all('attendance', 'g', g).filter(
        (x) => matches(x) && x.state && !this.get('lesson', x.l).cancel,
      )
      const scores = this.all('result', 'g', g).filter(
        (x) => matches(x) && x.status === 'مرصود' && x.max > 0 && this.get('exam', x.exam)?.published,
      )
      return {
        start,
        end: addDays(end, -1),
        count: attendance.length,
        present: attendance.filter((x) => attending(x.state)).length,
        exams: scores.length,
        avg: scores.length
          ? Math.round((scores.reduce((a, x) => a + x.total / x.max, 0) * 100) / scores.length)
          : null,
        amounts: totals(this.all('entry', 'g', g).filter(matches)),
      }
    }
    return [period(year.g, shift(-1), cutoff), period(year.dest, cutoff, shift(1))]
  }
  // The subscription that covers a date, or an expired one still inside its grace days.
  subscription(s, g, date = this.day()) {
    const subs = this.all('sub', 's', s).filter((x) => x.g === g)
    return (
      subs.find((x) => x.start <= date && x.end >= date) ||
      subs.find(
        (x) =>
          x.end < date && x.grace && addDays(x.end, x.grace) >= date && !this.get('log', 'renew-' + x.id),
      )
    )
  }
  // Prepares and validates attendance rows without saving them.
  marking(l, changes, cancel = false, reason = '') {
    const lesson = this.get('lesson', l),
      { g, date, terms: a } = lesson
    this.require('attend', g)
    check(!lesson.closed && !lesson.cancel, 'الحصة مغلقة')
    if (cancel) {
      this.require('teach', g)
      changes = this.all('attendance', 'l', l)
    }
    check(new Set(changes.map((x) => x.s)).size === changes.length, 'الطالب مكرر في الحصة')
    const members = new Set(this.members(g, date).map((m) => m.s)),
      rows = []
    for (let { s, state, out, makeup, trial, free } of changes) {
      const id = l + '_' + s,
        old = this.get('attendance', id),
        student = this.get('student', s)
      makeup = makeup || old?.makeup
      trial = trial || old?.trial
      free = !!(free ?? old?.free)
      check(student && (members.has(s) || makeup || trial || old), 'الطالب خارج المجموعة')
      if (old?.state === state && free === !!old?.free && !out && !cancel) continue
      if (!cancel && (trial || makeup) && attending(state) && !attending(old?.state))
        this.checkGuest(s, lesson, makeup)
      // Times are real only while the lesson is taking place, not when an old one is recorded later.
      const live = date === this.day(),
        when = live ? new Date().toISOString() : null,
        inside = attending(state),
        was = attending(old?.state)
      const pinned = old?.subscription ? this.get('sub', old.subscription) : null
      // An uncharged mark follows the new package when the old one was renewed early.
      const moved = pinned?.plannedEnd && pinned.end < date && !old.units && !old.fee
      const sub = pinned && !moved ? pinned : this.subscription(s, g, date)
      const policy = (moved ? null : old?.policy) || sub?.plan || a
      const account = this.unitAccount(sub)
      if (account && account.g !== g) {
        this.require('attend', account.g, s)
        check(!sub.transferredOn || date < sub.transferredOn || cancel, 'الحصص نُقلت للمجموعة الجديدة')
      }
      const rate = (moved ? null : old?.rate) ?? quote(policy, student, date, lesson.duration)
      let charge =
        !(policy.plan === 'شهري' && !sub) && !cancel && !trial && !free && !!policy.bill?.includes(state)
      if (makeup) {
        let pass = this.get('pass', makeup)
        check(pass?.s === s && (cancel || !pass.booked || pass.booked === l), 'تعويض غير صالح')
        let uses = (pass.uses || []).filter((i) => i !== l)
        if (inside && !cancel) {
          check(pass.until >= date && uses.length < pass.max, 'انتهى حق التعويض')
          uses.push(l)
        }
        rows.push({ ...pass, uses, booked: pass.booked === l ? '' : pass.booked })
        if (!pass.paid) charge = false
      }
      let fee = 0,
        units = 0
      if (charge) {
        if (sub) {
          check(!sub.freeze || date > sub.freeze, stops.frozen)
          if (policy.plan === 'باقة') {
            if (account.id !== sub.id && !old?.units) {
              const original =
                this.get('entry', sub.id)?.units ??
                this.all('entry', 's', s).find((x) => x.sub === sub.id && x.sourceSub)?.units
              const used = this.all('attendance', 's', s).filter((r) => r.subscription === sub.id)
              check(original + sum(used, 'units') > 0, stops.cycle)
            }
            check(this.remaining(account) - (old?.units || 0) > 0, stops.used)
            units = -1
          }
        } else {
          check(!plans.slice(2, 7).concat(['كورس مكثف', 'عائلي']).includes(policy.plan), stops.none)
          fee = rate
        }
      }
      if (cancel && policy.retainOnCancel && !makeup) {
        fee = old.fee || 0
        units = old.units || 0
      }
      let delta = fee - (old?.fee || 0),
        diff = units - (old?.units || 0)
      if (delta > 0 && student.limit != null)
        check(this.balance(s).debt + delta <= student.limit, stops.limit)
      if (delta || diff)
        rows.push({
          t: 'entry',
          id: uid(),
          s,
          l,
          g: account?.g || g,
          sub: account?.id,
          reason: cancel ? reason : undefined,
          fee: delta,
          units: diff,
          label: cancel ? 'إلغاء حصة' : old ? 'تسوية حضور' : 'حصة',
          terms: policy,
          source: id,
        })
      rows.push({
        t: 'attendance',
        id,
        s,
        g,
        l,
        date,
        state,
        policy,
        rate,
        subscription: sub?.id,
        units,
        fee,
        trial,
        free: free || undefined,
        makeup,
        enter: inside ? (was ? old.enter : when) : null,
        exit: inside ? (out ? old.exit || when : old?.exit) : null,
        late:
          state === 2
            ? old?.state === 2
              ? old.late
              : live
                ? Math.max(0, mins(clock(lesson.tz)) - mins(lesson.time))
                : 0
            : 0,
      })
    }
    if (cancel) {
      for (let pass of this.all('pass').filter(
        (x) => x.booked === l && !rows.some((y) => y.t === 'pass' && x.id === y.id),
      ))
        rows.push({ ...pass, booked: '' })
      rows.push({ ...lesson, cancel: true, cancelReason: reason })
    }
    return rows
  }
  mark(l, changes, cancel = false, reason = '') {
    const rows = this.marking(l, changes, cancel, reason)
    if (rows.length) this.commit('attend', rows, cancel ? 'إلغاء وتسوية' : 'الحضور')
  }
  openCharges(s) {
    this.require('pay', null, s)
    check(this.visible(s), 'طالب خارج النطاق')
    const ledger = this.all('entry', 's', s).filter((x) => this.inScope(x))
    const charges = new Map(),
      linked = new Map(),
      monthly = new Map()
    let unassigned = 0
    for (const row of ledger) {
      if (row.item) {
        const order = this.get('order', row.item)
        if (row.fee > 0 && order && !order.returned && order.price > order.paid) {
          charges.set(row.id, { ...row, left: order.price - order.paid })
        }
        continue
      }
      if (row.fee > 0) charges.set(row.id, { ...row, left: row.fee })
      // A correction belongs to whatever the corrected row belonged to.
      const origin = this.get('entry', row.reverse) || row,
        source = origin.appliedTo || (origin.fee > 0 && origin !== row ? origin.id : ''),
        amount = (row.paid || 0) - Math.min(0, row.fee || 0)
      if (!amount) continue
      if (source) linked.set(source, (linked.get(source) || 0) + amount)
      else if (origin.billMonth) {
        const key = origin.billMonth + origin.g
        monthly.set(key, (monthly.get(key) || 0) + amount)
      } else unassigned += amount
    }
    const take = (charge, held) => {
      const part = Math.max(0, Math.min(charge.left, held))
      charge.left -= part
      return held - part
    }
    // Money paid for one month clears that month first.
    for (const charge of charges.values()) {
      if (charge.item) continue
      charge.left -= linked.get(charge.id) || 0
      if (charge.left < 0) {
        unassigned -= charge.left
        charge.left = 0
      }
      const key = this.billedMonth(charge) + charge.g
      if (monthly.get(key) > 0) monthly.set(key, take(charge, monthly.get(key)))
    }
    for (const held of monthly.values()) unassigned += held
    for (const charge of charges.values()) if (!charge.item) unassigned = take(charge, unassigned)
    return [...charges.values()].filter((r) => r.left > 0)
  }
  // The day a ledger row belongs to: its own month, its subscription, its lesson, or its date.
  billedOn(row) {
    const source = this.get('entry', row.reverse) || row,
      x = this.get('entry', source.appliedTo) || source
    if (x.billMonth) return x.billMonth + '-01'
    return this.get('sub', x.sub)?.start || this.get('lesson', x.l)?.date || x.date || ''
  }
  billedMonth(row) {
    return this.billedOn(row).slice(0, 7)
  }
  // Monthly fees that were taught, or are being taught now, but never entered the ledger: student → months.
  unbilled(g, date = this.day(), back = 6) {
    const group = this.get('group', g),
      out = new Map()
    if (group?.plan !== 'شهري' || group.archived) return out
    const planned = new Set(),
      held = new Set(),
      fees = new Map()
    for (const x of this.all('lesson', 'g', g)) {
      if (x.cancel) continue
      planned.add(x.date.slice(0, 7))
      if (x.started || x.closed || this.all('attendance', 'l', x.id).some((a) => a.state))
        held.add(x.date.slice(0, 7))
    }
    for (const x of this.all('entry', 'g', g)) {
      if (!x.s || !x.fee || x.item || x.booking) continue
      const key = this.billedMonth(x) + x.s
      fees.set(key, (fees.get(key) || 0) + x.fee)
    }
    const members = this.all('member', 'g', g).filter((m) => m.start !== m.end)
    let start = date.slice(0, 8) + '01'
    for (let i = 0; i <= back; i++) {
      const month = start.slice(0, 7),
        end = monthEnd(start)
      if (i ? held.has(month) : !planned.size || planned.has(month))
        for (const m of members) {
          if (m.start > end || (m.end && m.end <= start) || fees.get(month + m.s)) continue
          const student = this.get('student', m.s)
          if (!student || student.trash) continue
          if (this.all('sub', 's', m.s).some((x) => x.g === g && x.start <= end && x.end >= start)) continue
          const from = m.start > start ? m.start : start,
            fee = quote(group, student, from),
            rows = out.get(m.s) || []
          if (!fee || rows.some((x) => x.month === month)) continue
          rows.unshift({ g, month, from, end, date: from, fee })
          out.set(m.s, rows)
        }
      start = addDays(start, -1).slice(0, 8) + '01'
    }
    return out
  }
  // Everything a student still owes, oldest first. `unbilled` rows are not in the ledger yet.
  owed(s, date = this.day()) {
    const rows = this.openCharges(s).map((x) => ({
      charge: x.id,
      g: x.g,
      item: x.item,
      label: x.label,
      month: x.sub && this.get('sub', x.sub)?.plan.plan === 'شهري' ? this.billedMonth(x) : '',
      date: this.billedOn(x),
      left: x.left,
    }))
    let credit = Math.max(0, -this.balance(s).debt)
    for (const g of new Set(this.all('member', 's', s).map((m) => m.g))) {
      if (!allowed(this.user, 'read', this.get('group', g), s)) continue
      for (const x of this.unbilled(g, date).get(s) || []) {
        const used = Math.min(credit, x.fee)
        credit -= used
        if (x.fee > used) rows.push({ ...x, label: 'اشتراك شهري', left: x.fee - used, unbilled: true })
      }
    }
    return rows.sort((x, y) => x.date.localeCompare(y.date))
  }
  // A small copy with only the records that one student's payment can touch.
  draft(s, l, batch) {
    const rows = ['settings', 'group', 'receipt'].flatMap((t) => this.all(t)),
      own = ['member', 'sub', 'entry', 'order', 'attendance'].flatMap((t) => this.all(t, 's', s)),
      lessons = new Set([l, ...own.map((x) => x.l)])
    for (const id of lessons) if (this.get('lesson', id)) rows.push(this.get('lesson', id))
    // The debt limit is judged on the whole payment, not on the fee alone before it is paid.
    rows.push({ ...this.get('student', s), limit: null }, ...own)
    const copy = new Book(rows, (added) => batch.push(...added.filter((x) => x.t !== 'log')))
    copy.user = this.user
    return copy
  }
  // Prepares what one student pays: the oldest dues first, or one month of one group when `month` is set.
  // Taught months that the money reaches are billed, and whatever is left stays as credit.
  settlingOne({ s, value = 0, discount = 0, bill }, options, key) {
    const { method = 'نقد', ref = '', date, box, l, g, month = '', type = 'سداد' } = options
    this.require('pay', null, s)
    check(
      Number.isSafeInteger(value) && value >= 0 && Number.isSafeInteger(discount) && discount >= 0,
      'أدخل مبلغًا موجبًا',
    )
    check(value || discount || bill, 'اكتب المبلغ')
    check(['سداد', 'محفظة'].includes(type), 'بند غير معروف')
    const rows = [],
      copy = this.draft(s, l, rows),
      months = [],
      items = []
    const activate = (x) => {
      copy.subscribe(s, x.g, x.from, x.end, { due: x.from })
      months.push(x)
    }
    if (bill) activate(bill)
    else if (!month) {
      let reach = value + discount
      for (const due of this.owed(s)) {
        if (reach <= 0) break
        if (due.unbilled) {
          if (!allowed(this.user, 'finance', this.get('group', due.g), s)) continue
          activate(due)
        }
        reach -= due.left
      }
    }
    const open = () =>
      copy
        .openCharges(s)
        .filter((x) => !month || (x.g === g && !x.item && copy.billedMonth(x) === month))
        .sort((x, y) => copy.billedOn(x).localeCompare(copy.billedOn(y)))
    const tag = month ? { billMonth: month } : {}
    if (discount) {
      const cuts = []
      let left = discount
      const cut = (part, x) => {
        cuts.push({
          t: 'entry',
          id: uid(),
          s,
          g: x?.g || g,
          fee: -part,
          appliedTo: x?.id,
          label: 'خصم',
          ...tag,
        })
        left -= part
      }
      for (const x of open()) if (left > 0 && !x.item) cut(Math.min(left, x.left), x)
      if (left > 0) cut(left)
      copy.commit('finance', cuts, 'خصم')
    }
    let left = value
    for (const x of open()) {
      const part = Math.min(left, x.left)
      if (part <= 0) break
      // A copy of a printed book is settled in full or not at all.
      if (x.item && (part < x.left || !allowed(this.user, 'finance', this.get('group', x.g), s))) continue
      items.push({ s, g: x.g, value: part, type, appliedTo: x.id, box, date, l })
      left -= part
    }
    if (left > 0) {
      check(type === 'سداد', 'راجع الرصيد والمستحق')
      const home = this.all('member', 's', s).filter((m) => active(m, this.day()))[0]?.g
      items.push({ s, g: g || home, value: left, type, box, date, l })
    }
    if (items.length) copy.payment(items, method, ref, key)
    for (const x of rows) {
      if (x.t !== 'entry' || !x.receipt) continue
      Object.assign(x, tag)
      const sub = copy.get('sub', copy.get('entry', x.appliedTo)?.sub)
      if (sub?.plan.plan === 'شهري')
        x.detail = 'اشتراك شهر ' + +sub.start.slice(5, 7) + '/' + sub.start.slice(0, 4)
      else if (!x.appliedTo && x.label === 'سداد') x.detail = 'رصيد زيادة'
    }
    return {
      rows,
      months,
      credit: Math.max(0, left),
      debt: copy.balance(s).debt,
      right: months.length || discount || rows.some((x) => x.t === 'order') ? 'finance' : 'pay',
    }
  }
  // One receipt for one student, or for siblings who pay together. Nothing is saved here.
  settling(parts, options = {}, key = uid()) {
    check(parts.length && new Set(parts.map((x) => x.s)).size === parts.length, 'أدخل التوزيع')
    const plans = parts.map((x) => this.settlingOne(x, options, key)),
      all = plans.flatMap((x) => x.rows),
      items = all.filter((x) => x.t === 'entry' && x.receipt),
      receipt = all.find((x) => x.t === 'receipt'),
      rows = all.filter((x) => x.t !== 'receipt')
    if (receipt) rows.push({ ...receipt, items })
    return {
      rows,
      items,
      months: plans.flatMap((x) => x.months),
      credit: sum(plans, 'credit'),
      debt: sum(plans, 'debt'),
      right: plans.some((x) => x.right === 'finance') ? 'finance' : 'pay',
    }
  }
  settle(parts, options = {}, key = uid()) {
    if (this.get('log', key)) return
    const { rows, right } = this.settling(parts, options, key)
    this.commit(right, rows, 'تحصيل', key)
    return key
  }
  refundable(original) {
    if (original?.item || !original?.receipt || original.label !== 'سداد' || !(original.cash > 0)) return 0
    const reversed = this.all('entry', 's', original.s).filter((x) => x.reverse === original.id)
    return original.cash + sum(reversed, 'cash')
  }
  payment(items, method, ref = '', key = uid(), extra = [], label = 'تحصيل', p = 'pay') {
    if (this.get('log', key)) return
    check(
      items.every((item) => this.get('student', item.s)),
      'طالب غير صالح',
    )
    const rows = [],
      orders = [],
      applied = new Set(),
      seen = new Map()
    for (const item of items) {
      check(this.visible(item.s), 'غير مصرح بالتحصيل للطالب')
      const { s, g, l, value: v, type = 'سداد' } = item,
        b = seen.get(s) || this.balance(s)
      check(Number.isSafeInteger(v) && v > 0, 'أدخل مبلغًا موجبًا')
      const r = {
        t: 'entry',
        id: uid(),
        receipt: key,
        label: type,
        s,
        g,
        l,
        method,
        ref,
        item: item.item,
        box: item.box,
      }
      if (item.date) {
        check(/^\d{4}-\d\d-\d\d$/.test(item.date) && item.date <= this.day(), 'راجع تاريخ الدفع')
        r.date = item.date
      }
      if (item.appliedTo) {
        check(['سداد', 'محفظة'].includes(type) && !applied.has(item.appliedTo), 'توزيع غير صحيح')
        const charge = this.openCharges(s).find((x) => x.id === item.appliedTo)
        check(charge && charge.left >= v && charge.g === g, 'راجع قيمة البند والمبلغ المتبقي')
        applied.add(charge.id)
        r.appliedTo = charge.id
        r.detail = charge.label
        if (charge.item) {
          const order = this.get('order', charge.item)
          this.require('finance', g, s)
          check(v === charge.left, 'سدّد المتبقي على النسخة بالكامل')
          r.item = charge.item
          orders.push({ ...order, paid: order.price, status: 'مكتمل', walletPaid: type === 'محفظة' })
        }
      }
      if (type === 'إيداع') {
        r.cash = v
        r.wallet = v
      } else if (type === 'استرداد محفظة') {
        this.require('refund', g, s)
        check(b.wallet >= v, 'الرصيد غير كافٍ')
        r.wallet = -v
        r.cash = -v
      } else if (type === 'رد سداد') {
        this.require('refund', g, s)
        const source = this.get('entry', item.reverse)
        check(source && source.s === s && source.g === g && item.reason?.trim(), 'حدد إيصال السداد والسبب')
        this.require('refund', source.g, s)
        check(
          this.refundable(source) +
            sum(
              rows.filter((x) => x.reverse === source.id),
              'cash',
            ) >=
            v && b.paid >= v,
          'أكبر من المدفوع المتاح',
        )
        r.reverse = source.id
        r.reason = item.reason
        r.paid = -v
        r.cash = -v
      } else if (type === 'محفظة') {
        check(b.wallet >= v && b.debt >= v, 'راجع الرصيد والمستحق')
        r.paid = v
        r.wallet = -v
      } else if (type === 'إعفاء') {
        this.require('finance', g, s)
        check(b.debt >= v, 'أكبر من الدين')
        r.fee = -v
      } else {
        check(type === 'سداد', 'بند غير معروف')
        r.cash = v
        r.paid = v
      }
      const after = totals([b, r])
      seen.set(s, after)
      rows.push({ ...r, after: after.debt })
    }
    check(rows.length, 'أدخل التوزيع')
    if (rows.every((r) => r.label === 'محفظة')) method = 'من رصيد الدفتر'
    if (rows.every((r) => r.label === 'إعفاء')) method = 'دون تحصيل'
    this.commit(
      p,
      [
        ...extra,
        ...orders,
        ...rows,
        {
          t: 'receipt',
          id: key,
          number: this.all('receipt').length + 1,
          method,
          ref,
          label,
          items: rows,
          date: rows[0].date,
        },
      ],
      label,
      key,
    )
    return key
  }
}
export function inventory(b, id) {
  let product = b.get('product', id),
    moves = b.all('movement').filter((x) => x.product === id)
  return product.initial + sum(moves, 'qty')
}
export function fulfill(b, order, action) {
  let { id, s, g, l, product } = order,
    p = b.get('product', product)
  check(p, 'اختر صنفًا')
  const stored = b.get('order', id)
  check(
    !stored || stored === order || (stored.op === order.op && stored.product === product && stored.s === s),
    'راجع حالة النسخة الحالية',
  )
  let rows = [],
    o = { ...order, t: 'order' }
  const entry = (label, delta) => rows.push({ t: 'entry', id: uid(), s, g, l, item: id, label, ...delta })
  const move = (qty) => {
    check(inventory(b, product) + qty >= 0, 'المخزون لا يكفي')
    rows.push({ t: 'movement', id: uid(), product, qty, order: id, label: action })
  }
  check(!order.returned, 'تم الرد')
  if (action === 'رد') {
    b.require('refund', g, s)
    check(order.sold, 'لم يتم البيع')
    if (order.delivered) move(1)
    entry('مرتجع ' + p.name, {
      cost: order.delivered ? -p.cost : 0,
      fee: -order.price,
      cash: order.walletPaid ? 0 : -order.paid,
      wallet: order.walletPaid ? order.paid : 0,
      paid: -order.paid,
    })
    o.returned = true
  } else {
    const deliver = ['تسليم آجل', 'تسليم ودفع', 'مجاني', 'تسليم', 'تسليم من المحفظة'].includes(action),
      fromWallet = ['تسليم من المحفظة', 'من المحفظة'].includes(action),
      pay = fromWallet || ['تسليم ودفع', 'دفع'].includes(action)
    if (deliver) {
      check(!order.delivered, 'سبق التسليم')
      move(-1)
      o.delivered = true
    }
    if (pay) check(!order.paid, 'سبق السداد')
    if (deliver || pay) {
      o.price = order.price ?? (action === 'مجاني' ? 0 : p.price)
      if (fromWallet) {
        check(b.balance(s).wallet >= o.price, 'الرصيد غير كافٍ')
        o.walletPaid = true
      }
      o.sold = true
      o.paid = pay ? o.price : order.paid || 0
      entry(p.name + ' • ' + action, {
        fee: order.sold ? 0 : o.price,
        cost: deliver ? p.cost : 0,
        cash: pay && !fromWallet ? o.price : 0,
        wallet: fromWallet ? -o.price : 0,
        paid: pay ? o.price : 0,
      })
    }
  }
  o.status = o.returned
    ? 'مرتجع'
    : !o.sold
      ? 'حجز'
      : !o.delivered
        ? 'مدفوع بانتظار التسليم'
        : !o.price
          ? 'مجاني'
          : o.paid
            ? 'مكتمل'
            : 'استلم ولم يدفع'
  const transaction = rows.find((x) => x.t === 'entry')
  if (transaction && o.returned) {
    const original = b.all('entry', 's', s).find((x) => x.item === id && x.paid > 0)
    if (original) transaction.reverse = original.id
  }
  if (transaction && (transaction.paid || transaction.cash)) {
    const receipt = uid()
    transaction.receipt = receipt
    transaction.after = b.balance(s).debt + (transaction.fee || 0) - (transaction.paid || 0)
    rows.push({
      t: 'receipt',
      id: receipt,
      number: b.all('receipt').length + 1,
      items: [transaction],
      method: o.walletPaid ? 'من رصيد الدفتر' : 'نقد',
      ref: p.name,
      label: action,
    })
  }
  b.commit('finance', [o, ...rows], action, id + '-' + action)
}
export function partner(b, c, start, end) {
  let a = b
    .all('entry')
    .filter(
      (r) =>
        r.g === c.g && r.date >= start && r.date <= end && !r.partner && !r.internal && (!r.item || c.items),
    )
  let ls = b.all('lesson', 'g', c.g).filter((x) => x.closed && !x.cancel && x.date >= start && x.date <= end)
  let n = {
    التحصيل: sum(a, 'cash') / 100,
    الاستحقاق: sum(a, 'fee') / 100,
    الحضور: ls.reduce(
      (n, x) => n + b.all('attendance', 'l', x.id).filter((r) => attending(r.state) && !r.trial).length,
      0,
    ),
    الحصة: ls.length,
    الساعة: sum(ls, 'duration') / 60,
    ثابت: 1,
    تسجيل: b.all('member', 'g', c.g).filter((x) => x.start >= start && x.start <= end).length,
  }[c.base]
  return Math.round(n * c.rate)
}
