import { appearance, english, fontSizes, typography, localize, palettes, privacyText } from './preferences.js'
import brand from './brand.js'
document.title = brand.name
for (const [name, value] of Object.entries({
  primary: brand.primary,
  night: brand.night,
  accent: brand.accent,
  bg: brand.background,
}))
  document.documentElement.style.setProperty('--brand-' + name, value)
import {
  forms,
  grade,
  rank,
  answerSheet,
  scan,
  questionTypes,
  paperLanguage,
  examLanguage,
  optionNames,
  optionNumber,
} from './exams.js'
import * as press from './print.js'
import {
  saveFile,
  sheet,
  xlsx,
  csv,
  base64,
  un64,
  seal,
  unseal,
  derive,
  guessColumns,
  parseNames,
  previewImport,
} from './files.js'
import { inventory, fulfill, partner, monthEnd, shares, installmentSchedule } from './model.js'
import icons from './icons.js'
import {
  Book,
  uid,
  money,
  quote,
  totals,
  sum,
  places,
  allowed,
  active,
  attending,
  addDays,
  check,
  clock,
  digits,
  norm,
  plans,
  statuses,
  shuffle,
  rights,
  mins,
  dialNumber,
  stops,
} from './model.js'
const $ = (s) => document.querySelector(s),
  app = $('#app'),
  dlg = $('dialog'),
  device = window.Device
const e = (s) =>
  String(s ?? '').replace(
    /[&<>"']/g,
    (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c],
  )
const ic = (n) => icons[n] || '',
  empty = (s) => '<div class="empty">' + e(s) + '</div>',
  badge = (s) => '<span class="chip">' + e(s) + '</span>'
const read = (space) => JSON.parse(device ? device.read(space) : localStorage.getItem(space) || '[]')
function write(space, rows, replace = false) {
  if (device) check(device.save(space, JSON.stringify(rows), replace), 'لم يتم الحفظ • تحقق من مساحة الجهاز')
  else {
    let copy = new Book(replace ? [] : read(space))
    rows.forEach((r) => copy.apply(r))
    localStorage.setItem(space, JSON.stringify(copy.rows()))
  }
}
let b,
  space = 'main',
  stack = [],
  hide = false,
  locked = false,
  actions = new Map(),
  counter = 0,
  tab = 0,
  timer,
  toastTimeout,
  lastTouch = Date.now(),
  paused
const all = (...a) => {
    const rows = b.all(...a)
    return ['exam', 'unit', 'hw', 'question', 'pdf', 'booking', 'product', 'schoolgrade'].includes(a[0])
      ? rows.filter((x) => !x.archived)
      : rows
  },
  get = (...a) => b.get(...a),
  cfg = () => b.cfg,
  day = () => b.day(),
  now = () => clock(cfg().tz)
const can = (p, g, s) => allowed(b.user, p, get('group', g), s),
  owner = () => b.user.role === 'مالك',
  self = () => !!b.user.children
const groups = () =>
  all('group').filter(
    (x) =>
      can('read', x.id) &&
      !x.archived &&
      (!self() || all('member', 'g', x.id).some((m) => can('read', x.id, m.s))),
  )
const members = (g, d = day()) =>
  b
    .members(g, d)
    .map((m) => get('student', m.s))
    .filter((s) => s && !s.trash && can('read', g, s.id))
    .sort(byName)
const students = () => {
  let ids = new Set(groups().flatMap((x) => all('member', 'g', x.id).map((m) => m.s)))
  return all('student')
    .filter((s) => !s.trash && can('read', null, s.id) && (owner() || ids.has(s.id)))
    .sort(byName)
}
const personal = (t, s) => {
  b.require('read', null, s)
  check(owner() || all('member', 's', s).some((m) => can('read', m.g, s)), 'خارج نطاق الحساب')
  return all(t, 's', s).filter((r) => b.inScope(r))
}
const gname = (id) => (get('group', id) ? groupLabel(get('group', id)) : 'عام'),
  sname = (id) => get('student', id)?.name || 'عام'
// Summaries are recomputed only after the ledger, the day, the account or the privacy switch changes.
let revision = 0
const remembered = new Map()
function remember(key, compute) {
  const stamp = [space, revision, day(), b.user.id, hide].join('|'),
    held = remembered.get(key)
  if (held?.stamp === stamp) return held.value
  const value = compute()
  remembered.set(key, { stamp, value })
  return value
}
const collator = new Intl.Collator('ar', { numeric: true, sensitivity: 'base' })
const byName = (x, y) => collator.compare(x.name, y.name) || collator.compare(x.code || '', y.code || '')
const shortDate = (d) => +d.slice(8, 10) + '/' + +d.slice(5, 7),
  longDate = (d) => (d ? shortDate(d) + '/' + d.slice(0, 4) : '')
function dayLabel(d) {
  if (!d) return ''
  const gap = Math.round((Date.parse(d) - Date.parse(day())) / 86400000),
    near = english() ? ['Yesterday', 'Today', 'Tomorrow'] : ['امبارح', 'اليوم', 'بكرة']
  if (Math.abs(gap) < 2) return near[gap + 1]
  const name = weekNames()[weekday(d)]
  return gap > 0 && gap < 7
    ? name
    : name + ' ' + shortDate(d) + (d.slice(0, 4) === day().slice(0, 4) ? '' : '/' + d.slice(0, 4))
}
const moneyIn = (v) => money(v, cfg().currency),
  decimal = (n) => (n / 10 ** places(cfg().currency)).toFixed(places(cfg().currency)),
  currency = () => (cfg().currency === 'EGP' ? 'ج.م' : cfg().currency),
  // The hard space keeps an amount and its currency on one line.
  fmt = (n) => (hide ? '••••' : decimal(n || 0).replace(/\.0+$/, '') + '\u00a0' + currency())
// Counting words follow the number: one, two, three to ten, then eleven and more.
const nouns = {
  امتحان: ['امتحان واحد', 'امتحانين', 'امتحانات', 'exam'],
  طالب: ['طالب واحد', 'طالبين', 'طلاب', 'student'],
  حصة: ['حصة واحدة', 'حصتين', 'حصص', 'lesson'],
  مجموعة: ['مجموعة واحدة', 'مجموعتين', 'مجموعات', 'group'],
  دقيقة: ['دقيقة', 'دقيقتين', 'دقايق', 'minute'],
  درجة: ['درجة واحدة', 'درجتين', 'درجات', 'mark'],
  سؤال: ['سؤال واحد', 'سؤالين', 'أسئلة', 'question'],
  حركة: ['حركة واحدة', 'حركتين', 'حركات', 'record'],
  نقطة: ['نقطة واحدة', 'نقطتين', 'نقاط', 'point'],
}
function many(n, noun) {
  const [one, two, few, en] = nouns[noun],
    rest = n % 100
  if (english()) return n + ' ' + en + (n === 1 ? '' : 's')
  return n === 1 ? one : n === 2 ? two : n + ' ' + (rest > 2 && rest < 11 ? few : noun)
}
const action = (f) => {
  actions.set(++counter, f)
  return counter
}
function btn(text, f, name = '', css = 'soft') {
  return (
    '<button type="button" class="' + css + '" data-a="' + action(f) + '">' + ic(name) + e(text) + '</button>'
  )
}
const primary = (text, f, name = 'plus') => btn(text, f, name, 'primary full')
const icon = (n, title, f) =>
  '<button type="button" class="icon" aria-label="' +
  e(title) +
  '" data-a="' +
  action(f) +
  '">' +
  ic(n) +
  '</button>'
// `name` is an icon name, or ready HTML such as the time of a lesson.
const tile = (title, sub, f, name = 'book-open', end = '', css = '') =>
  '<button type="button" class="tile" data-a="' +
  action(f) +
  '">' +
  (name[0] === '<' ? name : '<span class="ic ' + css + '">' + ic(name) + '</span>') +
  '<span class="grow"><strong>' +
  e(title) +
  '</strong><small>' +
  e(sub) +
  '</small></span>' +
  end +
  ic('chevron-left') +
  '</button>'
const picks = new Set()
function releaseBarActions() {
  document.querySelectorAll('#pickBar [data-a]').forEach((n) => actions.delete(+n.dataset.a))
}
let holdTimer,
  origin,
  ignoreTap = 0
function pickAttr(r) {
  return 'data-kind="' + e(r.t) + '" data-record="' + e(r.id) + '"'
}
function recordTile(r, ...args) {
  return tile(...args).replace('<button ', () => '<button ' + pickAttr(r) + ' ')
}
function pickTarget(el) {
  if (locked || dlg.open || !app.contains(el)) return null
  return el.closest('[data-record]') || el.closest('main .tile')
}
function clearPicks() {
  clearTimeout(holdTimer)
  origin = null
  for (const node of picks) node.classList.remove('picked')
  picks.clear()
  releaseBarActions()
  $('#pickBar')?.remove()
  document.body.classList.remove('picking')
}
function togglePick(node) {
  const first = [...picks][0]
  if (first && first.dataset.kind !== node.dataset.kind) return toast('حدّد عناصر من نفس النوع')
  if (picks.has(node)) {
    picks.delete(node)
    node.classList.remove('picked')
  } else {
    picks.add(node)
    node.classList.add('picked')
  }
  drawPicks()
}
document.addEventListener('pointerdown', (ev) => {
  clearTimeout(holdTimer)
  ignoreTap = 0
  const node = pickTarget(ev.target)
  if (!node || ev.button !== 0 || !ev.isPrimary) return
  origin = [ev.clientX, ev.clientY]
  holdTimer = setTimeout(() => {
    if (!node.isConnected || locked || dlg.open) return
    ignoreTap = Infinity
    togglePick(node)
  }, 510)
})
document.addEventListener('pointermove', (ev) => {
  if (origin && Math.hypot(ev.clientX - origin[0], ev.clientY - origin[1]) > 10) clearTimeout(holdTimer)
})
for (const event of ['pointerup', 'pointercancel', 'scroll'])
  document.addEventListener(
    event,
    () => {
      clearTimeout(holdTimer)
      origin = null
      if (ignoreTap === Infinity) ignoreTap = Date.now() + 650
    },
    true,
  )
document.addEventListener('contextmenu', (ev) => {
  if (pickTarget(ev.target)) ev.preventDefault()
})
document.addEventListener(
  'click',
  (ev) => {
    const node = pickTarget(ev.target)
    if (!node || (!picks.size && Date.now() > ignoreTap)) return
    ev.preventDefault()
    ev.stopImmediatePropagation()
    if (Date.now() > ignoreTap) togglePick(node)
  },
  true,
)
function drawPicks() {
  if (!picks.size) return clearPicks()
  const nodes = [...picks],
    first = nodes[0],
    kind = first.dataset.kind
  const rows = [...new Set(nodes.map((n) => get(kind, n.dataset.record)).filter(Boolean))]
  const single = nodes.length === 1,
    r = rows[0]
  const bar = $('#pickBar') || document.createElement('aside')
  bar.id = 'pickBar'
  bar.setAttribute('aria-label', 'إجراءات التحديد')
  document.body.classList.add('picking')
  releaseBarActions()
  const tools = []
  function add(label, fn, style = 'soft') {
    tools.push(
      btn(
        label,
        () => {
          clearPicks()
          return fn()
        },
        '',
        style,
      ),
    )
  }
  const open = first.matches('[data-a]') ? first : first.querySelector('.tile,[data-a]')
  const inTrash = owner() && stack[stack.length - 1]?.page === archive && rows.length
  if (inTrash) add('استرجاع', () => restoreSelection(rows), 'primary')
  else if (single && kind === 'student') add('الملف', () => go(profile, r.id))
  else if (single && open && kind !== 'schoolgrade') add('فتح', () => open.click())
  if (owner() && rows.length && !inTrash) {
    if (kind === 'group') {
      if (single) add('تعديل', () => groupForm(r))
      add('نقل لسنة أو ترم', () => setGroupPeriod(rows, false))
      add('نسخ بدون طلاب', () => setGroupPeriod(rows, true))
    }
    if (kind === 'schoolgrade' && single)
      add('تعديل الاسم', () =>
        form('تعديل الصف', [['name', 'اسم الصف', 'text', r.name, true]], (v) => {
          check(!gradeNames().some((n) => n !== r.name && norm(n) === norm(v.name)), 'الصف موجود')
          b.commit(
            'owner',
            [
              { ...r, name: v.name },
              ...all('group')
                .filter((g) => gradeOf(g) === r.name)
                .map((g) => ({ ...g, grade: v.name })),
            ],
            'تعديل الصف',
          )
        }),
      )
    if (kind === 'student') {
      if (single) add('تعديل', () => studentForm(null, r))
      add('تصدير كشف', () =>
        exportTable('طلاب محددون', [
          header,
          ...rows.map((s) => [s.name, s.phone || '', s.grade || '', s.code]),
        ]),
      )
    }
    if (kind === 'lesson' && single && !r.started && !r.closed)
      add('تعديل الموعد', () => schedule(r.g, r, r.date))
    if (Object.hasOwnProperty.call(itemTypes, kind)) add('حذف', () => trashItems(rows), 'warn')
  }
  if (kind === 'user' && owner())
    add('إيقاف الوصول', () =>
      confirmDo('إيقاف الوصول', 'سيتم إيقاف الحسابات المحددة وإلغاء الدعوات المعلقة.', () =>
        b.commit(
          'owner',
          rows.map((x) => ({ ...x, disabled: true, expires: 0 })),
          'إيقاف حسابات',
        ),
      ),
    )
  if (kind === 'receipt' && owner())
    add('تصدير', () =>
      exportTable('إيصالات محددة', [
        ['رقم الإيصال', 'الطريقة', 'المبلغ'],
        ...rows.map((r) => [r.number, r.method, fmt(sum(r.items, 'cash'))]),
      ]),
    )
  if (kind === 'entry' && owner())
    add('تصدير', () =>
      exportTable('عمليات محددة', [
        ['التاريخ', 'البيان', 'القيمة'],
        ...rows.map((r) => [r.date, r.label, fmt(r.cash || r.fee || r.paid)]),
      ]),
    )
  if (can('export'))
    add('مشاركة العناوين', () =>
      send(
        nodes.map((n) => n.querySelector('strong,h3')?.textContent || n.innerText.split('\n')[0]).join('\n'),
      ),
    )
  bar.innerHTML =
    head(
      'تم تحديد ' + nodes.length,
      wrap(
        btn(
          'تحديد الكل',
          () => {
            if (kind === 'student' && searchData?.showAll) searchData.showAll()
            for (const n of app.querySelectorAll('main [data-record],main .tile')) {
              const target = pickTarget(n)
              if (target && target.dataset.kind === kind && target.getClientRects().length) {
                picks.add(target)
                target.classList.add('picked')
              }
            }
            drawPicks()
          },
          '',
          'link',
        ),
        btn('إلغاء', clearPicks, '', 'link'),
      ),
    ) + wrap(...tools)
  if (!bar.isConnected) document.body.append(bar)
}
const itemTypes = {
  booking: 'حجز',
  product: 'مذكرة',
  schoolgrade: 'صف',
  group: 'مجموعة',
  lesson: 'حصة',
  question: 'سؤال',
  hw: 'واجب',
  exam: 'امتحان',
  pdf: 'ملف',
  unit: 'درس',
  student: 'طالب',
}
const recordName = (x) =>
  x.t === 'lesson' ? gname(x.g) + ' • ' + x.date + ' ' + x.time : x.t === 'group' ? groupLabel(x) : x.name
function trashItems(rows) {
  b.require('owner')
  const kind = rows[0].t
  const info = {
    student:
      'سيتم إيقاف عضويات الطالب في كل المجموعات من الغد، مع حفظ الحساب والحضور. يمكن استرجاع الملف وعضوياته من السلة.',
    group: 'ستختفي المجموعات وتتوقف مواعيدها المقبلة. ستبقى ملفات الطلاب والحسابات والسجلات محفوظة.',
    lesson: 'سيتم إلغاء المواعيد غير المبدوءة فقط.',
    exam: 'لن يتم حذف امتحان معتمد أو له نتائج.',
  }
  confirmDo(
    'نقل إلى السلة',
    rows.length +
      ' • ' +
      rows.slice(0, 4).map(recordName).join('، ') +
      (rows.length > 4 ? '…' : '') +
      ' — ' +
      (info[kind] || 'يمكنك الاسترجاع من الأرشيف والسلة.'),
    () => {
      b.require('owner')
      const out = []
      function cancel(l, reason) {
        check(
          !l.started && !l.closed && !all('attendance', 'l', l.id).length,
          'لا يمكن حذف حصة بدأت أو لها حضور',
        )
        check(!all('pass').some((p) => p.booked === l.id), 'ألغِ حجز التعويض المرتبط بالحصة أولًا')
        out.push({ ...l, cancel: true, pausedBy: reason, archived: day() })
      }
      for (const old of rows) {
        const x = get(old.t, old.id)
        check(x && !x.archived && !x.trash, 'تغيّرت القائمة، أعد التحديد')
        if (kind === 'student') {
          out.push(...archivedStudents(x))
        } else if (kind === 'lesson') cancel(x, 'single')
        else {
          if (kind === 'booking')
            check(!x.deposit && !x.s && !['مؤقت', 'مؤكد'].includes(x.status), 'سوّ الوديعة وأغلق الحجز أولًا')
          if (kind === 'product')
            check(
              !inventory(b, x.id) && !all('order').some((o) => o.product === x.id && !o.returned),
              'لا يمكن حذف صنف له مخزون أو طلبات',
            )
          if (kind === 'schoolgrade')
            check(!groups().some((g) => gradeOf(g) === x.name), 'انقل مجموعات الصف أولًا')
          if (kind === 'group') {
            check(
              !all('booking', 'g', x.id).some((m) => m.status === 'مؤقت' && (m.deposit || m.until >= day())),
              'راجع الحجوزات المؤقتة للمجموعة أولًا',
            )
            for (const l of all('lesson', 'g', x.id).filter((l) => !l.closed && !l.cancel)) {
              check(!l.started, 'أنه الحصة الجارية أولًا')
              if (l.date >= day()) cancel(l, 'group')
            }
          }
          if (kind === 'exam')
            check(
              !x.published && !all('result').some((y) => y.exam === x.id),
              'لا يمكن حذف امتحان معتمد أو له نتائج',
            )
          out.push({ ...x, archived: day() })
        }
      }
      b.commit('owner', out, 'نقل إلى السلة • ' + itemTypes[kind])
      toast('تم النقل إلى الأرشيف والسلة')
    },
    'تأكيد الحذف',
  )
}
function archivedStudents(s) {
  const tomorrow = addDays(day(), 1)
  const original = all('member', 's', s.id).filter((m) => !m.end || m.end > tomorrow)
  return [
    {
      ...s,
      trash: day(),
      previousMemberships: original.map((m) => ({ id: m.id, start: m.start, g: m.g, end: m.end || null })),
    },
    ...original.map((m) => ({ ...m, end: m.start > tomorrow ? m.start : tomorrow })),
  ]
}
function restoreSelection(items) {
  b.require('owner')
  const restoreMembers = items.some((x) => x.previousMemberships?.length)
  form(
    'استرجاع',
    [restoreMembers && ['members', 'استرجاع عضويات المجموعات السابقة', 'check', true]],
    (v) => {
      b.require('owner')
      const rows = []
      for (const item of items) {
        const x = get(item.t, item.id)
        check(x && (x.archived || x.trash), 'تغيّرت القائمة، أعد التحديد')
        if (x.t === 'student') {
          if (v.members)
            for (const saved of x.previousMemberships || []) {
              const m = get('member', saved.id)
              const stopped = addDays(x.trash, 1)
              check(
                m &&
                  m.s === x.id &&
                  m.g === saved.g &&
                  m.start === saved.start &&
                  m.end === (m.start > stopped ? m.start : stopped),
                'تغيرت العضوية، استرجع الملف فقط',
              )
              check(!get('group', m.g)?.archived, 'استرجع المجموعة أولًا أو استرجع الملف فقط')
              rows.push({ ...m, end: saved.end })
            }
          const restored = { ...x, trash: null }
          delete restored.previousMemberships
          rows.push(restored)
          continue
        }
        if (x.t === 'group' || x.t === 'lesson') {
          const pending =
            x.t === 'group' ? all('lesson', 'g', x.id).filter((l) => l.pausedBy === 'group') : [x]
          if (x.t === 'lesson') check(!get('group', x.g).archived, 'استرجع المجموعة أولًا')
          for (const l of pending) {
            const activeLesson = { ...l, pausedBy: null, archived: null, cancel: false }
            b.schedule(
              activeLesson,
              rows.filter((r) => r.t === 'lesson'),
            )
            rows.push(activeLesson)
          }
        }
        if (x.t === 'schoolgrade')
          check(
            ![...all('schoolgrade'), ...rows].some(
              (y) => y.t === 'schoolgrade' && norm(y.name) === norm(x.name),
            ),
            'يوجد صف بهذا الاسم',
          )
        if (x.t !== 'lesson') rows.push({ ...x, archived: null })
      }
      b.commit('owner', rows, 'استرجاع من السلة')
    },
    'استرجاع',
    '<p>' + e(items.length + ' • ' + items.slice(0, 4).map(recordName).join('، ')) + '</p>',
  )
}
function archivedItems() {
  return Object.keys(itemTypes)
    .flatMap((t) => b.all(t))
    .filter((x) => x.archived && x.pausedBy !== 'group')
    .map((x) =>
      recordTile(
        x,
        recordName(x),
        itemTypes[x.t] + ' • ' + x.archived,
        () => restoreSelection([x]),
        'rotate-ccw',
      ),
    )
    .join('')
}

const head = (title, left = '') => '<div class="bar"><h3>' + e(title) + '</h3>' + left + '</div>'
// A student's name that opens the profile, with an amount or a state beside it.
const nameBar = (s, end) =>
  '<div class="bar">' + btn(s.name, () => go(profile, s.id), '', 'nameLink') + end + '</div>'
const grid = (...items) => '<div class="grid">' + items.join('') + '</div>'
const wrap = (...items) => '<div class="wrap">' + items.join('') + '</div>'
// A compact grid of named tools: [icon, label, action].
const tools = (items) =>
  '<div class="tools">' +
  items
    .filter(Boolean)
    .map(([name, label, fn]) => btn(label, fn, name, 'tool'))
    .join('') +
  '</div>'
const stat = (title, v, f) =>
  '<button data-a="' +
  action(f) +
  '"><small>' +
  e(title) +
  '</small><b' +
  (String(v).length > 10 ? ' class="long"' : '') +
  '>' +
  e(v) +
  '</b></button>'
const table = (headers, rows) =>
  '<div style="overflow:auto"><table><thead><tr>' +
  headers.map((v) => '<th>' + e(v) + '</th>').join('') +
  '</tr></thead><tbody>' +
  rows.map((row) => '<tr>' + row.map((v) => '<td>' + e(v) + '</td>').join('') + '</tr>').join('') +
  '</tbody></table></div>'
// On the phone a wide list slides sideways. On paper all its columns stand side by side.
const gridSheet = (headers, rows) =>
  '<div class="gridSheet">' + table(headers, rows) + '</div>' + press.listPaper(headers, rows)
const tabs = (list, selected, f) =>
  '<div class="tabs">' +
  list.map((x, i) => btn(x, () => f(i), '', i === selected ? 'active' : '')).join('') +
  '</div>'
// Rows that belong together share one card.
const box = (...rows) => {
  const html = rows.flat().filter(Boolean).join('')
  return html ? '<div class="menuList">' + html + '</div>' : ''
}
const count = (n) => '<span class="count">' + e(n) + '</span>'
const hint = (text) => (text ? '<p class="hint">' + e(text) + '</p>' : '')
// Large, labelled shortcuts: [icon, label, action].
const quick = (items) => {
  const rows = items.filter(Boolean)
  return rows.length
    ? '<div class="quick">' + rows.map(([name, label, fn]) => btn(label, fn, name, '')).join('') + '</div>'
    : ''
}
const go = (page, ...args) => {
  stack.push({ page, args, y: scrollY, query: $('#q')?.value, limit: searchData?.limit })
  render()
}
const replace = (page, ...args) => {
  stack.pop()
  go(page, ...args)
}
const home = (i = 0) => {
  stack = []
  tab = i
  render()
}
function back() {
  if (!dlg.open && picks.size) {
    clearPicks()
    return
  }
  if (dlg.open) {
    dlg.close()
    return
  }
  if (locked) return
  if (stack.length) {
    const prev = stack.pop()
    render(prev.y, prev.query, prev.limit)
  } else if (tab) home()
  else if (space === 'demo') boot('main')
  else device?.exit()
}
window.backApp = back
// The ledger speaks in ISO dates; a person reads the day and the hour.
const readable = (text) =>
  text.replace(
    /(\d{4}-\d\d-\d\d)(?:(?: •)? (\d\d:\d\d))?/g,
    (all, d, t) => dayLabel(d) + (t ? ' الساعة ' + hourLabel(t) : ''),
  )
function toast(t) {
  clearTimeout(toastTimeout)
  $('#toast').textContent = readable(t)
  toastTimeout = setTimeout(() => ($('#toast').textContent = ''), 3500)
}
function fail(err) {
  let n = $('dialog .error')
  if (dlg.open && n) {
    n.textContent = readable(err.message)
    n.scrollIntoView({ block: 'center' })
  } else toast(err.message)
}
document.addEventListener('click', async (ev) => {
  const v = ev.target.closest('[data-a]')
  if (v) {
    try {
      await actions.get(+v.dataset.a)?.(v)
    } catch (err) {
      fail(err)
    }
  }
})
const opt = (items, value) =>
  items
    .map((x) => {
      let [id, label] = Array.isArray(x) ? x : [x, x]
      return (
        '<option value="' +
        e(id) +
        '" ' +
        (String(value) === String(id) ? 'selected' : '') +
        '>' +
        e(label) +
        '</option>'
      )
    })
    .join('')
const options = (a) =>
  a.map((r) => [r.id, (r.t === 'group' ? groupLabel(r) : r.name) + (r.code ? ' • ' + r.code : '')])
// A record for the wrong student is worse than one more tap, so nobody is preselected.
const studentField = (value, list = students(), label = 'الطالب') => [
  's',
  label,
  value || list.length === 1 ? options(list) : [['', 'اختر الطالب'], ...options(list)],
  value,
  true,
]
// With several groups the right one has to be picked, so nobody lands in the first by mistake.
const groupField = (value, list = groups(), label = 'المجموعة') => [
  'g',
  label,
  value || list.length === 1 ? options(list) : [['', 'اختر المجموعة'], ...options(list)],
  value,
  true,
]
const fieldOf = (name) => dlg.querySelector('[name=' + name + ']')
// Typing part of a name is faster than scrolling a long list.
function pickSearch(select) {
  if (select.options.length < 13 || (select.name === 's' && select.value)) return
  const input = document.createElement('input'),
    list = document.createElement('div')
  input.type = 'search'
  input.className = 'pickSearch'
  input.placeholder = tr('اكتب جزء من الاسم أو الكود', 'Type part of the name or code')
  input.setAttribute('aria-label', input.placeholder)
  list.className = 'pickList'
  select.before(input, list)
  input.oninput = () => {
    const words = norm(input.value).split(' ').filter(Boolean)
    list.innerHTML = !words.length
      ? ''
      : [...select.options]
          .filter((x) => x.value && words.every((w) => norm(x.text).includes(w)))
          .slice(0, 6)
          .map((x) => '<button type="button" data-pick="' + e(x.value) + '">' + e(x.text) + '</button>')
          .join('') || '<small>لا توجد نتائج</small>'
  }
  input.onkeydown = (ev) => {
    if (ev.key !== 'Enter') return
    ev.preventDefault()
    const found = list.querySelectorAll('[data-pick]')
    if (found.length === 1) found[0].click()
  }
  list.onclick = (ev) => {
    const button = ev.target.closest('[data-pick]')
    if (!button) return
    select.value = button.dataset.pick
    input.value = list.textContent = ''
    select.dispatchEvent(new Event('change', { bubbles: true }))
  }
}
// A list on the page itself that acts as soon as it changes.
const chooser = (label, items, value, fn) =>
  '<select class="chooser" aria-label="' +
  e(label) +
  '" data-change="' +
  action(fn) +
  '">' +
  opt(items, value) +
  '</select>'
document.addEventListener('change', (ev) => {
  const id = ev.target.dataset?.change
  if (!id) return
  try {
    actions.get(+id)?.(ev.target.value)
  } catch (err) {
    fail(err)
  }
})
const tidy = (n) => decimal(n).replace(/\.0+$/, '')
const monthName = (m) =>
  new Intl.DateTimeFormat(english() ? 'en-GB' : 'ar-EG-u-nu-latn', {
    month: 'long',
    year: m.slice(0, 4) === day().slice(0, 4) ? undefined : 'numeric',
    timeZone: 'UTC',
  }).format(new Date(m + '-15T12:00:00Z'))
// The ledger keeps «اشتراك شهر 12/2026»; people read the name of the month.
const itemName = (x, en = english()) =>
  (x.detail || x.label || '').replace(
    /^اشتراك شهر (\d{1,2})\/(\d{4})$/,
    (_, m, y) =>
      'اشتراك ' +
      new Intl.DateTimeFormat(en ? 'en-GB' : 'ar-EG-u-nu-latn', {
        month: 'long',
        year: 'numeric',
        timeZone: 'UTC',
      }).format(new Date(y + '-' + m.padStart(2, '0') + '-15T12:00:00Z')),
  )
const owes = (n) => (n < 0 ? 'له ' + fmt(-n) : fmt(n))
// An instant as «24/12/2026 • 5:06 م» in the ledger's time zone.
const momentLabel = (at) => {
  const date = new Date(at),
    timeZone = cfg().tz
  return (
    longDate(new Intl.DateTimeFormat('sv-SE', { timeZone }).format(date)) +
    ' • ' +
    hourLabel(new Intl.DateTimeFormat('en-GB', { timeZone, hour: '2-digit', minute: '2-digit' }).format(date))
  )
}
const shiftMonth = (m, n) => {
  const index = +m.slice(0, 4) * 12 + +m.slice(5, 7) - 1 + n
  return String(Math.floor(index / 12)).padStart(4, '0') + '-' + String((index % 12) + 1).padStart(2, '0')
}
const monthBar = (month, fn) =>
  '<div class="stepper">' +
  icon('chevron-right', 'الشهر السابق', () => fn(shiftMonth(month, -1))) +
  btn(
    monthName(month),
    () => form('اختيار الشهر', [['m', 'الشهر', 'month', month, true]], (v) => fn(v.m), 'عرض'),
    'calendar-days',
    'link',
  ) +
  icon('chevron-left', 'الشهر التالي', () => fn(shiftMonth(month, 1))) +
  '</div>'
function field([key, label, type = 'text', value = '', required = false]) {
  let attr = ' name="' + key + '" ' + (required ? 'required' : '')
  if (type === 'html') return label
  if (type === 'check')
    return (
      '<label class="field check"><input type="checkbox" ' +
      attr +
      (value ? ' checked' : '') +
      '>' +
      e(label) +
      '</label>'
    )
  let input = Array.isArray(type)
    ? '<select ' + attr + '>' + opt(type, value) + '</select>'
    : type === 'area'
      ? '<textarea ' + attr + '>' + e(value) + '</textarea>'
      : '<input ' +
        attr +
        ' type="' +
        (['cash', 'int', 'link'].includes(type) ? 'text' : type) +
        '" ' +
        ({
          cash: 'inputmode="decimal" dir="ltr"',
          int: 'inputmode="numeric" dir="ltr"',
          link: 'inputmode="url" dir="ltr"',
          tel: 'dir="ltr"',
        }[type] || '') +
        ' value="' +
        e(value) +
        '">'
  return '<label class="field">' + e(label) + input + '</label>'
}
// A pasted invitation is fine: only the link inside it is kept.
function linkIn(text) {
  const link = text.match(/https:\/\/[^\s<>"']+/)
  check(link || !text.trim(), 'الرابط لازم يبدأ بـ https://')
  return link ? link[0] : ''
}
function form(title, fields, submit, cta = 'حفظ', intro = '') {
  const list = fields.filter(Boolean),
    // Fields after a `more` marker stay folded until they are needed.
    cut = list.findIndex((x) => x[2] === 'more'),
    basic = cut < 0 ? list : list.slice(0, cut),
    extra = cut < 0 ? [] : list.slice(cut + 1)
  if (dlg.open) dlg.close()
  dlg.innerHTML =
    '<div class="bar"><h2>' +
    e(title) +
    '</h2>' +
    icon('x', 'إغلاق', () => dlg.close()) +
    '</div>' +
    intro +
    '<form>' +
    basic.map(field).join('') +
    (extra.length
      ? '<details class="more"><summary>' +
        e(list[cut][1]) +
        '</summary>' +
        extra.map(field).join('') +
        '</details>'
      : '') +
    '<p class="error" role="alert"></p><button class="primary full">' +
    // The same Arabic word names a revision lesson elsewhere.
    e(cta === 'مراجعة' ? tr(cta, 'Review') : cta) +
    '</button></form>'
  const form = dlg.querySelector('form')
  form.querySelectorAll('input[type=file][name=photo],input[type=file][name=logo]').forEach((input) => {
    input.accept = 'image/jpeg,image/png,image/webp'
    input.onchange = async () => {
      input.parentNode.querySelector('img')?.remove()
      const file = input.files[0]
      if (!file) return
      try {
        const src = await portrait(file)
        if (input.files[0] !== file) return
        const img = document.createElement('img')
        img.className = 'previewPic'
        img.src = src
        input.after(img)
      } catch (err) {
        input.value = ''
        fail(err)
      }
    }
  })
  const gradeInput = form.querySelector('input[name=grade]')
  if (gradeInput) {
    const grades = document.createElement('datalist')
    grades.id = 'grades'
    grades.innerHTML = opt(gradeNames().filter((n) => n !== 'بدون صف'))
    gradeInput.setAttribute('list', 'grades')
    form.appendChild(grades)
  }
  for (const select of form.querySelectorAll('select'))
    if (['s', 'g', 'dest'].includes(select.name)) pickSearch(select)
  // A required field inside a folded part must be visible before the browser can point at it.
  form.addEventListener(
    'invalid',
    (ev) => {
      const folded = ev.target.closest('details')
      if (folded) folded.open = true
    },
    true,
  )
  form.onsubmit = async (ev) => {
    ev.preventDefault()
    const button = form.querySelector('button.primary')
    button.disabled = true
    try {
      let v = {}
      for (let [k, label, t] of list) {
        if (t === 'html' || t === 'more') continue
        let node = form.elements.namedItem(k),
          val = node.value.trim()
        if (t === 'int' && val)
          check(/^\d+$/.test(digits(val)) && Number.isSafeInteger(+digits(val)), 'راجع ' + label)
        v[k] =
          t === 'check'
            ? node.checked
            : t === 'file'
              ? node.files[0]
              : t === 'int'
                ? +digits(val)
                : t === 'cash'
                  ? moneyIn(val)
                  : t === 'tel'
                    ? digits(val)
                    : t === 'link'
                      ? linkIn(val)
                      : val
      }
      const result = await submit(v)
      if (form.isConnected && result !== false) {
        dlg.close()
        refresh()
      }
    } catch (err) {
      fail(err)
    } finally {
      button.disabled = false
    }
  }
  dlg.showModal()
  dlg.scrollTop = 0
}
const confirmDo = (title, info, f, text = 'تأكيد') => form(title, [], f, text, '<p>' + e(info) + '</p>')
// A bottom sheet of plain actions: [label, action, icon, style].
function menu(title, info, items) {
  if (dlg.open) dlg.close()
  dlg.innerHTML =
    '<div class="bar"><h2>' +
    e(title) +
    '</h2>' +
    icon('x', 'إغلاق', () => dlg.close()) +
    '</div>' +
    hint(info) +
    '<div class="sheetActions">' +
    items
      .filter(Boolean)
      .map(([label, fn, name, css]) =>
        btn(
          label,
          () => {
            dlg.close()
            return fn()
          },
          name,
          css || 'toolAction',
        ),
      )
      .join('') +
    '</div>'
  dlg.showModal()
  dlg.scrollTop = 0
}
function refresh() {
  if (dlg.open) dlg.close()
  render(scrollY, $('#q')?.value, searchData?.limit)
}
const systemDark = matchMedia('(prefers-color-scheme:dark)')
let ownMode = ''
function isDark() {
  const mode = ownMode || cfg().mode
  return mode === 'dark' || (mode !== 'light' && systemDark.matches)
}
function toggleDark() {
  const mode = isDark() ? 'light' : 'dark'
  if (owner()) b.commit('owner', [{ ...cfg(), mode }], 'تغيير المظهر')
  else ownMode = mode
  refresh()
}
function render(y = 0, query, limit) {
  clearPicks()
  clearInterval(timer)
  actions.clear()
  if (dlg.open) dlg.close()
  dlg.textContent = ''
  const dark = isDark()
  document.documentElement.classList.toggle('dark', dark)
  appearance(cfg(), dark)
  if (locked) {
    $('#toast').textContent = ''
    searchData = null
    undoBatch = null
    lockScreen()
    return
  }
  if (!cfg().name) {
    welcome()
    return
  }
  if (can('finance')) {
    try {
      b.postDue()
    } catch (err) {
      toast(err.message)
    }
  }
  let names = ['اليوم', 'المجموعات', 'الطلاب', 'الحسابات', 'المزيد'],
    icons = ['house', 'users', 'graduation-cap', 'wallet', 'menu']
  let page = stack.slice(-1)[0],
    content
  try {
    content = page ? page.page(...page.args) : [dashboard, groupList, studentList, accounts, toolsPage][tab]()
  } catch (err) {
    content = empty(err.message)
  }
  // The first heading of a page becomes the title of the screen.
  let title = names[tab]
  if (page && content.slice(0, 4) === '<h2>') {
    title = content.slice(4, content.indexOf('</h2>'))
    content = content.slice(content.indexOf('</h2>') + 5)
  }
  let nav = names
    .map((n, i) =>
      i === 3 && !can('finance') && !can('pay')
        ? ''
        : btn(n, () => home(i), icons[i], tab === i ? 'active' : ''),
    )
    .join('')
  app.innerHTML =
    '<header><div class="row">' +
    (!page && tab === 0
      ? brandLogo(true)
      : (page ? icon('arrow-right', 'رجوع', back) : brandLogo()) +
        '<strong role="heading" aria-level="1">' +
        title +
        '</strong>') +
    (space === 'demo' ? '<span class="chip">تجربة</span>' : '') +
    '</div><div class="row">' +
    (can('pay')
      ? icon(hide ? 'eye-off' : 'eye', 'إخفاء المبالغ', () => {
          hide = !hide
          refresh()
        })
      : '') +
    icon('search', 'بحث شامل', () => go(studentList)) +
    (!page && tab === 0 && owner() ? icon('settings', 'الإعدادات', () => go(settingsPage)) : '') +
    '</div></header><main>' +
    content +
    '</main><nav>' +
    nav +
    '</nav>'
  if ($('#schoolYear'))
    $('#schoolYear').onchange = (ev) => {
      yearFilter = ev.target.value
      if (yearFilter === 'none') termFilter = ''
      refresh()
    }
  if ($('#toolSearch'))
    $('#toolSearch').oninput = (ev) => {
      const query = norm(ev.target.value.trim())
      let count = 0
      for (const group of document.querySelectorAll('.toolGroup')) {
        const match = norm(group.querySelector('h3').textContent).includes(query)
        let any = false
        for (const item of group.querySelectorAll('button')) {
          item.hidden = !match && !norm(item.textContent).includes(query)
          if (!item.hidden) any = true
        }
        group.hidden = !any
        if (any) count++
      }
      let found = 0
      for (const item of document.querySelectorAll('#quickSettings [data-hint]')) {
        item.hidden = !norm(item.textContent + ' ' + item.dataset.hint).includes(query)
        if (!item.hidden) found++
      }
      $('#quickSettings').hidden = !query || !found
      $('#noTools').hidden = !!(count + found) || !query
    }
  bindSearch(query, limit)
  window.scrollTo(0, y)
  pressing = press.layoutPages(app)
  if (y) pressing.then(() => scrollY || window.scrollTo(0, y))
}
// Settles once the printed pages on the screen are laid out.
let pressing
addEventListener('resize', () => press.fitPages(app))
function updateVisits(ask = false) {
  if (space !== 'main' || !device) return
  const visits =
    cfg().notify && cfg().visits !== false
      ? all('lesson')
          .filter((x) => x.address && !x.closed && !x.cancel && !x.started && x.date >= day())
          .map(({ date, time, tz, travel }) => ({ date, time, tz, travel: travel || 0 }))
      : []
  if (cfg().alerts)
    for (const x of [...all('lesson'), ...all('exam')]) {
      if (!get('group', x.g)?.archived && !x.closed && !x.cancel && !x.started && x.time && x.date >= day())
        visits.push({ date: x.date, time: x.time, tz: x.tz || cfg().tz, travel: cfg().lead ?? 60 })
    }
  device.visits(JSON.stringify(visits), !!ask)
}
function boot(mode = 'main') {
  rosterScope = {}
  yearFilter = termFilter = ''
  undoBatch = null
  searchData = null
  ownLooks = {}
  lastTouch = Date.now()
  space = mode
  revision++
  let data = read(mode)
  if (!data) {
    app.textContent = 'تعذر فتح البيانات المشفرة. لم يتم استبدالها.'
    return
  }
  b = new Book(data, (rows) => {
    write(mode, rows)
    revision++
    if (rows.some((r) => ['lesson', 'exam', 'group'].includes(r.t))) queueMicrotask(() => updateVisits())
  })
  updateVisits()
  locked = !!cfg().pin
  hide = false
  home()
}
function init(name) {
  b.commit('owner', [{ ...cfg(), name, t: 'settings', id: 'config' }], 'تأسيس الدفتر')
}
function brandLogo(full = false) {
  const en = english()
  const view = !full ? '1024 1024' : en ? '248 108' : '1480 560'
  const position = !full ? '' : en ? 'translate(7 21) scale(.06445)' : 'translate(1052 80) scale(.390625)'
  const lettering = en ? 'translate(-493 -275) scale(.95)' : 'scale(6.62 6.62) translate(-546 -203.35)'
  const word = full
    ? `<path fill="currentColor" transform="${lettering}" d="${en ? brand.en : brand.ar}"/>`
    : ''
  return `<svg class="daftarino${full ? ' logo wordmark' : ''}" role="img" aria-label="${en ? 'Daftarino' : brand.name}" viewBox="0 0 ${view}">
    ${word}<g transform="${position}"><path class="cover" d="${brand.symbol}"/>
    <path fill="${brand.accent}" d="${brand.rings}"/>
    <path class="tick" fill="none" stroke-width="${brand.stroke}" stroke-linecap="round" stroke-linejoin="round" d="${brand.mark}"/></g></svg>`
}
function welcome() {
  app.innerHTML =
    '<div class="welcome"><h1>' +
    brandLogo(true) +
    '</h1><p class="muted">' +
    (english()
      ? 'Everything a teacher needs, in one pocket.<br>Your data stays on your device.'
      : 'كل شغل المدرّس في جيبه.<br>بياناتك محفوظة على جهازك') +
    '</p>' +
    primary(
      'ابدأ على الجهاز',
      () =>
        form(
          'أهلًا بك',
          [['name', 'اسم المدرّس', 'text', '', true]],
          (v) => {
            init(v.name)
            groupForm()
          },
          'أنشئ أول مجموعة',
        ),
      'arrow-right',
    ) +
    btn('استعادة نسخة', () => restore(), 'upload', 'soft full') +
    (device ? btn('تسجيل الدخول بجوجل', () => device.googleLogin(false), 'user-round', 'soft full') : '') +
    btn('جرّب ببيانات تدريبية', demo, 'circle-play', 'link full') +
    wrap(
      btn('سياسة الخصوصية', privacy, 'shield-check', 'link'),
      btn('عن المطوّر', developer, 'user-round', 'link'),
    ) +
    '</div>'
}
function demo() {
  boot('demo')
  if (!cfg().name) {
    init('أ. مريم')
    let g = uid(),
      group = {
        t: 'group',
        id: g,
        name: 'تالتة إعدادي • السبت والثلاثاء',
        subject: 'الرياضيات',
        grade: 'الثالث الإعدادي',
        branch: 'السنتر',
        room: '1',
        teacher: 'مريم',
        duration: 90,
        capacity: 24,
        plan: 'باقة',
        price: 35000,
        count: 8,
        bill: [1, 2],
      }
    b.commit('owner', [group], 'مجموعة')
    ;['نور أحمد علي', 'عمر أحمد علي', 'يوسف محمود', 'ملك خالد', 'هنا محمد', 'مالك كريم'].forEach(
      (name, i) => {
        let s = b.student(name, g, { phone: i < 2 ? '01000000001' : '0100000000' + i })
        b.subscribe(s, g, day(), addDays(day(), 30))
        if (i < 3) b.payment([{ s, g, value: 35000 }], 'نقد')
      },
    )
    b.commit('owner', [b.lesson(g, day(), now(), { topic: 'نظرية فيثاغورس' })], 'موعد')
  }
  home()
}
const arabicDays = ['الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'],
  weekNames = () =>
    english() ? ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'] : arabicDays
const weekday = (d) => new Date(d + 'T12:00:00Z').getUTCDay()
function hourLabel(t, en = english()) {
  if (!t) return ''
  const h = +t.slice(0, 2)
  return (h % 12 || 12) + t.slice(2) + ' ' + (en ? (h < 12 ? 'AM' : 'PM') : h < 12 ? 'ص' : 'م')
}
// Messages to families stay in Arabic whatever the language of the screens.
const sayDay = (d) => arabicDays[weekday(d)] + ' ' + shortDate(d),
  sayTime = (d, t) => sayDay(d) + ' الساعة ' + hourLabel(t, false)
function weeklyPicker(old, preset = [], first = day()) {
  const order = [6, 0, 1, 2, 3, 4, 5],
    names = weekNames(),
    chosen = new Map(preset.map((x) => [x.i, x.time]))
  const fields = [
    [
      'weekly',
      '<div class="weekly"><strong>المواعيد الأسبوعية</strong><small>اختار أيام الحصة وبعدها الساعة.</small><div class="days">' +
        order
          .map(
            (i) =>
              '<button type="button" aria-pressed="' +
              chosen.has(i) +
              '" data-weekday="' +
              i +
              '">' +
              names[i] +
              '</button>',
          )
          .join('') +
        '</div><div class="weekConfig" hidden><div class="weekRows"></div>' +
        field(['repeat', 'كمّل نفس المواعيد كل أسبوع تلقائيًا', 'check', true]) +
        '<div class="twin">' +
        field(['first', 'بداية الجدول', 'date', first]) +
        '<div data-weeks hidden>' +
        field(['weeks', 'عدد الأسابيع', 'int', 4]) +
        '</div></div><strong class="weekTotal" aria-live="polite"></strong></div></div>',
      'html',
    ],
  ]
  let panel,
    formEl,
    openRow = null
  const val = (k) => formEl.elements.namedItem(k)?.value.trim(),
    repeats = () => formEl.elements.namedItem('repeat').checked
  function calculate() {
    const first = val('first'),
      weeks = repeats() ? 4 : +digits(val('weeks'))
    const meta = {
      teacher: val('teacher') || old?.teacher || cfg().name,
      branch: val('branch') ?? old?.branch,
      room: val('room') ?? old?.room,
      duration: old?.duration || +digits(val('duration')),
      travel: old?.travel || +digits(val('travel') || 0),
    }
    if (!first || !Number.isInteger(weeks) || weeks < 1 || weeks > 104 || !meta.duration) return
    const busy = all('lesson').filter((x) => !x.cancel)
    for (const x of all('exam'))
      if (!get('group', x.g)?.archived && x.date && x.time && !x.cancel) {
        const g = get('group', x.g)
        if (g)
          busy.push({
            ...x,
            teacher: g.teacher || cfg().name,
            branch: g.branch,
            room: g.room,
            duration: x.duration || g.duration,
            travel: g.travel,
          })
      }
    const calendar = []
    for (const [i, time] of chosen) {
      const offset = (i - weekday(first) + 7) % 7
      const dates = Array.from({ length: weeks }, (_, j) => addDays(first, offset + j * 7))
      const blocks = []
      for (const x of busy) {
        const delta = (Date.parse(x.date) - Date.parse(dates[0])) / 86400000
        const travel = x.branch === meta.branch ? 0 : Math.max(x.travel || 0, meta.travel)
        const same = old?.id === x.g || norm(meta.teacher) === norm(x.teacher || cfg().name)
        const room = meta.room && meta.room === x.room && meta.branch === x.branch
        if (!same && !old && !room) continue
        const start = delta * 1440 + mins(x.time)
        for (
          let n = Math.max(0, Math.floor((start - meta.duration - travel) / 10080));
          n < weeks && n * 10080 < start + x.duration + travel;
          n++
        ) {
          const at = start - n * 10080
          if (at >= 1440 + meta.duration + travel) continue
          const shared =
            old &&
            !same &&
            b.members(old.id, dates[n]).some((m) => b.members(x.g, x.date).some((y) => y.s === m.s))
          if (same || room || shared)
            blocks.push({ from: at - meta.duration - travel, to: at + x.duration + travel, x })
        }
      }
      const blocked = (t) => {
        const minute = mins(t)
        return blocks.find((r) => minute > r.from && minute < r.to)?.x
      }
      calendar.push({ i, time, dates, blocked })
    }
    return { meta, calendar }
  }
  function update() {
    const ctx = calculate()
    let total = 0,
      last = '',
      ok = !!ctx
    panel.querySelector('[data-weeks]').hidden = repeats()
    for (const [i, time] of chosen) {
      const row = panel.querySelector('[data-row="' + i + '"]'),
        data = ctx?.calendar.find((x) => x.i === i)
      const clash = time && data?.blocked(time),
        info = row.querySelector('small'),
        input = row.querySelector('input')
      if (input.value !== time) input.value = time
      info.classList.toggle('busyTime', !!clash)
      info.textContent = !data
        ? 'راجع البداية والمدة والأسابيع'
        : clash
          ? 'محجوز • ' + dayLabel(clash.date) + ' • ' + hourLabel(clash.time)
          : time
            ? hourLabel(time) + ' • أول حصة ' + dayLabel(data.dates[0]) + ' ' + shortDate(data.dates[0])
            : 'حدّد وقت الحصة'
      if (!time || clash) ok = false
      if (data) {
        total += data.dates.length
        last = [last, data.dates[data.dates.length - 1]].sort()[1]
      }
      row.querySelector('.slots').hidden = !!time && !clash && openRow !== i
      row.querySelector('[data-times]').hidden = !time || !!clash
      for (const el of row.querySelectorAll('[data-slot]')) {
        el.disabled = !data || !!data.blocked(el.dataset.slot)
        el.setAttribute('aria-pressed', String(el.dataset.slot === time))
      }
    }
    panel.querySelector('.weekTotal').textContent =
      ok && total
        ? many(total, 'حصة') +
          ' • حتى ' +
          shortDate(last) +
          (repeats() ? ' • والجدول بيكمّل لوحده كل أسبوع' : '')
        : ''
  }
  // Most groups meet at the same hour, so the other chosen days start from it.
  function setTime(i, time) {
    chosen.set(i, time)
    for (const [other, held] of chosen) if (!held) chosen.set(other, time)
    openRow = null
    update()
  }
  function draw() {
    panel.querySelector('.weekConfig').hidden = !chosen.size
    panel.querySelector('.weekRows').innerHTML = order
      .filter((i) => chosen.has(i))
      .map(
        (i) =>
          '<div class="weekRow" data-row="' +
          i +
          '"><label>' +
          names[i] +
          '<input type="time" dir="ltr" value="' +
          chosen.get(i) +
          '"></label><small></small><button type="button" class="link" data-times>غيّر من الأوقات الفاضية</button><div class="slots">' +
          Array.from({ length: 48 }, (_, j) => {
            const n = (j + 16) % 48,
              t = String(Math.floor(n / 2)).padStart(2, '0') + (n % 2 ? ':30' : ':00')
            return '<button type="button" data-slot="' + t + '">' + hourLabel(t) + '</button>'
          }).join('') +
          '</div></div>',
      )
      .join('')
    update()
  }
  function attach() {
    panel = dlg.querySelector('.weekly')
    formEl = panel.closest('form')
    panel.onclick = (ev) => {
      const button = ev.target.closest('button')
      if (!button) return
      if (button.hasAttribute('data-weekday')) {
        const i = +button.dataset.weekday
        if (chosen.has(i)) chosen.delete(i)
        else chosen.set(i, [...chosen.values()].find(Boolean) || '')
        button.setAttribute('aria-pressed', String(chosen.has(i)))
        draw()
      } else if (button.hasAttribute('data-times')) {
        const i = +button.closest('[data-row]').dataset.row
        openRow = openRow === i ? null : i
        update()
      } else if (button.dataset.slot) setTime(+button.closest('[data-row]').dataset.row, button.dataset.slot)
    }
    panel.onchange = (ev) => {
      const row = ev.target.closest('[data-row]')
      if (row && ev.target.value) setTime(+row.dataset.row, ev.target.value)
    }
    formEl.addEventListener('input', (ev) => {
      const row = ev.target.closest('[data-row]')
      if (row) chosen.set(+row.dataset.row, ev.target.value)
      if (
        row ||
        ['teacher', 'duration', 'first', 'weeks', 'repeat', 'travel', 'branch', 'room'].includes(
          ev.target.name,
        )
      )
        update()
    })
    if (chosen.size) draw()
  }
  function build(group) {
    if (!chosen.size) return []
    b.require('teach', old?.id)
    const ctx = calculate(),
      repeat = repeats()
    check(ctx, 'راجع تاريخ البداية والمدة وعدد الأسابيع من 1 إلى 104')
    const out = []
    for (const { i, time, dates, blocked } of ctx.calendar) {
      check(time, 'اختر توقيت ' + names[i])
      const clash = blocked(time)
      check(!clash, 'الموعد محجوز • ' + names[i] + ' ' + (clash?.date || ''))
      const series = uid()
      for (const date of dates)
        out.push(
          b.schedule(
            {
              ...ctx.meta,
              t: 'lesson',
              id: uid(),
              g: group.id,
              date,
              time,
              series,
              repeat,
              slot: { date, time },
              tz: cfg().tz,
              terms: { ...group },
            },
            out,
          ),
        )
    }
    return out
  }
  return { fields, attach, build }
}
function addWeekly(g) {
  const rows = all('lesson', 'g', g.id).filter((l) => l.series && !l.cancel),
    last = rows.reduce((d, l) => (l.date > d ? l.date : d), ''),
    // A schedule that is about to stop is offered again with the same days and hours.
    again = endingSchedules().includes(g)
  const picker = weeklyPicker(
    g,
    again ? weeklySlots(g.id) : [],
    again && last >= day() ? addDays(last, 1) : day(),
  )
  form(
    again ? 'كمّل المواعيد الأسبوعية' : 'إضافة مواعيد أسبوعية',
    picker.fields,
    () => {
      const added = picker.build(g)
      check(added.length, 'اختر يومًا واحدًا على الأقل')
      b.commit('teach', added, 'إضافة مواعيد أسبوعية')
      toast('اتحط في الجدول ' + many(added.length, 'حصة'))
    },
    'إضافة للجدول',
    hint([g.name, many(g.duration, 'دقيقة'), 'المواعيد الحالية هتفضل زي ما هي'].join(' • ')),
  )
  picker.attach()
}
let yearFilter = '',
  termFilter = ''
const termNames = { first: 'الترم الأول', second: 'الترم الثاني', both: 'العام كامل' }
const schoolYear = () => String(+day().slice(0, 4) - (+day().slice(5, 7) < 8 ? 1 : 0))
const yearLabel = (y) => (y ? y + '/' + (+y + 1) : 'غير مصنّفة')
const periodLabel = (g) =>
  g.academicYear ? yearLabel(g.academicYear) + ' • ' + termNames[g.semester || 'both'] : 'غير مصنّفة'
const groupLabel = (g) => {
  if (!g.academicYear) return g.name
  const periods = remember('periods', () => {
    const names = new Map()
    for (const x of all('group'))
      if (!x.archived)
        names.set(x.name, (names.get(x.name) || new Set()).add((x.academicYear || '') + (x.semester || '')))
    return names
  })
  // The year is worth reading only when the same name exists in another period.
  return g.name + (g.archived || periods.get(g.name)?.size > 1 ? ' • ' + periodLabel(g) : '')
}
function schoolYears() {
  const y = +schoolYear()
  return [
    ...new Set([
      ...groups().map((g) => g.academicYear),
      ...(cfg().schoolYears || []),
      yearFilter,
      ...[-2, -1, 0, 1, 2].map((i) => String(y + i)),
    ]),
  ]
    .filter((x) => /^\d{4}$/.test(x))
    .sort()
    .reverse()
    .map((x) => [x, yearLabel(x)])
}
function periodFields(g = {}, required = false) {
  const y = g.id ? g.academicYear || '' : yearFilter && yearFilter !== 'none' ? yearFilter : schoolYear()
  return [
    [
      'academicYear',
      'السنة الدراسية',
      [...(required ? [] : [['', 'غير مصنّفة']]), ...schoolYears()],
      y,
      required,
    ],
    [
      'semester',
      'الفصل الدراسي',
      [
        ['both', termNames.both],
        ['first', termNames.first],
        ['second', termNames.second],
      ],
      g.semester || (!g.id && termFilter) || 'both',
      true,
    ],
  ]
}
function matchesPeriod(g) {
  return (
    (!yearFilter || (g.academicYear || 'none') === yearFilter) &&
    (!termFilter || g.semester === termFilter || g.semester === 'both')
  )
}
// The year and term filter is worth its place only when there is more than one period.
const manyPeriods = () =>
  yearFilter ||
  termFilter ||
  new Set(groups().map((g) => (g.academicYear || '') + (g.semester || 'both'))).size > 1
const newYear = () =>
  form(
    'سنة دراسية جديدة',
    [['startYear', 'سنة البداية مثل 2026', 'int', +schoolYear() + 1, true]],
    (v) => {
      check(v.startYear >= 1900 && v.startYear <= 2199, 'أدخل سنة البداية من 1900 إلى 2199')
      const y = String(v.startYear)
      if (!(cfg().schoolYears || []).includes(y))
        b.commit('owner', [{ ...cfg(), schoolYears: [...(cfg().schoolYears || []), y] }], 'إضافة سنة دراسية')
      yearFilter = y
      termFilter = ''
    },
    'فتح السنة',
  )
function periodPicker() {
  return (
    '<div class="period"><div class="row"><select id="schoolYear" aria-label="السنة الدراسية">' +
    opt([['', 'كل السنوات'], ...schoolYears(), ['none', 'غير مصنّفة']], yearFilter) +
    '</select>' +
    (owner() ? btn('سنة جديدة', newYear, 'plus', 'link') : '') +
    '</div>' +
    (yearFilter === 'none'
      ? ''
      : tabs(['الكل', 'الترم الأول', 'الترم الثاني'], ['', 'first', 'second'].indexOf(termFilter), (i) => {
          termFilter = ['', 'first', 'second'][i]
          refresh()
        })) +
    '</div>'
  )
}
const weekOrder = (i) => (i + 1) % 7
// Weekly days and hours, read from the lessons of the coming two weeks or from the last held week.
function weeklySlots(id) {
  const rows = all('lesson', 'g', id).filter((l) => l.series && !l.cancel)
  let from = day(),
    to = addDays(from, 13),
    held = rows.filter((l) => l.date >= from && l.date <= to)
  if (!held.length && rows.length) {
    to = rows.reduce((d, l) => (l.date > d ? l.date : d), '')
    held = rows.filter((l) => l.date > addDays(to, -7))
  }
  const slots = new Map()
  for (const l of held) {
    const { date, time } = l.slot || l
    slots.set(weekday(date) + time, { i: weekday(date), time })
  }
  return [...slots.values()].sort((x, y) => weekOrder(x.i) - weekOrder(y.i) || x.time.localeCompare(y.time))
}
function groupTimes(id) {
  const slots = weeklySlots(id),
    names = weekNames()
  if (!slots.length) return ''
  if (new Set(slots.map((x) => x.time)).size === 1)
    return slots.map((x) => names[x.i]).join(tr(' و', ' & ')) + ' ' + hourLabel(slots[0].time)
  return slots.map((x) => names[x.i] + ' ' + hourLabel(x.time)).join('، ')
}
const stages = ['ابتدا', 'عداد', 'ثانو', 'جامع'],
  ordinals = [/اول/, /ثان|تان/, /ثالث|تالت/, /رابع/, /خامس/, /سادس/]
// School order: primary, preparatory, secondary, then first to sixth. Unknown names go last.
function gradeRank(name) {
  if (name === 'بدون صف') return 999
  const text = norm(name).replace(/[أإآ]/g, 'ا'),
    stage = stages.findIndex((x) => text.includes(x)),
    rest = stage < 0 ? text : text.split(stages[stage])[0],
    year = ordinals.findIndex((x) => x.test(rest))
  return (stage < 0 ? 50 : stage * 10) + (year < 0 ? 9 : year)
}
function setGroupPeriod(rows, copy) {
  b.require('owner')
  form(
    copy ? 'نسخ مجموعات فارغة' : 'تصنيف المجموعات',
    periodFields({}, true),
    (v) => {
      const next = rows.map((g) => ({ ...g, ...v, id: copy ? uid() : g.id }))
      const sourceIds = new Set(rows.map((g) => g.id))
      const others = groups().filter((g) => copy || !sourceIds.has(g.id))
      for (const x of next)
        check(
          ![...others, ...next].some(
            (g) =>
              g.id !== x.id &&
              norm(g.name) === norm(x.name) &&
              g.academicYear === x.academicYear &&
              g.semester === x.semester &&
              gradeOf(g) === gradeOf(x) &&
              g.subject === x.subject &&
              g.branch === x.branch,
          ),
          'توجد مجموعة مطابقة في نفس السنة والترم',
        )
      b.commit('owner', next, copy ? 'نسخ إعدادات المجموعات' : 'تصنيف المجموعات')
      yearFilter = v.academicYear
      termFilter = v.semester === 'both' ? '' : v.semester
      home(1)
    },
    copy ? 'إنشاء نسخ فارغة' : 'نقل مع السجلات',
    '<p>' +
      many(rows.length, 'مجموعة') +
      ' • ' +
      (copy
        ? 'هننسخ الاسم والتسعير والإعدادات فقط، بدون طلاب أو حصص أو مدفوعات.'
        : 'ستتغير السنة والترم مع الاحتفاظ بالطلاب وكل السجلات.') +
      '</p>',
  )
}

function groupForm(old = {}) {
  const picker = !old.id && can('teach') ? weeklyPicker() : null
  const planOrder = [
    'شهري',
    'بالحصة',
    'باقة',
    ...plans.filter((p) => !['شهري', 'بالحصة', 'باقة'].includes(p)),
  ]
  form(
    old.id ? 'تعديل المجموعة' : 'مجموعة جديدة',
    [
      ['name', 'اسم المجموعة', 'text', old.name, true],
      ['grade', 'المرحلة والصف', 'text', old.grade],
      ['plan', 'التسعير', planOrder, old.plan || 'شهري'],
      ['planHint', '<small id="planHint"></small>', 'html'],
      ['price', 'السعر', 'cash', old.price ? decimal(old.price) : '', !old.id],
      ['count', 'عدد حصص الباقة', 'int', old.count || 8, true],
      ['duration', 'مدة الحصة بالدقائق', 'int', old.duration || 60, true],
      ...(picker?.fields || []),
      ['more', 'إعدادات إضافية', 'more'],
      ['subject', 'المادة', 'text', old.subject ?? cfg().specialty],
      ...periodFields(old),
      ['capacity', 'أقصى عدد للطلاب • 1 للدرس الخاص', 'int', old.capacity || 30, true],
      ['branch', 'الفرع', 'text', old.branch || b.user.branch || 'الرئيسي'],
      ['room', 'القاعة', 'text', old.room],
      ['online', 'رابط الحصة الأونلاين', 'link', old.online],
      ['teacher', 'المدرس', 'text', old.teacher || cfg().name],
      ['travel', 'مدة الانتقال بالدقائق', 'int', old.travel || 0],
      [
        'retainOnCancel',
        'لو حصة بدأت واتلغت تفضل محسوبة على الطالب • ما عدا التعويض',
        'check',
        old.retainOnCancel,
      ],
      ['prorate', 'أول شهر يتحسب بالأيام لو الطالب بدأ متأخر', 'check', old.prorate],
      ['', hint('الحصة تتحسب على مين؟'), 'html'],
      ...statuses.slice(1).map((x, i) => ['b' + i, x, 'check', (old.bill || [1, 2]).includes(i + 1)]),
    ],
    (v) => {
      check(v.capacity && v.duration && v.count, 'راجع السعة والمدة والعدد')
      let id = old.id || uid()
      check(v.capacity >= b.members(id).length, 'السعة أقل من المسجلين')
      const group = { ...old, ...v, t: 'group', id, bill: [1, 2, 3, 4].filter((i) => v['b' + (i - 1)]) }
      if (!group.academicYear) {
        check(group.semester === 'both', 'اختر سنة دراسية لتحديد الترم')
        group.semester = ''
      } else
        check(
          !groups().some(
            (x) =>
              x.id !== id &&
              x.academicYear === group.academicYear &&
              x.semester === group.semester &&
              norm(x.name) === norm(group.name) &&
              gradeOf(x) === gradeOf(group) &&
              x.subject === group.subject &&
              x.branch === group.branch,
          ),
          'توجد مجموعة مطابقة في نفس السنة والترم',
        )
      const scheduleRows = picker?.build(group) || []
      b.commit('roster', [group, ...scheduleRows], 'حفظ مجموعة')
      if (!matchesPeriod(group)) {
        yearFilter = group.academicYear || 'none'
        termFilter = group.semester === 'both' ? '' : group.semester
      }
      if (!old.id) go(groupPage, id)
    },
  )
  picker?.attach()
  const el = (name) => dlg.querySelector('[name=' + name + ']')
  const describe = () => {
    const plan = el('plan').value,
      unit = {
        شهري: ['الشهر', 'month'],
        باقة: ['الباقة كلها', 'package'],
        بالحصة: ['الحصة', 'lesson'],
        بالساعة: ['الساعة', 'hour'],
      }[plan] || ['الاشتراك', 'plan']
    el('count').closest('label').hidden = plan !== 'باقة'
    el('price').closest('label').firstChild.data =
      tr('سعر ', 'Price per ') + tr(unit[0], unit[1]) + ' • ' + currency()
    $('#planHint').textContent =
      {
        شهري: 'مبلغ ثابت كل شهر مهما كان عدد الحصص.',
        بالحصة: 'كل حضور بيتسجل على الطالب بتمن الحصة.',
        باقة: 'الطالب بيدفع عدد حصص، وكل حضور بيخصم حصة لحد ما تخلص.',
        بالساعة: 'التمن بيتحسب من مدة الحصة.',
        عائلي: 'اشتراك واحد بيتقسم على الإخوة.',
      }[plan] || 'اشتراك له بداية ونهاية بتحددهم للطالب.'
  }
  el('plan').onchange = describe
  describe()
}
const lessons = () => {
  const ids = new Set(groups().map((g) => g.id))
  return all('lesson')
    .filter((l) => ids.has(l.g) && !l.cancel && (!self() || members(l.g, l.date).length))
    .sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time))
}
// `under` names what the heading above already says: the group or the day.
const lessonTile = (l, under = '') =>
  recordTile(
    l,
    under === 'group' ? dayLabel(l.date) : gname(l.g),
    [
      under || l.date === day() ? '' : dayLabel(l.date),
      l.kind === 'درس' ? '' : l.kind,
      l.topic,
      l.room && 'قاعة ' + l.room,
      l.date === day() && many(l.duration, 'دقيقة'),
    ]
      .filter(Boolean)
      .join(' • '),
    () => openLesson(l),
    timeBox(l.time),
    l.closed ? badge('انتهت') : l.started ? '<span class="chip live">جارية</span>' : '',
  )
const timeBox = (t) => '<span class="when">' + e(hourLabel(t)) + '</span>'
// Work the ledger does by itself when its owner opens the first screen.
function maintain() {
  const date = day()
  for (const sub of all('sub'))
    if (
      !get('group', sub.g)?.archived &&
      !get('student', sub.s)?.trash &&
      sub.auto &&
      sub.end < date &&
      !get('log', 'family-' + sub.familyId) &&
      !get('log', 'renew-' + sub.id) &&
      (!sub.freeze || sub.freeze < date)
    ) {
      try {
        b.renew(sub.id, true)
      } catch (err) {
        toast('راجع التجديد • ' + err.message)
      }
    }
  try {
    b.continueWeekly()
  } catch (err) {
    toast('راجع الجدول • ' + err.message)
  }
}
function hero(l) {
  const today = l.date === day(),
    act = can('attend') && !self()
  return (
    '<section class="hero"><div class="row">' +
    badge(l.started ? 'الحصة الجارية' : 'الحصة القادمة') +
    '<small>' +
    e(dayLabel(l.date)) +
    '</small></div><h1>' +
    e(gname(l.g)) +
    '</h1><div class="row">' +
    ic('clock-3') +
    e(
      [
        hourLabel(l.time),
        many(l.duration, 'دقيقة'),
        l.room && 'قاعة ' + l.room,
        onlineLink(l.g) && 'أونلاين',
        !self() && many(members(l.g, l.date).length, 'طالب'),
      ]
        .filter(Boolean)
        .join(' • '),
    ) +
    '</div>' +
    btn(
      act && l.started ? 'كمّل الحصة' : act && today ? 'ابدأ الحصة' : 'تفاصيل الحصة',
      () => (act && today && !l.started ? startLesson(l) : openLesson(l)),
      act && (today || l.started) ? 'circle-play' : 'calendar-days',
    ) +
    '</section>'
  )
}
function startLesson(l) {
  const run = () => {
    b.commit('attend', [{ ...l, started: Date.now() }], 'بدء حصة')
    go(session, l.id)
  }
  if (l.date === day()) return run()
  confirmDo(
    'بدء حصة ' + dayLabel(l.date),
    gname(l.g) + ' • ' + hourLabel(l.time) + ' — الحضور هيتسجل بتاريخ ' + shortDate(l.date) + '.',
    run,
    'ابدأ الحصة',
  )
}
// Online groups keep one link, and it goes with every reminder of a lesson.
const onlineLink = (g) => get('group', g)?.online || '',
  openOnline = (g) =>
    onlineLink(g) && ['افتح الحصة الأونلاين', () => send('', linkIn(onlineLink(g))), 'link'],
  lessonCall = (l) =>
    ['تذكير بحصة ' + gname(l.g) + ' ' + sayTime(l.date, l.time) + '.', onlineLink(l.g), cfg().name]
      .filter(Boolean)
      .join('\n')
function lessonSheet(l) {
  const when = dayLabel(l.date) + ' ' + tr('الساعة', 'at') + ' ' + hourLabel(l.time)
  menu(
    gname(l.g),
    [when, many(l.duration, 'دقيقة'), l.room && 'قاعة ' + l.room, l.topic].filter(Boolean).join(' • '),
    [
      // A lesson of another day is moved first, so attendance never lands on a day still to come.
      can('attend') && l.date <= day() && ['ابدأ الحصة', () => startLesson(l), 'circle-play', 'primary full'],
      openOnline(l.g),
      can('teach') && ['تغيير الميعاد', () => schedule(l.g, l), 'calendar-clock'],
      can('teach') && ['إلغاء الحصة', () => cancelLesson(l), 'calendar-off'],
      can('report') && ['رسالة لجروب الأهالي', () => announce(l.g, lessonCall(l)), 'message-circle'],
      ['صفحة المجموعة', () => go(groupPage, l.g), 'users'],
    ],
  )
}
// One text for the parents' group chat. The teacher picks the chat and sends it.
function announce(g, text, why = '') {
  b.require('report', g)
  form(
    'رسالة لجروب الأهالي',
    [['text', 'نص الرسالة', 'area', text, true]],
    (v) => send(v.text),
    'اختار الجروب وابعت',
    hint(why || 'هتفتح قايمة المشاركة علشان تختار الجروب بنفسك. مفيش رسالة بتتبعت لوحدها.'),
  )
  fieldOf('text').rows = 6
}
// Past lessons that were never opened, and opened ones that were never finished.
function pastLessons() {
  if (!can('attend') || self()) return []
  const from = addDays(day(), -21)
  return lessons().filter((l) => l.date < day() && !l.closed && (l.started || l.date >= from))
}
function pendingLessons() {
  b.require('attend')
  const rows = pastLessons(),
    idle = rows.filter((l) => !l.started && can('teach', l.g))
  return (
    '<h2>حصص محتاجة تسجيل</h2>' +
    hint('سجّل حضورها، أو عرّفنا إنها ماحصلتش، علشان الحساب والتقارير يفضلوا مظبوطين.') +
    rows
      .map(
        (l) =>
          '<section class="groupcard">' +
          lessonTile(l) +
          wrap(
            btn(
              l.started ? 'كمّل الحصة' : 'سجّل الحضور',
              () => (l.started ? go(session, l.id) : startLesson(l)),
              'circle-play',
              'primary',
            ),
            !l.started && can('teach', l.g) ? btn('ماحصلتش', () => cancelLesson(l), 'calendar-off') : '',
            !l.started && can('teach', l.g) ? btn('اتنقلت', () => schedule(l.g, l), 'calendar-clock') : '',
          ) +
          '</section>',
      )
      .join('') +
    (idle.length > 1
      ? btn(
          'كلها ماحصلتش',
          () =>
            confirmDo(
              'إلغاء الحصص اللي فاتت',
              many(idle.length, 'حصة') + ' من غير حضور هتتلغي. مفيش أي خصم على الطلاب.',
              () => dropLessons(idle, 'لم تُعقد'),
              'إلغاء الحصص',
            ),
          'calendar-off',
          'soft full',
        )
      : '') +
    (rows.length ? '' : empty('كل الحصص اتسجلت'))
  )
}
function dropLessons(rows, reason) {
  const ids = new Set(rows.map((x) => x.id))
  b.commit(
    'teach',
    [
      ...rows.map((x) => ({ ...x, cancel: true, cancelReason: reason })),
      ...all('pass')
        .filter((p) => ids.has(p.booked))
        .map((p) => ({ ...p, booked: '' })),
    ],
    'إلغاء حصص • ' + reason,
  )
}
// Groups whose weekly lessons stop within days although they still have students.
function endingSchedules() {
  if (!can('teach') || self()) return []
  const soon = addDays(day(), 7),
    recent = addDays(day(), -21)
  return groups().filter((g) => {
    if (!can('teach', g.id) || !members(g.id).length) return false
    const rows = all('lesson', 'g', g.id).filter((l) => l.series && !l.cancel)
    if (rows.length < 2 || rows.some((l) => l.repeat && l.date >= day())) return false
    const last = rows.reduce((d, l) => (l.date > d ? l.date : d), '')
    return last <= soon && last >= recent
  })
}
// Repeated appointments that could not be booked because something else holds the time.
const clashes = () =>
  can('teach') ? all('lesson').filter((l) => l.clash && l.cancel && l.date >= day() && can('teach', l.g)) : []
function clashList() {
  return (
    '<h2>مواعيد متعارضة</h2>' +
    hint('مواعيد متكررة ماتحطتش في الجدول لأن فيه ميعاد تاني في نفس الوقت. غيّر وقتها أو سيبها ملغية.') +
    clashes()
      .map(
        (l) =>
          '<section><strong>' +
          e(gname(l.g)) +
          '</strong><small>' +
          e(dayLabel(l.date) + ' • ' + hourLabel(l.time) + ' • ' + l.cancelReason) +
          '</small>' +
          wrap(
            btn('تغيير الميعاد', () => schedule(l.g, l), 'calendar-clock', 'primary'),
            btn('سيبها ملغية', () => {
              b.commit('teach', [{ ...l, clash: false }], 'تأكيد إلغاء ميعاد')
              refresh()
            }),
          ) +
          '</section>',
      )
      .join('')
  )
}
function alertRows() {
  if (self()) return ''
  const rows = []
  const add = (n, name, title, sub, fn) => {
    if (n) rows.push(tile(title, sub, fn, name, count(n), 'gold'))
  }
  const past = pastLessons()
  add(past.length, 'calendar-clock', 'حصص محتاجة تسجيل', 'فاتت ومتقفلتش أو متسجلش حضورها', () =>
    go(pendingLessons),
  )
  if (can('finance')) {
    const late = arrears()
    add(late.length, 'hand-coins', 'عليهم فلوس', 'الإجمالي ' + fmt(sum(late, 'total')), () => go(arrearsPage))
    add(renewals().length, 'refresh-cw', 'اشتراكات محتاجة تجديد', 'خلصت أو قربت تخلص', () => go(subList))
  }
  const ending = endingSchedules()
  add(ending.length, 'calendar-days', 'مواعيد هتخلص', ending.map((g) => g.name).join('، '), () =>
    ending.length === 1 ? addWeekly(ending[0]) : go(endingPage),
  )
  const held = clashes()
  add(held.length, 'triangle-alert', 'مواعيد متعارضة', 'ميعاد متكرر وقته محجوز', () => go(clashList))
  add(followRows().length, 'list-checks', 'طلاب محتاجين متابعة', 'غياب أو تأخير أو واجبات', () => go(follow))
  if (can('finance')) {
    const monthly = repeating()
    add(monthly.length, 'receipt', 'مصروفات شهرية', 'لسه متسجلتش الشهر ده', () => go(repeatingPage))
  }
  if (
    owner() &&
    space === 'main' &&
    all('student').length &&
    (cfg().backupAttempt
      ? addDays(cfg().backupAttempt, cfg().remind || 7) <= day()
      : all('log')[0]?.at.slice(0, 10) < addDays(day(), -1))
  )
    rows.push(
      tile(
        'خد نسخة أمان',
        cfg().backupAttempt
          ? 'آخر نسخة ' + dayLabel(cfg().backupAttempt)
          : 'لسه مفيش نسخة محفوظة برّه التطبيق',
        backup,
        'database',
        '',
        'gold',
      ),
    )
  return rows.length ? head('محتاج انتباهك') + box(rows) : ''
}
const endingPage = () =>
  '<h2>مواعيد هتخلص</h2>' +
  hint('آخر حصص متسجلة للمجموعات دي قربت. كمّل المواعيد علشان الجدول والتنبيهات يفضلوا شغالين.') +
  box(
    endingSchedules().map((g) => tile(groupLabel(g), groupTimes(g.id), () => addWeekly(g), 'calendar-plus')),
  )
// Shown only until a new ledger has its first group, students, schedule and attendance.
function firstSteps() {
  if (!owner() || space !== 'main' || cfg().guided) return ''
  const g = groups()[0],
    steps = [
      ['ضيف أول مجموعة', !!all('group').length, () => groupForm()],
      ['ضيف أسماء طلابك', !!all('student').length, () => pasteStudents(g?.id)],
      ['حدد مواعيد الحصص', all('lesson').length > 0, () => addWeekly(g)],
      ['خد حضور أول حصة', !!all('attendance').length, () => start(g?.id)],
    ],
    next = steps.findIndex((x) => !x[1])
  if (next < 0) return ''
  return (
    '<section class="steps"><div class="bar"><h3>خطوات البداية</h3>' +
    btn(
      'إخفاء',
      () => {
        b.commit('owner', [{ ...cfg(), guided: true }], 'إخفاء خطوات البداية')
        refresh()
      },
      '',
      'link',
    ) +
    '</div>' +
    steps
      .map(([label, done, fn], i) =>
        done
          ? '<div class="step done">' + ic('circle-check') + '<span>' + label + '</span></div>'
          : i === next
            ? btn(label, fn, 'arrow-right', 'primary full')
            : '<div class="step"><i>' + (i + 1) + '</i><span>' + label + '</span></div>',
      )
      .join('') +
    '</section>'
  )
}
function dashboard() {
  if (owner()) maintain()
  const ls = lessons(),
    daily = ls.filter((l) => l.date === day()),
    current = mins(now()),
    next =
      daily.find((l) => l.started && !l.closed) ||
      ls.find(
        (l) => !l.closed && (l.date > day() || (l.date === day() && mins(l.time) + l.duration > current)),
      ),
    examsToday = scheduledExams(day(), day(), ''),
    agenda = [
      ...daily.map((l) => ({ time: l.time, html: lessonTile(l) })),
      ...examsToday.map((x) => ({ time: x.time || '', html: examTile(x) })),
    ].sort((x, y) => x.time.localeCompare(y.time)),
    steps = firstSteps()
  let html =
    '<div class="hello"><h2>' +
    e(tr('أهلًا، ', 'Welcome, ') + (owner() ? cfg().name : b.user.name)) +
    '</h2><small>' +
    e(
      new Intl.DateTimeFormat(english() ? 'en-GB' : 'ar-EG-u-nu-latn', {
        timeZone: cfg().tz,
        weekday: 'long',
        day: 'numeric',
        month: 'long',
      }).format(new Date()),
    ) +
    '</small></div>' +
    steps
  if (next) html += hero(next)
  else if (!steps)
    html +=
      '<section class="hero"><small>جدولك</small><h1>لا توجد حصة قادمة</h1>' +
      (can('attend')
        ? btn(
            groups().length ? 'ابدأ حصة' : 'أنشئ مجموعة',
            () => (groups().length ? start() : groupForm()),
            'plus',
          )
        : '') +
      '</section>'
  if (!self())
    html += quick([
      can('attend') && groups().length && ['circle-play', 'حصة جديدة', () => start()],
      can('roster') && ['user-plus', 'طالب جديد', () => studentForm()],
      can('pay') && ['wallet', 'تحصيل', () => payment()],
      ['calendar-days', 'الجدول', () => go(calendar)],
    ])
  html += alertRows()
  if (agenda.length && !(agenda.length === 1 && daily[0] === next))
    html +=
      head('جدول اليوم') +
      '<div class="menuList"><div class="todaySummary">' +
      [
        tr('الحصص', 'Lessons') + ' ' + daily.length,
        examsToday.length && tr('الامتحانات', 'Exams') + ' ' + examsToday.length,
        tr('حصص انتهت', 'Completed') + ' ' + daily.filter((l) => l.closed).length,
      ]
        .filter(Boolean)
        .join(' • ') +
      '</div>' +
      agenda.map((x) => x.html).join('') +
      '</div>'
  if (can('finance')) {
    const rows = reportRows({ from: day(), to: day() }),
      cash = rows.filter((r) => r.cash && !r.expense && !r.internal),
      spent = rows.filter((r) => r.expense)
    html += grid(
      stat('تحصيل اليوم', fmt(sum(cash, 'cash')), () => go(entries, cash, 'تحصيل اليوم')),
      stat('مصروفات اليوم', fmt(sum(spent, 'expense')), () => go(entries, spent, 'مصروفات اليوم')),
    )
  }
  if (self()) html += students().map(studentTile).join('')
  if (space === 'demo' && owner())
    html += btn('الخروج من التجربة', () => boot('main'), 'arrow-right', 'soft full')
  return html
}
const gradeOf = (g) => g.grade?.trim() || 'بدون صف'
function gradeNames() {
  return [...new Set([...(owner() ? all('schoolgrade').map((x) => x.name) : []), ...groups().map(gradeOf)])]
}
function groupList() {
  const visible = groups().filter(matchesPeriod).sort(byName),
    upcoming = new Map()
  for (const lesson of lessons())
    if (!lesson.closed && lesson.date >= day() && !upcoming.has(lesson.g)) upcoming.set(lesson.g, lesson)
  const grades = gradeNames()
    .filter((n) => (!yearFilter && !termFilter) || visible.some((g) => gradeOf(g) === n))
    .sort((x, y) => gradeRank(x) - gradeRank(y) || collator.compare(x, y))
  const add = () =>
    form(
      'صف جديد',
      [['name', 'اسم الصف مثل أولى إعدادي', 'text', '', true]],
      (v) => {
        check(!gradeNames().some((n) => norm(n) === norm(v.name)), 'الصف موجود')
        b.commit('owner', [{ t: 'schoolgrade', id: uid(), name: v.name }], 'صف جديد')
        groupForm({ grade: v.name })
      },
      'حفظ وإضافة مجموعة',
    )
  const heading = (grade) => {
    const row = owner() && all('schoolgrade').find((x) => x.name === grade)
    return (
      '<div ' +
      (row ? pickAttr(row) : '') +
      '>' +
      head(
        grade,
        can('roster')
          ? icon('plus', 'مجموعة جديدة في ' + grade, () =>
              groupForm({ grade: grade === 'بدون صف' ? '' : grade }),
            )
          : '',
      ) +
      '</div>'
    )
  }
  const card = (g) => {
    const next = upcoming.get(g.id),
      times = groupTimes(g.id)
    return (
      '<section class="groupcard" ' +
      pickAttr(g) +
      '>' +
      tile(
        groupLabel(g),
        [many(members(g.id).length, 'طالب'), can('finance') ? g.plan + ' ' + fmt(g.price) : '']
          .filter(Boolean)
          .join(' • '),
        () => go(groupPage, g.id),
        'users',
      ) +
      (times || next
        ? '<small class="when2">' +
          ic('clock-3') +
          '<span>' +
          e(times || dayLabel(next.date) + ' • ' + hourLabel(next.time)) +
          '</span></small>'
        : '') +
      (can('attend')
        ? wrap(
            btn('حصة جديدة', () => start(g.id), 'circle-play', 'primary'),
            can('finance') ? btn('دفع الشهر', () => go(dues, g.id), 'wallet') : '',
          )
        : '') +
      '</section>'
    )
  }
  return (
    (manyPeriods() ? periodPicker() : '') +
    (can('roster') ? primary('مجموعة جديدة', () => groupForm(), 'plus') : '') +
    (!visible.length ? empty('لا توجد مجموعات هنا بعد') : '') +
    grades
      .map(
        (grade) =>
          (grades.length > 1 || grade !== 'بدون صف' ? heading(grade) : '') +
          visible
            .filter((g) => gradeOf(g) === grade)
            .map(card)
            .join(''),
      )
      .join('') +
    wrap(
      can('teach') && visible.length ? btn('لائحة الشرف', () => go(honors), 'trophy') : '',
      owner() ? btn('صف جديد', add, 'plus') : '',
      owner() && groups().length && !manyPeriods() ? btn('سنة جديدة', newYear, 'plus') : '',
    ) +
    (visible.length && owner() ? hint('اضغط مطوّلًا على أي مجموعة علشان تنقلها أو تنسخها أو تحذفها.') : '')
  )
}
function groupPage(id) {
  b.require('read', id)
  let g = get('group', id),
    a = members(id)
  if (g.archived) return empty('المجموعة في السلة')
  const coming = lessons().filter((x) => x.g === id && x.date >= day() && !x.closed),
    done = lessons().filter((x) => x.g === id && x.date === day() && x.closed),
    month = day().slice(0, 7)
  const row = (s) => {
    const marks = all('attendance', 's', s.id).filter(
      (x) => x.g === id && x.state && x.date.slice(0, 7) === month && !get('lesson', x.l)?.cancel,
    )
    return (
      '<div class="person">' +
      recordTile(
        s,
        s.name,
        s.code +
          (marks.length
            ? ' • حضر ' + marks.filter((x) => attending(x.state)).length + ' من ' + marks.length + ' الشهر ده'
            : ''),
        () => go(profile, s.id),
        'user-round',
      ) +
      quickWhats(s, id) +
      '</div>'
    )
  }
  return (
    '<h2>' +
    e(groupLabel(g)) +
    '</h2><div class="meta"><span>' +
    e(
      [
        groupTimes(id),
        g.grade,
        g.subject,
        norm(g.teacher) !== norm(cfg().name) && g.teacher,
        g.branch !== 'الرئيسي' && g.branch,
        g.room && 'قاعة ' + g.room,
        g.online && 'أونلاين',
        can('finance') ? g.plan + ' ' + fmt(g.price) : '',
        manyPeriods() && g.academicYear && periodLabel(g),
      ]
        .filter(Boolean)
        .join(' • '),
    ) +
    '</span>' +
    (can('roster', id) ? btn('تعديل', () => groupForm(g), 'pencil', 'link') : '') +
    '</div>' +
    (can('attend') ? primary('ابدأ الحصة', () => start(id), 'circle-play') : '') +
    quick([
      can('finance') && ['wallet', 'دفع الشهر', () => go(dues, id)],
      can('roster') && ['user-plus', 'طالب جديد', () => studentForm(id)],
      can('attend') && !self() && ['table-2', 'كشف الحضور', () => go(attendanceSheet, id)],
      can('teach') && ['calendar-days', 'مواعيد أسبوعية', () => addWeekly(g)],
      can('teach') && ['notebook-pen', 'واجب', () => go(homework, id)],
      can('grade') && ['timer', 'امتحان', () => go(exams, id)],
      can('report') && ['message-circle', 'رسائل', () => groupMessages(id)],
      can('report') && ['file-text', 'تقارير', () => go(batch, id)],
    ]) +
    head(
      'الحصص',
      (can('teach') ? btn('موعد', () => schedule(id), 'plus', 'link') : '') +
        btn('التقويم', () => go(calendar, day(), 'شهر', id), '', 'link'),
    ) +
    (box([...done, ...coming.slice(0, 2)].map((l) => lessonTile(l, 'group'))) ||
      '<section class="hint">مفيش مواعيد جاية. حدد المواعيد الأسبوعية علشان الجدول والتنبيهات يشتغلوا.</section>') +
    head('الطلاب' + (a.length ? ' • ' + a.length : '')) +
    (a.length > 6
      ? searchList(a, row)
      : searchList(a, row).replace('class="search"', 'class="search" hidden')) +
    (!a.length && can('roster')
      ? wrap(
          btn('لصق قايمة أسماء', () => pasteStudents(id), 'clipboard-paste'),
          btn('استيراد من إكسل', () => importFile(id), 'upload'),
        )
      : '')
  )
}
const studentTile = (s) =>
  recordTile(s, s.name, s.code + ' • ' + (s.grade || 'طالب'), () => go(profile, s.id), 'user-round')
let searchData
function searchList(arr, fn = studentTile, extra = false, middle = '') {
  searchData = { arr, fn, extra }
  return (
    '<label class="search">' +
    ic('search') +
    '<input id="q" type="search" aria-label="البحث" placeholder="الاسم أو الكود أو الهاتف"></label>' +
    middle +
    '<div id="results"></div>'
  )
}
function bindSearch(query, previousLimit) {
  const q = $('#q')
  if (!q) {
    searchData = null
    return
  }
  let { arr, fn, extra } = searchData,
    limit = previousLimit || (stack.slice(-1)[0]?.page === session ? arr.length : 40)
  if (query) q.value = query
  searchData.showAll = () => {
    if (limit < arr.length) {
      limit = arr.length
      update()
    }
  }
  function update() {
    clearPicks()
    searchData.limit = limit
    const results = $('#results')
    results.querySelectorAll('[data-a]').forEach((n) => actions.delete(+n.dataset.a))
    let items = b.search(q.value, arr)
    let other =
      extra && q.value
        ? (Array.isArray(extra) ? extra : groups())
            .filter((g) => norm(groupLabel(g) + ' ' + g.subject).includes(norm(q.value)))
            .map((g) => recordTile(g, groupLabel(g), g.subject, () => go(groupPage, g.id), 'users'))
            .join('')
        : ''
    $('#results').innerHTML =
      other +
      (items
        .slice(0, limit)
        .map((x) => fn(x))
        .join('') || (!other ? empty(arr.length || q.value ? 'لا توجد نتائج' : 'لسه مفيش طلاب هنا') : '')) +
      (items.length > limit
        ? btn(
            'عرض المزيد',
            () => {
              limit += 40
              update()
            },
            'plus',
            'soft full',
          )
        : '')
  }
  q.oninput = update
  q.onkeydown = (ev) => {
    if (ev.key !== 'Enter') return
    const matches = arr.filter(
      (s) =>
        s.code === digits(q.value.trim()) ||
        s.token === q.value.trim() ||
        s.token.split('-').join('').slice(0, 20) === q.value.trim(),
    )
    const current = stack.slice(-1)[0]
    if (current?.page === session && matches.length === 1) {
      let l = current.args[0],
        s = matches[0]
      confirmDo('تأكيد الحضور', s.name + ' • ' + s.code, () => mark(l, s.id, 1))
    } else if (current?.page === session && matches.length === 0)
      confirmDo(
        'راجع الكود',
        'لا يوجد كود مطابق هنا. راجع المجموعة أو احجز تعويضًا من ملف الطالب.',
        () => go(studentList),
        'بحث بالطلاب',
      )
  }
  update()
}
let rosterScope = { year: '', term: '', group: '' }
function matchingGroups(year, term) {
  return groups().filter(
    (g) =>
      (!year || (g.academicYear || 'none') === year) &&
      (!term || g.semester === term || g.semester === 'both'),
  )
}
function filterStudents() {
  const { year, term, group } = rosterScope
  form(
    'تصفية الطلاب',
    [
      ['year', 'السنة الدراسية', [['', 'كل السنوات'], ...schoolYears(), ['none', 'غير مصنّفة']], year],
      [
        'term',
        'الفصل الدراسي',
        [
          ['', 'الترمان'],
          ['first', 'الترم الأول'],
          ['second', 'الترم الثاني'],
        ],
        term,
      ],
      ['group', 'المجموعة', [['', 'كل المجموعات'], ...options(groups())], group],
    ],
    (v) => {
      rosterScope = v
    },
    'عرض الطلاب',
  )
  const y = dlg.querySelector('[name=year]'),
    t = dlg.querySelector('[name=term]'),
    g = dlg.querySelector('[name=group]')
  function sync() {
    if (y.value === 'none') t.value = ''
    t.disabled = y.value === 'none'
    const list = matchingGroups(y.value, t.value)
    g.innerHTML = opt(
      [['', 'كل المجموعات'], ...list.map((x) => [x.id, [gradeOf(x), groupLabel(x)].join(' • ')])],
      g.value,
    )
  }
  y.onchange = t.onchange = sync
  sync()
}
function studentList() {
  const globalSearch = stack[stack.length - 1]?.page === studentList
  const { year, term, group } = globalSearch ? {} : rosterScope
  const scoped = !!(year || term || group)
  const list = matchingGroups(year, term).filter((g) => !group || g.id === group)
  const memberships = new Map()
  for (const g of list)
    for (const m of all('member', 'g', g.id)) {
      if (!can('read', g.id, m.s) || m.start === m.end) continue
      if (!memberships.has(m.s)) memberships.set(m.s, new Set())
      memberships.get(m.s).add(groupLabel(g))
    }
  const people = students().filter((s) => !scoped || memberships.has(s.id))
  const row = (s) =>
    recordTile(
      s,
      s.name,
      [s.code, ...(memberships.get(s.id) || [])].join(' • '),
      () => go(profile, s.id),
      'user-round',
    )
  if (globalSearch) return '<h2>بحث</h2>' + searchList(people, row, true)
  const label = group
    ? gname(group)
    : [year === 'none' ? 'غير مصنّفة' : year ? yearLabel(year) : '', termNames[term]]
        .filter(Boolean)
        .join(' • ')
  const target = group || (scoped ? list[0]?.id : undefined)
  return searchList(
    people,
    row,
    scoped ? list : true,
    (can('roster')
      ? quick([
          ['user-plus', 'إضافة طالب', () => studentForm(target)],
          ['clipboard-paste', 'لصق أسماء', () => pasteStudents(target)],
          ['upload', 'استيراد', () => importFile(target)],
          can('export') && ['download', 'تصدير', () => exportStudents(b.search($('#q').value, people))],
        ])
      : '') +
      head('الطلاب • ' + people.length, self() ? '' : btn('تصفية الطلاب', filterStudents, 'users', 'link')) +
      (scoped
        ? '<div class="undoBar"><span>' +
          e(label) +
          '</span>' +
          btn(
            'مسح التصفية',
            () => {
              rosterScope = {}
              refresh()
            },
            'x',
            'link',
          ) +
          '</div>'
        : ''),
  )
}
function studentForm(g, old, again = false) {
  if (!old && !groups().length) return groupForm()
  const s = old || {}
  form(
    old ? 'بيانات الطالب' : 'طالب جديد',
    [
      ['name', 'اسم الطالب', 'text', s.name, true],
      !old && groupField(g),
      ['phone', 'هاتف ولي الأمر', 'tel', s.phone],
      ['studentPhone', 'هاتف الطالب', 'tel', s.studentPhone],
      !old && ['again', 'احفظ وضيف طالب تاني بعده', 'check', again],
      ['more', old ? 'بيانات أكتر' : 'صورة وبيانات إضافية', 'more'],
      ['photo', 'صورة الطالب من الملفات • اختياري', 'file'],
      s.photo && ['clearPortrait', 'إزالة الصورة من الملف والكارنيه', 'check'],
      old && ['grade', 'الصف', 'text', s.grade],
      old && ['code', 'الكود', 'text', s.code, true],
      ['school', 'المدرسة', 'text', s.school],
      ['address', 'العنوان', 'text', s.address],
      ['family', 'رمز الأسرة • نفس الرمز للإخوة', 'text', s.family],
      ['note', 'ملاحظات داخلية', 'area', s.note],
      ['mainReports', 'ولي الأمر يستلم النتايج والتقارير', 'check', s.mainReports ?? true],
      ['mainFinance', 'ولي الأمر يستلم الحساب والإيصالات', 'check', s.mainFinance ?? true],
    ],
    async (v) => {
      if (v.photo) v.photo = await portrait(v.photo)
      else v.photo = v.clearPortrait ? null : s.photo
      delete v.clearPortrait
      const { again: another, g: into, ...info } = v
      if (old) {
        info.code = digits(info.code).trim()
        check(/^\d{1,12}$/.test(info.code), 'الكود أرقام بس')
        check(!all('student').some((x) => x.id !== old.id && x.code === info.code), 'الكود ده مع طالب تاني')
        return b.commit('roster', [{ ...old, ...info }], 'تعديل طالب') && undefined
      }
      const id = b.student(info.name, into, { ...info, grade: get('group', into).grade })
      if (!another) return go(profile, id)
      refresh()
      studentForm(into, null, true)
      toast('اتضاف ' + info.name.trim())
      return false
    },
    old ? 'حفظ' : 'إضافة',
  )
}
function profile(id, k = 0) {
  const s = get('student', id),
    ms = personal('member', id).filter((m) => m.start !== m.end && !get('group', m.g)?.archived),
    now = ms.filter((m) => active(m, day())),
    finance = can('finance'),
    staff = !self(),
    edit = staff && can('roster')
  const names = ['نظرة عامة', 'الحضور', 'الواجبات', 'الامتحانات', 'الأداء']
  if (finance) names.push('الحساب')
  if (staff) {
    if (personal('order', id).length) names.push('المذكرات')
    if (personal('pass', id).length) names.push('التعويضات')
    names.push('الملاحظات')
    if (owner()) names.push('التغييرات')
  }
  const title = names[k]
  let body = ''
  if (!k) body = overview(s, ms, now)
  if (title === 'الحضور') body = attendanceHistory(id)
  if (title === 'الحساب') body = studentAccount(s, now)
  if (title === 'الملاحظات')
    body =
      primary('ملاحظة', () => note(id), 'pencil') +
      (s.note ? '<section><small>ملاحظات داخلية</small>' + e(s.note) + '</section>' : '') +
      personal('note', id)
        .slice()
        .reverse()
        .map(
          (n) =>
            '<section><small>' +
            e(dayLabel(n.date)) +
            '</small>' +
            e(n.text) +
            (n.file
              ? '<audio controls style="max-width:100%" src="data:' +
                e(n.file.type) +
                ';base64,' +
                e(n.file.data) +
                '"></audio>'
              : '') +
            '</section>',
        )
        .join('')
  if (title === 'التغييرات')
    body = table(
      ['الحدث', 'التاريخ'],
      all('log')
        .filter((x) => x.refs.some((r) => r.includes(id)))
        .reverse()
        .map((r) => [r.label, longDate(r.at.slice(0, 10))]),
    )
  if (title === 'التعويضات') body = passes(id)
  if (title === 'المذكرات')
    body = table(
      ['الصنف', 'الحالة'],
      personal('order', id).map((r) => [get('product', r.product).name, r.status]),
    )
  if (['الواجبات', 'الامتحانات', 'الأداء'].includes(title)) body = academic(id, title)
  if (title === 'الأداء') body += scoreHistory(id)
  return (
    '<h2>' +
    e(s.name) +
    '</h2><section class="pupil"><div class="row">' +
    (s.photo
      ? '<img alt="صورة الطالب" class="portrait" src="' + e(s.photo) + '">'
      : '<span class="ic">' + ic('user-round') + '</span>') +
    '<div class="grow"><strong>' +
    e([s.grade, s.school].filter(Boolean).join(' • ') || s.name) +
    '</strong><small>' +
    e('كود ' + s.code) +
    '</small></div>' +
    (edit ? btn('تعديل', () => studentForm(null, s), 'pencil', 'link') : '') +
    '</div></section>' +
    tabs(names, k, (i) => replace(profile, id, i)) +
    body
  )
}
function overview(s, ms, now) {
  const id = s.id,
    finance = can('finance'),
    staff = !self(),
    edit = staff && can('roster'),
    month = day().slice(0, 7),
    seen = personal('attendance', id).filter(
      (x) => x.state && x.date.slice(0, 7) === month && !get('lesson', x.l)?.cancel,
    ),
    total = finance ? owedTotal(id) : 0,
    balance = finance ? b.balance(id) : null,
    kin = staff && can('roster') ? siblingsOf(s) : [],
    subs = finance
      ? personal('sub', id)
          .slice()
          .sort((x, y) => y.start.localeCompare(x.start))
      : [],
    current = subs.filter((x) => x.end >= day() && !x.transferredTo),
    past = subs.filter((x) => !current.includes(x))
  const people = edit
    ? [
        s.phone &&
          !(s.parents || []).some((p) => p.phone === s.phone) && [
            'ولي الأمر',
            s.phone,
            () => studentForm(null, s),
          ],
        ...(s.parents || []).map((p, i) => [
          p.name + (p.relation ? ' • ' + p.relation : ''),
          p.phone,
          () => guardian(s, i),
        ]),
        s.studentPhone && ['الطالب', s.studentPhone, () => studentForm(null, s)],
      ].filter(Boolean)
    : []
  return (
    (staff
      ? quick([
          reachable(s) && ['phone', 'اتصال', () => call(s)],
          can('report') && ['message-circle', 'رسالة', () => message(s)],
          can('pay') && ['wallet', 'تحصيل', () => payment(id, now[0]?.g)],
          can('report') && ['file-text', 'تقرير', () => reportStudent(id)],
        ])
      : '') +
    (finance
      ? '<section class="owed"><div class="row"><span class="grow">' +
        (total ? 'المستحق عليه' : 'مفيش عليه فلوس') +
        '</span>' +
        (total ? '<b>' + e(fmt(total)) + '</b>' : '') +
        '</div>' +
        (total ? '<small>' + e(dueSummary(b.owed(id)).join(' • ')) + '</small>' : '') +
        (balance.debt < 0 ? '<small>له رصيد زيادة ' + e(fmt(-balance.debt)) + '</small>' : '') +
        (balance.wallet > 0 ? '<small>في المحفظة ' + e(fmt(balance.wallet)) + '</small>' : '') +
        '</section>'
      : '') +
    (seen.length
      ? '<section><div class="row"><span class="grow">حضور الشهر ده</span><b>' +
        e(seen.filter((x) => attending(x.state)).length + ' من ' + seen.length) +
        '</b></div>' +
        meter((100 * seen.filter((x) => attending(x.state)).length) / seen.length) +
        '</section>'
      : '') +
    head('المجموعات') +
    (box(
      ms
        .slice()
        .sort((x, y) => y.start.localeCompare(x.start))
        .map((m) =>
          tile(
            gname(m.g),
            m.end
              ? (m.end > day() ? 'لحد ' : 'انتهت ') + dayLabel(m.end)
              : m.start > day()
                ? 'هيبدأ ' + dayLabel(m.start)
                : groupTimes(m.g) || 'من ' + dayLabel(m.start),
            () => go(groupPage, m.g),
            'users',
          ),
        ),
    ) || empty('مش في أي مجموعة')) +
    (current.length ? head('الاشتراك') + box(current.map(subTile)) : '') +
    (people.length || edit
      ? head('التواصل', edit ? btn('ولي أمر', () => guardian(s), 'plus', 'link') : '') +
        people
          .map(
            ([name, phone, fn]) =>
              '<div class="person">' +
              tile(name, phone, fn, 'user-round') +
              icon('phone', 'اتصال ' + name, () => dial(phone)) +
              (can('report', null, s.id)
                ? icon('message-circle', 'واتساب ' + name, () =>
                    toWhatsApp(phone, 'السلام عليكم، بخصوص ' + s.name + '\n' + cfg().name),
                  )
                : '') +
              '</div>',
          )
          .join('') +
        (people.length ? '' : empty('ضيف رقم ولي الأمر علشان تقدر تتواصل معاه'))
      : '') +
    (kin.length
      ? head('إخوة أو نفس الرقم') +
        box(
          kin.map((x) =>
            tile(
              x.name,
              [x.code, x.grade].filter(Boolean).join(' • '),
              () => go(profile, x.id),
              'users',
              edit && !(s.family && x.family === s.family) ? badge('مش مربوطين') : '',
            ),
          ),
        ) +
        (edit && kin.some((x) => !(s.family && x.family === s.family))
          ? btn('اربطهم كأسرة واحدة', () => linkFamily(s, kin), 'users', 'soft full')
          : '')
      : '') +
    (staff
      ? head('إجراءات تانية') +
        tools([
          finance && ['calendar-plus', 'اشتراك', () => subscribe(id, now)],
          finance && ['banknote', 'السعر والخصم', () => discount(s)],
          finance && ['receipt', 'رسوم', () => charge(id)],
          can('finance') && cfg().stock !== false && ['package', 'مذكرة', () => order(id)],
          edit && ['refresh-cw', 'نقل أو إيقاف', () => transfer(s, now)],
          edit && ['id-card', 'كارنيه', () => cards([s])],
          can('attend') && ['pencil', 'ملاحظة', () => note(id)],
          owner() && ['database', 'أرشفة', () => archiveOne(s)],
        ])
      : '') +
    (past.length
      ? '<details class="more"><summary>اشتراكات سابقة • ' +
        past.length +
        '</summary>' +
        box(past.map(subTile)) +
        '</details>'
      : '')
  )
}
function attendanceHistory(id) {
  const rows = personal('attendance', id)
    .filter((a) => a.state && !get('lesson', a.l)?.cancel)
    .sort((x, y) => y.date.localeCompare(x.date))
  if (!rows.length) return empty('لسه مفيش حضور متسجل')
  const n = (k) => rows.filter((x) => x.state === k).length,
    single = rows.every((a) => a.g === rows[0].g),
    titles = rows.map((a) => [!single && gname(a.g), get('lesson', a.l)?.topic].filter(Boolean).join(' • ')),
    wide = titles.some(Boolean)
  return (
    '<div class="counts">' +
    [1, 2, 3, 4]
      .filter((k) => n(k) || k === 1 || k === 3)
      .map((k) => '<div class="st' + k + '"><b>' + n(k) + '</b><small>' + statuses[k] + '</small></div>')
      .join('') +
    '</div>' +
    table(
      ['التاريخ', wide && 'الحصة', 'الحالة'].filter(Boolean),
      rows.map((a, i) => [
        fullDay(a.date),
        ...(wide ? [titles[i]] : []),
        statuses[a.state] +
          (a.state === 2 && a.late ? ' • ' + many(a.late, 'دقيقة') : '') +
          (a.free ? ' • من غير خصم' : ''),
      ]),
    )
  )
}
function studentAccount(s, now) {
  const total = owedTotal(s.id),
    due = b.owed(s.id)
  return (
    '<section class="owed"><div class="row"><span class="grow">' +
    (total ? 'المستحق عليه' : 'مفيش عليه فلوس') +
    '</span>' +
    (total ? '<b>' + e(fmt(total)) + '</b>' : '') +
    '</div>' +
    due
      .map(
        (x) =>
          '<div class="row"><small class="grow">' +
          e(dueName(x)) +
          '</small><small>' +
          e(fmt(x.left)) +
          '</small></div>',
      )
      .join('') +
    '</section>' +
    wrap(
      can('pay') ? btn('تحصيل', () => payment(s.id, now[0]?.g), 'wallet', 'primary') : '',
      total && can('report') ? btn('تذكير', () => remind(s), 'message-circle') : '',
      btn('رسوم', () => charge(s.id), 'receipt'),
    ) +
    entries(personal('entry', s.id), 'كشف الطالب').replace('<h2>', '<h3>').replace('</h2>', '</h3>')
  )
}
// Same phone is only a hint. The teacher confirms who belongs to the family.
function linkFamily(s, kin) {
  form(
    'ربط الإخوة',
    kin.map((x, i) => ['s' + i, x.name + ' • ' + x.code, 'check', true]),
    (v) => {
      const picked = kin.filter((x, i) => v['s' + i])
      check(picked.length, 'اختر أخ واحد على الأقل')
      const family = s.family || picked.find((x) => x.family)?.family || 'F' + s.code
      b.commit(
        'roster',
        [s, ...picked].map((x) => ({ ...x, family })),
        'ربط إخوة',
      )
      toast('اتربطوا كأسرة واحدة')
    },
    'ربط',
    hint('الربط بيسهّل دفع الإخوة مع بعض والاشتراك العائلي، وكل طالب بيفضل له ملفه وحسابه.'),
  )
}
function subscribe(s, ms, then, from = day()) {
  check(ms.length, 'ضيف الطالب لمجموعة الأول')
  const lasts = (g) => {
    const group = get('group', g),
      week = weeklySlots(g).length
    return group.plan === 'باقة' && week ? Math.ceil(group.count / week) * 7 + 13 : 30
  }
  form(
    'اشتراك جديد',
    [
      ['g', 'المجموعة', ms.map((m) => [m.g, gname(m.g)]), null, true],
      ['price', '<p id="subPrice" class="hint"></p>', 'html'],
      ['start', 'البداية', 'date', from, true],
      ['end', 'النهاية', 'date', addDays(from, lasts(ms[0].g)), true],
      ['more', 'سماح وترحيل وتجديد تلقائي', 'more'],
      ['due', 'الاستحقاق', 'date', from],
      ['grace', 'السماح بالأيام', 'int', 0],
      ['carry', 'ترحيل حصص الباقة عند التجديد', 'check'],
      owner() && ['auto', 'تجديد تلقائي عند فتح المالك للدفتر بعد انتهاء الدورة', 'check'],
    ],
    (v) => {
      let g = get('group', v.g)
      check(
        !['بالحصة', 'بالساعة', 'درس خاص', 'مراجعة'].includes(g.plan),
        'اختر خطة اشتراك في إعدادات المجموعة',
      )
      if (g.plan === 'شهري') v.end = monthEnd(v.start)
      if (g.plan === 'عائلي') {
        const first = get('student', s),
          siblings = members(v.g, v.start).filter(
            (x) => x.id !== s && first.family && x.family === first.family,
          )
        check(siblings.length, 'حدّد نفس رمز الأسرة في بيانات الإخوة المسجلين بالمجموعة أولًا')
        return form(
          'الأبناء المشمولون',
          siblings.map((x, i) => ['s' + i, x.name + ' • ' + x.code, 'check', true]),
          (selected) => {
            const family = [first, ...siblings.filter((x, i) => selected['s' + i])]
            check(family.length > 1, 'اختر ابنًا آخر على الأقل')
            let total = quote(g, first, v.start),
              amounts = shares(total, family.length)
            v.siblings = family.slice(1).map((x) => x.id)
            form(
              'اشتراك الأسرة',
              [],
              () => {
                b.subscribe(s, v.g, v.start, v.end, v)
                return then?.()
              },
              'اعتماد الاشتراك',
              '<p>الإجمالي بعد شروط الطالب الأول • ' +
                fmt(total) +
                '</p>' +
                table(
                  ['الاسم', 'النصيب'],
                  family.map((x, i) => [x.name, fmt(amounts[i])]),
                ),
            )
          },
          'مراجعة',
        )
      }
      confirmDo(
        'اعتماد الاشتراك',
        sname(s) +
          ' • ' +
          g.plan +
          (g.plan === 'باقة' ? ' • ' + many(g.count, 'حصة') : '') +
          ' • ' +
          fmt(quote(g, get('student', s), v.start)) +
          ' • ' +
          longDate(v.start) +
          ' — ' +
          longDate(v.end),
        () => {
          b.subscribe(s, v.g, v.start, v.end, v)
          return then?.()
        },
      )
    },
    'مراجعة',
  )
  const show = () => {
    const g = get('group', fieldOf('g').value)
    $('#subPrice').textContent =
      g.plan +
      (g.plan === 'باقة' ? ' • ' + many(g.count, 'حصة') : '') +
      ' • ' +
      fmt(quote(g, get('student', s), fieldOf('start').value || day()))
  }
  fieldOf('g').onchange = () => {
    fieldOf('end').value = addDays(fieldOf('start').value || day(), lasts(fieldOf('g').value))
    show()
  }
  show()
}
function subTile(x) {
  const done = get('log', 'renew-' + x.id) || get('log', 'family-' + x.familyId)
  return tile(
    x.plan.plan + (x.plan.plan === 'شهري' ? ' ' + monthName(x.start.slice(0, 7)) : ''),
    [
      gname(x.g),
      x.transferredTo
        ? 'تم نقل الحصص ' + dayLabel(x.transferredOn)
        : 'من ' + shortDate(x.start) + ' حتى ' + shortDate(x.end),
      x.freeze >= day() && 'مجمّد',
    ]
      .filter(Boolean)
      .join(' • '),
    () =>
      menu(sname(x.s) + ' • ' + x.plan.plan, 'من ' + dayLabel(x.start) + ' حتى ' + dayLabel(x.end), [
        !x.transferredTo && !done && ['تجديد', () => renewSheet(x), 'refresh-cw', 'primary full'],
        ['تجميد أو تفعيل', () => freezeSheet(x), 'clock-3'],
        owner() &&
          x.auto && [
            'إلغاء التجديد التلقائي',
            () => {
              b.commit('owner', [{ ...x, auto: false }], 'تعطيل تجديد')
              refresh()
            },
            'x',
          ],
      ]),
    'calendar-clock',
    badge(x.plan.plan === 'باقة' ? 'باقي ' + many(b.remaining(x), 'حصة') : done ? 'اتجدد' : fmt(x.share)),
  )
}
function subList() {
  b.require('finance')
  const rows = renewals(),
    ready = rows.filter((x) => x.sub && !x.sub.familyId && ['used', 'over'].includes(x.state))
  return (
    '<h2>اشتراكات محتاجة تجديد</h2>' +
    (ready.length > 1
      ? primary('جدّد لـ ' + many(ready.length, 'طالب') + ' مرة واحدة', () => renewMany(ready), 'refresh-cw')
      : '') +
    (box(
      rows.map((x) =>
        recordTile(
          x.student,
          x.student.name,
          gname(x.g) + (x.sub ? ' • حتى ' + dayLabel(x.sub.end) : ''),
          () => (x.sub ? renewSheet(x.sub) : subscribe(x.student.id, [{ g: x.g }])),
          x.sub ? 'refresh-cw' : 'plus',
          badge(renewalNames[x.state] + (x.state === 'few' ? ' ' + x.left : '')),
          ['used', 'over', 'none'].includes(x.state) ? 'gold' : '',
        ),
      ),
    ) || empty('كل الاشتراكات شغالة')) +
    hint('اضغط على الطالب علشان تجدد له وتحصّل في نفس الوقت.')
  )
}
function start(g) {
  const run = (l) => {
    b.commit('attend', [{ ...l, started: Date.now() }], 'بدء حصة')
    go(session, l.id)
  }
  const begin = (id) => {
    const open = lessons().find((l) => l.g === id && l.started && !l.closed)
    if (open) return go(session, open.id)
    const planned = lessons().find((l) => l.g === id && l.date === day() && !l.closed)
    if (planned) return run(planned)
    const extra = b.lesson(id, day(), now())
    try {
      b.schedule(extra)
    } catch (err) {
      return confirmDo(
        'فيه ميعاد قريب',
        readable(err.message) + '. ابدأ الحصة عادي لو الوقتين مش هيتداخلوا.',
        () => run(extra),
        'ابدأ برضه',
      )
    }
    run(extra)
  }
  const list = groups()
  if (g) return begin(g)
  if (list.length === 1) return begin(list[0].id)
  menu(
    'حصة جديدة',
    'اختار المجموعة وابدأ الحضور على طول.',
    list.map((x) => [groupLabel(x), () => begin(x.id), 'users']),
  )
}
function openLesson(l) {
  if (self() || !can('attend'))
    return menu(
      gname(l.g),
      [dayLabel(l.date), hourLabel(l.time), l.topic, l.branch, l.room && 'قاعة ' + l.room]
        .filter(Boolean)
        .join(' • '),
      [openOnline(l.g)],
    )
  if (l.started || l.closed) return go(session, l.id)
  lessonSheet(l)
}
let undoBatch
const att = (l, s) => get('attendance', l + '_' + s)
function roster(l) {
  const ids = new Set([
    ...members(l.g, l.date).map((x) => x.id),
    ...all('attendance', 'l', l.id).map((a) => a.s),
    ...all('pass')
      .filter((p) => p.booked === l.id)
      .map((p) => p.s),
  ])
  return [...ids]
    .map((id) => get('student', id))
    .filter(Boolean)
    .sort(byName)
}
function mark(l, s, state, out = false, extra = {}) {
  const q = $('#q')?.value,
    y = scrollY,
    limit = searchData?.limit
  const save = (more = {}) => {
    b.mark(l, [{ s, state, out, makeup: passFor(l, s), ...extra, ...more }])
    if (dlg.open) dlg.close()
    render(y, q, limit)
  }
  try {
    save()
  } catch (err) {
    if (!planStop(err.message)) throw err
    stoppedSheet(get('lesson', l), s, err.message, save)
  }
}
const passFor = (l, s) => all('pass', 's', s).find((x) => x.booked === l)?.id
// Why an attendance mark could not be charged, in words that are safe to show in class.
const stopText = {
  [stops.none]: 'محتاج اشتراك',
  [stops.used]: 'خلصت الحصص',
  [stops.cycle]: 'خلصت الحصص',
  [stops.frozen]: 'الاشتراك متجمد',
  [stops.limit]: 'راجع حسابه',
}
const planStop = (message) => stopText[message] || ''
function whyStopped(l, s) {
  try {
    b.marking(l.id, [{ s, state: 1, makeup: passFor(l.id, s) }])
    return ''
  } catch (err) {
    return err.message
  }
}
// The student is never skipped or charged silently: the teacher decides.
function stoppedSheet(l, s, reason, save) {
  const finance = can('finance', l.g),
    sub = all('sub', 's', s)
      .filter((x) => x.g === l.g && !x.transferredTo)
      .sort((x, y) => y.start.localeCompare(x.start))[0],
    lapsed = [stops.none, stops.used, stops.cycle].includes(reason)
  const then = () => {
    try {
      save()
    } catch (err) {
      refresh()
      toast(err.message)
    }
  }
  menu(sname(s), planStop(reason), [
    finance &&
      lapsed &&
      sub &&
      sub.start <= l.date && [
        'جدّد وسجّل حضوره',
        () => renewSheet(sub, then, l.date),
        'refresh-cw',
        'primary full',
      ],
    finance &&
      lapsed &&
      !sub && [
        'اعمل اشتراك وسجّل حضوره',
        () => subscribe(s, [{ g: l.g }], then, l.date),
        'plus',
        'primary full',
      ],
    finance &&
      reason === stops.frozen && [
        'فك التجميد وسجّله',
        () => {
          b.commit('finance', [{ ...sub, freeze: null }], 'تفعيل الاشتراك')
          then()
        },
        'clock-3',
        'primary full',
      ],
    reason === stops.limit &&
      can('pay') && ['تحصيل', () => payment(s, l.g, l.id, true), 'wallet', 'primary full'],
    ['سجّله من غير خصم', () => save({ free: true }), 'user-check'],
    ['ملف الطالب', () => go(profile, s), 'user-round'],
  ])
}
function markRest(l, rows) {
  const stuck = rows.filter((s) => planStop(whyStopped(l, s.id))),
    able = rows.filter((s) => !stuck.includes(s))
  const show = () => replace(session, l.id, 0)
  if (!able.length) {
    show()
    return toast('الباقيين محتاجين تجديد. اضغط «حاضر» على كل واحد واختار.')
  }
  confirmDo(
    'حضور جماعي',
    'هيتسجل حضور ' +
      many(able.length, 'طالب') +
      '، والحالات اللي اتسجلت هتفضل زي ما هي' +
      (stuck.length ? '. ومحتاج تجديد الأول: ' + stuck.map((s) => s.name).join('، ') : ''),
    () => markMany(l, able, 1, stuck.length ? show : null),
    'تسجيل الحضور',
  )
}
function markMany(l, rows, state, then) {
  b.mark(
    l.id,
    rows.map((s) => ({ s: s.id, state, makeup: passFor(l.id, s.id) })),
  )
  undoBatch = { id: l.id, items: rows.map((s) => att(l.id, s.id)) }
  then?.()
}
const sinceStart = (l) => {
  const n = Math.max(0, Math.floor((Date.now() - l.started) / 60000))
  return n ? many(n, 'دقيقة') : tr('لسه بادئة', 'Just started')
}
const nextLesson = (g, but) =>
  lessons().find((x) => x.g === g && x.id !== but && !x.started && x.date > day())
const fullDay = (d) => weekNames()[weekday(d)] + ' ' + shortDate(d)
let scoreButtons = true
const scoring = () => (owner() ? cfg().scoring !== false : scoreButtons)
function lessonTools(l, un, here) {
  const untouched =
    !all('attendance', 'l', l.id).some((x) => x.state) && !all('entry', 'l', l.id).length && can('teach', l.g)
  menu('أدوات الحصة', '', [
    un.length > 1 && ['تحديد طلاب', () => markSome(l, un), 'list-checks'],
    can('teach', l.g) && ['الدرس والواجب', () => go(homework, l.g, l.id), 'notebook-pen'],
    can('pay', l.g) && ['تحصيل الحصة', () => go(lessonCash, l.id), 'wallet'],
    ['المقاعد', () => go(seats, l.id), 'layout-grid'],
    ['اختيار عشوائي', () => pick(l, here), 'star'],
    ['طالب زائر', () => visitor(l), 'user-plus'],
    can('finance') && ['مصروف', () => expense(l), 'banknote'],
    can('teach', l.g) && [
      scoring() ? 'إخفاء أزرار التقييم' : 'إظهار أزرار التقييم',
      () => {
        if (owner()) b.commit('owner', [{ ...cfg(), scoring: !scoring() }], 'أزرار التقييم')
        else scoreButtons = !scoreButtons
        refresh()
      },
      'pencil',
    ],
    untouched && [
      'رجوع عن بدء الحصة',
      () => {
        // An unplanned lesson leaves nothing behind; a planned one returns to the timetable.
        b.commit(
          'teach',
          [l.series ? { ...l, started: null } : { ...l, cancel: true, cancelReason: 'بدأت بالخطأ' }],
          'رجوع عن بدء حصة',
        )
        back()
      },
      'rotate-ccw',
    ],
    can('teach', l.g) && ['إلغاء الحصة', () => cancelLesson(l), 'calendar-off'],
  ])
}
function markSome(l, un) {
  form(
    'تسجيل محدد',
    [
      ['state', 'الحالة', statuses.slice(1).map((x, i) => [i + 1, x])],
      ...un.map((s, i) => ['s' + i, s.name + ' • ' + s.code, 'check']),
    ],
    (v) => {
      const picked = un.filter((s, i) => v['s' + i])
      check(picked.length, 'اختر طالبًا لم يُسجّل بعد')
      const stuck = +v.state < 3 ? picked.filter((s) => planStop(whyStopped(l, s.id))) : []
      check(!stuck.length, 'محتاجين تجديد الأول: ' + stuck.map((s) => s.name).join('، '))
      markMany(l, picked, +v.state)
    },
    'تسجيل',
  )
}
const lessonTopic = (l) =>
  form('عنوان الدرس', [['topic', 'الدرس', 'text', l.topic]], (v) =>
    b.commit('teach', [{ ...get('lesson', l.id), ...v }], 'درس'),
  )
// One text for the parents' chat: counts only, never a name, a mark or an amount.
function lessonText(l, a) {
  const states = a.map((s) => att(l.id, s.id)?.state || 0).filter(Boolean),
    next = nextLesson(l.g, l.id)
  return [
    'حصة ' + gname(l.g) + ' • ' + sayDay(l.date),
    l.topic && 'الدرس: ' + l.topic,
    ...all('hw', 'g', l.g)
      .filter((x) => x.l === l.id)
      .map((x) => 'الواجب: ' + x.name + ' • التسليم ' + sayDay(x.due)),
    states.length && 'الحضور: ' + states.filter(attending).length + ' من ' + states.length,
    next && 'الحصة الجاية: ' + sayTime(next.date, next.time),
    cfg().name,
  ]
    .filter(Boolean)
    .join('\n')
}
function missedLine(s, l) {
  const rows = all('attendance', 's', s)
    .filter((x) => x.g === l.g && x.state && x.date <= l.date && !get('lesson', x.l)?.cancel)
    .sort((x, y) => y.date.localeCompare(x.date))
  const run = rows.findIndex((x) => x.state < 3),
    n = run < 0 ? rows.length : run
  return n > 1 ? 'غاب آخر ' + n + ' حصص' : 'أول غياب من فترة'
}
function lessonCash(id) {
  const l = get('lesson', id)
  b.require('pay', l.g)
  const here = roster(l).filter((s) => attending(att(id, s.id)?.state)),
    late = here.filter((s) => owedTotal(s.id)),
    got = all('entry', 'l', id).filter((x) => x.cash > 0)
  return (
    '<h2>تحصيل الحصة</h2>' +
    hint([gname(l.g), dayLabel(l.date), hourLabel(l.time)].join(' • ')) +
    '<div class="grid"><section class="figure"><small>اتحصّل في الحصة</small><b>' +
    e(fmt(sum(got, 'cash'))) +
    '</b></section><section class="figure"><small>باقي على الحاضرين</small><b>' +
    e(fmt(late.reduce((n, s) => n + owedTotal(s.id), 0))) +
    '</b></section></div>' +
    (box(
      late.map((s) =>
        recordTile(
          s,
          s.name,
          dueSummary(b.owed(s.id)).join(' • '),
          () => payment(s.id, l.g, id, true),
          'user-round',
          '<b class="amount">' + e(fmt(owedTotal(s.id))) + '</b>',
        ),
      ),
    ) || empty(here.length ? 'كل الحاضرين مسددين' : 'سجّل الحضور الأول')) +
    btn('تحصيل من طالب تاني', () => payment('', l.g, id, true), 'wallet', 'soft full')
  )
}
function session(id, mode = -1) {
  const l = get('lesson', id)
  b.require('attend', l.g)
  const a = roster(l),
    state = (s) => att(id, s.id)?.state || 0,
    un = a.filter((s) => !state(s)),
    here = a.filter((s) => attending(state(s))),
    live = l.date === day() && l.started && !l.closed
  const lead =
    '<h2>' +
    e(gname(l.g)) +
    '</h2><div class="rosterHead"><div class="row"><small class="grow">' +
    e(
      [dayLabel(l.date), hourLabel(l.time), l.topic, l.room && 'قاعة ' + l.room, l.closed && 'انتهت']
        .filter(Boolean)
        .join(' • '),
    ) +
    '</small>' +
    (live ? '<bdi id="timer">' + sinceStart(l) + '</bdi>' : '') +
    '</div><div class="row"><strong>' +
    here.length +
    ' حاضر من ' +
    a.length +
    '</strong><div class="grow"><div class="track"><i style="width:' +
    Math.round((here.length * 100) / (a.length || 1)) +
    '%"></i></div></div></div></div>'
  if (l.closed)
    return (
      lead +
      summary(l, a) +
      (owner()
        ? btn(
            'إعادة فتح',
            () =>
              form('إعادة فتح', [['reason', 'السبب', 'text', '', true]], (v) =>
                b.commit('owner', [{ ...l, closed: false }], 'إعادة فتح • ' + v.reason),
              ),
            'rotate-ccw',
            'soft full',
          )
        : '')
    )
  if (live)
    timer = setInterval(() => {
      const t = $('#timer')
      if (t) t.textContent = sinceStart(l)
    }, 10000)
  // Empty states are left out, so the filters stay on one line.
  const filters = ['الكل', ...statuses]
      .map((name, i) => ({ k: i - 1, name, n: i ? a.filter((s) => state(s) === i - 1).length : a.length }))
      .filter((x) => x.k < 0 || x.n || x.k === mode),
    undo = undoBatch?.id === id
  return (
    lead +
    '<div class="classbar">' +
    (un.length
      ? btn('حضور الباقي (' + un.length + ')', () => markRest(l, un), 'user-check', 'primary')
      : '') +
    btn('إنهاء الحصة', () => go(review, id), 'circle-check', un.length ? 'soft' : 'primary') +
    btn('أدوات', () => lessonTools(l, un, here), 'ellipsis-vertical') +
    '</div>' +
    (onlineLink(l.g)
      ? wrap(
          btn(...openOnline(l.g)),
          can('report', l.g) ? btn('ابعت الرابط', () => announce(l.g, lessonCall(l)), 'message-circle') : '',
        )
      : '') +
    (undo
      ? '<div class="undoBar"><span>' +
        e('اتسجل ' + undoBatch.items.length + ' مرة واحدة') +
        '</span>' +
        btn(
          'تراجع',
          () => {
            b.mark(
              id,
              undoBatch.items.filter((x) => att(id, x.s)?.op === x.op).map((x) => ({ s: x.s, state: 0 })),
            )
            undoBatch = null
            refresh()
          },
          'rotate-ccw',
          'link',
        ) +
        '</div>'
      : '') +
    (a.length
      ? // One status for everybody needs no filter.
        (filters.length > 2
          ? tabs(
              filters.map((x) => x.name + ' • ' + x.n),
              filters.findIndex((x) => x.k === mode),
              (i) => replace(session, id, filters[i].k),
            )
          : '') +
        searchList(
          a.filter((x) => mode < 0 || state(x) === mode),
          (s) => rollCard(l, s, att(id, s.id), state(s)),
        ) +
        (a.length > 6 ? btn('إنهاء الحصة', () => go(review, id), 'circle-check', 'soft full') : '')
      : empty('ضيف طلاب للمجموعة الأول') +
        (can('roster', l.g)
          ? wrap(
              btn('طالب جديد', () => studentForm(l.g), 'user-plus', 'primary'),
              btn('لصق قايمة أسماء', () => pasteStudents(l.g), 'clipboard-paste'),
            )
          : ''))
  )
}
function studentActions(l, s, r) {
  const state = r?.state || 0
  menu(s.name, [s.code, statuses[state], r?.free && 'من غير خصم'].filter(Boolean).join(' • '), [
    attending(state) &&
      !r.exit &&
      l.date === day() && ['انصراف', () => mark(l.id, s.id, state, true), 'clock-3'],
    state && ['إلغاء التسجيل', () => mark(l.id, s.id, 0), 'rotate-ccw'],
    (r?.units || r?.fee) && [
      'سجّله من غير خصم',
      () => mark(l.id, s.id, state, false, { free: true }),
      'user-check',
    ],
    r?.free && ['احسب الحصة عليه', () => mark(l.id, s.id, state, false, { free: false }), 'wallet'],
    [
      'مشاركة +1',
      () => {
        b.commit(
          'attend',
          [{ t: 'participation', id: uid(), g: l.g, l: l.id, s: s.id, date: l.date }],
          'مشاركة',
        )
        refresh()
        toast('اتسجلت مشاركة لـ ' + s.name)
      },
      'star',
    ],
    ['ملاحظة', () => note(s.id, l.id), 'pencil'],
    can('pay') && ['تحصيل', () => payment(s.id, l.g, l.id, true), 'wallet'],
    can('finance') && cfg().stock !== false && ['تسليم مذكرة', () => order(s.id, l.id), 'package'],
    state >= 3 && ['منح تعويض', () => givePass(l, s.id), 'refresh-cw'],
    reachable(s) && ['اتصال', () => call(s), 'phone'],
    ['ملف الطالب', () => go(profile, s.id), 'user-round'],
  ])
}
function pick(l, here) {
  check(here.length, 'سجّل الحضور أولًا')
  let seen = l.picks || [],
    left = here.filter((x) => !seen.includes(x.id))
  if (!left.length) {
    seen = []
    left = here
  }
  let s = shuffle(left)[0]
  b.commit('attend', [{ ...l, picks: [...seen, s.id] }], 'اختيار')
  refresh()
  confirmDo(
    'الاختيار العشوائي',
    s.name,
    () =>
      b.commit(
        'attend',
        [{ t: 'participation', id: uid(), g: l.g, l: l.id, s: s.id, date: l.date }],
        'مشاركة',
      ),
    'تسجيل مشاركة',
  )
}
function visitor(l) {
  const others = students().filter((s) => !roster(l).some((x) => x.id === s.id))
  check(others.length, 'مفيش طلاب من مجموعات تانية')
  form(
    'طالب زائر',
    [studentField('', others)],
    (v) => mark(l.id, v.s, 1, false, { trial: true }),
    'تأكيد الحضور',
    hint('حصة تجربة من غير أي رسوم، والطالب بيفضل في مجموعته زي ما هو.'),
  )
}
function summary(l, a) {
  const state = (s) => att(l.id, s.id)?.state || 0,
    absent = a.filter((s) => state(s) === 3),
    rows = all('entry', 'l', l.id),
    t = totals(rows),
    got = rows.filter((r) => r.cash > 0),
    marks = all('quick', 'g', l.g).filter((x) => x.l === l.id && quickValue(x))
  const time = (v) =>
    v
      ? new Date(v).toLocaleTimeString(english() ? 'en-GB' : 'ar-EG-u-nu-latn', {
          timeZone: l.tz,
          hour: '2-digit',
          minute: '2-digit',
        })
      : '—'
  return (
    '<div class="counts">' +
    [1, 2, 3, 4, 0]
      .map((k) => [k, a.filter((s) => state(s) === k).length])
      .filter(([k, n]) => n || k === 1 || k === 3)
      .map(([k, n]) => '<div class="st' + k + '"><b>' + n + '</b><small>' + statuses[k] + '</small></div>')
      .join('') +
    '</div>' +
    box(
      can('teach', l.g) &&
        tile(
          l.topic ? 'الدرس: ' + l.topic : 'اكتب عنوان الدرس',
          'بيظهر في الجدول وفي رسالة الجروب',
          () => lessonTopic(l),
          'book-open',
        ),
      can('teach', l.g) &&
        tile(
          'واجب الحصة',
          all('hw', 'g', l.g)
            .filter((x) => x.l === l.id)
            .map((x) => x.name)
            .join(' • ') || 'لسه مفيش واجب متسجل',
          () => go(homework, l.g, l.id),
          'notebook-pen',
        ),
      can('report', l.g) &&
        tile(
          'ملخص لجروب الأهالي',
          'رسالة واحدة من غير أسماء ولا درجات',
          () => announce(l.g, lessonText(l, a)),
          'message-circle',
        ),
      can('pay', l.g) &&
        tile('تحصيل الحصة', 'الحاضرين اللي عليهم فلوس', () => go(lessonCash, l.id), 'wallet'),
    ) +
    (absent.length
      ? head('الغايبين • ' + absent.length) +
        absent
          .map(
            (s) =>
              '<div class="person">' +
              recordTile(s, s.name, missedLine(s.id, l), () => go(profile, s.id, 1), 'user-round') +
              callButton(s) +
              (can('report', l.g) && recipients(s).length
                ? icon('message-circle', 'رسالة غياب ' + s.name, () => compose(s, fillTemplate('غياب', s)))
                : '') +
              '</div>',
          )
          .join('')
      : '') +
    (can('finance')
      ? head('حساب الحصة') +
        '<div class="grid three">' +
        stat('رسوم', fmt(t.fee), () => go(entries, rows, 'الحصة')) +
        stat('مقبوض', fmt(sum(got, 'cash')), () => go(entries, got, 'الحصة')) +
        stat('مصروفات', fmt(t.expense), () => go(entries, rows, 'الحصة')) +
        '</div>'
      : '') +
    '<details class="more"><summary>كشف الأسماء بالتفصيل</summary>' +
    table(
      ['الطالب', 'الحالة', 'الدخول', 'الخروج'],
      a.map((s) => {
        const r = att(l.id, s.id)
        return [
          s.name,
          statuses[r?.state || 0] + (r?.free ? ' • من غير خصم' : '') + (r?.trial ? ' • تجربة' : ''),
          time(r?.enter),
          time(r?.exit),
        ]
      }),
    ) +
    (marks.length
      ? table(
          ['الطالب', 'واجب', 'تركيز', 'اختبار'],
          marks.map((x) => [sname(x.s), x.hw, x.focus, x.quiz == null ? '—' : x.quiz + '/' + x.max]),
        )
      : '') +
    '</details>'
  )
}
function review(id) {
  const l = get('lesson', id),
    a = roster(l),
    un = a.filter((s) => !att(id, s.id)?.state)
  return (
    '<h2>مراجعة الحصة</h2>' +
    hint([gname(l.g), dayLabel(l.date), hourLabel(l.time)].join(' • ')) +
    (un.length
      ? '<section class="notice"><strong>' +
        e(un.length === 1 ? 'طالب لسه متسجلش' : un.length + ' طلاب لسه متسجلوش') +
        '</strong><p>' +
        e(un.map((s) => s.name).join('، ')) +
        '</p>' +
        wrap(
          btn('ارجع للكشف', () => {
            stack.pop()
            replace(session, id, 0)
          }),
          btn(
            'تسجيل غياب',
            () =>
              confirmDo(
                'تسجيل غياب',
                'هيتسجل غياب: ' + un.map((s) => s.name).join('، '),
                () => {
                  b.mark(
                    id,
                    un.map((s) => ({ s: s.id, state: 3, makeup: passFor(id, s.id) })),
                  )
                },
                'تسجيل غياب',
              ),
            'x',
          ),
        ) +
        '</section>'
      : '') +
    primary(
      'تأكيد الإغلاق',
      () => {
        const x = get('lesson', id)
        if (!x.closed) b.commit('attend', [{ ...x, closed: true, ended: Date.now() }], 'إغلاق')
        back()
        toast('الحصة اتقفلت')
      },
      'check',
    ) +
    summary(l, a)
  )
}
const methods = ['نقد', 'InstaPay', 'تحويل بنكي', 'محفظة إلكترونية']
function payment(id, g, l, stay = false) {
  const ss = students()
  check(ss.length, 'أضف طالبًا أولًا')
  const key = uid()
  form(
    'تحصيل',
    [
      studentField(id, ss),
      ['owed', '<div id="owed" class="owed" aria-live="polite" hidden></div>', 'html'],
      ['value', 'المبلغ', 'cash', '', true],
      ['method', 'وسيلة الدفع', methods],
      ['more', 'تاريخ سابق أو حركة تانية', 'more'],
      ['date', 'تاريخ الدفع', 'date', day(), true],
      [
        'type',
        'نوع الحركة',
        ['سداد', 'إيداع', 'محفظة', ...(can('refund') ? ['رد سداد', 'استرداد محفظة', 'إعفاء'] : [])],
      ],
      ['split', 'توزيع على أكثر من طالب', 'check'],
      can('finance') && ['allocate', 'أختار البنود بنفسي', 'check'],
      ['g', 'المجموعة', [['', 'عام'], ...options(groups())], g],
      ['ref', 'رقم العملية أو ملاحظة', 'text'],
      ['box', 'الخزنة', 'text', b.user.box || 'الرئيسية'],
    ],
    (v) => {
      check(v.date <= day(), 'راجع تاريخ الدفع')
      const date = v.date === day() ? undefined : v.date,
        shared = { method: v.method, ref: v.ref, box: v.box, date, l, g: v.g, type: v.type },
        item = { s: v.s, g: v.g, value: v.value, type: v.type, l, box: v.box, date }
      const finish = (id) => {
        if (!id) return
        if (!stay) return go(receipt, id)
        toast('اتسجل • إيصال ' + get('receipt', id).number)
      }
      const settle = (parts) => {
        const plan = b.settling(parts, shared, key)
        return form(
          'مراجعة الدفعة',
          [],
          () => finish(b.settle(parts, shared, key)),
          'تأكيد وإصدار إيصال',
          planTable(plan, parts),
        )
      }
      const preview = (items) => {
        const debt = new Map()
        const debtAfter = (r) => {
          const current = debt.get(r.s) ?? b.balance(r.s).debt
          const next =
            current +
            (['إيداع', 'استرداد محفظة'].includes(r.type) ? 0 : r.type === 'رد سداد' ? r.value : -r.value)
          debt.set(r.s, next)
          return fmt(next)
        }
        form(
          'مراجعة الدفعة',
          [],
          () => finish(b.payment(items, v.method, v.ref, key)),
          'تأكيد وإصدار إيصال',
          table(
            ['الطالب', 'الحركة', 'المبلغ', 'الدين بعدها'],
            items.map((r) => [
              sname(r.s),
              r.appliedTo ? get('entry', r.appliedTo).label : r.type,
              fmt(r.value),
              debtAfter(r),
            ]),
          ) +
            '<p>الإجمالي • ' +
            fmt(v.value) +
            '</p>',
        )
      }
      const clears = ['سداد', 'محفظة'].includes(v.type)
      if (v.allocate) {
        check(!v.split && clears, 'حدّد طالبًا واحدًا واختر سداد أو محفظة')
        const charges = b.openCharges(v.s)
        check(charges.length, 'لا توجد رسوم مفتوحة على الطالب')
        form(
          'توزيع الدفعة على البنود',
          charges.map((r, i) => [
            'c' + i,
            [dayLabel(r.date), gname(r.g), r.label, 'متبقي ' + fmt(r.left)].join(' • '),
            'cash',
          ]),
          (amounts) => {
            const result = charges
              .map((r, i) => {
                let value = amounts['c' + i]
                check(
                  value <= r.left && (!r.item || !value || value === r.left),
                  'راجع المتبقي على كل بند وسدّد النسخة بالكامل',
                )
                return { ...item, g: r.g, appliedTo: r.id, value }
              })
              .filter((r) => r.value)
            check(result.length && sum(result, 'value') === v.value, 'مجموع التوزيع لا يساوي الدفعة')
            preview(result)
          },
          'مراجعة',
          hint('ثمن المذكرة بيتسدد كامل. لو سبت الاختيار للتطبيق بيسدد الأقدم الأول.') + partsLeft,
        )
        countParts(v.value)
        return false
      }
      if (v.type === 'رد سداد') {
        const choices = personal('entry', v.s).filter((x) => b.refundable(x) > 0 && can('refund', x.g))
        check(choices.length, 'لا توجد إيصالات سداد قابلة للرد')
        return form(
          'الدفعة الأصلية',
          [
            [
              'reverse',
              'الإيصال والمتاح',
              choices.map((x) => [
                x.id,
                'رقم ' + get('receipt', x.receipt).number + ' • ' + fmt(b.refundable(x)),
              ]),
              null,
              true,
            ],
            ['reason', 'سبب الاسترداد', 'text', '', true],
          ],
          (d) => {
            let original = get('entry', d.reverse)
            check(b.refundable(original) >= v.value, 'المبلغ أكبر من المتاح')
            preview([{ ...item, ...d, g: original.g }])
          },
          'معاينة',
        )
      }
      if (v.split) {
        check(v.type === 'سداد', 'التوزيع للسداد فقط')
        const first = get('student', v.s),
          family = [first, ...siblingsOf(first)],
          list = family.length > 1 ? family : [first, ...ss.filter((x) => x.id !== first.id)]
        // Brothers and sisters start with what each one owes; any extra is left for the teacher.
        let rest = family.length > 1 ? v.value : 0
        const start = list.map((s) => {
          const part = Math.min(rest, owedTotal(s.id))
          rest -= part
          return part ? tidy(part) : ''
        })
        form(
          'توزيع ' + fmt(v.value),
          list.map((s, i) => [
            's' + i,
            s.name + ' • ' + s.code + (owedTotal(s.id) ? ' • عليه ' + fmt(owedTotal(s.id)) : ''),
            'cash',
            start[i],
          ]),
          (values) => {
            const parts = list.map((s, i) => ({ s: s.id, value: values['s' + i] })).filter((r) => r.value)
            check(sum(parts, 'value') === v.value, 'التوزيع لا يساوي الدفعة')
            settle(parts)
          },
          'مراجعة',
          partsLeft,
        )
        countParts(v.value)
        return false
      }
      return clears ? settle([{ s: v.s, value: v.value }]) : preview([item])
    },
    'مراجعة',
  )
  let filled = ''
  const show = () => {
    const box = $('#owed'),
      s = get('student', fieldOf('s').value),
      value = fieldOf('value'),
      total = s ? owedTotal(s.id) : 0
    box.hidden = !s
    box.innerHTML = s ? owedBox(s, total) : ''
    if (value.value === filled) value.value = filled = total && !hide ? tidy(total) : ''
  }
  fieldOf('s').onchange = show
  show()
}
// How much of a payment still has no owner while its parts are typed.
const partsLeft = '<p id="partsLeft" class="owed" aria-live="polite"></p>'
function countParts(total) {
  const form = dlg.querySelector('form'),
    show = () => {
      let used = 0
      for (const input of form.querySelectorAll('input[inputmode=decimal]')) {
        // An unfinished number is explained when the form is sent.
        try {
          used += moneyIn(input.value)
        } catch {
          continue
        }
      }
      $('#partsLeft').textContent =
        used === total
          ? 'الدفعة متوزعة كلها'
          : used < total
            ? 'لسه ' + fmt(total - used) + ' من غير توزيع'
            : 'التوزيع زيادة ' + fmt(used - total)
    }
  form.addEventListener('input', show)
  show()
}
// What the family owes, in words, above the amount.
function owedBox(s, total) {
  const credit = -b.balance(s.id).debt,
    wallet = b.balance(s.id).wallet,
    kin = siblingsOf(s).filter((x) => owedTotal(x.id))
  return (
    '<div class="row"><span class="grow">' +
    (total ? 'المطلوب' : 'مفيش عليه فلوس') +
    '</span>' +
    (total ? '<b>' + e(fmt(total)) + '</b>' : '') +
    '</div>' +
    (total ? '<small>' + e(dueSummary(b.owed(s.id)).join(' • ')) + '</small>' : '') +
    (credit > 0 ? '<small>له رصيد زيادة ' + e(fmt(credit)) + '</small>' : '') +
    (wallet > 0 ? '<small>في محفظته ' + e(fmt(wallet)) + '</small>' : '') +
    (kin.length
      ? '<small>' +
        e('الإخوة: ' + kin.map((x) => x.name + ' ' + fmt(owedTotal(x.id))).join('، ')) +
        '</small>' +
        btn(
          'حصّل للإخوة مع بعض',
          () => {
            fieldOf('split').checked = true
            fieldOf('value').value = tidy(
              total +
                sum(
                  kin.map((x) => ({ n: owedTotal(x.id) })),
                  'n',
                ),
            )
            fieldOf('split').closest('details').open = true
          },
          'users',
          'link',
        )
      : '')
  )
}
const dueName = (x) =>
  x.month
    ? 'اشتراك ' + monthName(x.month)
    : x.label === 'حصة' || x.item
      ? x.label
      : x.label + ' ' + dayLabel(x.date)
// Similar dues are counted together, so ten lessons stay one short line.
function dueSummary(rows) {
  const parts = new Map()
  for (const x of rows) {
    const name = dueName(x),
      held = parts.get(name) || { n: 0, left: 0 }
    parts.set(name, { n: held.n + 1, left: held.left + x.left })
  }
  // The total stands beside this line, so a single debt is not priced twice.
  return [...parts].map(
    ([name, x]) => (x.n > 1 ? x.n + ' × ' : '') + name + (parts.size > 1 ? ': ' + fmt(x.left) : ''),
  )
}
function planTable(plan, parts) {
  const many = parts.length > 1,
    paid = sum(parts, 'value'),
    left = sum(
      parts.map((x) => ({ n: Math.max(0, owedTotal(x.s) - x.value) })),
      'n',
    )
  return (
    (many ? '' : '<h3>' + e(sname(parts[0].s)) + '</h3>') +
    table(
      [...(many ? ['الطالب'] : []), 'البند', 'المبلغ'],
      plan.items.map((x) => [...(many ? [sname(x.s)] : []), itemName(x), fmt(x.paid)]),
    ) +
    '<div class="owed"><div class="row"><span class="grow">الإجمالي</span><b>' +
    e(fmt(paid)) +
    '</b></div><div class="row"><span class="grow">الباقي بعد الدفع</span><b>' +
    e(fmt(left)) +
    '</b></div></div>' +
    (plan.months.length
      ? hint(
          (many ? 'هيتسجل عليهم: ' : 'هيتسجل عليه: ') +
            [...new Set(plan.months.map((x) => 'اشتراك ' + monthName(x.month)))].join('، ') +
            '.',
        )
      : '') +
    hint('التسجيل يدوي، تأكد إن الفلوس وصلت.')
  )
}
const siblingsOf = (s) =>
  students().filter(
    (x) => x.id !== s.id && ((s.family && x.family === s.family) || (s.phone && x.phone === s.phone)),
  )
const homeGroup = (s) => {
  const now = all('member', 's', s).filter((m) => active(m, day()) && !get('group', m.g)?.archived)
  return now.length === 1 ? now[0].g : ''
}
// Everyone who owes money now: the ledger balance plus taught months that were never billed.
function arrears() {
  return remember('arrears', () => {
    const months = new Map()
    for (const g of groups())
      for (const [s, list] of b.unbilled(g.id)) months.set(s, (months.get(s) || []).concat(list))
    return students()
      .map((s) => ({ s: s.id, student: s, total: b.balance(s.id).debt + sum(months.get(s.id) || [], 'fee') }))
      .filter((x) => x.total > 0)
      .sort((x, y) => y.total - x.total || byName(x.student, y.student))
  })
}
const owedTotal = (s) => remember('owed', () => new Map(arrears().map((x) => [x.s, x.total]))).get(s) || 0
const reminded = new Set()
function arrearsPage(g = '') {
  b.require('finance')
  const everyone = arrears(),
    inGroup = (x, id) => all('member', 's', x.s).some((m) => m.g === id && m.start !== m.end),
    late = groups().filter((x) => everyone.some((y) => inGroup(y, x.id))),
    rows = g ? everyone.filter((x) => inGroup(x, g)) : everyone
  return (
    '<h2>عليهم فلوس</h2>' +
    (late.length > 1
      ? chooser('المجموعة', [['', 'كل المجموعات'], ...options(late)], g, (v) => replace(arrearsPage, v))
      : '') +
    '<div class="grid">' +
    '<section class="figure"><small>الإجمالي</small><b>' +
    e(fmt(sum(rows, 'total'))) +
    '</b></section><section class="figure"><small>عدد الطلاب</small><b>' +
    rows.length +
    '</b></section></div>' +
    searchList(
      rows.map((x) => x.student),
      (s) =>
        '<section class="bill" ' +
        pickAttr(s) +
        '>' +
        nameBar(s, '<b class="amount">' + e(fmt(owedTotal(s.id))) + '</b>') +
        '<small>' +
        e(dueSummary(b.owed(s.id)).join(' • ')) +
        '</small>' +
        wrap(
          btn('تحصيل', () => payment(s.id, g, undefined, true), 'wallet', 'primary'),
          can('report')
            ? btn(reminded.has(day() + s.id) ? 'اتفتحت الرسالة' : 'تذكير', () => remind(s), 'message-circle')
            : '',
          callButton(s),
        ) +
        '</section>',
    )
  )
}
function remind(s) {
  check(!hide, 'أظهر المبالغ الأول')
  compose(s, fillTemplate('سداد', s), 'finance', () => reminded.add(day() + s.id))
}
// Package and term students whose lessons are over, are about to be, or never had a plan.
const renewalNames = {
  used: 'خلصت الحصص',
  over: 'انتهى الاشتراك',
  none: 'مفيش اشتراك',
  few: 'باقي',
  soon: 'قرب ينتهي',
}
function renewals() {
  return remember('renewals', () => {
    const date = day(),
      soon = addDays(date, 7),
      rows = [],
      families = new Set()
    for (const g of groups()) {
      if (!needsPlan.includes(g.plan) || !can('finance', g.id)) continue
      for (const s of members(g.id)) {
        const subs = all('sub', 's', s.id)
            .filter((x) => x.g === g.id && !x.transferredTo)
            .sort((x, y) => x.start.localeCompare(y.start)),
          sub = subs[subs.length - 1]
        if (sub?.familyId) {
          if (families.has(sub.familyId)) continue
          families.add(sub.familyId)
        }
        const left = sub?.plan.plan === 'باقة' ? b.remaining(sub) : Infinity,
          state = !sub
            ? 'none'
            : sub.start > date
              ? ''
              : left <= 0
                ? 'used'
                : sub.end < date
                  ? 'over'
                  : left <= 1
                    ? 'few'
                    : sub.end <= soon
                      ? 'soon'
                      : ''
        if (state) rows.push({ student: s, g: g.id, sub, state, left })
      }
    }
    const order = Object.keys(renewalNames)
    return rows.sort(
      (x, y) => order.indexOf(x.state) - order.indexOf(y.state) || byName(x.student, y.student),
    )
  })
}
const needsPlan = ['باقة', 'فترة متجددة', 'ترم', 'سنة', 'كورس مكثف', 'عائلي']
const planLine = (plan, s, date) =>
  [plan.plan, plan.plan === 'باقة' && many(plan.count, 'حصة'), fmt(quote(plan, get('student', s), date))]
    .filter(Boolean)
    .join(' • ')
function renewSheet(sub, then, by = '') {
  b.require('finance', sub.g)
  // For a lesson being recorded now, the new subscription must already cover its date.
  const fair = b.renewalStart(sub),
    start = by && fair > by ? by : fair,
    group = get('group', sub.g),
    changed =
      !sub.familyId &&
      group.plan === sub.plan.plan &&
      (group.price !== sub.plan.price || (group.plan === 'باقة' && group.count !== sub.plan.count))
  form(
    'تجديد • ' + sname(sub.s),
    [
      changed
        ? [
            'terms',
            'الشروط',
            [
              ['new', 'السعر الحالي • ' + planLine(group, sub.s, start)],
              ['old', 'السعر القديم • ' + planLine(sub.plan, sub.s, start)],
            ],
          ]
        : [
            'line',
            '<p class="hint">' +
              e(
                sub.familyId
                  ? 'كل الأسرة • ' +
                      fmt(
                        sum(
                          all('sub').filter((x) => x.familyId === sub.familyId),
                          'share',
                        ),
                      )
                  : planLine(sub.plan, sub.s, start),
              ) +
              '</p>',
            'html',
          ],
      !sub.familyId && !then && ['start', 'يبدأ من', 'date', start, true],
      !then && can('pay') && ['collect', 'افتح التحصيل بعد التجديد', 'check', true],
    ],
    (v) => {
      b.renew(sub.id, false, v.start || start, v.terms === 'new' ? { ...group } : undefined)
      if (then) return then()
      toast('اتجدد الاشتراك')
      if (v.collect) {
        refresh()
        return payment(sub.s, sub.g, undefined, true)
      }
    },
    'تجديد',
  )
}
function renewMany(rows) {
  form(
    'تجديد جماعي',
    rows.map((x, i) => [
      's' + i,
      x.student.name + ' • ' + planLine(x.sub.plan, x.student.id, b.renewalStart(x.sub)),
      'check',
      true,
    ]),
    (v) => {
      let done = 0
      const failed = []
      rows.forEach((x, i) => {
        if (!v['s' + i]) return
        try {
          if (b.renew(x.sub.id, false, b.renewalStart(x.sub))) done++
        } catch (err) {
          failed.push(x.student.name + ': ' + err.message)
        }
      })
      check(done || failed.length, 'اختر طالبًا على الأقل')
      refresh()
      if (failed.length) return confirmDo('اتجدد لـ ' + done, 'راجع: ' + failed.join('، '), () => {}, 'تمام')
      toast('اتجدد لـ ' + many(done, 'طالب'))
    },
    'تجديد',
    hint('التجديد بيضيف الرسوم على حساب كل طالب بنفس شروطه القديمة.'),
  )
}
const freezeSheet = (x) =>
  form(
    'تجميد الاشتراك',
    [['freeze', 'مجمّد حتى • امسح للتفعيل', 'date', x.freeze]],
    (v) => b.commit('finance', [{ ...x, ...v }], 'تجميد'),
    'حفظ',
  )
const receiptTile = (r) =>
  recordTile(
    r,
    [...new Set(r.items.map((x) => x.s))].map(sname).join('، '),
    'إيصال ' + r.number + ' • ' + r.method + ' • ' + dayLabel(r.date || r.at.slice(0, 10)),
    () => go(receipt, r.id),
    'receipt',
    '<b class="amount">' + e(fmt(sum(r.items, 'cash'))) + '</b>',
  )
function sendReceipt(r, people) {
  check(!hide, 'أظهر المبالغ الأول')
  const write = (s) => {
    const student = get('student', s),
      kin = people.filter((x) => x === s || siblingsOf(student).some((y) => y.id === x)),
      rows = r.items.filter((x) => kin.includes(x.s)),
      left = kin.reduce((n, x) => n + owedTotal(x), 0)
    compose(
      student,
      [
        'إيصال رقم ' + r.number + ' • ' + shortDate(r.date || r.at.slice(0, 10)),
        ...rows.map((x) => sname(x.s) + ' • ' + itemName(x, false) + ' • ' + fmt(x.cash || x.paid || x.fee)),
        'المدفوع: ' + fmt(sum(rows, 'cash')) + ' (' + r.method + ')',
        left ? 'المتبقي: ' + fmt(left) : 'مفيش أي مبالغ متبقية',
        cfg().name,
      ].join('\n'),
      'finance',
    )
  }
  const families = people.filter(
    (s, i) => !people.slice(0, i).some((x) => siblingsOf(get('student', x)).some((y) => y.id === s)),
  )
  if (families.length === 1) return write(families[0])
  menu(
    'ابعت لمين؟',
    'كل أسرة بتوصلها بيانات ابنها بس.',
    families.map((s) => [sname(s), () => write(s), 'message-circle']),
  )
}
function undoReceipt(r, rows) {
  const total = rows.reduce((n, x) => n + b.refundable(get('entry', x.id)), 0)
  form(
    'تصحيح إيصال ' + r.number,
    [['reason', 'السبب', 'text', '', true]],
    (v) => {
      const id = b.payment(
        rows.map((x) => ({
          s: x.s,
          g: x.g,
          value: b.refundable(get('entry', x.id)),
          type: 'رد سداد',
          reverse: x.id,
          reason: v.reason,
          box: x.box,
        })),
        r.method,
        'تصحيح إيصال ' + r.number,
        r.id + '-undo',
        [],
        'تصحيح إيصال',
        'refund',
      )
      check(id, 'الإيصال ده اتصحح قبل كده')
      toast('اتلغى المبلغ من حساب الطالب، سجّل الدفعة الصح لو محتاج')
      go(receipt, id)
    },
    'إلغاء المبلغ',
    '<p>' +
      e('هيتسجل إيصال عكسي بمبلغ ' + fmt(total) + ' مربوط بالإيصال الأصلي، والأصلي هيفضل محفوظ.') +
      '</p>',
  )
}
// The totals and rows behind a filtered report.
function filtered(f) {
  const rows = reportRows(f),
    t = totals(rows)
  return (
    '<h2>نتيجة التقرير</h2>' +
    hint(
      [
        f.from && 'من ' + dayLabel(f.from),
        f.to && 'إلى ' + dayLabel(f.to),
        f.g && gname(f.g),
        f.s && sname(f.s),
      ]
        .filter(Boolean)
        .join(' • '),
    ) +
    grid(
      ...[
        ['الرسوم', 'fee'],
        ['صافي النقد', 'cash'],
        ['ديون بعد السداد', 'debt'],
        ['المحافظ', 'wallet'],
        ['المصروفات', 'expense'],
        ['صافي الربح', 'profit'],
      ].map(([title, k]) =>
        stat(title, fmt(t[k]), () =>
          go(
            entries,
            rows.filter((r) =>
              k === 'debt' ? r.fee || r.paid : k === 'profit' ? r.fee || r.cost || r.expense || r.due : r[k],
            ),
            title,
          ),
        ),
      ),
    ) +
    '<small>الربح عند استحقاق الرسوم، بعد التكلفة والمصروفات ونصيب الشركاء. قيمة الباقة عند التفعيل.</small>' +
    btn('كل الحركات', () => go(entries, rows, 'نتيجة التقرير'), 'list-checks', 'soft full')
  )
}
// Monthly expenses that asked for a reminder and were not recorded this month.
function repeating() {
  const month = day().slice(0, 7)
  return reportRows().filter(
    (r) =>
      r.repeat &&
      r.expense > 0 &&
      r.date.slice(0, 7) < month &&
      !get('log', month + r.id) &&
      !all('entry').some((x) => x.reverse === r.id),
  )
}
function repeatingPage() {
  const month = day().slice(0, 7)
  return (
    '<h2>مصروفات شهرية</h2>' +
    (box(
      repeating().map((r) =>
        tile(
          r.label + (r.ref ? ' • ' + r.ref : ''),
          'آخر مرة ' + dayLabel(r.date),
          () =>
            confirmDo('تسجيل مصروف هذا الشهر', r.label + ' • ' + fmt(r.expense), () =>
              b.commit(
                'finance',
                [{ ...r, id: uid(), date: day(), repeat: false, source: r.id }],
                'مصروف شهري',
                month + r.id,
              ),
            ),
          'receipt',
          '<b class="amount">' + e(fmt(r.expense)) + '</b>',
        ),
      ),
    ) || empty('كل المصروفات الشهرية اتسجلت'))
  )
}
const printButton = (title, whole = '') =>
  btn(
    'طباعة أو حفظ PDF',
    async () => {
      await pressing
      b.commit('read', [], 'طباعة ' + title)
      if (!device) window.print()
      else if (whole) device.printPages(title, whole === 'wide')
      else device.print(title)
    },
    'printer',
    'primary',
  )
// The colour of printed pages follows the app until the teacher picks another one.
function printColor(own = cfg().color) {
  const theme = Object.prototype.hasOwnProperty.call(palettes, cfg().theme) ? cfg().theme : 'daftarino'
  return press.mainInk(
    /^#[0-9a-f]{6}$/i.test(own) && own.toLowerCase() !== brand.primary.toLowerCase()
      ? own
      : palettes[theme][1],
  )
}
function printInfo(g) {
  const c = cfg(),
    group = get('group', g)
  return {
    teacher: c.name,
    specialty: c.specialty || '',
    contact: c.contact || '',
    center: c.center || '',
    location: c.location || '',
    logo: c.logo || '',
    sign: c.sign || '',
    dir: english() ? 'ltr' : 'rtl',
    subject: group?.subject || c.specialty || '',
    grade: group?.grade || '',
    group: group ? groupLabel(group) : '',
    color: printColor(),
  }
}
// Pages of a fixed size: what the screen shows is what the printer gets.
const leaves = (title, html, extra = '', bar = '', wide = false) =>
  '<h2>' +
  e(title) +
  '</h2><div class="noprint">' +
  wrap(printButton(title, wide ? 'wide' : 'tall'), extra) +
  bar +
  hint('اضغط على الورقة علشان تكبّرها.') +
  '</div><style>@page{size:A4' +
  (wide ? ' landscape' : '') +
  ';margin:0;@bottom-center{content:none}}</style><article class="leaves" data-a="' +
  action((el) => {
    el.classList.toggle('zoom')
    press.fitPages(app)
  }) +
  '">' +
  html +
  '</article>'
// The owner's choice of a design is kept in the ledger, and anyone else's until the app closes.
let ownLooks = {}
const lookOf = (kind) => ownLooks[kind] || cfg().looks?.[kind] || 'cover'
const designTabs = (kind, designs) =>
  tabs(
    designs.map((d) => d[1]),
    Math.max(
      0,
      designs.findIndex((d) => d[0] === lookOf(kind)),
    ),
    (i) => {
      if (owner())
        b.commit('owner', [{ ...cfg(), looks: { ...cfg().looks, [kind]: designs[i][0] } }], 'شكل المطبوعات')
      else ownLooks = { ...ownLooks, [kind]: designs[i][0] }
      refresh()
    },
  )
// Lists and reports that flow over as many pages as they need, under the teacher's letterhead.
const sheetPage = (title, html, extra = '', lead = '<h2>' + e(title) + '</h2>') =>
  lead +
  wrap(printButton(title), extra) +
  '<article class="sheet" style="' +
  press.inks(printColor()) +
  '">' +
  html +
  '</article>'
const paper = (title, html, extra, lead) =>
  sheetPage(title, press.letterhead(printInfo()) + press.titled(title) + html, extra, lead)
function receipt(id) {
  const r = get('receipt', id)
  for (const x of r.items) {
    b.require('pay', x.g, x.s)
    check(b.inScope(x), 'خارج النطاق')
  }
  const refundable = r.items.filter((x) => b.refundable(get('entry', x.id) || x) > 0 && can('refund', x.g)),
    people = [...new Set(r.items.map((x) => x.s).filter(Boolean))],
    undone = r.items.some((x) => all('entry').some((y) => y.reverse === x.id))
  return sheetPage(
    'إيصال رقم ' + r.number,
    press.receiptSlips(
      {
        title: 'إيصال رقم ' + r.number,
        when: [r.date && r.date !== r.at.slice(0, 10) ? longDate(r.date) : momentLabel(r.at), r.method, r.ref]
          .filter(Boolean)
          .join(' • '),
        head: ['الطالب', 'البند', 'القيمة', 'الباقي'],
        rows: r.items.map((x) => [sname(x.s), itemName(x), fmt(x.cash || x.paid || x.fee), owes(x.after)]),
        net: fmt(sum(r.items, 'cash')),
        note: ['تم التسجيل يدويًا', r.id.slice(0, 8), undone && 'اتعمل له رد أو تصحيح'].filter(Boolean),
      },
      printInfo(),
    ),
    (can('report') && people.length
      ? btn('واتساب لولي الأمر', () => sendReceipt(r, people), 'message-circle')
      : '') +
      (refundable.length ? btn('تصحيح أو رد', () => undoReceipt(r, refundable), 'rotate-ccw') : '') +
      (device?.bluetooth() ? btn('طابعة حرارية', () => thermal(r), 'printer') : ''),
  )
}
function reportRows(f = {}) {
  b.require('finance')
  return all('entry').filter(
    (r) =>
      can('finance', r.g, r.s) &&
      b.inScope(r) &&
      (!f.from || r.date >= f.from) &&
      (!f.to || r.date <= f.to) &&
      ['s', 'g', 'box', 'method'].every((k) => !f[k] || r[k] === f[k]) &&
      ['branch', 'subject'].every((k) => !f[k] || (get('group', r.g)?.[k] || r[k]) === f[k]) &&
      (!f.family || get('student', r.s)?.family === f.family),
  )
}
function entries(a, title, limit = 60) {
  b.require('finance')
  check(
    a.every((r) => b.inScope(r)),
    'خارج النطاق',
  )
  const rows = a.slice().reverse(),
    single = rows.length > 0 && rows[0].s && rows.every((r) => r.s === rows[0].s)
  return (
    '<h2>' +
    e(title) +
    '</h2>' +
    (rows.length ? '' : empty('مفيش حركات')) +
    box(
      rows
        .slice(0, limit)
        .map((r) =>
          recordTile(
            r,
            r.s && !single ? sname(r.s) : itemName(r),
            [r.s && !single && itemName(r), dayLabel(r.date), r.method, r.box !== 'الرئيسية' && r.box]
              .filter(Boolean)
              .join(' • '),
            () => (r.receipt ? go(receipt, r.receipt) : entryInfo(r)),
            r.cash > 0 ? 'wallet' : r.expense || r.cash < 0 ? 'arrow-up-right' : 'receipt',
            '<b class="amount">' +
              e(fmt(r.cash || r.fee || r.paid || r.wallet || r.due || r.cost || 0)) +
              '</b>',
          ),
        ),
    ) +
    (rows.length > limit
      ? btn('عرض المزيد', () => replace(entries, a, title, limit + 100), 'plus', 'soft full')
      : '') +
    (can('export') && rows.length
      ? btn(
          'كشف Excel',
          () =>
            exportTable('الحركات', [
              [
                'التاريخ',
                'البند',
                'الطالب',
                'المجموعة',
                'الرسوم',
                'سداد',
                'نقد',
                'محفظة',
                'الوسيلة',
                'العملة',
              ],
              ...a.map((r) => [
                r.date,
                itemName(r),
                r.s ? sname(r.s) : '',
                r.g ? gname(r.g) : '',
                decimal(r.fee || 0),
                decimal(r.paid || 0),
                decimal(r.cash || 0),
                decimal(r.wallet || 0),
                r.method || '',
                r.currency,
              ]),
            ]),
          'download',
          'soft full',
        )
      : '')
  )
}
function accounts(month = day().slice(0, 7)) {
  const receipts = (n) =>
    all('receipt')
      .slice(-60)
      .filter((r) => r.items.every((x) => b.inScope(x) && can('pay', x.g, x.s)))
      .slice(-n)
      .reverse()
      .map(receiptTile)
  if (!can('finance'))
    return can('pay')
      ? primary('تحصيل', () => payment(), 'wallet') + head('آخر الإيصالات') + box(receipts(10))
      : empty('غير مصرح')
  const rows = reportRows({ from: month + '-01', to: monthEnd(month + '-01') }).filter((r) => !r.internal),
    income = rows.filter((r) => r.cash && !r.expense),
    spent = rows.filter((r) => r.expense),
    today = income.filter((r) => r.date === day()),
    ways = new Map(),
    late = arrears(),
    regular = repeating()
  for (const r of today) {
    const way = r.method || get('receipt', r.receipt)?.method || 'نقد'
    ways.set(way, (ways.get(way) || 0) + r.cash)
  }
  return (
    quick([
      ['wallet', 'تحصيل', () => payment()],
      ['calendar-check', 'دفع الشهر', () => go(dues)],
      ['arrow-up-right', 'مصروف', () => expense()],
      ['receipt', 'رسوم', () => charge()],
    ]) +
    monthBar(month, (m) => (stack.length ? replace(accounts, m) : go(accounts, m))) +
    '<div class="grid three">' +
    stat('اتحصّل', fmt(sum(income, 'cash')), () => go(entries, income, 'تحصيل ' + monthName(month))) +
    stat('المصروفات', fmt(sum(spent, 'expense')), () => go(entries, spent, 'مصروفات ' + monthName(month))) +
    stat('الصافي', fmt(sum(rows, 'cash')), () =>
      go(
        entries,
        rows.filter((r) => r.cash),
        'صافي ' + monthName(month),
      ),
    ) +
    '</div>' +
    box(
      tile(
        'عليهم فلوس',
        late.length ? many(late.length, 'طالب') + ' • ' + fmt(sum(late, 'total')) : 'كله مسدد',
        () => go(arrearsPage),
        'hand-coins',
        '',
        late.length ? 'gold' : '',
      ),
      tile(
        'تحصيل اليوم',
        [...ways]
          .filter((x) => x[1])
          .map(([way, n]) => way + ' ' + fmt(n))
          .join(' • ') || 'لسه مفيش تحصيل',
        () => go(entries, today, 'تحصيل اليوم'),
        'wallet',
      ),
      regular.length &&
        tile(
          'مصروفات شهرية',
          regular.length + ' لسه متسجلتش الشهر ده',
          () => go(repeatingPage),
          'receipt',
          '',
          'gold',
        ),
    ) +
    head('آخر الإيصالات') +
    (box(receipts(6)) || empty('لسه مفيش إيصالات')) +
    head('تفاصيل أكتر') +
    tools([
      ['refresh-cw', 'الاشتراكات', () => go(subList)],
      ['calendar-clock', 'الأقساط', () => go(installments)],
      ['chart-no-axes-combined', 'ملخص الشهر', () => go(monthly, month)],
      ['wallet', 'الخزائن', () => go(boxes)],
      ['school', 'الاتفاقات', () => go(agreements)],
      ['chart-no-axes-combined', 'التوقعات', () => go(forecast)],
      ['list-checks', 'كل الحركات', () => go(entries, reportRows(), 'دفتر الحركات')],
      ['search', 'تقرير بفلتر', () => reportFilter({})],
    ])
  )
}
function calendar(date = day(), mode = 'أسبوع', g = '') {
  const names = ['أسبوع', 'شهر'],
    monthly = mode === 'شهر',
    first = date.slice(0, 8) + '01',
    ids = new Set(groups().map((x) => x.id)),
    // Cancelled lessons stay visible, so nothing disappears from the timetable without a reason.
    rows = all('lesson')
      .filter(
        (l) =>
          ids.has(l.g) &&
          (!g || l.g === g) &&
          (!l.cancel || (!self() && !l.archived && !l.pausedBy)) &&
          (!self() || members(l.g, l.date).length),
      )
      .sort((x, y) => (x.date + x.time).localeCompare(y.date + y.time))
  const line = (l) =>
    l.cancel
      ? recordTile(
          l,
          gname(l.g),
          'اتلغت' + (l.cancelReason ? ' • ' + l.cancelReason : ''),
          () => cancelledSheet(l),
          timeBox(l.time),
          badge('ملغاة'),
        ).replace('class="tile"', 'class="tile faded"')
      : lessonTile(l, 'day')
  const dayRows = (d) => [
    ...rows.filter((l) => l.date === d).map((l) => ({ time: l.time, html: line(l) })),
    ...scheduledExams(d, d, g).map((x) => ({ time: x.time || '', html: examTile(x, 'day') })),
  ]
  const agenda = (d) =>
    box(
      dayRows(d)
        .sort((x, y) => x.time.localeCompare(y.time))
        .map((x) => x.html),
    )
  const days = Array.from({ length: monthly ? 1 : 7 }, (_, i) => addDays(date, i))
  const title = (d) => [dayLabel(d), dayLabel(d).includes('/') ? '' : shortDate(d)].filter(Boolean).join(' ')
  function grid7() {
    const lead = (weekday(first) + 1) % 7,
      total = +monthEnd(first).slice(8),
      cells = Array.from({ length: lead }, () => '<span></span>')
    for (let i = 1; i <= total; i++) {
      const d = date.slice(0, 8) + String(i).padStart(2, '0'),
        n = rows.filter((l) => l.date === d && !l.cancel).length + scheduledExams(d, d, g).length
      cells.push(
        '<button type="button" data-a="' +
          action(() => replace(calendar, d, mode, g)) +
          '" class="' +
          (d === date ? 'chosen ' : '') +
          (d === day() ? 'now' : '') +
          '" aria-label="' +
          d +
          ' • ' +
          n +
          '">' +
          i +
          (n ? '<i>' + n + '</i>' : '') +
          '</button>',
      )
    }
    return (
      '<section class="month"><div class="monthNames">' +
      [6, 0, 1, 2, 3, 4, 5]
        .map(
          (i) =>
            '<b>' +
            weekNames()
              [i].replace(/^ال/, '')
              .slice(0, english() ? 3 : 9) +
            '</b>',
        )
        .join('') +
      '</div><div class="monthDays">' +
      cells.join('') +
      '</div></section>'
    )
  }
  const step = (n) =>
    monthly
      ? n < 0
        ? addDays(first, -1).slice(0, 8) + '01'
        : addDays(monthEnd(first), 1)
      : addDays(date, 7 * n)
  const label = monthly
    ? new Intl.DateTimeFormat(english() ? 'en-GB' : 'ar-EG-u-nu-latn', {
        month: 'long',
        year: 'numeric',
        timeZone: 'UTC',
      }).format(new Date(first + 'T12:00:00Z'))
    : shortDate(date) + ' — ' + shortDate(addDays(date, 6))
  return (
    '<h2>الجدول</h2>' +
    tabs(names, names.indexOf(mode), (i) => replace(calendar, date, names[i], g)) +
    '<div class="stepper">' +
    icon('chevron-right', 'السابق', () => replace(calendar, step(-1), mode, g)) +
    btn(
      label,
      () =>
        form(
          'تاريخ العرض',
          [
            ['date', 'اليوم', 'date', date, true],
            ['g', 'المجموعة', [['', 'كل المجموعات'], ...options(groups())], g],
          ],
          (v) => replace(calendar, v.date, mode, v.g),
          'عرض',
        ),
      'calendar-days',
      'link',
    ) +
    icon('chevron-left', 'التالي', () => replace(calendar, step(1), mode, g)) +
    '</div>' +
    (g ? wrap(btn(gname(g) + ' ✕', () => replace(calendar, date, mode), 'users')) : '') +
    (monthly ? grid7() : '') +
    days
      .map((d) => {
        const html = agenda(d)
        return html || monthly || d === day()
          ? '<div class="dayHead">' + e(title(d)) + '</div>' + (html || empty('مفيش حصص'))
          : ''
      })
      .join('') +
    (!monthly && !days.some((d) => dayRows(d).length) ? empty('مفيش حصص في الأسبوع ده') : '') +
    (can('teach')
      ? wrap(
          btn('إضافة موعد', () => schedule(g, null, date), 'calendar-plus', 'primary'),
          btn('إجازة', holiday, 'calendar-off'),
        )
      : '') +
    (can('report') && days.some((d) => agenda(d)) && !monthly
      ? btn('مشاركة جدول الأسبوع', () => shareWeek(days, g), 'share-2', 'soft full')
      : '')
  )
}
function schedule(g, old, d = day()) {
  check(groups().length, 'أنشئ مجموعة أولًا')
  const following = old?.series
    ? all('lesson').filter((x) => x.series === old.series && !x.cancel && x.date >= old.date)
    : []
  form(
    old ? 'تغيير الميعاد' : 'ميعاد جديد',
    [
      !old && groupField(g),
      ['date', 'التاريخ', 'date', old && old.date >= day() ? old.date : d, true],
      ['time', 'الساعة', 'time', old?.time || now(), true],
      following.length > 1 && ['scope', 'التغيير يشمل', ['هذه الحصة', 'هذه وما بعدها']],
      ['topic', 'عنوان الدرس • اختياري', 'text', old?.topic],
      ['more', 'تفاصيل إضافية', 'more'],
      ['kind', 'نوع الموعد', ['درس', 'مراجعة', 'امتحان'], old?.kind],
      !old && ['n', 'عدد مرات التكرار الأسبوعي', 'int', 1, true],
      ['address', 'عنوان زيارة منزلية', 'text', old?.address],
      ['fare', 'تكلفة الانتقال التقديرية', 'cash', decimal(old?.fare || 0)],
    ],
    (v) => {
      const whole = v.scope === 'هذه وما بعدها',
        series = old?.series || uid(),
        a = old ? (whole ? following : [old]) : Array(v.n <= 104 ? v.n : 0).fill(null)
      check(a.length && !a.some((x) => x?.closed), 'راجع التكرار والحصص المغلقة')
      const skip = a.filter(Boolean).map((z) => z.id),
        out = []
      for (const [i, x] of a.entries()) {
        check(!x?.started, 'لا يمكن نقل حصة بدأت')
        const date = addDays(v.date, x ? (Date.parse(x.date) - Date.parse(old.date)) / 86400000 : i * 7)
        const l = {
          ...(x || b.lesson(v.g, date, v.time)),
          series,
          date,
          time: v.time,
          kind: v.kind,
          topic: v.topic,
          address: v.address,
          fare: v.fare,
          original: x?.original || x || undefined,
        }
        if (x?.clash) Object.assign(l, { cancel: false, clash: false, cancelReason: '' })
        // Moving the whole series moves the slot that future weeks are copied from.
        if (whole && x?.slot) l.slot = { date, time: v.time }
        out.push(b.schedule(l, out, skip))
      }
      b.commit('teach', out, 'موعد')
      const l = out[0]
      if (!old || !can('report')) return
      refresh()
      announce(
        l.g,
        'ميعاد حصة ' +
          gname(l.g) +
          ' اتغيّر من ' +
          sayTime(old.date, old.time) +
          ' إلى ' +
          sayTime(l.date, l.time) +
          (whole ? '، وده الميعاد الثابت من هنا ورايح.' : '.') +
          '\n' +
          cfg().name,
        'لو عايز تبلّغ الأهالي بالميعاد الجديد، راجع الرسالة وابعتها.',
      )
    },
  )
}
function cancelLesson(l) {
  b.require('teach', l.g)
  const following = l.series
      ? all('lesson').filter((x) => x.series === l.series && !x.cancel && !x.started && x.date >= l.date)
      : [],
    recorded = l.started ? all('attendance', 'l', l.id) : [],
    charges = recorded.filter((r) => r.fee || r.units),
    keep = charges.filter((r) => r.policy?.retainOnCancel && !r.makeup)
  form(
    'إلغاء الحصة',
    [
      ['reason', 'سبب الإلغاء', 'text', l.date < day() && !l.started ? 'لم تُعقد' : 'اعتذار', true],
      !l.started && following.length > 1 && ['scope', 'الإلغاء يشمل', ['هذه الحصة', 'هذه وما بعدها']],
      can('report') && l.date >= day() && ['tell', 'جهّز رسالة للأهالي بعد الإلغاء', 'check'],
    ],
    (v) => {
      if (l.started) b.mark(l.id, recorded, true, v.reason)
      else if (v.scope === 'هذه وما بعدها') {
        dropLessons(following, v.reason)
        // Stopping the series also stops the automatic weeks after it.
        const tail = all('lesson').filter((x) => x.series === l.series && x.repeat)
        if (tail.length)
          b.commit(
            'teach',
            tail.map((x) => ({ ...x, repeat: false })),
            'إيقاف التكرار',
          )
      } else dropLessons([l], v.reason)
      toast('اتلغت')
      if (stack.slice(-1)[0]?.page === session) stack.pop()
      if (!v.tell) return
      refresh()
      announce(l.g, 'نعتذر، حصة ' + gname(l.g) + ' ' + sayTime(l.date, l.time) + ' اتلغت.\n' + cfg().name)
    },
    'تأكيد الإلغاء',
    '<p>' +
      e(gname(l.g) + ' • ' + dayLabel(l.date) + ' • ' + hourLabel(l.time)) +
      '</p>' +
      (l.started
        ? '<p>حسب شروط كل اشتراك وقت التسجيل، ستُعكس الخصومات لعدد ' +
          (charges.length - keep.length) +
          ' وستبقى لعدد ' +
          keep.length +
          '. تُعاد حقوق التعويض المستخدمة ولا تُسجَّل دفعة نقدية.</p>'
        : ''),
  )
}
function cancelledSheet(l) {
  menu(
    gname(l.g),
    dayLabel(l.date) +
      ' • ' +
      hourLabel(l.time) +
      ' • ملغاة' +
      (l.cancelReason ? ' • ' + l.cancelReason : ''),
    [
      can('teach', l.g) &&
        !l.started && [
          'رجّع الحصة للجدول',
          () => {
            b.commit(
              'teach',
              [b.schedule({ ...l, cancel: false, clash: false, cancelReason: '' })],
              'رجوع حصة ملغاة',
            )
            refresh()
          },
          'rotate-ccw',
          'primary full',
        ],
      ['صفحة المجموعة', () => go(groupPage, l.g), 'users'],
    ],
  )
}
function holiday() {
  b.require('teach')
  form(
    'إجازة',
    [
      ['from', 'من يوم', 'date', day(), true],
      ['to', 'لحد يوم', 'date', day(), true],
      ['g', 'المجموعة', [['', 'كل المجموعات'], ...options(groups())]],
      ['reason', 'السبب', 'text', 'إجازة', true],
    ],
    (v) => {
      check(v.from <= v.to, 'تاريخ النهاية قبل البداية')
      const rows = lessons().filter(
        (l) =>
          !l.started &&
          !l.closed &&
          l.date >= v.from &&
          l.date <= v.to &&
          (!v.g || l.g === v.g) &&
          can('teach', l.g),
      )
      check(rows.length, 'مفيش حصص في الفترة دي')
      confirmDo(
        'تأكيد الإجازة',
        many(rows.length, 'حصة') +
          ' هتتلغي في ' +
          many(new Set(rows.map((l) => l.g)).size, 'مجموعة') +
          '، والمواعيد الأسبوعية بعد الإجازة هتفضل زي ما هي.',
        () => {
          dropLessons(rows, v.reason)
          const text =
            v.reason +
            (v.to === v.from ? ' يوم ' + sayDay(v.from) : ' من ' + sayDay(v.from) + ' لحد ' + sayDay(v.to)) +
            '، ومفيش حصص في الفترة دي.\n' +
            cfg().name
          toast('اتلغت ' + many(rows.length, 'حصة'))
          if (!can('report')) return
          refresh()
          announce(v.g, text)
        },
        'إلغاء الحصص',
      )
    },
    'مراجعة',
  )
}
function shareWeek(days, g) {
  const rows = lessons().filter((l) => (!g || l.g === g) && days.includes(l.date))
  const text = days
    .map((d) => {
      const list = rows.filter((l) => l.date === d)
      return list.length
        ? sayDay(d) + '\n' + list.map((l) => '• ' + hourLabel(l.time, false) + ' ' + gname(l.g)).join('\n')
        : ''
    })
    .filter(Boolean)
    .join('\n\n')
  announce(g, 'جدول الحصص\n\n' + text + '\n\n' + cfg().name)
}
function visits() {
  return (
    '<h2>زيارات منزلية</h2>' +
    hint('الزيارة هي أي حصة متسجل لها عنوان. اضغط عليها علشان تفتح الخريطة.') +
    (box(
      lessons()
        .filter((x) => x.address && !x.closed)
        .map((x) =>
          tile(
            gname(x.g) + ' • ' + x.address,
            [
              dayLabel(x.date) + ' ' + hourLabel(x.time),
              x.travel && 'اتحرك قبلها بـ ' + many(x.travel, 'دقيقة'),
              can('finance') && 'صافي تقديري ' + fmt(x.terms.price - (x.fare || 0)),
            ]
              .filter(Boolean)
              .join(' • '),
            () => send('', 'geo:0,0?q=' + encodeURIComponent(x.address)),
            'map-pin',
          ),
        ),
    ) || empty('اكتب عنوان الزيارة في تفاصيل ميعاد الحصة'))
  )
}
function guardian(s, i = -1) {
  const parents = s.parents || [],
    p = parents[i] || {}
  form(
    i < 0 ? 'ولي أمر تاني' : p.name,
    [
      ['name', 'الاسم', 'text', p.name, true],
      ['phone', 'الهاتف', 'tel', p.phone, true],
      ['relation', 'صلة القرابة', 'text', p.relation],
      ['pref', 'تفضيل التواصل', ['واتساب', 'مشاركة', 'لا تواصل'], p.pref],
      ['reports', 'تلقي التقارير', 'check', p.reports ?? true],
      ['finance', 'المعلومات المالية', 'check', p.finance],
      i >= 0 && ['remove', 'إزالة ولي الأمر', 'check'],
    ],
    (v) => {
      let people = parents.slice()
      if (i < 0) people.push(v)
      else if (v.remove) people.splice(i, 1)
      else people[i] = v
      b.commit('roster', [{ ...s, parents: people }], 'ولي أمر')
    },
  )
}
function transfer(s, ms) {
  form(
    'العضوية',
    [
      ['old', 'العضوية', [['', 'إضافة عضوية'], ...ms.map((m) => [m.id, gname(m.g)])]],
      ['g', 'المجموعة التالية', [['', 'إيقاف أو انسحاب'], ...options(groups())]],
      ['date', 'تاريخ السريان', 'date', day(), true],
      ['returnOn', 'عودة تلقائية بعد الإيقاف المؤقت • اختياري', 'date'],
      ['reason', 'السبب أو الحالة'],
    ],
    (v) => {
      let rows = [],
        old = get('member', v.old)
      if (v.returnOn) {
        check(old && !v.g && v.returnOn > v.date, 'اختر عضوية للإيقاف وتاريخ عودة بعد تاريخ السريان')
        check(!old.end || v.returnOn < old.end, 'يجب أن تسبق العودة نهاية العضوية')
        rows.push({
          t: 'member',
          id: uid(),
          s: s.id,
          g: old.g,
          start: v.returnOn,
          end: old.end,
          resumedFrom: old.id,
        })
      }
      if (old) {
        check(
          old.start <= v.date && !all('attendance', 's', s.id).some((a) => a.g === old.g && a.date >= v.date),
          'توجد سجلات لاحقة أو تاريخ غير صحيح',
        )
        rows.push({ ...old, end: v.date, reason: v.reason })
      }
      if (v.g) {
        b.capacity(v.g, v.date)
        check(!b.members(v.g, v.date).some((m) => m.s === s.id), 'عضوية مكررة')
        rows.push({ t: 'member', id: uid(), s: s.id, g: v.g, start: v.date })
      }
      check(rows.length, 'اختر عضوية')
      b.commit('roster', rows, 'تغيير العضوية')
    },
  )
}
function discount(s) {
  form(
    'شروط الطالب',
    [
      ['special', 'السعر الخاص • فارغ للإلغاء', 'text', s.special == null ? '' : decimal(s.special)],
      ['from', 'يسري من', 'date', s.from || day(), true],
      ['pct', 'خصم ٪ • 100 للمنحة', 'int', s.pct || 0],
      ['off', 'خصم ثابت', 'cash', decimal(s.off || 0)],
      ['limit', 'حد الدين • فارغ لتعطيله', 'text', s.limit == null ? '' : decimal(s.limit)],
    ],
    (v) => {
      check(v.pct <= 100, 'النسبة بحد أقصى 100')
      b.commit(
        'finance',
        [
          {
            ...s,
            ...v,
            special: v.special ? moneyIn(v.special) : null,
            limit: v.limit ? moneyIn(v.limit) : null,
          },
        ],
        'شروط السعر',
      )
    },
  )
}
function bookings() {
  b.require('book')
  const rows = all('booking').filter((x) => !get('group', x.g)?.archived && can('book', x.g)),
    settled = (x) => ['مؤكد', 'اعتذار'].includes(x.status),
    open = rows
      .filter((x) => !settled(x))
      .sort((x, y) => (x.until || x.follow || '').localeCompare(y.until || y.follow || '')),
    done = rows.filter(settled).reverse(),
    firstOf = (g) =>
      open.filter((y) => y.status === 'انتظار' && y.g === g).sort((x, y) => x.at.localeCompare(y.at))[0]
  const line = (x) =>
    recordTile(
      x,
      x.name,
      [x.status, gname(x.g), dayLabel(x.until || x.follow)].filter(Boolean).join(' • '),
      () => booking(x),
      'calendar-clock',
      x.status === 'انتظار' && firstOf(x.g)?.id === x.id ? badge('أول الانتظار') : '',
    )
  return (
    '<h2>الحجوزات</h2>' +
    primary('استفسار جديد', () =>
      form(
        'استفسار',
        [
          ['name', 'الاسم', 'text', '', true],
          ['phone', 'الهاتف', 'tel'],
          groupField(),
          ['source', 'عرفنا منين؟'],
          ['follow', 'ميعاد المتابعة', 'date', day()],
        ],
        (v) => b.commit('book', [{ ...v, t: 'booking', id: uid(), status: 'استفسار' }], 'استفسار'),
      ),
    ) +
    groups()
      .map((g) => {
        const first = firstOf(g.id),
          held = open.filter((x) => x.g === g.id && x.status === 'مؤقت' && x.until >= day()).length
        if (!first || held + b.members(g.id).length >= g.capacity) return ''
        return tile(
          'مقعد متاح • ' + g.name,
          'أول الانتظار • ' + first.name,
          () =>
            confirmDo('نقل لحجز مؤقت', first.name + ' • يومان بدون عربون', () => {
              b.capacity(g.id, day())
              b.commit('book', [{ ...first, status: 'مؤقت', until: addDays(day(), 2) }], 'نقل من الانتظار')
            }),
          'bell',
        )
      })
      .join('') +
    (box(open.map(line)) || empty('مفيش حجوزات مفتوحة')) +
    (done.length
      ? '<details class="more"><summary>حجوزات انتهت • ' +
        done.length +
        '</summary>' +
        box(done.map(line)) +
        '</details>'
      : '')
  )
}
function booking(x) {
  const update = (status, v = {}, a = []) =>
    b.commit('book', [{ ...x, ...v, status }, ...a], 'حجز • ' + status)
  if (x.status === 'مؤكد') return go(profile, x.s)
  if (x.status === 'اعتذار')
    return confirmDo('حجز مغلق', x.name + ' • ' + dayLabel(x.at.slice(0, 10)), () => {}, 'إغلاق')
  form(
    x.name,
    [
      ['until', 'مهلة الحجز', 'date', x.until || addDays(day(), 2), true],
      can('pay') && x.status !== 'مؤقت' && ['deposit', 'عربون نقدي', 'cash', '0'],
    ],
    (v) => {
      b.capacity(x.g, day(), x.id)
      check(v.until >= day(), 'انتهت المهلة')
      let a = []
      if (v.deposit) {
        let id = uid(),
          r = {
            t: 'entry',
            id: uid(),
            label: 'عربون ' + x.name,
            booking: x.id,
            g: x.g,
            cash: v.deposit,
            receipt: id,
          }
        a.push(r, {
          t: 'receipt',
          id,
          method: 'نقد',
          ref: x.name,
          number: all('receipt').length + 1,
          items: [r],
        })
      }
      update('مؤقت', v, a)
      if (a.length) go(receipt, a[1].id)
    },
    'تثبيت حجز مؤقت',
    hint('العربون بيرجع كامل لو اعتذر، وبيتحسب للطالب لما تأكد الحجز.') +
      wrap(
        x.phone ? btn('اتصال', () => dial(x.phone), 'phone') : '',
        x.status === 'مؤقت'
          ? btn('تأكيد وتسجيل', () =>
              confirmDo('تسجيل الطالب', x.name, () =>
                go(profile, b.student(x.name, x.g, { phone: x.phone }, day(), x)),
              ),
            )
          : btn('انتظار', () => {
              update('انتظار')
              refresh()
            }),
        btn(
          'اعتذار',
          () =>
            confirmDo('إلغاء الحجز', 'رد نقدي ' + fmt(x.deposit), () => {
              if (x.deposit) b.require('refund', x.g)
              update(
                'اعتذار',
                {},
                x.deposit
                  ? [{ t: 'entry', id: uid(), g: x.g, booking: x.id, cash: -x.deposit, label: 'رد عربون' }]
                  : [],
              )
            }),
          '',
          'warn',
        ),
      ),
  )
}
function givePass(l, s) {
  check(!all('pass', 's', s).some((x) => x.origin === l.id), 'تم المنح')
  form(
    'منح تعويض',
    [
      ['until', 'صالح حتى', 'date', addDays(day(), 14), true],
      ['max', 'الاستخدامات', 'int', 1, true],
      ['paid', 'حسب التسعير العادي', 'check'],
    ],
    (v) =>
      b.commit('attend', [{ ...v, t: 'pass', id: uid(), s, g: l.g, origin: l.id, uses: [] }], 'حق تعويض'),
  )
}
function passes(s) {
  return (
    personal('pass', s)
      .map((p) =>
        tile(
          gname(p.g),
          'متبقي ' + (p.max - p.uses.length) + ' • لحد ' + dayLabel(p.until),
          () => {
            b.require('attend', p.g)
            let origin = get('lesson', p.origin)
            let eligible = lessons().filter(
              (l) =>
                !l.closed &&
                l.date >= day() &&
                l.date <= p.until &&
                l.id !== origin.id &&
                !p.uses.includes(l.id) &&
                (!origin.topic || l.topic === origin.topic) &&
                l.terms.subject === origin.terms.subject &&
                roster(l).length < l.terms.capacity &&
                !roster(l).some((x) => x.id === s),
            )
            form(
              'حجز تعويض',
              [
                [
                  'booked',
                  'الحصة',
                  [
                    ['', 'إلغاء الحجز'],
                    ...eligible.map((x) => [
                      x.id,
                      gname(x.g) + ' • ' + dayLabel(x.date) + ' ' + hourLabel(x.time),
                    ]),
                  ],
                ],
              ],
              (v) => b.commit('attend', [{ ...p, ...v }], 'حجز تعويض'),
            )
          },
          'refresh-cw',
          p.booked ? badge('محجوز') : '',
        ),
      )
      .join('') || empty('لا توجد حقوق تعويض')
  )
}
function seats(id, exam = false) {
  let l = get('lesson', id),
    g = l.g,
    ro = roster(l),
    key = exam ? id : g,
    layout = get('layout', key) || {
      t: 'layout',
      id: key,
      g,
      cols: 4,
      rows: Math.ceil(l.terms.capacity / 4),
      map: {},
    },
    map = layout.map
  const save = (patch) => {
    b.commit('attend', [{ ...layout, ...patch }], 'المقاعد')
    refresh()
  }
  const assign = (i, v) => {
    let next = { ...map }
    if (v && v !== 'X') for (let k in next) if (next[k] === v) next[k] = next[i] || ''
    next[i] = v
    save({ map: next })
  }
  function edit(i) {
    form('مقعد ' + (i + 1), [['s', 'التخصيص', [['', 'شاغر'], ['X', 'معطّل'], ...options(ro)], map[i]]], (v) =>
      assign(i, v.s),
    )
  }
  setTimeout(() => {
    document.querySelectorAll('[data-seat]').forEach((n) => {
      n.ondragstart = (ev) => ev.dataTransfer.setData('text/plain', n.dataset.seat)
      n.ondragover = (ev) => ev.preventDefault()
      n.ondrop = (ev) => {
        ev.preventDefault()
        let s = map[ev.dataTransfer.getData('text/plain')]
        if (s && s !== 'X') assign(+n.dataset.seat, s)
      }
    })
  })
  return (
    '<h2>' +
    (exam ? 'توزيع الامتحان' : 'خريطة الجلوس') +
    '</h2>' +
    wrap(
      btn('الأبعاد', () =>
        form(
          'المقاعد',
          [
            ['rows', 'الصفوف', 'int', layout.rows],
            ['cols', 'الأعمدة', 'int', layout.cols],
            ['aisle', 'ممر بعد العمود', 'int', layout.aisle],
          ],
          (v) => {
            check(v.cols * v.rows > 0 && v.rows * v.cols <= 500, 'حتى 500 مقعد')
            save(v)
          },
        ),
      ),
      btn('امتحان عشوائي', () => {
        let a = shuffle(ro)
        const places = Array.from({ length: layout.rows * layout.cols }, (_, i) => i)
        const free = places.filter((i) => map[i] !== 'X')
        check(free.length >= a.length, 'راجع عدد المقاعد المتاحة')
        const newMap = Object.fromEntries(places.filter((i) => map[i] === 'X').map((i) => [i, 'X']))
        a.forEach((s, i) => (newMap[free[i]] = s.id))
        b.commit('attend', [{ ...layout, id, map: newMap }], 'توزيع امتحان')
        replace(seats, id, true)
      }),
      btn(
        'طباعة',
        () =>
          go(() =>
            paper(
              'كشف المقاعد',
              table(
                ['المقعد', 'الطالب'],
                Array.from({ length: layout.rows * layout.cols }, (_, i) => [
                  i + 1,
                  map[i] === 'X' ? 'معطل' : ro.find((x) => x.id === map[i])?.name || 'شاغر',
                ]),
              ),
            ),
          ),
        'printer',
      ),
    ) +
    '<div style="overflow:auto"><div class="seat" style="grid-template-columns:repeat(' +
    layout.cols +
    ',minmax(74px,1fr))">' +
    Array.from({ length: layout.rows * layout.cols }, (_, i) => {
      let s = ro.find((x) => x.id === map[i])
      return (
        '<section draggable="true" data-seat="' +
        i +
        '" style="padding:2px;margin:0;' +
        ((i % layout.cols) + 1 === layout.aisle ? 'margin-left:14px' : '') +
        '">' +
        btn(
          s ? s.name : map[i] === 'X' ? 'معطل' : 'شاغر',
          () => (s && !exam ? mark(id, s.id, 1) : edit(i)),
          '',
          s && attending(att(id, s.id)?.state) ? 'primary full' : 'soft full',
        ) +
        btn(String(i + 1), () => edit(i), 'pencil', 'link') +
        '</section>'
      )
    }).join('') +
    '</div></div>'
  )
}
function note(s, l) {
  form(
    'ملاحظة',
    [
      ['text', 'نص الملاحظة', 'area'],
      ['file', 'تسجيل صوتي من ملف', 'file'],
    ],
    async (v) => {
      check(v.text || v.file, 'اكتب ملاحظة أو اختر ملفًا')
      if (v.file) check(v.file.type.startsWith('audio/'), 'اختر ملفًا صوتيًا')
      v.file = await attachment(v.file)
      b.commit('attend', [{ ...v, t: 'note', id: uid(), s, l, g: get('lesson', l)?.g }], 'ملاحظة')
    },
  )
}
const commonGroup = () => ['g', 'المجموعة', [['', 'غير موزع'], ...options(groups())]]
function reportFilter(f) {
  form(
    'فلاتر التقرير',
    [
      ['from', 'من', 'date', f.from],
      ['to', 'إلى', 'date', f.to],
      commonGroup(),
      ['s', 'الطالب', [['', 'الكل'], ...options(students())]],
      ['more', 'فلاتر تانية', 'more'],
      ['method', 'الدفع', ['', ...methods]],
      ['branch', 'الفرع'],
      ['subject', 'المادة'],
      ['family', 'الأسرة'],
      ['box', 'الخزنة'],
    ],
    (v) => go(filtered, v),
    'عرض',
  )
}
function installments() {
  b.require('finance')
  const plans = all('installment')
    .filter((r) => b.inScope(r) && can('finance', r.g, r.s) && !r.cancel)
    .sort((a, b) => a.date.localeCompare(b.date))
  return (
    '<h2>جدول الأقساط</h2>' +
    primary('تقسيط رسوم جديدة', () =>
      form(
        'تقسيط رسوم جديدة',
        [
          studentField(),
          commonGroup(),
          ['label', 'البند', 'text', 'قسط', true],
          ['total', 'إجمالي الرسوم', 'cash', '', true],
          ['count', 'عدد الأقساط', 'int', 3, true],
          ['date', 'أول استحقاق', 'date', day(), true],
          ['interval', 'الفاصل بالأيام', 'int', 30, true],
        ],
        (v) => {
          const a = installmentSchedule(v.total, v.date, v.count, v.interval)
          form(
            'اعتماد جدول ' + sname(v.s),
            [],
            () => b.installments(v.s, v.g, v.total, v.date, v.count, v.interval, v.label),
            'اعتماد',
            '<p>يُضاف كل قسط للرسوم في موعده عند فتح الحساب. لا تكرر رسومًا مسجلة بالفعل.</p>' +
              table(
                ['تاريخ الاستحقاق', 'القيمة'],
                a.map((x) => [longDate(x.date), fmt(x.amount)]),
              ),
          )
        },
        'معاينة',
      ),
    ) +
    (plans
      .map((x) => {
        let posted = get('entry', x.id)
        return tile(
          sname(x.s) + ' • ' + x.label,
          dayLabel(x.date) + ' • ' + fmt(x.amount),
          () =>
            posted
              ? go(entries, [posted], x.label)
              : form(
                  'قسط لم يُحتسب بعد',
                  [
                    ['date', 'التاريخ الجديد', 'date', x.date, true],
                    ['cancel', 'إلغاء القسط', 'check'],
                    ['reason', 'السبب', 'text', '', true],
                  ],
                  (v) => b.commit('finance', [{ ...x, ...v }], 'تعديل قسط'),
                ),
          'calendar-clock',
          badge(posted ? 'احتُسب' : x.date <= day() ? 'راجع حد الدين' : 'مجدول'),
        )
      })
      .join('') || empty('لا توجد أقساط'))
  )
}
function monthly(month) {
  b.require('finance')
  const from = month + '-01',
    to = monthEnd(from),
    rows = reportRows({ from, to }),
    t = totals(rows),
    byGroup = new Map()
  for (const r of rows) {
    const g = r.g || ''
    if (!byGroup.has(g)) byGroup.set(g, [])
    byGroup.get(g).push(r)
  }
  const values = [
    ['صافي النقد', t.cash],
    ['الرسوم', t.fee],
    ['المصروفات والتكلفة والاتفاقات', t.expense + t.cost + t.due],
    ['صافي الربح', t.profit],
  ]
  const max = Math.max(1, ...values.map((x) => Math.abs(x[1])))
  return (
    '<h2>ملخص الشهر</h2>' +
    monthBar(month, (m) => replace(monthly, m)) +
    '<section>' +
    values
      .map(
        ([title, amount]) =>
          '<div class="row"><small class="grow">' +
          e(title) +
          '</small><b>' +
          e(fmt(amount)) +
          '</b></div>' +
          (hide ? '' : meter((Math.abs(amount) * 100) / max)),
      )
      .join('') +
    btn('كل حركات الشهر', () => go(entries, rows, 'حركات ' + monthName(month)), 'list-checks', 'soft full') +
    '</section>' +
    head('الربح حسب المجموعة') +
    (box(
      [...byGroup].map(([g, items]) =>
        tile(
          g ? gname(g) : 'غير موزع',
          many(items.length, 'حركة'),
          () => go(entries, items, g ? gname(g) : 'غير موزع'),
          'receipt',
          '<b class="amount">' + e(fmt(totals(items).profit)) + '</b>',
        ),
      ),
    ) || empty('مفيش حركات في الشهر ده')) +
    '<small>الربح عند استحقاق الرسوم، بعد التكلفة والمصروفات ونصيب الشركاء. قيمة الباقة عند التفعيل.</small>'
  )
}
function charge(id) {
  form(
    'رسوم على طالب',
    [
      studentField(id),
      ['label', 'البيان', ['امتحان', 'مذكرة', 'حصة', 'قسط', 'رصيد سابق', 'أخرى']],
      ['fee', 'المبلغ', 'cash', '', true],
      ['more', 'المجموعة والتاريخ', 'more'],
      commonGroup(),
      ['date', 'الاستحقاق', 'date', day(), true],
    ],
    (v) =>
      confirmDo('اعتماد الرسوم', sname(v.s) + ' • ' + v.label + ' • ' + fmt(v.fee), () =>
        b.commit('finance', [{ ...v, t: 'entry', id: uid() }], 'رسوم'),
      ),
    'مراجعة',
  )
  const pick = () => (fieldOf('g').value = homeGroup(fieldOf('s').value) || '')
  fieldOf('s').onchange = pick
  pick()
}
function expense(l) {
  form(
    'مصروف',
    [
      ['label', 'الفئة', ['طباعة', 'انتقال', 'إيجار', 'رواتب', 'أخرى']],
      ['expense', 'المبلغ', 'cash', '', true],
      ['repeat', 'ذكّرني كل شهر', 'check'],
      ['more', 'تاريخ أو ملاحظة أو مرفق', 'more'],
      ['date', 'التاريخ', 'date', day(), true],
      !l && commonGroup(),
      ['ref', 'ملاحظة'],
      ['file', 'مرفق اختياري', 'file'],
      ['box', 'الخزنة', 'text', 'الرئيسية'],
    ],
    async (v) => {
      check(v.expense > 0, 'اكتب المبلغ')
      check(v.date <= day(), 'راجع تاريخ المصروف')
      if (l) {
        v.l = l.id
        v.g = l.g
      }
      v.file = await attachment(v.file)
      confirmDo('اعتماد المصروف', v.label + ' • ' + fmt(v.expense), () =>
        b.commit('finance', [{ ...v, t: 'entry', id: uid(), cash: -v.expense }], 'مصروف'),
      )
    },
    'مراجعة',
  )
}
function entryInfo(r) {
  let reversible =
    !r.source &&
    !r.receipt &&
    !r.item &&
    !r.sub &&
    !r.booking &&
    !r.partner &&
    !r.internal &&
    !r.reverse &&
    !all('entry').some((x) => x.reverse === r.id || x.appliedTo === r.id)
  form(
    r.label,
    [],
    () => {},
    'إغلاق',
    '<p>' +
      e([dayLabel(r.date), r.ref, r.box, fmt(r.cash || r.fee || r.due)].filter(Boolean).join(' • ')) +
      '</p>' +
      wrap(
        r.file ? btn('حفظ المرفق', () => saveAttachment(r.file)) : '',
        reversible && can('refund')
          ? btn(
              'عكس القيد',
              () =>
                form('قيد تصحيح', [['reason', 'السبب', 'text', '', true]], (v) => {
                  let rev = { ...r, id: uid(), date: day(), label: 'عكس • ' + v.reason, reverse: r.id }
                  for (let k of ['expense', 'cash', 'fee', 'cost', 'wallet', 'paid']) rev[k] = -(r[k] || 0)
                  b.commit('refund', [rev], 'عكس قيد', r.id + '-reverse')
                }),
              'rotate-ccw',
              'warn',
            )
          : '',
      ),
  )
}
function boxes() {
  let rows = reportRows(),
    boxes = [...new Set(['الرئيسية', ...rows.map((r) => r.box)])]
  return (
    '<h2>الخزائن</h2>' +
    primary('حركة خزنة', () =>
      form(
        'تسجيل حركة',
        [
          ['type', 'النوع', ['افتتاحي', 'توريد داخلي', 'تسوية إضافة', 'تسوية خصم', 'إغلاق يومي']],
          ['box', 'الخزنة', 'text', 'الرئيسية', true],
          ['to', 'الخزنة المستلمة للتحويل'],
          ['amount', 'المبلغ أو الجرد الفعلي', 'cash', '', true],
          ['reason', 'البيان'],
        ],
        (v) => {
          let r = {
            t: 'entry',
            id: uid(),
            box: v.box,
            internal: true,
            label: v.type + ' ' + v.reason,
            cash: v.amount,
          }
          let batch = [r]
          if (v.type === 'توريد داخلي') {
            check(v.to && v.to !== v.box, 'اختر خزنة أخرى')
            batch.push({ ...r, id: uid(), box: v.to })
            r.cash *= -1
          }
          if (v.type === 'تسوية خصم') r.cash *= -1
          if (v.type === 'إغلاق يومي') {
            r.diff =
              v.amount -
              sum(
                rows.filter((x) => x.box === v.box),
                'cash',
              )
            r.label += ' • فرق ' + fmt(r.diff)
            r.cash = 0
          }
          confirmDo('تأكيد الحركة', r.label + ' • ' + fmt(v.amount), () =>
            b.commit('finance', batch, r.label),
          )
        },
      ),
    ) +
    boxes
      .map((n) => {
        let a = rows.filter((r) => r.box === n)
        return tile(n, fmt(sum(a, 'cash')), () => go(entries, a, n), 'wallet')
      })
      .join('')
  )
}
function agreements() {
  return (
    '<h2>السنتر والمساعدون</h2>' +
    primary('اتفاق جديد', () =>
      form(
        'اتفاق',
        [
          ['name', 'الاسم', 'text', '', true],
          groupField(),
          ['base', 'الأساس', ['التحصيل', 'الاستحقاق', 'الحضور', 'الحصة', 'الساعة', 'ثابت', 'تسجيل']],
          ['rate', 'نسبة مئوية لأول اختيارين أو مبلغ', 'text', '', true],
          ['items', 'احتساب المذكرات', 'check'],
        ],
        (v) => {
          v.rate = ['التحصيل', 'الاستحقاق'].includes(v.base) ? Number(digits(v.rate)) : moneyIn(v.rate)
          check(v.rate > 0, 'راجع القيمة')
          b.commit('finance', [{ ...v, t: 'agreement', id: uid() }], 'اتفاق')
        },
        'حفظ',
        '<small>النسب بعد الخصم والرد. الحضور يستبعد التجربة. الثابت مرة لكل فترة تعتمدها.</small>',
      ),
    ) +
    all('agreement')
      .filter((c) => can('finance', c.g))
      .map((c) => {
        let a = all('entry').filter((r) => r.partner === c.id),
          bal = totals(a)
        return (
          '<section><h3>' +
          e(c.name + ' • ' + c.base) +
          '</h3><p>المستحق ' +
          fmt(bal.due) +
          ' • مدفوع ' +
          fmt(bal.settled) +
          ' • متبقي ' +
          fmt(bal.outstanding) +
          '</p>' +
          wrap(
            btn('احتساب فترة', () =>
              form(
                'فترة الاتفاق',
                [
                  ['start', 'من', 'date', day().slice(0, 8) + '01', true],
                  ['end', 'حتى', 'date', day(), true],
                ],
                (v) => {
                  check(
                    v.start <= v.end && !a.some((x) => x.start && x.start <= v.end && x.end >= v.start),
                    'فترة متداخلة أو غير صالحة',
                  )
                  let due = partner(b, c, v.start, v.end)
                  confirmDo('إثبات الاستحقاق', fmt(due), () =>
                    b.commit(
                      'finance',
                      [{ ...v, t: 'entry', id: uid(), partner: c.id, g: c.g, due, label: c.name }],
                      'اتفاق',
                    ),
                  )
                },
              ),
            ),
            btn('سداد', () =>
              form('سداد', [['settled', 'المبلغ', 'cash', decimal(Math.max(0, bal.outstanding))]], (v) => {
                check(v.settled > 0 && v.settled <= bal.outstanding, 'راجع المتبقي')
                b.commit(
                  'finance',
                  [
                    {
                      ...v,
                      t: 'entry',
                      id: uid(),
                      partner: c.id,
                      g: c.g,
                      cash: -v.settled,
                      label: 'سداد ' + c.name,
                    },
                  ],
                  'سداد اتفاق',
                )
              }),
            ),
          ) +
          '</section>'
        )
      })
      .join('')
  )
}
function forecast() {
  let subs = all('sub').filter((s) => s.end >= day() && s.end <= addDays(day(), 30) && can('finance', s.g)),
    held = all('booking').filter((r) => r.status === 'مؤقت' && r.until >= day() && can('finance', r.g))
  let a = [
    ...subs
      .filter((x) => !x.transferredTo && !get('log', 'renew-' + x.id) && !get('log', 'family-' + x.familyId))
      .map((s) => [
        sname(s.s),
        s.end,
        s.familyId ? s.share : quote(s.plan, get('student', s.s), addDays(s.end, 1)),
      ]),
    ...held.map((x) => [x.name, x.until, get('group', x.g).price]),
  ]
  return (
    '<h2>توقعات 30 يومًا</h2><small>بفرض تجديد كل اشتراك وتأكيد الحجوزات المؤقتة بسعر المجموعة.</small>' +
    table(
      ['الاسم', 'الموعد', 'التقدير'],
      a.map(([n, d, v]) => [n, dayLabel(d), fmt(v)]),
    ) +
    '<h3>' +
    fmt(a.reduce((v, x) => v + x[2], 0)) +
    '</h3>'
  )
}
function stock(status = 'الكل') {
  const filters = ['الكل', 'حجز', 'استلم ولم يدفع', 'مدفوع بانتظار التسليم', 'مكتمل', 'مجاني', 'مرتجع']
  return (
    '<h2>المذكرات والمخزون</h2>' +
    wrap(
      btn(
        'صنف جديد',
        () =>
          form(
            'إضافة صنف',
            [
              ['name', 'المذكرة', 'text', '', true],
              ['initial', 'الكمية', 'int', 0],
              ['price', 'سعر البيع', 'cash'],
              ['cost', 'تكلفة النسخة', 'cash'],
              ['more', 'الفرع والإصدار والتنبيه', 'more'],
              ['branch', 'الفرع', 'text', b.user.branch || 'الرئيسي'],
              ['edition', 'الإصدار والدفعة'],
              ['min', 'نبّهني لما يفضل كام نسخة', 'int', 3],
            ],
            (v) => b.commit('finance', [{ ...v, t: 'product', id: uid() }], 'صنف'),
          ),
        'plus',
        products().length ? 'soft' : 'primary',
      ),
      products().length ? btn('تسليم أو حجز', () => order(), 'package') : '',
    ) +
    (products().length ? '' : empty('سجّل المذكرات والكتب اللي بتبيعها، وتابع مين استلم ومين دفع')) +
    products()
      .map((p) => {
        let n = inventory(b, p.id),
          orders = all('order').filter((o) => o.product === p.id && !o.returned && o.delivered),
          gifts = orders.filter((o) => !o.price).length * p.cost
        return recordTile(
          p,
          productName(p),
          [
            p.edition,
            fmt(p.price),
            orders.length && 'الربح ' + fmt(sum(orders, 'price') - orders.length * p.cost),
            gifts && 'تكلفة المجاني ' + fmt(gifts),
          ]
            .filter(Boolean)
            .join(' • '),
          () =>
            form(
              'حركة مخزون',
              [
                ['label', 'المعاملة', ['توريد', 'تالف', 'جرد فعلي', 'نقل']],
                ['qty', 'عدد النسخ', 'int', 1, true],
                [
                  'to',
                  'إلى',
                  [
                    ['', 'اختر للنقل'],
                    ...options(
                      products()
                        .filter((x) => x.id !== p.id)
                        .map((x) => ({ ...x, name: productName(x) })),
                    ),
                  ],
                ],
              ],
              (v) => {
                let qty = v.label === 'جرد فعلي' ? v.qty - n : v.label === 'توريد' ? v.qty : -v.qty
                check(qty + n >= 0, 'المخزون لا يكفي')
                let a = [{ ...v, t: 'movement', product: p.id, id: uid(), qty }]
                if (v.label === 'نقل') {
                  check(v.to, 'حدد الوجهة')
                  a.push({ ...a[0], product: v.to, qty: -qty, id: uid() })
                }
                b.commit('finance', a, v.label)
              },
            ),
          'package',
          badge('باقي ' + n + (n <= p.min ? ' • اطلب' : '')),
        )
      })
      .join('') +
    (all('order').length ? tabs(filters, filters.indexOf(status), (i) => replace(stock, filters[i])) : '') +
    all('order')
      .filter((o) => (status === 'الكل' || o.status === status) && products().some((x) => x.id === o.product))
      .map((o) =>
        tile(
          sname(o.s),
          get('product', o.product).name + ' • ' + o.status,
          () => {
            if (o.returned)
              return go(
                entries,
                all('entry').filter((r) => r.item === o.id),
                'تسوية مرتجع',
              )
            form(
              'حركة النسخة',
              [
                [
                  'act',
                  'الإجراء',
                  [
                    ...(!o.sold ? ['تسليم آجل', 'تسليم ودفع', 'تسليم من المحفظة', 'مجاني', 'دفع'] : []),
                    ...(o.sold && !o.delivered ? ['تسليم'] : []),
                    ...(o.sold && o.price && !o.paid ? ['دفع', 'من المحفظة'] : []),
                    ...(o.sold ? ['رد'] : []),
                  ],
                ],
              ],
              (v) => confirmDo('تأكيد', v.act + ' • ' + sname(o.s), () => fulfill(b, o, v.act)),
            )
          },
          'book-open',
        ),
      )
      .join('')
  )
}
const productName = (p) => p.name + (p.branch && p.branch !== 'الرئيسي' ? ' • ' + p.branch : '')
function products() {
  return all('product').filter((p) => !b.user.branch || p.branch === b.user.branch)
}
function order(s, l) {
  check(products().length, 'سجّل صنفًا من المذكرات أولًا')
  form(
    'نسخة مذكرة',
    [
      studentField(s),
      [
        'product',
        'الصنف',
        options(products().map((x) => ({ ...x, name: productName(x) + ' • ' + fmt(x.price) }))),
      ],
      ['act', 'الإجراء', ['حجز', 'تسليم آجل', 'تسليم ودفع', 'تسليم من المحفظة', 'دفع', 'مجاني']],
    ],
    (v) =>
      confirmDo('مراجعة النسخة', sname(v.s) + ' • ' + v.act, () =>
        fulfill(b, { ...v, id: uid(), l, g: get('lesson', l)?.g }, v.act),
      ),
  )
}
const header = ['الاسم', 'الهاتف', 'الصف', 'الكود'],
  importHeader = ['الاسم', 'هاتف ولي الأمر', 'هاتف الطالب', 'الصف', 'الكود']
function exportTable(name, rows, type = 'Excel') {
  b.require('export')
  b.commit('export', [], 'تصدير ' + name)
  if (type === 'Excel')
    saveFile(name + '.xlsx', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet', xlsx(rows))
  else saveFile(name + '.csv', 'text/csv', csv(rows))
}
function exportStudents(people = students()) {
  const placed = (s) =>
    all('member', 's', s.id)
      .filter((m) => active(m, day()) && can('read', m.g, s.id) && !get('group', m.g)?.archived)
      .map((m) => gname(m.g))
      .join(' • ')
  form(
    'تصدير الكشف',
    [
      ['type', 'الصيغة', ['Excel', 'CSV']],
      ['phone', 'تضمين أرقام الهواتف', 'check'],
    ],
    (v) =>
      exportTable(
        'الطلاب',
        [
          [...header, 'المجموعة', ...(v.phone ? ['هاتف الطالب'] : [])],
          ...people.map((s) => [
            s.name,
            v.phone ? s.phone : '',
            s.grade,
            s.code,
            placed(s),
            ...(v.phone ? [s.studentPhone] : []),
          ]),
        ],
        v.type,
      ),
    'تصدير',
    hint(many(people.length, 'طالب')),
  )
}
function importFile(target) {
  if (!groups().length) return groupForm()
  form(
    'استيراد طلاب',
    [groupField(target), ['file', 'ملف CSV أو XLSX', 'file', '', true]],
    async (v) => {
      check(v.file.size <= 5000000, 'الحد 5 ميجا')
      const [columns, ...data] = sheet(new Uint8Array(await v.file.arrayBuffer()))
      check(columns && data.length, 'لم يتم العثور على صفوف')
      const cols = columns.map((x, i) => [i, x || 'عمود ' + (i + 1)]),
        guess = guessColumns(columns, data)
      form(
        'مطابقة الأعمدة',
        ['name', 'phone', 'studentPhone', 'grade', 'code'].map((k, i) => [
          k,
          importHeader[i],
          i ? [['', 'مش موجود في الملف'], ...cols] : cols,
          guess[k],
        ]),
        (map) => {
          const { accepted, errors } = previewImport(data, map, students())
          form(
            'مراجعة الاستيراد',
            [],
            () => addStudents(v.g, accepted, 'استيراد'),
            'إضافة ' + many(accepted.length, 'طالب'),
            importReview(v.g, accepted) +
              (errors.length
                ? '<h3>مش هيتضافوا • ' +
                  errors.length +
                  '</h3>' +
                  table(['صف', 'الاسم', 'الهاتف', 'المشكلة'], errors.slice(0, 50)) +
                  (can('export')
                    ? btn('تقرير المرفوض', () => exportTable('المرفوض', errors, 'CSV'), 'download')
                    : '')
                : ''),
          )
        },
        'راجع قبل الإضافة',
        hint('راجع إن كل خانة قدامها العمود الصح من الملف.'),
      )
    },
    'التالي',
    hint('أول صف في الملف لازم يكون عناوين الأعمدة.') +
      (can('export') ? btn('قالب Excel', () => exportTable('قالب', [importHeader]), 'download') : ''),
  )
}
function importReview(g, rows) {
  const grows = get('group', g).capacity < rows.length + b.members(g).length
  return (
    hint(gname(g) + (grows ? ' • السعة هتزيد علشان تكفي العدد' : '')) +
    (rows.length
      ? '<h3>هيتضافوا • ' +
        rows.length +
        '</h3>' +
        table(
          ['الاسم', 'الهاتف', 'تنبيه'],
          rows
            .slice(0, 80)
            .map((x) => [
              x.name,
              [x.phone, x.studentPhone].filter(Boolean).join(' / '),
              [x.similar && 'اسم أو رقم مشابه موجود', x.renumbered && 'هياخد كود جديد']
                .filter(Boolean)
                .join(' • '),
            ]),
        ) +
        (rows.length > 80 ? hint('و' + many(rows.length - 80, 'طالب') + ' كمان') : '')
      : '')
  )
}
function addStudents(g, rows, label) {
  check(rows.length, 'لا توجد صفوف جديدة')
  const start = day(),
    held = all('booking', 'g', g).filter((x) => x.status === 'مؤقت' && x.until >= start),
    group = get('group', g),
    need = rows.length + b.members(g).length + held.length,
    out = []
  // The owner already sees the new count, so a full group grows instead of blocking the list.
  if (group.capacity < need) {
    check(owner(), 'عدّل السعة قبل الاستيراد')
    out.push({ ...group, capacity: need })
  }
  let serial = cfg().serial || 0
  const taken = new Set(rows.map((x) => x.code).filter(Boolean))
  for (const { similar, renumbered, ...row } of rows) {
    const id = uid()
    if (!row.code) serial = b.nextSerial(serial, taken)
    out.push(
      {
        ...row,
        grade: row.grade || group.grade,
        t: 'student',
        id,
        start,
        code: row.code || String(1000 + serial),
        token: uid(),
      },
      { t: 'member', s: id, g, id: uid(), start },
    )
  }
  b.commit('roster', [...out, { ...cfg(), serial }], label)
  toast('اتضاف ' + many(rows.length, 'طالب'))
}
function pasteStudents(g) {
  if (!groups().length) return groupForm()
  form(
    'لصق قايمة أسماء',
    [groupField(g), ['names', 'اكتب كل طالب في سطر، ورقم ولي الأمر جنبه لو موجود', 'area', '', true]],
    (v) => {
      const { accepted, errors } = previewImport(
          parseNames(v.names),
          { name: 0, phone: 1, studentPhone: 2 },
          students(),
        ),
        // The same line typed again on another day is a new decision, not a repeated file.
        rows = accepted.map(({ importKey, ...x }) => x)
      form(
        'مراجعة الأسماء',
        [],
        () => addStudents(v.g, rows, 'إضافة أسماء'),
        'إضافة ' + many(rows.length, 'طالب'),
        importReview(v.g, rows) +
          (errors.length
            ? '<h3>مش هيتضافوا • ' +
              errors.length +
              '</h3>' +
              table(
                ['سطر', 'الاسم', 'الهاتف', 'المشكلة'],
                errors.map(([n, ...x]) => [n - 1, ...x]),
              )
            : ''),
      )
    },
    'راجع الأسماء',
    hint(
      'مثال: أحمد محمد 01012345678 — انسخ القايمة من واتساب أو إكسل والصقها. لو كتبت رقمين فالتاني للطالب.',
    ),
  )
  fieldOf('names').rows = 8
}
async function attachment(file, image = false) {
  if (!file) return null
  const maxSize = device ? device.attachmentLimit() : 2000000
  check(
    file.size <= maxSize,
    maxSize < 2000000 ? 'ذاكرة محدودة • الحد 180 كيلوبايت للمرفق' : 'الحد 2 ميجا للملف',
  )
  if (image) check(['image/png', 'image/jpeg', 'image/webp'].includes(file.type), 'اختر PNG أو JPEG أو WebP')
  const data = base64(new Uint8Array(await file.arrayBuffer()))
  return image ? 'data:' + file.type + ';base64,' + data : { data, name: file.name, type: file.type }
}
function saveAttachment(a) {
  saveFile(a.name, a.type || 'application/octet-stream', un64(a.data))
}
function backup(drive = false) {
  b.require('owner')
  form(
    'نسخة مشفّرة',
    [
      ['pass', 'كلمة مرور • 8 أحرف على الأقل', 'password', '', true],
      ['repeat', 'التأكيد', 'password', '', true],
      ['files', 'تضمين المرفقات والصور', 'check', true],
    ],
    async (v) => {
      check(v.pass.length >= 8 && v.pass === v.repeat, 'راجع كلمة المرور والتأكيد')
      let rows = b.rows()
      if (!v.files) rows = rows.filter((row) => row.t !== 'pdf')
      if (!v.files)
        rows = JSON.parse(
          JSON.stringify(rows, (k, val) =>
            ['photo', 'file', 'logo', 'sign', 'image', 'audio'].includes(k) ? undefined : val,
          ),
        )
      const out = await seal(rows, v.pass)
      if (drive === true) {
        check(device && space === 'main' && owner() && !locked, 'اختر الدفتر الأساسي')
        device.driveBackup(base64(out))
        b.commit('owner', [], 'طلب حفظ نسخة مشفرة على Drive')
        return
      }
      saveFile('LessonBook-' + day() + '.lbk', 'application/octet-stream', out)
      b.commit('owner', [{ ...cfg(), backupAttempt: day() }], 'إنشاء نسخة')
    },
    drive === true ? 'فتح Google Drive' : 'اختيار مكان الحفظ',
    (drive === true
      ? '<p>اختر حسابك ومجلدك ثم اضغط حفظ في Drive. راجع اكتمال الرفع قبل حذف أي بيانات.</p>'
      : '') + '<p>فقدان كلمة المرور يمنع استعادة النسخة. احتفظ بها منفصلة واختبر الملف بعد الحفظ.</p>',
  )
}
function restore() {
  b.require('owner')
  form(
    'استعادة نسخة',
    [
      ['file', 'اختر ملف lbk', 'file', '', true],
      ['pass', 'كلمة مرور النسخة', 'password', '', true],
    ],
    async (v) => {
      let rows
      try {
        rows = await unseal(new Uint8Array(await v.file.arrayBuffer()), v.pass)
      } catch {
        throw Error('تعذّر التحقق من الملف أو كلمة المرور. البيانات لم تتغير.')
      }
      previewRestore(rows)
    },
    'تحقق ومعاينة',
  )
}
function previewRestore(rows) {
  let test = new Book(rows)
  check(test.cfg.name, 'لا توجد نسخة محفوظة')
  confirmDo(
    'استبدال الدفتر',
    test.cfg.name +
      ' • ' +
      test.cfg.currency +
      ' • صافي النقد ' +
      (totals(test.all('entry')).cash / 10 ** places(test.cfg.currency)).toFixed(places(test.cfg.currency)) +
      ' • ' +
      many(test.all('student').length, 'طالب') +
      ' • ' +
      many(test.all('lesson').length, 'حصة') +
      ' • ' +
      many(test.all('entry').length, 'حركة') +
      '. النسخة هتحل محل البيانات الحالية.',
    () => {
      if (!device && space === 'main') write('safety', b.rows(), true)
      const restored = rows.map((r) =>
        r.t === 'settings' ? { ...r, bio: false, notify: false, alerts: false } : r,
      )
      write(space, restored, true)
      boot(space)
    },
    'تأكيد الاستعادة',
  )
}
async function pinHash(pin, salt) {
  check(/^\d{4,12}$/.test(digits(pin)), 'اكتب من 4 إلى 12 رقمًا')
  return base64(await derive(digits(pin), new TextEncoder().encode(salt)))
}
const tr = (ar, en) => (english() ? en : ar)
function settingsPage() {
  b.require('owner')
  return (
    '<h2>الإعدادات</h2><div class="menuList">' +
    tile(
      tr('بيانات المدرّس', 'Teacher profile'),
      tr('الاسم والتواصل والشعار والتوقيع ولون المطبوعات', 'Name, contact, logo, signature and print color'),
      () => settings('profile'),
      'user-round',
    ) +
    tile(
      tr('الأمان', 'Security'),
      tr('تسجيل الدخول والرمز والبصمة وصلاحيات المستخدمين', 'Sign-in, PIN, biometrics and permissions'),
      () => go(securityPage),
      'shield-check',
    ) +
    tile(
      tr('المظهر واللغة', 'Display and language'),
      tr('اللون والخط وحجمه ولغة التطبيق', 'Colors, font, text size and language'),
      () => settings('display'),
      'sun',
    ) +
    tile(
      tr('النسخ والاستعادة', 'Backup and restore'),
      tr('حفظ الدفتر واسترجاعه وتذكير النسخ', 'Save, restore and schedule reminders'),
      () => go(backupPage),
      'database',
    ) +
    (device && space === 'main'
      ? tile(
          tr('الإشعارات', 'Notifications'),
          tr('الحصص والامتحانات والزيارات', 'Lessons, exams and visits'),
          () => settings('alerts'),
          'bell',
        )
      : '') +
    tile(
      tr('تفضيلات الدفتر', 'Ledger preferences'),
      tr('العملة والتوقيت والأقسام الظاهرة', 'Currency, time zone and visible tools'),
      () => settings('ledger'),
      'settings',
    ) +
    '</div>' +
    wrap(
      btn('سياسة الخصوصية', privacy, 'shield-check', 'link'),
      btn('عن المطوّر', developer, 'user-round', 'link'),
    )
  )
}
function securityPage() {
  b.require('owner')
  return (
    '<h2>' +
    tr('الأمان', 'Security') +
    '</h2>' +
    cloudPanel() +
    '<div class="menuList">' +
    tile(
      tr('الرمز والبصمة', 'PIN and biometrics'),
      tr('تعيين رمز المالك ووقت القفل التلقائي', 'Owner PIN and automatic lock'),
      () => settings('security'),
      'lock',
    ) +
    tile(
      'المستخدمون',
      tr('الدعوات والأدوار وصلاحيات الوصول', 'Invitations, roles and access'),
      () => go(users),
      'users',
    ) +
    tile(
      'سجل التدقيق',
      tr('راجع من نفّذ كل عملية ووقت تنفيذها', 'Review who did what and when'),
      () => go(audit),
      'clipboard-list',
    ) +
    (cfg().pin
      ? tile('قفل وتبديل', tr('اقفل الدفتر أو ادخل بحساب آخر', 'Lock or switch users'), lock, 'lock')
      : '') +
    '</div>'
  )
}
function backupPage() {
  b.require('owner')
  return (
    '<h2>' +
    tr('النسخ والاستعادة', 'Backup and restore') +
    '</h2><div class="menuList">' +
    tile(
      'نسخة احتياطية',
      tr('حفظ ملف مشفّر بكلمة مرور', 'Save an encrypted file'),
      () => backup(),
      'download',
    ) +
    (device && space === 'main'
      ? tile(
          'نسخة على Google Drive',
          tr('اختر الحساب والمجلد في Drive', 'Choose your Drive account and folder'),
          () => backup(true),
          'upload',
        )
      : '') +
    tile(
      'استعادة نسخة',
      tr('اختيار ملف ومراجعة البيانات قبل الاستبدال', 'Review a file before restoring'),
      restore,
      'rotate-ccw',
    ) +
    tile(
      tr('تذكير النسخ', 'Backup reminders'),
      tr('تحديد عدد الأيام بين التذكيرات', 'Choose the interval in days'),
      () => settings('backup'),
      'bell',
    ) +
    (space === 'main'
      ? tile(
          'العودة لنسخة الأمان',
          tr('مراجعة الدفتر السابق للاستعادة', 'Review the previous ledger'),
          () => previewRestore(read('safety')),
          'database',
        )
      : '') +
    '</div>'
  )
}
function settings(section) {
  b.require('owner')
  const c = cfg()
  const sections = {
    profile: [
      tr('بيانات المدرّس', 'Teacher profile'),
      'name specialty center contact location logo clearLogo sign color',
    ],
    display: [
      tr('المظهر واللغة', 'Display and language'),
      'mode language theme swatches fontFace fontScale fontPreview',
    ],
    security: [tr('الرمز والبصمة', 'PIN and biometrics'), 'pin bio timeout'],
    ledger: [tr('تفضيلات الدفتر', 'Ledger preferences'), 'currency tz scoring stock visits bookings'],
    backup: [tr('تذكير النسخ', 'Backup reminders'), 'remind'],
    alerts: [tr('الإشعارات', 'Notifications'), 'alerts lead notify'],
  }
  const [title, keys] = sections[section]
  const fields = [
    [
      'mode',
      english() ? 'Appearance' : 'المظهر',
      [
        // The Android window follows the choice made here, not the system theme.
        !device && ['', english() ? 'Follow the device' : 'حسب الجهاز'],
        ['light', english() ? 'Light' : 'فاتح'],
        ['dark', english() ? 'Dark' : 'غامق'],
      ].filter(Boolean),
      c.mode || (device ? 'light' : ''),
    ],
    [
      'language',
      'لغة التطبيق • Language',
      [
        ['ar', 'العربية'],
        ['en', 'English'],
      ],
      c.language || 'ar',
    ],
    [
      'fontFace',
      english() ? 'App font' : 'خط التطبيق',
      [
        ['noto', english() ? 'Noto (default)' : 'دفترينو • Noto'],
        ['cairo', 'Cairo'],
        ['phone', english() ? 'Follow phone font' : 'اتباع خط الهاتف'],
      ],
      c.fontFace || 'noto',
    ],
    [
      'fontScale',
      english() ? 'Text size' : 'حجم الخط',
      fontSizes.map((n, i) => [
        String(n),
        (english()
          ? ['Small', 'Default', 'Medium', 'Large', 'Extra large']
          : ['صغير', 'افتراضي', 'متوسط', 'كبير', 'كبير جدًا'])[i] +
          ' • ' +
          n +
          '%',
      ]),
      c.fontScale || '100',
    ],
    [
      'fontPreview',
      '<div class="fontPreview"><small>' +
        (english() ? 'Preview' : 'معاينة الخط') +
        '</small><strong>' +
        (english() ? 'Today’s attendance' : 'كشف حضور اليوم') +
        '</strong><div>' +
        (english() ? 'Present 18 • Absent 2' : 'حاضر 18 • غائب 2') +
        '</div></div>',
      'html',
    ],
    ['theme', 'لون التطبيق', Object.entries(palettes).map(([k, v]) => [k, v[0]]), c.theme || 'daftarino'],
    [
      'swatches',
      '<div class="swatches">' +
        Object.entries(palettes)
          .map(
            ([k, v]) =>
              '<button type="button" style="background:' +
              v[1] +
              '" aria-label="' +
              e(v[0]) +
              '" data-theme="' +
              k +
              '"></button>',
          )
          .join('') +
        '</div>',
      'html',
    ],
    ['name', 'اسم المدرس', 'text', c.name, true],
    ['specialty', 'المادة والتخصص', 'text', c.specialty],
    ['center', 'اسم السنتر', 'text', c.center],
    ['contact', 'هاتف التواصل المطبوع', 'tel', c.contact],
    ['location', 'العنوان المختصر', 'text', c.location],
    ['logo', 'الشعار من ملف', 'file'],
    c.logo && ['clearLogo', 'حذف الشعار', 'check'],
    ['color', 'لون المطبوعات', 'color', c.color || '#503CE4'],
    [
      'currency',
      'العملة',
      [
        ['EGP', 'جنيه مصري'],
        ['SAR', 'ريال سعودي'],
        ['AED', 'درهم إماراتي'],
        ['KWD', 'دينار كويتي'],
        ['BHD', 'دينار بحريني'],
        ['OMR', 'ريال عماني'],
        ['JOD', 'دينار أردني'],
        ['QAR', 'ريال قطري'],
        ['TND', 'دينار تونسي'],
        ['MAD', 'درهم مغربي'],
        ['IQD', 'دينار عراقي'],
        ['LYD', 'دينار ليبي'],
        ['USD', 'دولار'],
      ],
      c.currency,
    ],
    [
      'tz',
      'المنطقة الزمنية',
      [
        ['Africa/Cairo', 'القاهرة'],
        ['Asia/Riyadh', 'الرياض'],
        ['Asia/Dubai', 'دبي'],
        ['Asia/Kuwait', 'الكويت'],
        ['Asia/Amman', 'عمّان'],
        ['Asia/Baghdad', 'بغداد'],
        ['Africa/Tunis', 'تونس'],
        ['Africa/Casablanca', 'الدار البيضاء'],
        ['UTC', 'UTC'],
      ],
      c.tz,
    ],
    ['sign', 'التوقيع من ملف', 'file'],
    device?.supportsBio() && ['bio', 'السماح لأي بصمة مسجلة بالجهاز بفتح حساب المالك', 'check', c.bio],
    ['pin', 'تعيين رمز المالك أو تغييره', 'password'],
    ['timeout', 'القفل بعد دقائق من الخمول', 'int', c.timeout || 5],
    ['remind', 'تذكير النسخ بالأيام', 'int', c.remind || 7],
    device &&
      space === 'main' && ['notify', 'تنبيه التحرك للزيارات • توقيت تقريبي حسب النظام', 'check', c.notify],
    device && space === 'main' && ['alerts', 'تذكير الحصص والمراجعات والامتحانات', 'check', c.alerts],
    device && space === 'main' && ['lead', 'قبل الموعد بالدقائق', 'int', c.lead ?? 60],
    ...['scoring', 'stock', 'visits', 'bookings'].map((k, i) => [
      k,
      ['إظهار أزرار التقييم في كشف الحصة', 'إظهار المخزون', 'إظهار الزيارات', 'إظهار الحجوزات'][i],
      'check',
      c[k] !== false,
    ]),
  ]
  form(
    title,
    keys.split(' ').map((key) => fields.find((field) => field && field[0] === key)),
    async (v) => {
      if (section === 'ledger') {
        check(
          v.currency === c.currency || (!all('entry').length && !groups().length),
          'لا تغيّر عملة دفتر له أسعار أو حركات',
        )
      } else if (section === 'security') {
        check(v.timeout >= 1, 'حدّد دقيقة واحدة على الأقل للقفل')
        check(!v.bio || v.pin || c.pin, 'عيّن رمز المالك قبل تفعيل البصمة')
        let salt = v.pin ? uid() : c.salt
        v.pin = v.pin ? await pinHash(v.pin, salt) : c.pin
        v.salt = salt
      } else if (section === 'profile') {
        v.logo = v.logo ? await portrait(v.logo) : v.clearLogo ? null : c.logo
        delete v.clearLogo
        for (const key of ['specialty', 'center', 'contact', 'location'])
          check(v[key].length <= 60, 'اختصر بيانات الطباعة إلى 60 حرفًا لكل سطر')
        v.sign = (await attachment(v.sign, true)) || c.sign
      } else if (section === 'backup') check(v.remind >= 1, 'حدّد يومًا واحدًا على الأقل')
      b.commit('owner', [{ ...cfg(), ...v }], 'إعدادات • ' + title)
      if (section === 'alerts' || section === 'ledger') updateVisits(!!(v.alerts || v.notify))
    },
    'حفظ',
    section === 'profile'
      ? '<div class="sheet" id="paperPreview"></div>' +
          hint(
            'ده رأس الورق. بياناتك واللون بيظهروا على الامتحانات والكارنيهات والشهادات والإيصالات والتقارير، فسيب أي بيان خاص فاضي.',
          )
      : section === 'security'
        ? '<small>اترك الرمز فارغًا للاحتفاظ بالرمز الحالي.</small>'
        : '',
  )
  if (section === 'profile') {
    // The head of the printed pages follows what is typed and the colour that is picked.
    const box = $('#paperPreview'),
      draw = () => {
        const typed = Object.fromEntries(
          ['specialty', 'center', 'contact', 'location'].map((key) => [key, fieldOf(key).value]),
        )
        box.style.cssText = press.inks(printColor(fieldOf('color').value))
        box.innerHTML = press.letterhead({ ...printInfo(), ...typed, teacher: fieldOf('name').value })
      }
    dlg.querySelector('form').addEventListener('input', draw)
    draw()
  }
  if (section !== 'display') return
  const theme = fieldOf('theme'),
    paint = () => {
      for (const button of dlg.querySelectorAll('.swatches button')) {
        button.setAttribute('aria-pressed', String(button.dataset.theme === theme.value))
        button.onclick = () => {
          theme.value = button.dataset.theme
          paint()
        }
      }
      dlg.querySelector('.fontPreview').style.borderColor = palettes[theme.value][1]
    }
  theme.onchange = paint
  paint()
  const face = dlg.querySelector('[name=fontFace]')
  const scale = dlg.querySelector('[name=fontScale]')
  const preview = () => typography(dlg.querySelector('.fontPreview'), face.value, scale.value)
  face.onchange = scale.onchange = preview
  preview()
}
function lock() {
  if (!cfg().pin) return toast('عيّن رمز المالك من الإعدادات أولًا')
  rosterScope = {}
  locked = true
  stack = []
  render()
}
let cooldown = 0
function lockScreen() {
  app.innerHTML =
    '<div class="welcome">' +
    brandLogo(true) +
    '<h2>دفتر مقفول</h2>' +
    primary('تسجيل الدخول', login, 'lock') +
    '</div>'
}
let biometricForm = null
function login() {
  const biometric = cfg().bio && device?.supportsBio()
  function promptOwner() {
    if (!locked || !biometric || !dlg.open) return
    biometricForm = dlg.querySelector('form')
    try {
      device.bio()
    } catch {
      biometricForm = null
      toast('تعذّر فتح البصمة، استخدم الرمز')
    }
  }
  let c = cfg(),
    people = [
      { name: 'المالك', id: 'owner', role: 'مالك', pin: c.pin, salt: c.salt },
      ...all('user').filter((x) => !x.disabled && !x.invite),
    ]
  form(
    'تسجيل الدخول',
    [
      ['id', 'المستخدم', options(people)],
      ['pin', 'الرمز', 'password', '', true],
    ],
    async (v) => {
      check(Date.now() >= cooldown, 'انتظر قليلًا')
      let u = people.find((x) => x.id === v.id)
      if ((await pinHash(v.pin, u.salt)) !== u.pin) {
        cooldown = Date.now() + 2500
        throw Error('رمز غير صحيح')
      }
      b.user = u
      locked = false
      lastTouch = Date.now()
      hide = false
      home()
    },
    'فتح',
    wrap(biometric ? btn('بصمة المالك', promptOwner, 'lock') : '', btn('استخدام دعوة', redeem)),
  )
  if (biometric) {
    const user = dlg.querySelector('[name=id]')
    const retry = dlg.querySelector('.wrap button')
    user.onchange = () => {
      biometricForm = null
      retry.style.display = user.value === 'owner' ? '' : 'none'
    }
    promptOwner()
  }
}
// What each role is for, in one line under the choice.
const roleNotes = {
  مدرس: 'حضور وواجبات ودرجات مجموعته، من غير الحسابات',
  سكرتير: 'الطلاب والحجوزات، من غير الحسابات',
  مساعد: 'تسجيل الحضور، والتحصيل لو سمحت له',
  محاسب: 'الحسابات والتحصيل والتقارير المالية',
  مصحح: 'رصد الدرجات بس',
  'مدير فرع': 'كل شغل الفرع بتاعه',
  طالب: 'يشوف بياناته هو بس',
  'ولي أمر': 'يشوف بيانات أولاده بس',
}
function inviteUser() {
  form(
    'دعوة مستخدم',
    [
      ['name', 'الاسم', 'text', '', true],
      ['role', 'الدور', Object.keys(rights).slice(1)],
      ['', '<small id="roleNote" class="hint"></small>', 'html'],
      ['branch', 'الفرع'],
      ['g', 'المجموعة', [['', 'كل المجموعات'], ...options(groups())]],
      ['ids', 'كود الطالب • ولو أكتر من واحد سيب مسافة بينهم'],
      ['collect', 'السماح للمساعد بالتحصيل', 'check'],
      ['box', 'الخزنة • اختياري'],
    ],
    async (v) => {
      let self = ['طالب', 'ولي أمر'].includes(v.role),
        children = self
          ? students()
              .filter((s) =>
                digits(v.ids)
                  .split(/[ ,،]+/)
                  .includes(s.code),
              )
              .map((s) => s.id)
          : null
      check(!self || (children.length && (v.role !== 'طالب' || children.length === 1)), 'راجع الأكواد')
      check(v.role !== 'مدير فرع' || v.branch, 'حدد الفرع')
      check(v.role !== 'مدرس' || v.g, 'حدد مجموعة المدرس')
      if (self) v.g = v.box = v.branch = ''
      if (v.role === 'مدير فرع') v.g = ''
      let code = String(100000 + (crypto.getRandomValues(new Uint32Array(1))[0] % 900000)),
        salt = uid()
      b.commit(
        'owner',
        [
          {
            ...v,
            t: 'user',
            id: uid(),
            children,
            groups: v.g ? [v.g] : [],
            collect: v.role === 'مساعد' && v.collect,
            salt,
            invite: await pinHash(code, salt),
            expires: Date.now() + 3600000,
          },
        ],
        'دعوة',
      )
      confirmDo('رمز الدعوة • ساعة واحدة', code + ' • استخدمه على هذا الجهاز من شاشة القفل', () => {})
    },
  )
  const role = fieldOf('role'),
    line = (name) => fieldOf(name).closest('label'),
    oneBranch = new Set(groups().map((g) => g.branch)).size < 2
  // Only the choices that matter for the chosen role are shown.
  const show = () => {
    const v = role.value,
      family = ['طالب', 'ولي أمر'].includes(v)
    line('branch').hidden = family || (oneBranch && v !== 'مدير فرع')
    line('g').hidden = family || v === 'مدير فرع'
    line('ids').hidden = !family
    line('collect').hidden = v !== 'مساعد'
    line('box').hidden = !['مساعد', 'محاسب', 'مدير فرع'].includes(v)
    $('#roleNote').textContent = roleNotes[v]
  }
  role.onchange = show
  show()
}
function users() {
  b.require('owner')
  return (
    '<h2>المستخدمون</h2>' +
    hint('كل مستخدم له رمز وصلاحيات على قد شغله، ومن غير ما يشوف باقي الدفتر.') +
    (cfg().pin
      ? primary('دعوة مستخدم', inviteUser, 'user-plus')
      : hint('حدد رمزك الأول علشان محدش غيرك يفتح حساب المالك.') +
        primary('حدد رمز المالك', () => settings('security'), 'lock')) +
    all('user')
      .map((u) =>
        recordTile(
          u,
          u.name,
          u.role + ' • ' + (u.disabled ? 'موقوف' : u.invite ? 'دعوة' : 'نشط'),
          () =>
            confirmDo('تغيير الوصول', u.disabled ? 'إعادة تفعيل' : 'إيقاف وإلغاء الدعوة', () =>
              b.commit('owner', [{ ...u, disabled: !u.disabled, expires: 0 }], 'وصول'),
            ),
          'shield-check',
        ),
      )
      .join('')
  )
}
function redeem() {
  form(
    'تفعيل دعوة',
    [
      ['code', 'رمز الدعوة', 'password', '', true],
      ['pin', 'رمزك الجديد', 'password', '', true],
    ],
    async (v) => {
      for (let u of all('user').filter((x) => x.invite && !x.disabled && x.expires > Date.now())) {
        if ((await pinHash(v.code, u.salt)) === u.invite) {
          const user = { ...u, invite: null, pin: await pinHash(v.pin, u.salt) }
          b.commit('read', [user], 'تفعيل محلي')
          toast('تم التفعيل • سجّل الدخول')
          return
        }
      }
      throw Error('دعوة غير صالحة')
    },
  )
}
for (let event of ['pointerdown', 'keydown', 'input'])
  document.addEventListener(event, () => (lastTouch = Date.now()))
setInterval(() => {
  if (!locked && cfg().pin && Date.now() - lastTouch > (cfg().timeout || 5) * 60000) lock()
}, 10000)
window.pauseApp = () => (paused = Date.now())
window.resumeApp = () => {
  if (paused && cfg().pin && Date.now() - paused > (cfg().timeout || 5) * 60000) lock()
  paused = null
}
const examForms = ['A', 'B', 'C', 'D']
function bank() {
  b.require('grade')
  return (
    '<h2>بنك الأسئلة</h2>' +
    primary('سؤال جديد', () => question()) +
    (all('question').length ? '' : empty('اكتب أسئلتك مرة واحدة، واعمل منها امتحانات بأكتر من نموذج')) +
    all('question')
      .filter((q) => !q.g || can('grade', q.g))
      .map((q) =>
        recordTile(
          q,
          press.plainText(q.name),
          [q.type, q.lesson, q.level, many(q.points, 'درجة')].filter(Boolean).join(' • '),
          () => question(q),
          'book-open',
        ),
      )
      .join('')
  )
}
// What the answer box asks for, and a word of help, for each kind of question.
const answerLabels = {
  اختيار: 'الإجابة الصحيحة • حرفها أو رقمها',
  'صح أو خطأ': 'الإجابة • اكتب صح أو خطأ',
  أكمل: 'الكلمة الناقصة',
  رتّب: 'الجملة الصحيحة',
  صوّب: 'التصويب',
  مقالي: 'الإجابة النموذجية',
}
const questionHints = {
  اختيار: 'مكان الفراغ اكتب نقط ورا بعض ......',
  أكمل: 'مكان الفراغ اكتب نقط ورا بعض ......',
  رتّب: 'اكتب الجملة الصحيحة تحت وسيب خانة السؤال فاضية، والتطبيق يلخبط كلماتها.',
  صوّب: 'حط الكلمة الغلط بين نجمتين *كده* علشان يتطبع تحتها خط.',
}
const typedChoices = (type, text) =>
  type === 'صح أو خطأ'
    ? ['صح', 'خطأ']
    : type === 'اختيار'
      ? text
          .split('\n')
          .map((x) => x.trim())
          .filter(Boolean)
      : []
function question(q = {}) {
  const typed = q.options?.length ? optionNames(q, paperLanguage([q]))[+q.key - 1] : q.key
  form(
    'السؤال',
    [
      ['type', 'النوع', questionTypes, q.type],
      ['name', 'نص السؤال والمعادلة', 'area', q.name],
      ['', '<p class="hint" id="questionHint"></p>', 'html'],
      ['choices', 'البدائل • كل بديل في سطر', 'area', q.options?.join('\n')],
      ['key', answerLabels['اختيار'], 'text', typed, true],
      ['', '<p class="hint" id="answerSeen"></p>', 'html'],
      ['points', 'الدرجة', 'int', q.points || 1, true],
      ['lesson', 'الدرس', 'text', q.lesson],
      ['more', 'التصنيف والتفسير والصورة', 'more'],
      ['subject', 'المادة', 'text', q.subject],
      ['grade', 'الصف', 'text', q.grade],
      ['chapter', 'الباب', 'text', q.chapter],
      ['level', 'الصعوبة', ['سهل', 'متوسط', 'صعب'], q.level],
      ['explain', 'التفسير', 'area', q.explain],
      ['mix', 'السماح بخلط الاختيارات', 'check', q.mix],
      ['image', 'صورة من ملف', 'file'],
    ],
    async (v) => {
      v.options = typedChoices(v.type, v.choices)
      if (v.options.length) v.key = optionNumber(v.key, v.options)
      if (v.type === 'رتّب' && !v.name) v.name = press.scramble(v.key, shuffle)
      check(v.name, 'اكتب نص السؤال')
      check(
        v.points > 0 && (v.type !== 'اختيار' || v.options.length >= 2),
        'راجع الاختيارات والمفتاح والدرجة',
      )
      check(v.key, v.type === 'اختيار' ? 'اكتب حرف الإجابة الصحيحة، زي أ أو ب' : 'اكتب صح أو خطأ')
      v.image = (await attachment(v.image, true)) || q.image
      b.commit('grade', [{ ...v, t: 'question', id: q.id || uid() }], 'سؤال')
    },
  )
  const type = fieldOf('type'),
    key = fieldOf('key'),
    label = key.parentNode.firstChild,
    // The choice that the typed letter or number stands for, so a wrong key is seen before it is saved.
    seen = () => {
      const options = typedChoices(type.value, fieldOf('choices').value),
        at = +optionNumber(key.value, options),
        names = at
          ? optionNames({ type: type.value, options }, paperLanguage([{ name: fieldOf('name').value }]))
          : []
      $('#answerSeen').textContent =
        at && type.value === 'اختيار' ? names[at - 1] + '. ' + options[at - 1] : ''
    }
  dlg.querySelector('form').addEventListener('input', seen)
  type.onchange = () => {
    seen()
    label.data = tr(answerLabels[type.value])
    $('#questionHint').textContent = tr(questionHints[type.value] || '')
    $('#questionHint').hidden = !questionHints[type.value]
    fieldOf('choices').parentNode.hidden = fieldOf('mix').parentNode.hidden = type.value !== 'اختيار'
  }
  type.onchange()
}
function exams(g) {
  b.require('grade', g)
  const rows = all('exam')
    .filter((x) => (!g || x.g === g) && can('grade', x.g))
    .sort((x, y) => (y.date + (y.time || '')).localeCompare(x.date + (x.time || '')))
  return (
    '<h2>الامتحانات</h2>' +
    (g ? hint(gname(g)) : '') +
    primary('امتحان جديد', () => newExam(g), 'plus') +
    wrap(
      g ? btn('كشف الدرجات', () => go(gradesSheet, g), 'clipboard-list') : '',
      btn('بنك الأسئلة', () => go(bank), 'book-open'),
    ) +
    (box(
      rows.map((x) => {
        const n = all('result', 'g', x.g).filter((r) => r.exam === x.id).length
        return recordTile(
          x,
          x.name,
          [!g && gname(x.g), dayLabel(x.date), n ? 'اترصد ' + n : ''].filter(Boolean).join(' • '),
          () => go(examPage, x.id),
          'file-text',
          badge(x.published ? 'معتمد' : n ? 'لسه متعتمدش' : 'من غير درجات'),
        )
      }),
    ) || empty('لسه مفيش امتحانات'))
  )
}
function newExam(g) {
  check(groups().length, 'أضف مجموعة أولًا')
  const questions = all('question')
  form(
    'إعداد الامتحان',
    [
      groupField(g),
      ['name', 'الاسم', 'text', '', true],
      ['date', 'التاريخ', 'date', day(), true],
      ['time', 'الساعة', 'time', '16:00', true],
      ['max', 'الدرجة الكلية', 'int', 20],
      ['more', questions.length ? 'أسئلة من البنك والمدة' : 'المدة والتعليمات', 'more'],
      ['duration', 'الدقائق', 'int', 60, true],
      ['instructions', 'التعليمات', 'area'],
      ...(questions.length
        ? [
            ['count', 'عدد أسئلة عشوائية • صفر للاختيار اليدوي', 'int', 0],
            ['lesson', 'قيد الدرس'],
            ['subject', 'قيد المادة'],
            ['grade', 'قيد الصف'],
            ['level', 'قيد الصعوبة', ['', 'سهل', 'متوسط', 'صعب']],
            ...questionTypes.flatMap((type) => {
              const list = questions.flatMap((q, i) =>
                q.type === type ? [['q' + i, press.plainText(q.name), 'check']] : [],
              )
              return list.length ? [['', '<h4>' + e(type) + '</h4>', 'html'], ...list] : []
            }),
          ]
        : []),
    ],
    (v) => {
      const qs = v.count
        ? shuffle(
            questions.filter((q) =>
              ['lesson', 'subject', 'level', 'grade'].every((k) => !v[k] || q[k] === v[k]),
            ),
          ).slice(0, v.count)
        : questions.filter((q, i) => v['q' + i])
      check(qs.length >= (v.count || 0), 'المتاح ' + qs.length + ' أسئلة فقط')
      check(v.duration && (qs.length || v.max), 'راجع المدة والدرجة')
      const x = { ...v, t: 'exam', id: uid(), models: forms(qs), max: qs.length ? sum(qs, 'points') : v.max }
      confirmDo(
        'تثبيت الامتحان',
        [
          v.name,
          qs.length && many(qs.length, 'سؤال'),
          'من ' + many(x.max, 'درجة'),
          fullDay(v.date) + ' ' + hourLabel(v.time),
        ]
          .filter(Boolean)
          .join(' • '),
        () => {
          b.commit('grade', [x], 'امتحان')
          go(examPage, x.id)
        },
      )
    },
    'مراجعة',
  )
}
function examPage(id, code = 'A') {
  const x = get('exam', id)
  b.require('grade', x.g)
  const q = x.models[code],
    ss = members(x.g, x.date),
    results = all('result', 'g', x.g).filter((r) => r.exam === id),
    list = rank(results),
    wrong = {}
  for (const r of list)
    r.scores?.forEach((p, i) => {
      const item = x.models[r.code][i]
      if (p < item.points) wrong[press.plainText(item.name)] = (wrong[press.plainText(item.name)] || 0) + 1
    })
  const distribution = [0, 0, 0, 0]
  list.forEach((r) => distribution[Math.min(3, Math.floor((r.total * 4) / x.max))]++)
  return (
    '<h2>' +
    e(x.name) +
    '</h2><div class="row">' +
    badge(x.published ? 'معتمد' : 'لسه متعتمدش') +
    '<small class="grow">' +
    e(
      [gname(x.g), dayLabel(x.date), x.time && hourLabel(x.time), 'من ' + x.max].filter(Boolean).join(' • '),
    ) +
    '</small></div>' +
    (!x.published
      ? wrap(
          btn('رصد الدرجات', () => gradesGrid(x, ss, code), 'pencil', list.length ? 'soft' : 'primary'),
          list.length
            ? btn(
                'اعتماد',
                () =>
                  confirmDo(
                    'اعتماد النتيجة',
                    'النتيجة هتظهر في ملف الطالب وتقاريره وتقدر تبعتها للأسر. بعد الاعتماد الدرجات مش بتتعدل.',
                    () => b.commit('grade', [{ ...x, published: true }], 'اعتماد النتائج'),
                    'اعتماد النتيجة',
                  ),
                'check',
                'primary',
              )
            : '',
        )
      : wrap(
          can('report', x.g)
            ? btn('ابعت النتيجة للأسر', () => familyQueue(x.g, 'نتيجة'), 'message-circle', 'primary')
            : '',
          btn('كشف الدرجات', () => go(gradesSheet, x.g), 'clipboard-list'),
        )) +
    (q.length
      ? tabs(examForms, examForms.indexOf(code), (i) => replace(examPage, id, examForms[i])) +
        wrap(
          btn('الأسئلة', () => go(examPaper, x, code, false), 'printer'),
          btn('المفتاح', () => go(examPaper, x, code, true), 'check'),
          btn(
            'ورقة تظليل',
            () =>
              go(() =>
                leaves(
                  'تظليل ' + code,
                  press.answerPage(x, answerSheet(x, code).toDataURL(), printInfo(x.g)),
                ),
              ),
            'scan-line',
          ),
          !x.published ? btn('تصحيح OMR', () => omr(x, code), 'scan-line') : '',
        )
      : '') +
    (list.length
      ? '<section><div class="row"><span class="grow">نسبة النجاح</span><b>' +
        Math.round((list.filter((r) => r.total >= x.max / 2).length / list.length) * 100) +
        '٪ من ' +
        list.length +
        '</b></div>' +
        table(['أقل من 25٪', '25–49', '50–74', '75 فأكثر'], [distribution]) +
        (Object.keys(wrong).length
          ? table(
              ['السؤال', 'أخطاء'],
              Object.entries(wrong).sort((p, r) => r[1] - p[1]),
            )
          : '') +
        '</section>'
      : '') +
    head(
      'الطلاب',
      btn('المؤقت', () => examTimer(x), 'timer', 'link'),
    ) +
    box(
      ss.map((s) => {
        const r = get('result', id + s.id)
        return tile(
          s.name,
          r
            ? r.status === 'مرصود'
              ? r.total + ' / ' + r.max + ' • ترتيب ' + list.find((y) => y.s === s.id)?.rank
              : r.status
            : 'غير مرصود',
          () => (x.published ? go(profile, s.id, 3) : gradeOne(x, s, code)),
          'graduation-cap',
        )
      }),
    )
  )
}
// A new exam starts with the look of the last one, so it is chosen once.
const paperLook = (x) => {
  if (x.paper) return x.paper
  const last = all('exam')
    .filter((y) => y.paper && can('grade', y.g))
    .sort((p, q) => q.paper.at.localeCompare(p.paper.at))[0]?.paper
  return last ? { design: last.design, size: last.size, columns: last.columns, phone: last.phone } : {}
}
const savePaper = (x, paper) =>
  b.commit('grade', [{ ...x, paper: { ...paper, at: new Date().toISOString() } }], 'شكل ورقة الامتحان')
const examTitle = (x, code, key) => x.name + (code ? ' • ' + code : '') + (key ? ' • نموذج الإجابة' : '')
function examPaper({ id }, code, key) {
  const x = get('exam', id)
  b.require('grade', x.g)
  const look = paperLook(x),
    info = printInfo(x.g),
    designs = press.examDesigns.map((d) => d[0])
  return leaves(
    examTitle(x, code, key),
    (code ? [code] : examForms).map((c) => press.examPaper(x, c, key, info, look)).join(''),
    btn('خيارات الورقة', () => paperOptions(x, look), 'settings'),
    chooser('النموذج', [...examForms.map((c) => [c, 'نموذج ' + c]), ['', 'كل النماذج مع بعض']], code, (c) =>
      replace(examPaper, x, c, key),
    ) +
      tabs(
        press.examDesigns.map((d) => d[1]),
        Math.max(0, designs.indexOf(look.design)),
        (i) => {
          savePaper(x, { ...look, design: designs[i] })
          refresh()
        },
      ),
  )
}
function paperOptions(x, look) {
  const questions = x.models.A,
    lang = look.lang || paperLanguage(questions),
    words = press.examWords(x, printInfo(x.g), lang),
    heads = press.examHeads(questions, lang),
    texts = [
      ['title', 'عنوان الامتحان'],
      ['tab', 'الشريط اللي فوق'],
      ['place', 'السنتر أو المدرسة أو الإدارة'],
      ['period', 'التاريخ المكتوب'],
      ['end', 'سطر الختام'],
    ]
  form(
    'خيارات الورقة',
    [
      [
        'size',
        'حجم الخط',
        [
          ['small', 'صغير • يوفّر ورق'],
          ['normal', 'عادي'],
          ['large', 'كبير • للصفوف الأولى'],
        ],
        look.size || 'normal',
      ],
      [
        'columns',
        'توزيع الأسئلة',
        [
          ['1', 'عمود واحد'],
          ['2', 'عمودين جنب بعض'],
        ],
        look.columns || 1,
      ],
      [
        'lang',
        'لغة الورقة واتجاهها',
        [
          ['', 'حسب لغة الأسئلة'],
          ['ar', 'عربي'],
          ['en', 'English'],
        ],
        look.lang,
      ],
      ['phone', 'رقم التواصل تحت كل صفحة', 'check', look.phone !== false],
      ['instructions', 'التعليمات', 'area', x.instructions],
      ['more', 'تعديل كلام الورقة', 'more'],
      ...texts.map(([k, label]) => [k, label, k === 'title' ? 'area' : 'text', look[k] || words[k]]),
      ...heads.map(([type, text], i) => [
        'head' + i,
        type ? 'عنوان أسئلة: ' + type : 'عنوان الأسئلة',
        'area',
        look.heads?.[type] || text,
      ]),
    ],
    (v) => {
      const next = { ...look, size: v.size, columns: +v.columns, lang: v.lang, phone: v.phone, heads: {} }
      // Only what the teacher changed is kept, so the rest follows the date and the questions.
      for (const [k] of texts) next[k] = v[k] === words[k] ? '' : v[k]
      heads.forEach(([type, text], i) => {
        if (v['head' + i] && v['head' + i] !== text) next.heads[type] = v['head' + i]
      })
      savePaper({ ...x, instructions: v.instructions }, next)
    },
  )
}
function examTimer(x) {
  let end = Date.now() + x.duration * 60000
  dlg.innerHTML =
    '<div style="display:grid;place-items:center;height:85vh"><h2>' +
    e(x.name) +
    '</h2><h1 id="count" style="font-size:4rem"></h1>' +
    btn('خروج', () => dlg.close()) +
    '</div>'
  dlg.showModal()
  let tick = () => {
    let n = Math.max(0, Math.ceil((end - Date.now()) / 1000))
    $('#count').textContent = Math.floor(n / 60) + ':' + String(n % 60).padStart(2, '0')
  }
  tick()
  let handle = setInterval(tick, 500)
  dlg.onclose = () => {
    clearInterval(handle)
    dlg.onclose = null
    dlg.style = ''
  }
  dlg.style = 'max-height:100%;height:100%;border-radius:0'
}
function gradeRow(x, s, code, v) {
  check(!get('exam', x.id).published, 'تم الاعتماد')
  return {
    t: 'result',
    id: x.id + s.id,
    s: s.id,
    g: x.g,
    exam: x.id,
    code,
    date: x.date,
    max: x.max,
    status: 'مرصود',
    ...v,
  }
}
function gradesGrid(x, ss, code) {
  form(
    'الدرجات من ' + x.max,
    ss.map((s, i) => ['s' + i, s.name, 'text', get('result', x.id + s.id)?.total ?? '']),
    (v) => {
      let rows = []
      ss.forEach((s, i) => {
        let value = digits(v['s' + i])
        if (!value) return
        let total = +value
        check(Number.isFinite(total) && total >= 0 && total <= x.max, 'راجع ' + s.name)
        if (get('result', x.id + s.id)?.total !== total) rows.push(gradeRow(x, s, code, { total }))
      })
      if (rows.length) b.commit('grade', rows, 'درجات')
      toast(rows.length ? 'اترصدت درجات ' + many(rows.length, 'طالب') : 'مفيش درجات جديدة')
    },
    'حفظ',
    hint('اكتب الدرجات اللي معاك، والخانة الفاضية بتفضل زي ما هي.'),
  )
  const sheet = dlg.querySelector('form'),
    inputs = [...sheet.querySelectorAll('input')]
  sheet.classList.add('gradeRows')
  inputs.forEach((n, i) => {
    n.inputMode = 'decimal'
    n.dir = 'ltr'
    n.enterKeyHint = inputs[i + 1] ? 'next' : 'done'
    n.onkeydown = (ev) => {
      if (ev.key !== 'Enter' || !inputs[i + 1]) return
      ev.preventDefault()
      inputs[i + 1].focus()
    }
  })
}
function gradeOne(x, s, code, scans) {
  let qs = x.models[code]
  const parts = qs.length ? press.sections(qs) : [],
    lang = examLanguage(x)
  form(
    s.name + ' • ' + code,
    [
      !scans && ['status', 'الحالة', ['مرصود', 'غائب', 'معفى']],
      ...qs.flatMap((q, i) => [
        scans && [
          '',
          '<img src="' + scans[i].crop + '"><b class="error">' + e(scans[i].reason) + '</b>',
          'html',
        ],
        [
          'q' + i,
          press.questionLabel(parts, i) +
            ' • ' +
            press.plainText(q.name) +
            (q.options.length ? '' : ' من ' + q.points),
          q.options.length
            ? [
                ['', 'راجع'],
                ['0', 'بلا إجابة'],
                ...optionNames(q, lang).map((name, j) => [
                  j + 1,
                  name === q.options[j] ? name : name + ' • ' + q.options[j],
                ]),
              ]
            : 'text',
          scans?.[i].answer ?? '',
          !!scans,
        ],
      ]),
      !qs.length && ['total', 'الدرجة من ' + x.max, 'text'],
    ],
    (v) => {
      let r = { status: v.status || 'مرصود' }
      if (r.status === 'مرصود') {
        if (qs.length)
          Object.assign(
            r,
            grade(
              qs,
              qs.map((q, i) => digits(v['q' + i])),
            ),
          )
        else {
          check(v.total !== '' && +digits(v.total) >= 0 && +digits(v.total) <= x.max, 'راجع الدرجة')
          r.total = +digits(v.total)
        }
      }
      confirmDo('تأكيد الدرجة', s.name + ' • ' + code + ' • ' + (r.total ?? r.status) + ' / ' + x.max, () =>
        b.commit('grade', [gradeRow(x, s, code, r)], 'درجة'),
      )
    },
    'مراجعة',
  )
}
function omr(x, code) {
  answerSheet(x, code)
  let capture = async (v) => {
    let bitmap = await createImageBitmap(v.file),
      canvas = document.createElement('canvas'),
      ratio = Math.min(1, 1800 / bitmap.height)
    canvas.width = bitmap.width * ratio
    canvas.height = bitmap.height * ratio
    canvas.getContext('2d').drawImage(bitmap, 0, 0, canvas.width, canvas.height)
    bitmap.close()
    let result = scan(canvas, x, code)
    canvas.width = 0
    gradeOne(x, get('student', v.s), code, result)
  }
  const camera = device?.hasCamera()
    ? btn(
        'تصوير ورقة الإجابات',
        () => {
          let current = dlg.querySelector('form'),
            s = current.elements.namedItem('s').value
          check(s, 'اختر طالبًا أولًا')
          window.omrCapture = (data) => {
            window.omrCapture = undefined
            if (dlg.open && current.isConnected && !locked)
              capture({ s, file: new Blob([un64(data)], { type: 'image/jpeg' }) }).catch(fail)
          }
          device.omr()
        },
        'scan-line',
      )
    : ''
  form(
    'تصحيح ورقة ' + code,
    [
      ['s', 'اختر الطالب يدويًا', options(members(x.g, x.date)), null, true],
      ['file', 'صورة كاملة للورقة', 'file', '', true],
      ['', camera, 'html'],
    ],
    capture,
    'قراءة محلية',
    '<small>تجريبي لقالب التطبيق فقط. راجع كل إجابة قبل اعتمادها. لا تُحفظ الصورة في الدفتر.</small>',
  )
}
function curriculum(g) {
  let a = all('unit', 'g', g),
    done = a.filter((r) => r.completed),
    planned = sum(a, 'weight'),
    percent = planned ? Math.round((sum(done, 'weight') * 100) / planned) : 0
  let future = lessons().filter((l) => l.g === g && l.date >= day() && !l.closed),
    remaining = planned - sum(done, 'weight'),
    last = done.sort((a, b) => a.at.localeCompare(b.at)).slice(-1)[0]
  return (
    '<h2>المنهج</h2>' +
    hint(gname(g)) +
    (a.length
      ? '<section class="figure"><div class="row"><b class="grow">' +
        percent +
        '٪</b><small>' +
        e(last ? 'آخر درس: ' + last.name : 'لسه مبدأتش') +
        '</small></div>' +
        meter(percent) +
        '<small>' +
        e(
          !remaining
            ? 'المنهج خلص'
            : 'فاضل ' +
                many(remaining, 'حصة') +
                ' • ' +
                (future[remaining - 1]
                  ? 'هتخلص تقريبًا ' + dayLabel(future[remaining - 1].date)
                  : 'المواعيد اللي في الجدول مش هتكفي'),
        ) +
        '</small></section>'
      : empty('ضيف دروس المنهج وعدد حصص كل درس، والتطبيق يقولك هتخلص إمتى')) +
    primary('درس جديد', () =>
      form(
        'المنهج',
        [
          ['term', 'الفترة', 'text', 'الترم الأول'],
          ['chapter', 'الوحدة والباب'],
          ['name', 'الدرس', 'text', '', true],
          ['weight', 'الحصص المخططة', 'int', 1, true],
        ],
        (v) => {
          check(
            !a.some((x) => x.term === v.term && x.chapter === v.chapter && norm(x.name) === norm(v.name)),
            'الدرس مسجل',
          )
          b.commit('teach', [{ ...v, t: 'unit', id: uid(), g }], 'منهج')
        },
      ),
    ) +
    a
      .map((x) =>
        recordTile(
          x,
          x.name,
          [x.term, x.chapter].filter(Boolean).join(' • '),
          () =>
            confirmDo('تحديث التقدم', x.completed ? 'إعادة الدرس للخطة' : 'إتمام الدرس', () =>
              b.commit('teach', [{ ...x, completed: !x.completed }], 'تقدم'),
            ),
          'book-open',
          badge(x.completed ? 'اكتمل' : 'مخطط'),
        ),
      )
      .join('')
  )
}
const hwStatus = ['لم يحِن موعده', 'مسلّم', 'متأخر', 'غير مسلّم', 'معفى']
function homework(g, l) {
  const ss = members(g),
    lesson = get('lesson', l)
  return (
    '<h2>الواجبات</h2>' +
    hint(gname(g)) +
    (lesson
      ? btn(
          lesson.topic ? 'الدرس: ' + lesson.topic : 'تسجيل الدرس',
          () => lessonTopic(lesson),
          'book-open',
          'soft full',
        )
      : '') +
    primary('واجب جديد', () => {
      check(ss.length, 'ضيف طلاب للمجموعة الأول')
      form(
        'واجب جديد',
        [
          ['name', 'الوصف والصفحات', 'area', '', true],
          ['due', 'آخر موعد', 'date', nextLesson(g, l)?.date || addDays(day(), 3), true],
          ['more', 'الدرجة والمرفق والطلاب', 'more'],
          ['max', 'الدرجة', 'int', 10],
          ['file', 'مرفق', 'file'],
          ...ss.map((s, i) => ['s' + i, s.name, 'check', true]),
        ],
        async (v) => {
          const targets = ss.filter((_, i) => v['s' + i]).map((s) => s.id)
          check(targets.length, 'اختر الطلاب')
          b.commit(
            'teach',
            [
              {
                t: 'hw',
                g,
                l,
                id: uid(),
                targets,
                name: v.name,
                due: v.due,
                max: v.max,
                file: await attachment(v.file),
              },
            ],
            'واجب',
          )
        },
      )
    }) +
    (box(
      all('hw', 'g', g)
        .slice()
        .sort((x, y) => y.due.localeCompare(x.due))
        .map((x) => {
          const done = x.targets.filter((s) => [1, 2].includes(hwResult(x, s).status)).length
          return recordTile(
            x,
            x.name,
            'آخر موعد ' + dayLabel(x.due) + ' • سلّم ' + done + ' من ' + x.targets.length,
            () => go(hwPage, x.id),
            'notebook-pen',
          )
        }),
    ) || empty('لسه مفيش واجبات'))
  )
}
function hwResult(h, s) {
  let r = get('task', h.id + s) || { t: 'task', id: h.id + s, g: h.g, s, hw: h.id, status: 0 }
  return !r.status && h.due < day() ? { ...r, status: 3 } : r
}
function hwPage(id) {
  const h = get('hw', id),
    rows = h.targets
      .filter((s) => get('student', s) && !get('student', s).trash)
      .map((s) => hwResult(h, s))
      .sort((x, y) => byName(get('student', x.s), get('student', y.s))),
    left = rows.filter((x) => !get('task', x.id))
  const save = (r, data) => {
    b.commit('teach', [{ ...r, ...data }], 'تسليم')
    refresh()
  }
  const edit = (r) =>
    form(
      sname(r.s),
      [
        ['status', 'الحالة', hwStatus.map((x, i) => [i, x]), r.status],
        ['score', 'الدرجة من ' + h.max, 'text', r.score],
        ['note', 'ملاحظة', 'area', r.note],
      ],
      (v) => {
        v.score = v.score === '' ? null : +digits(v.score)
        check(v.score == null || (v.score >= 0 && v.score <= h.max), 'راجع الدرجة')
        b.commit('teach', [{ ...r, ...v, status: +v.status }], 'تسليم')
      },
    )
  return (
    '<h2>' +
    e(h.name) +
    '</h2>' +
    hint(gname(h.g) + ' • آخر موعد ' + dayLabel(h.due)) +
    wrap(
      left.length
        ? btn(
            'تحديث الجميع',
            () =>
              form('إدخال جماعي', [['status', 'حالة غير المرصود', hwStatus.map((x, i) => [i, x]), 1]], (v) =>
                b.commit(
                  'teach',
                  left.map((x) => ({ ...x, status: +v.status })),
                  'واجبات',
                ),
              ),
            'list-checks',
            'primary',
          )
        : '',
      h.file ? btn('المرفق', () => saveAttachment(h.file), 'download') : '',
    ) +
    rows
      .map((r) => {
        const held = get('task', r.id)
        return (
          '<section class="roll"><div class="row"><div class="grow"><strong>' +
          e(sname(r.s)) +
          '</strong><small>' +
          e(
            [
              // The buttons below already show the three common states.
              held ? ([1, 2, 3].includes(r.status) ? '' : hwStatus[r.status]) : r.status ? 'فات الميعاد' : '',
              r.score != null && r.score + ' / ' + h.max,
              r.note,
            ]
              .filter(Boolean)
              .join(' • '),
          ) +
          '</small></div>' +
          icon('pencil', 'درجة وملاحظة ' + sname(r.s), () => edit(r)) +
          '</div><div class="states">' +
          [
            [1, 'سلّم'],
            [2, 'متأخر'],
            [3, 'مسلّمش'],
          ]
            .map(([k, label]) =>
              btn(label, () => save(r, { status: k }), '', held && r.status === k ? 'chosen state' + k : ''),
            )
            .join('') +
          '</div></section>'
        )
      })
      .join('')
  )
}
const meter = (n) => '<div class="meter"><i style="width:' + Math.max(0, Math.min(100, n)) + '%"></i></div>'
function stats(s, from = '', to = '9999-12-31') {
  const period = (r) => r.date >= from && r.date <= to
  const a = personal('attendance', s)
    .filter((x) => x.state && period(x) && !get('lesson', x.l).cancel)
    .sort((x, y) => x.date.localeCompare(y.date))
  const exams = personal('result', s)
    .filter((r) => get('exam', r.exam)?.published && period(r))
    .sort((x, y) => x.date.localeCompare(y.date))
  const scores = exams.filter((r) => r.status === 'مرصود'),
    hw = all('hw')
      .filter((h) => h.targets.includes(s) && can('read', h.g, s) && h.due >= from && h.due <= to)
      .map((h) => ({ ...hwResult(h, s), h }))
  const present = a.filter((r) => attending(r.state)).length,
    late = a.filter((r) => r.state === 2).length,
    part = personal('participation', s).filter(period).length
  const ratios = scores.map((x) => Math.round((x.total / x.max) * 100)),
    delta = ratios.length >= 2 ? ratios.slice(-1)[0] - ratios.slice(-2)[0] : null
  let lessons = new Map()
  scores.forEach((r) =>
    r.scores?.forEach((n, i) => {
      let q = get('exam', r.exam).models[r.code][i],
        k = q.lesson || 'غير مصنف',
        a = lessons.get(k) || [0, 0, 0]
      a[0] += n
      a[1] += q.points
      a[2]++
      lessons.set(k, a)
    }),
  )
  return { a, exams, scores, hw, present, late, part, ratios, delta, lessons }
}
function academic(s, section, from, to) {
  const x = stats(s, from, to)
  if (section === 'الواجبات')
    return (
      x.hw
        .slice()
        .sort((p, q) => q.h.due.localeCompare(p.h.due))
        .map(
          (r) =>
            '<section><div class="row"><b class="grow">' +
            e(r.h.name) +
            '</b>' +
            badge(hwStatus[r.status]) +
            '</div><small>' +
            e(
              [longDate(r.h.due), r.score != null && r.score + ' / ' + r.h.max, r.note]
                .filter(Boolean)
                .join(' • '),
            ) +
            '</small>' +
            (r.h.file ? btn('المرفق', () => saveAttachment(r.h.file), 'download') : '') +
            '</section>',
        )
        .join('') || empty('لا واجبات')
    )
  if (section === 'الامتحانات')
    return x.exams.length
      ? table(
          ['الامتحان', 'التاريخ', 'النتيجة'],
          x.exams
            .slice()
            .reverse()
            .map((r) => [
              get('exam', r.exam).name,
              longDate(r.date),
              r.status === 'مرصود' ? r.total + ' / ' + r.max : r.status,
            ]),
        )
      : empty('لسه مفيش نتايج معتمدة')
  const due = x.hw.filter((r) => ![0, 4].includes(r.status))
  return (
    '<section><h3>الحضور ' +
    x.present +
    ' من ' +
    x.a.length +
    '</h3>' +
    meter((100 * x.present) / (x.a.length || 1)) +
    '<small>' +
    e(
      [
        x.late && 'التأخير ' + x.late,
        x.part && 'المشاركة ' + x.part,
        due.length &&
          'واجبات مسلّمة ' + x.hw.filter((r) => [1, 2].includes(r.status)).length + ' من ' + due.length,
      ]
        .filter(Boolean)
        .join(' • '),
    ) +
    '</small></section>' +
    (x.scores.length
      ? '<section><h3>الامتحانات</h3>' +
        x.scores
          .map(
            (r, i) =>
              '<small>' +
              e(get('exam', r.exam).name + ' • ' + longDate(r.date) + ' • ' + r.total + '/' + r.max) +
              '</small>' +
              meter(x.ratios[i]),
          )
          .join('') +
        (x.delta == null ? '' : '<small>التغير عن السابق • ' + x.delta + ' نقطة مئوية</small>') +
        '</section>'
      : '') +
    (x.lessons.size
      ? table(
          ['الدرس', 'المكتسب', 'الأسئلة', 'المتابعة'],
          [...x.lessons].map(([n, [v, max, count]]) => [
            n,
            v + '/' + max,
            count,
            v / max >= 0.75 ? 'نقطة قوة' : 'مراجعة',
          ]),
        )
      : '')
  )
}
function follow(g = '') {
  const rows = followRows().filter((x) => !g || all('member', 's', x.student.id).some((m) => m.g === g))
  return (
    '<h2>محتاجين متابعة</h2>' +
    hint(g ? gname(g) : 'التطبيق بيراجع الغياب والتأخير والواجبات والدرجات، والقرار ليك.') +
    rows
      .map(
        ({ student: s, id, reasons }) =>
          '<section class="bill" ' +
          pickAttr(s) +
          '>' +
          head(
            s.name,
            icon('user-round', 'ملف ' + s.name, () => go(profile, s.id, 4)),
          ) +
          '<small>' +
          e(reasons.join(' • ')) +
          '</small>' +
          wrap(
            can('report') && recipients(s).length
              ? btn(
                  'رسالة',
                  () =>
                    compose(
                      s,
                      'السلام عليكم، حابين نطمّن على ' +
                        s.name +
                        '.\n' +
                        reasons.join('، ') +
                        '.\n' +
                        cfg().name,
                    ),
                  'message-circle',
                  'primary',
                )
              : '',
            btn(
              'تمت المتابعة',
              () =>
                form(
                  'متابعة ' + s.name,
                  [
                    ['plan', 'عملت إيه؟', 'area', 'تواصل مع الأسرة'],
                    ['until', 'فكّرني تاني يوم • اختياري', 'date'],
                  ],
                  (v) =>
                    b.commit(
                      'read',
                      [{ ...v, id, s: s.id, t: 'follow', until: v.until || '9999-12-31' }],
                      'متابعة',
                    ),
                ),
              'check',
            ),
            callButton(s),
          ) +
          '</section>',
      )
      .join('') +
    (rows.length ? '' : empty('لا توجد مهام حالية')) +
    (owner() ? btn('ضبط القواعد', followRules, 'settings', 'soft full') : '')
  )
}
// Students whose recent record deserves a call. A debt alone belongs to the money page.
function followRows() {
  if (self()) return []
  return remember('follow', () => {
    const rules = cfg().rules || followDefaults,
      rows = []
    for (const s of students()) {
      const x = stats(s.id),
        last = x.a[x.a.length - 1],
        reasons = [],
        [r1, r2, r3] = x.ratios.slice(-3)
      const add = (key, text) => reasons.push([key, text])
      if (!all('member', 's', s.id).some((m) => active(m, day()) && !get('group', m.g)?.archived)) continue
      if (x.a.length >= rules.absent && x.a.slice(-rules.absent).every((r) => r.state === 3))
        add('غياب متتالٍ ' + rules.absent, 'غاب آخر ' + rules.absent + ' حصص')
      if (x.late >= rules.late) add('تأخير ' + x.late, 'اتأخر ' + x.late + ' مرات')
      const missed = x.hw.filter((r) => r.status === 3).length
      if (missed >= rules.hw) add('واجبات غير مسلّمة', missed + ' واجبات متسلمتش')
      if (x.ratios.length >= 3 && r3 < r2 && r2 < r1)
        add('انخفاض آخر 3 نتائج', 'درجاته بتنزل في آخر 3 امتحانات')
      if (last && last.date < addDays(day(), -rules.days))
        add('انقطاع منذ ' + last.date, 'آخر حضور مسجل ' + dayLabel(last.date))
      if (!reasons.length) continue
      const id = s.id + reasons.map((r) => r[0]).join() + (last?.id || ''),
        done = get('follow', id)
      if (!done || done.until <= day()) rows.push({ student: s, id, reasons: reasons.map((r) => r[1]) })
    }
    return rows
  })
}
const followDefaults = { absent: 3, late: 3, hw: 2, debt: 10000, days: 21 }
function followRules() {
  const rules = { ...followDefaults, ...cfg().rules }
  form(
    'حدود المتابعة',
    [
      ['absent', 'نبّهني بعد كام حصة غياب ورا بعض', 'int', rules.absent, true],
      ['late', 'نبّهني بعد كام مرة تأخير', 'int', rules.late, true],
      ['hw', 'نبّهني بعد كام واجب متسلمش', 'int', rules.hw, true],
      ['days', 'نبّهني لو مفيش حضور من كام يوم', 'int', rules.days, true],
    ],
    (v) => {
      check(
        Object.values(v).every((n) => n > 0),
        'القيم موجبة',
      )
      b.commit('owner', [{ ...cfg(), rules: { ...rules, ...v } }], 'قواعد')
    },
  )
}
function rewards(g) {
  let weights = cfg().weights || { attendance: 1, hw: 2, top: 5, improved: 3 }
  let list = members(g).map((s) => {
    let score = (from) => {
      let x = stats(s.id, from)
      return (
        quickTotal(s.id, from) +
        x.present * weights.attendance +
        x.hw.filter((r) => r.status === 1).length * weights.hw +
        x.ratios.filter((r) => r >= 90).length * weights.top +
        x.ratios.filter((n, i) => i && n > x.ratios[i - 1]).length * weights.improved
      )
    }
    return {
      ...s,
      points: score('') - sum(all('reward', 's', s.id), 'spent'),
      week: score(addDays(day(), -6)),
      delta: stats(s.id).delta ?? 0,
    }
  })
  return (
    '<h2>المكافآت</h2>' +
    hint(gname(g)) +
    wrap(
      groups().length > 1 ? btn('مجموعة تانية', () => chooseGroup(rewards), 'users') : '',
      owner()
        ? btn('قيمة النقاط', () =>
            form(
              'النقاط',
              Object.entries(weights).map(([k, v], i) => [k, ['حضور', 'واجب', 'تفوق', 'تحسن'][i], 'int', v]),
              (v) => b.commit('owner', [{ ...cfg(), weights: v }], 'نقاط'),
            ),
          )
        : '',
      btn('شهادات', () => certificates(list), 'printer'),
    ) +
    list
      .sort((a, b) => b.points - a.points)
      .map((s) =>
        tile(
          s.name,
          many(s.points, 'نقطة'),
          () =>
            form(
              'مكافأة ' + s.name,
              [
                ['spent', 'النقاط', 'int', 1, true],
                ['name', 'المكافأة', 'text', '', true],
              ],
              (v) => {
                check(v.spent <= s.points, 'الرصيد غير كافٍ')
                b.commit('teach', [{ ...v, s: s.id, t: 'reward', id: uid(), g }], 'مكافأة')
              },
              'استبدال النقاط',
              hint(tr('الرصيد ', 'Balance: ') + many(s.points, 'نقطة')) +
                (all('reward', 's', s.id).length
                  ? table(
                      ['المكافأة', 'النقاط'],
                      all('reward', 's', s.id).map((r) => [r.name, r.spent]),
                    )
                  : ''),
            ),
          'trophy',
          s.week > 0 && s.week === Math.max(...list.map((x) => x.week))
            ? badge('طالب الأسبوع')
            : s.delta > 0 && s.delta === Math.max(...list.map((x) => x.delta))
              ? badge('الأكثر تحسنًا')
              : '',
        ),
      )
      .join('')
  )
}
// Ready words for the usual occasions: [occasion, title, reason].
const praises = [
  ['تقدير', 'شهادة تقدير', 'تقديرًا لاجتهادك ومثابرتك'],
  ['تفوّق', 'شهادة تفوّق', 'لتفوّقك وحصولك على أعلى الدرجات'],
  ['التزام', 'شهادة التزام', 'لالتزامك بالحضور وحل الواجبات'],
  ['تقدّم', 'شهادة تقدّم', 'للتحسّن الواضح في مستواك'],
]
function certificates(ss) {
  form(
    'الشهادات',
    [
      ['occasion', 'المناسبة', praises.map((x, i) => [i, x[0]])],
      ['title', 'العنوان', 'text', praises[0][1]],
      ['body', 'النص', 'area', praises[0][2]],
      ...ss.map((s, i) => ['s' + i, s.name, 'check', true]),
    ],
    (v) => {
      const names = ss.filter((s, i) => v['s' + i]).map((s) => s.name)
      check(names.length, 'اختر طالبًا واحدًا على الأقل')
      go(() =>
        leaves(
          v.title,
          press.certificatePages(
            names,
            { title: v.title, body: v.body, date: longDate(day()) },
            printInfo(),
            lookOf('award'),
          ),
          '',
          designTabs('award', press.certificateDesigns),
          true,
        ),
      )
    },
    'معاينة',
  )
  fieldOf('occasion').onchange = (ev) => {
    ;[, fieldOf('title').value, fieldOf('body').value] = praises[ev.target.value]
  }
}
function chooseGroup(fn) {
  const list = groups()
  check(list.length, 'أضف مجموعة أولًا')
  // A page is opened; a sheet of choices is shown in place.
  const open = (id) => (fn === groupMessages ? fn(id) : go(fn, id))
  if (list.length === 1) return open(list[0].id)
  menu(
    'اختر مجموعة',
    '',
    list
      .slice()
      .sort(byName)
      .map((g) => [groupLabel(g), () => open(g.id), 'users']),
  )
}
function reportStudent(s) {
  b.require('report', null, s)
  form(
    'تقرير فردي',
    [
      ['from', 'من', 'date', day().slice(0, 8) + '01', true],
      ['to', 'حتى', 'date', day(), true],
      ['note', 'ملحوظة للأسرة', 'area'],
      ['plan', 'خطة المتابعة', 'area'],
      can('finance') && ['finance', 'تضمين الرصيد المالي', 'check'],
    ],
    (v) => {
      check(v.from <= v.to, 'راجع الفترة')
      go(studentPaper, s, v)
    },
    'معاينة',
  )
}
function studentPaper(s, v) {
  b.require('report', null, s)
  personal('member', s)
  const due = v.finance && can('finance') ? owedTotal(s) : 0,
    x = stats(s, v.from, v.to),
    asked = x.hw.filter((r) => ![0, 4].includes(r.status)),
    handed = x.hw.filter((r) => [1, 2].includes(r.status)).length,
    share = (n, all) => (all ? Math.round((100 * n) / all) : null),
    average = x.ratios.length ? Math.round(x.ratios.reduce((n, r) => n + r, 0) / x.ratios.length) : null,
    title = 'تقرير الطالب • ' + sname(s)
  return sheetPage(
    title,
    press.letterhead(printInfo()) +
      press.titled('تقرير الطالب') +
      press.reportBody(
        {
          student: {
            ...get('student', s),
            group: personal('member', s)
              .filter((m) => active(m, day()))
              .map((m) => gname(m.g))
              .join(' • '),
          },
          period: longDate(v.from) + ' – ' + longDate(v.to),
          figures: [
            [
              'الحضور',
              x.a.length ? x.present + ' من ' + x.a.length : '—',
              [
                !x.a.length && 'مفيش حصص في الفترة',
                x.late && 'التأخير ' + x.late,
                x.part && 'المشاركة ' + x.part,
              ]
                .filter(Boolean)
                .join(' • '),
              share(x.present, x.a.length),
            ],
            [
              'متوسط الامتحانات',
              average == null ? '—' : average + '٪',
              x.scores.length ? many(x.scores.length, 'امتحان') : 'لسه مفيش نتايج',
              average,
            ],
            [
              'الواجبات',
              asked.length ? handed + ' من ' + asked.length : '—',
              asked.length ? 'واجبات مسلّمة' : 'لا واجبات',
              share(handed, asked.length),
            ],
          ],
          exams: x.exams.map((r) => [
            get('exam', r.exam).name,
            longDate(r.date),
            r.status === 'مرصود' ? r.total + ' / ' + r.max : r.status,
            r.status === 'مرصود' ? Math.round((100 * r.total) / r.max) : null,
          ]),
          change: x.delta == null ? '' : 'التغير عن السابق • ' + x.delta + ' نقطة مئوية',
          lessons: [...x.lessons].map(([n, [got, max, count]]) => [
            n,
            got + '/' + max,
            count,
            got / max >= 0.75 ? 'نقطة قوة' : 'مراجعة',
          ]),
          plan: v.plan || 'مراجعة الدروس المحددة وإعادة حل التدريبات.',
          note: v.note,
          money:
            v.finance && can('finance')
              ? due
                ? 'الرصيد المستحق الآن • ' + fmt(due)
                : 'لا توجد مبالغ مستحقة'
              : '',
        },
        printInfo(),
      ),
  )
}
function batchReports(g) {
  b.require('report', g)
  b.require('export', g)
  form(
    'تقارير منفصلة داخل ZIP',
    [
      ['from', 'من', 'date', day().slice(0, 8) + '01', true],
      ['to', 'إلى', 'date', day(), true],
      ['plan', 'الخطة العامة', 'area'],
    ],
    (v) => {
      check(v.from <= v.to, 'راجع الفترة')
      let list = members(g).map((s) => {
        let a = stats(s.id, v.from, v.to)
        let lines = [
          { text: longDate(v.from) + ' – ' + longDate(v.to) },
          {
            text: 'الحضور ' + a.present + ' من ' + a.a.length + ' • متأخر ' + a.late + ' • مشاركة ' + a.part,
            percent: Math.round((100 * a.present) / (a.a.length || 1)),
          },
          {
            text:
              'واجبات مسلّمة ' +
              a.hw.filter((r) => [1, 2].includes(r.status)).length +
              ' من ' +
              a.hw.filter((r) => ![0, 4].includes(r.status)).length,
          },
          ...a.scores.map((r, i) => ({
            text: get('exam', r.exam).name + ' • ' + r.total + ' / ' + r.max,
            percent: a.ratios[i],
          })),
          ...[...a.lessons].map(([name, [score, max, n]]) => ({
            text:
              name +
              ' • ' +
              score +
              ' / ' +
              max +
              ' • عدد الأسئلة ' +
              n +
              ' • ' +
              (score / max >= 0.75 ? 'نقطة قوة' : 'مراجعة'),
          })),
          { text: v.plan },
        ]
        return { title: 'تقرير الطالب • ' + s.name, code: s.code, lines }
      })
      check(list.length, 'لا يوجد طلاب')
      b.commit('export', [], 'تجهيز تقارير منفصلة')
      const info = printInfo()
      device.reports(
        JSON.stringify({
          students: list,
          teacher: info.teacher,
          details: [info.specialty, info.center, info.contact].filter(Boolean).join(' • '),
          logo: info.logo,
          color: info.color,
          accent: press.accentOf(info.color),
        }),
      )
    },
    'حفظ الملفات',
    '<p>الأرشيف للمدرّس فقط. أرسل لكل أسرة ملف ابنها منفردًا. لا يتضمن التقرير الجماعي معلومات مالية أو ملاحظات داخلية.</p>',
  )
}
function batch(g) {
  b.require('report', g)
  const a = members(g)
  return (
    '<h2>تقارير وكارنيهات</h2>' +
    hint(gname(g)) +
    tools([
      ['message-circle', 'رسائل للأسر', () => familyQueue(g)],
      ['id-card', 'كارنيهات المجموعة', () => cards(a)],
      ['trophy', 'شهادات', () => certificates(a)],
      can('attend') && ['table-2', 'كشف الحضور', () => go(attendanceSheet, g)],
      can('grade') && ['clipboard-list', 'كشف الدرجات', () => go(gradesSheet, g)],
      ['star', 'مكافآت', () => go(rewards, g)],
      device && can('export') && ['download', 'تقارير PDF منفصلة', () => batchReports(g)],
    ]) +
    head('تقرير طالب') +
    hint('اختر الطالب لمعاينة تقريره منفردًا قبل الطباعة.') +
    box(a.map((s) => tile(s.name, s.code, () => reportStudent(s.id), 'file-text')))
  )
}
const attendMarks = ['', '✓', 'م', 'غ', 'ع']
// One month of one group on a single sheet, for the wall, the office or Excel.
function attendanceSheet(g, month = day().slice(0, 7)) {
  b.require('attend', g)
  const start = month + '-01',
    end = monthEnd(start),
    held = all('lesson', 'g', g)
      .filter(
        (l) =>
          !l.cancel &&
          l.date >= start &&
          l.date <= end &&
          (l.closed || all('attendance', 'l', l.id).some((x) => x.state)),
      )
      .sort((x, y) => (x.date + x.time).localeCompare(y.date + y.time)),
    ids = new Set(
      all('member', 'g', g)
        .filter((m) => m.start !== m.end && m.start <= end && (!m.end || m.end > start))
        .map((m) => m.s),
    ),
    people = [...ids]
      .map((id) => get('student', id))
      .filter((s) => s && !s.trash && can('read', g, s.id))
      .sort(byName),
    rows = people.map((s) => {
      const marks = held.map((l) => att(l.id, s.id)?.state || 0)
      return { s, marks, here: marks.filter(attending).length, all: marks.filter(Boolean).length }
    })
  const lead = '<h2>كشف الحضور</h2>' + monthBar(month, (m) => replace(attendanceSheet, g, m))
  return held.length && rows.length
    ? paper(
        'كشف حضور ' + gname(g) + ' • ' + monthName(month),
        gridSheet(
          ['الطالب', 'حضر', ...held.map((l) => +l.date.slice(8))],
          rows.map((r) => [r.s.name, r.here + '/' + r.all, ...r.marks.map((k) => attendMarks[k])]),
        ) + '<small>✓ حاضر • م متأخر • غ غائب • ع بعذر • الخانة الفاضية معناها لم يُسجّل</small>',
        can('export')
          ? btn(
              'Excel',
              () =>
                exportTable('كشف حضور ' + gname(g) + ' ' + month, [
                  ['الكود', 'الاسم', ...held.map((l) => l.date), 'حضر', 'غاب', 'المسجل'],
                  ...rows.map((r) => [
                    r.s.code,
                    r.s.name,
                    ...r.marks.map((k) => (k ? statuses[k] : '')),
                    r.here,
                    r.marks.filter((k) => k > 2).length,
                    r.all,
                  ]),
                ]),
              'download',
            )
          : '',
        lead,
      )
    : lead + empty(rows.length ? 'مفيش حضور متسجل في الشهر ده' : 'مفيش طلاب في الشهر ده')
}
function gradesSheet(g) {
  b.require('grade', g)
  const list = all('exam')
      .filter(
        (x) =>
          x.g === g && !x.cancel && all('result', 'g', g).some((r) => r.exam === x.id && r.total != null),
      )
      .sort((x, y) => x.date.localeCompare(y.date))
      .slice(-12),
    rows = members(g).map((s) => {
      const cells = list.map((x) => get('result', x.id + s.id)),
        done = cells.filter((r) => r?.status === 'مرصود'),
        average = done.length
          ? Math.round((done.reduce((n, r) => n + r.total / r.max, 0) * 100) / done.length)
          : null
      return { s, cells, average }
    })
  const cell = (r) => (!r ? '' : r.status === 'مرصود' ? r.total : r.status)
  const lead = '<h2>كشف الدرجات</h2>'
  return list.length && rows.length
    ? paper(
        'كشف درجات ' + gname(g),
        gridSheet(
          ['الطالب', 'المتوسط', ...list.map((x) => x.name + ' /' + x.max)],
          rows.map((r) => [r.s.name, r.average == null ? '—' : r.average + '٪', ...r.cells.map(cell)]),
        ) + (list.some((x) => !x.published) ? '<small>فيه امتحانات لسه متعتمدتش.</small>' : ''),
        can('export')
          ? btn(
              'Excel',
              () =>
                exportTable('كشف درجات ' + gname(g), [
                  ['الكود', 'الاسم', ...list.map((x) => x.name + ' / ' + x.max), 'المتوسط ٪'],
                  ...rows.map((r) => [r.s.code, r.s.name, ...r.cells.map(cell), r.average ?? '']),
                ]),
              'download',
            )
          : '',
        lead,
      )
    : lead + empty('ارصد درجات امتحان واحد على الأقل علشان يظهر الكشف')
}
function cardCode(s) {
  const c = document.createElement('canvas')
  JsBarcode(c, s.token.split('-').join('').slice(0, 20), {
    format: 'CODE128',
    height: 70,
    width: 3,
    displayValue: false,
    margin: 12,
    marginLeft: 32,
    marginRight: 32,
  })
  return c.toDataURL()
}
function cards(a) {
  check(a.length, 'لا يوجد طلاب')
  form(
    'تصميم الكارنيه',
    [
      ['token', 'إظهار رمز عشوائي قابل للتبديل', 'check'],
      ['subtitle', 'سطر إضافي'],
      a.length === 1 && ['photo', 'صورة اختيارية من ملف', 'file'],
    ],
    async (v) => {
      if (v.photo) {
        let s = { ...a[0], photo: await portrait(v.photo) }
        b.commit('roster', [s], 'صورة كارنيه')
        a = [s]
      }
      go(() =>
        leaves(
          'كارنيهات الطلاب',
          press.cardPages(
            a.map((s) => {
              const own = personal('member', s.id)
                .filter((m) => active(m, day()))
                .map((m) => get('group', m.g))
              return {
                name: s.name,
                code: s.code,
                photo: s.photo,
                group: own.map(groupLabel).join(' • '),
                year: own[0]?.academicYear ? yearLabel(own[0].academicYear) : '',
                note: v.subtitle,
                bars: v.token ? cardCode(s) : '',
              }
            }),
            printInfo(),
            lookOf('card'),
          ),
          '',
          designTabs('card', press.cardDesigns),
        ),
      )
    },
    'معاينة',
    a.length === 1 && can('roster')
      ? btn('إلغاء الرمز وإصدار بديل', () =>
          confirmDo('استبدال الرمز', 'لن يعمل الرمز القديم', () =>
            b.commit('roster', [{ ...a[0], token: uid() }], 'استبدال رمز'),
          ),
        )
      : '',
  )
}
const templates = {
  حضور: 'السلام عليكم، {الطالب} حضر حصة اليوم.\n{المدرس}',
  غياب: 'السلام عليكم، {الطالب} لم يحضر حصة اليوم. نرجو الاطمئنان عليه.\n{المدرس}',
  تأخير: 'السلام عليكم، {الطالب} وصل متأخرًا عن حصة اليوم.\n{المدرس}',
  واجب: 'السلام عليكم، نرجو متابعة واجب {الطالب}.\n{المدرس}',
  نتيجة: 'السلام عليكم، نتيجة {الطالب} في آخر امتحان هي {الدرجة}.\n{المدرس}',
  سداد: 'السلام عليكم، المتبقي على {الطالب} {المبلغ}. شكرًا لحضرتك.\n{المدرس}',
  اشتراك: 'السلام عليكم، نرجو تجديد اشتراك {الطالب}.\n{المدرس}',
  دفعة: 'السلام عليكم، تم تسجيل دفعة لحساب {الطالب}. شكرًا لحضرتك.\n{المدرس}',
  موعد: 'السلام عليكم، تغيّر موعد حصة {الطالب}.\n{المدرس}',
  إجازة: 'السلام عليكم، الحصة القادمة لمجموعة {الطالب} إجازة.\n{المدرس}',
  مراجعة: 'السلام عليكم، نذكركم بموعد مراجعة {الطالب}.\n{المدرس}',
  حجز: 'السلام عليكم، نرجو تأكيد حجز {الطالب}.\n{المدرس}',
}
const plain = (text) => text.replace(/\u00a0/g, ' ')
function send(text, uri = '') {
  text = plain(text)
  if (device) return device.send(text, uri)
  if (uri) return window.open(uri, '_blank', 'noopener,noreferrer')
  if (navigator.share) return navigator.share({ text })
  return navigator.clipboard.writeText(text).then(() => toast('تم النسخ'))
}
function recipients(s) {
  const list = (s.parents || []).filter((p) => p.pref !== 'لا تواصل')
  if (s.phone && !(s.parents || []).some((p) => p.phone === s.phone))
    list.unshift({
      name: 'ولي الأمر',
      phone: s.phone,
      reports: s.mainReports ?? true,
      finance: s.mainFinance ?? true,
    })
  return list.filter((p) => p.phone)
}
// What a template reveals decides which guardians may receive it.
const templateKind = { اشتراك: 'finance', دفعة: 'finance', سداد: 'finance', نتيجة: 'reports' }
function fillTemplate(type, s) {
  const text = get('template', type)?.text || templates[type],
    values = { الطالب: s.name, المدرس: cfg().name }
  if (text.includes('{الدرجة}')) {
    const score = stats(s.id).scores.slice(-1)[0]
    check(score, 'لا توجد نتيجة معتمدة')
    values.الدرجة = score.total + '/' + score.max
  }
  if (text.includes('{المبلغ}')) {
    b.require('finance')
    check(!hide, 'أظهر المبالغ الأول')
    check(owedTotal(s.id), 'مفيش عليه فلوس')
    values.المبلغ = fmt(owedTotal(s.id))
  }
  return Object.entries(values).reduce((out, [k, v]) => out.split('{' + k + '}').join(v), text)
}
// One message to one family. Opening WhatsApp never counts as sending.
function compose(s, text, kind = '', done) {
  b.require('report', null, s.id)
  check(b.visible(s.id), 'خارج النطاق')
  if (kind === 'finance') b.require('finance')
  const everyone = recipients(s),
    people = everyone.filter((p) => !kind || p[kind])
  check(everyone.length, 'سجّل رقم ولي الأمر في ملف ' + s.name)
  check(people.length, 'ولي الأمر مش مسموح له بالمعلومة دي. راجع بيانات الطالب.')
  form(
    'رسالة • ' + s.name,
    [
      people.length > 1 && ['i', 'المستلم', people.map((p, i) => [i, p.name + ' • ' + p.phone])],
      ['text', 'نص الرسالة', 'area', text, true],
    ],
    (v) => {
      toWhatsApp(people[+v.i || 0].phone, v.text)
      done?.()
    },
    'افتح واتساب',
    people.length > 1 ? '' : hint(people[0].name + ' • ' + people[0].phone),
  )
  dlg.querySelector('form').insertAdjacentHTML(
    'beforeend',
    btn(
      'مشاركة بتطبيق تاني',
      async () => {
        await send(fieldOf('text').value)
        b.commit('report', [], 'طلب مشاركة فردية')
        done?.()
        dlg.close()
        refresh()
      },
      'share-2',
      'link full',
    ),
  )
  fieldOf('text').rows = 6
}
function toWhatsApp(phone, text) {
  const number = dialNumber(phone, cfg().currency)
  check(number, 'راجع رقم الهاتف')
  b.commit('report', [], 'فتح مسودة واتساب')
  return send(text, 'https://wa.me/' + number + '?text=' + encodeURIComponent(plain(text)))
}
function dial(phone) {
  const number = dialNumber(phone, cfg().currency)
  check(number, 'راجع رقم الهاتف')
  return send('', 'tel:+' + number)
}
function phonesOf(s) {
  if (self() || !(can('roster') || can('report', null, s.id))) return []
  return [...recipients(s), ...(s.studentPhone ? [{ name: 'الطالب', phone: s.studentPhone }] : [])]
}
const reachable = (s) => phonesOf(s).length > 0
function call(s) {
  const people = phonesOf(s)
  check(people.length, 'سجّل رقم ولي الأمر في ملف ' + s.name)
  if (people.length === 1) return dial(people[0].phone)
  menu(
    'اتصال',
    s.name,
    people.map((p) => [p.name + ' • ' + p.phone, () => dial(p.phone), 'phone']),
  )
}
const callButton = (s) => (reachable(s) ? icon('phone', 'اتصال بولي أمر ' + s.name, () => call(s)) : '')
function groupMessages(g) {
  b.require('report', g)
  const late = can('finance', g) ? arrears().filter((x) => members(g).some((s) => s.id === x.s)).length : 0
  menu('رسائل ' + gname(g), '', [
    ['رسالة واحدة لجروب الأهالي', () => announce(g, 'السلام عليكم،\n\n' + cfg().name), 'users'],
    ['رسالة لكل ولي أمر لوحده', () => familyQueue(g), 'message-circle'],
    late && ['تذكير بالمصاريف • ' + late, () => go(arrearsPage, g), 'hand-coins'],
    owner() && ['قوالب الرسائل', () => go(templateList), 'pencil'],
  ])
}
function familyQueue(g, type) {
  b.require('report', g)
  const people = members(g).filter((s) => recipients(s).length)
  check(people.length, 'لا توجد أرقام تواصل متاحة')
  form(
    'اختيار المستلمين',
    [
      ['type', 'القالب', Object.keys(templates), type],
      ['more', 'اختيار طلاب معينين', 'more'],
      ...people.map((s, i) => ['s' + i, s.name + ' • ' + s.code, 'check', true]),
    ],
    (v) => {
      const items = people.filter((s, i) => v['s' + i]).map((s) => ({ s: s.id }))
      check(items.length, 'اختر طالبًا على الأقل')
      go(reviewRecipients, g, v.type, items)
    },
    'مراجعة فردية',
    hint('هتراجع رسالة كل طالب لوحدها وتبعتها بنفسك. لن يتم إرسال أي رسالة تلقائيًا.'),
  )
}
function reviewRecipients(g, type, items) {
  b.require('report', g)
  const kind = templateKind[type]
  return (
    '<h2>رسائل • ' +
    e(type) +
    '</h2>' +
    hint('اضغط على اسم لمراجعة رسالته وفتح تطبيق المشاركة. فتح التطبيق لا يؤكد الإرسال أو التسليم.') +
    items
      .map((item) => {
        const s = get('student', item.s)
        let text = ''
        try {
          if (kind === 'finance') b.require('finance', g)
          check(
            recipients(s).some((p) => !kind || p[kind]),
            'ولي الأمر مش مسموح له بالمعلومة دي',
          )
          text = fillTemplate(type, s)
        } catch (err) {
          return (
            '<section class="faded"><strong>' +
            e(s.name) +
            '</strong><small>' +
            e(err.message) +
            '</small></section>'
          )
        }
        return tile(
          s.name + ' • ' + s.code,
          text,
          () =>
            compose(s, text, kind, () => {
              item.opened = true
            }),
          'message-circle',
          badge(item.opened ? 'اتفتحت' : 'للمراجعة'),
        )
      })
      .join('')
  )
}
function message(s) {
  b.require('report', null, s.id)
  check(recipients(s).length, 'سجّل رقم ولي الأمر في ملف ' + s.name)
  menu(
    'رسالة لولي أمر ' + s.name,
    'اختار نوع الرسالة، وهتقدر تعدّلها قبل ما تبعتها.',
    Object.keys(templates)
      .filter((type) => templateKind[type] !== 'finance' || can('finance'))
      .map((type) => [type, () => compose(s, fillTemplate(type, s), templateKind[type]), 'message-circle'])
      .concat([
        ['رسالة تانية', () => compose(s, 'السلام عليكم، بخصوص ' + s.name + '\n\n' + cfg().name), 'pencil'],
      ]),
  )
}
function templateList() {
  return (
    '<h2>قوالب الرسائل</h2>' +
    hint('{الطالب} بيتبدل باسم الطالب، و{الدرجة} بآخر نتيجة، و{المبلغ} باللي عليه، و{المدرس} باسمك.') +
    box(
      Object.entries(templates).map(([id, v]) => {
        const held = get('template', id)?.text,
          text = held || v
        return tile(
          id,
          text,
          () =>
            form(
              id,
              [['text', 'استخدم {الطالب} و{الدرجة} و{المبلغ} و{المدرس}', 'area', text, true]],
              (r) => b.commit('owner', [{ ...r, id, t: 'template' }], 'قالب'),
              'حفظ',
              held && held !== v
                ? btn(
                    'رجوع للنص الأصلي',
                    () => {
                      fieldOf('text').value = v
                    },
                    'rotate-ccw',
                    'link',
                  )
                : '',
            ),
          'message-circle',
        )
      }),
    )
  )
}
function calculator() {
  form(
    'آلة حاسبة',
    [
      ['x', 'العدد الأول', 'text', '', true],
      ['op', 'العملية', ['+', '−', '×', '÷']],
      ['y', 'العدد الثاني', 'text', '', true],
    ],
    (v) => {
      let x = +digits(v.x),
        y = +digits(v.y),
        r = { '+': x + y, '−': x - y, '×': x * y, '÷': x / y }[v.op]
      check(Number.isFinite(r), 'راجع الأعداد والقسمة')
      confirmDo('النتيجة', String(+r.toFixed(8)), () => {})
    },
    'حساب',
  )
}
function assistant() {
  form(
    'اسأل دفترَك',
    [
      ['q', 'اكتب سؤالك', 'area', 'مين غاب أكتر من مرتين الشهر ده؟', true],
      ['g', 'تحديد المجموعة', [['', 'كل المجموعات'], ...options(groups())]],
    ],
    (v) => {
      let q = norm(v.q),
        g = v.g,
        from = /النهارده|اليوم/.test(q) ? day() : day().slice(0, 8) + '01',
        to = day()
      let matches = groups().filter((x) => q.includes(norm(x.name)) || q.includes(norm(x.name.split('•')[0])))
      if (!g && !matches.length && / في /.test(q))
        throw Error('اختر المجموعة من القائمة للتأكد من نطاق السؤال')
      if (!g && matches.length === 1) g = matches[0].id
      check(g || matches.length < 2, 'حدد المجموعة')
      let title = from + ' – ' + to + ' • ' + (g ? gname(g) : 'كل المجموعات')
      if (/جمعت|تحصيل|ربح/.test(q)) {
        b.require('finance', g)
        const rows = reportRows({ from, to, g })
        const received = rows.filter((r) => !r.internal && r.cash > 0)
        return go(
          () =>
            '<h3>' +
            e(title) +
            '</h3>' +
            grid(
              stat('المقبوض', fmt(sum(received, 'cash')), () => go(entries, received, 'المقبوض')),
              stat('صافي الربح', fmt(totals(rows).profit), () => go(entries, rows, 'حساب الربح')),
            ) +
            entries(rows, 'السجلات'),
        )
      }
      let debt = /فلوس|دين|مديون/.test(q),
        absent = /غاب|غياب/.test(q),
        trend = /تحسن|نزل|تراجع/.test(q)
      check(debt || absent || trend, 'جرّب سؤالًا عن الغياب أو التحصيل أو الديون أو التحسن')
      if (debt) b.require('finance', g)
      let limit = +(q.match(/\d+/)?.[0] || (/مرتين/.test(q) ? 2 : 0))
      go(
        () =>
          '<h3>' +
          e(debt ? 'أرصدة حتى الآن' : title) +
          '</h3>' +
          ((g ? members(g) : students())
            .map((s) => {
              let x = stats(s.id, from, to),
                a = x.a.filter((r) => r.state === 3 && (!g || r.g === g)),
                value = debt ? b.balance(s.id, g).debt : absent ? a.length : x.delta
              if (debt ? value <= 0 : absent ? value <= limit : !value) return ''
              return tile(
                s.name,
                debt
                  ? fmt(value)
                  : absent
                    ? a.map((r) => shortDate(r.date)).join(' • ')
                    : value + ' نقطة مئوية',
                () => go(profile, s.id, debt ? 5 : absent ? 1 : 4),
                'search',
              )
            })
            .join('') || empty('لم أجد نتائج')),
      )
    },
    'بحث محلي',
    (device?.offlineVoice() ? btn('إملاء محلي', () => device.voice(), 'mic') : '') +
      '<small>جرّب «جمعت كام النهارده وصافي الربح كام؟» أو «مين عليه فلوس؟» أو «مين اتحسن؟»</small>',
  )
}
function audit() {
  return (
    '<h2>سجل التدقيق</h2>' +
    table(
      ['العملية', 'المستخدم', 'التوقيت'],
      all('log')
        .slice()
        .reverse()
        .map((x) => [x.label, x.by === 'owner' ? cfg().name : get('user', x.by)?.name, momentLabel(x.at)]),
    )
  )
}
function toolsPage() {
  const sections = []
  const section = (title, items) => {
    const rows = items.filter(Boolean)
    if (rows.length)
      sections.push('<section class="toolGroup"><h3>' + e(title) + '</h3>' + tools(rows) + '</section>')
  }
  const pick = (fn) => () => chooseGroup(fn)
  section('المواعيد والحجوزات', [
    ['calendar-days', 'الجدول', () => go(calendar)],
    can('teach') && ['calendar-off', 'إجازة', holiday],
    can('book') && cfg().bookings !== false && ['calendar-clock', 'الحجوزات', () => go(bookings)],
    can('teach') && cfg().visits !== false && ['map-pin', 'زيارات منزلية', () => go(visits)],
  ])
  section('الدروس والتقييم', [
    can('teach') && ['notebook-pen', 'الواجبات', pick(homework)],
    can('grade') && ['timer', 'الامتحانات', () => go(exams)],
    can('grade') && ['book-open', 'بنك الأسئلة', () => go(bank)],
    can('grade') && ['file-text', 'أرشيف الامتحانات', () => go(pdfShelf)],
    can('teach') && ['library-big', 'المنهج', pick(curriculum)],
    can('teach') && ['trophy', 'لائحة الشرف', () => go(honors)],
    can('teach') && ['star', 'المكافآت', pick(rewards)],
  ])
  section('الكشوف والتواصل', [
    can('attend') && !self() && ['table-2', 'كشف الحضور', pick(attendanceSheet)],
    can('grade') && ['clipboard-list', 'كشف الدرجات', pick(gradesSheet)],
    can('report') && ['file-text', 'تقارير وكارنيهات', pick(batch)],
    !self() && ['list-checks', 'المتابعة', () => go(follow)],
    can('report') && ['message-circle', 'رسائل للأهالي', pick(groupMessages)],
    owner() && ['pencil', 'قوالب الرسائل', () => go(templateList)],
  ])
  section('إدارة الدفتر', [
    can('finance') && cfg().stock !== false && ['package', 'المذكرات', () => go(stock)],
    owner() && ['settings', 'الإعدادات', () => go(settingsPage)],
    owner() && ['database', 'نسخة أمان', () => go(backupPage)],
    owner() && ['users', 'المستخدمون', () => go(users)],
    owner() && ['school', 'نهاية العام', () => go(years)],
    owner() && ['rotate-ccw', 'الأرشيف والسلة', () => go(archive)],
  ])
  section('أدوات إضافية', [
    !self() && ['search', 'اسأل دفترَك', assistant],
    !self() && ['calculator', 'آلة حاسبة', calculator],
    ['shield-check', 'سياسة الخصوصية', privacy],
    ['user-round', 'عن المطوّر', developer],
  ])
  const quickSettings = owner()
    ? [
        ['user-round', 'بيانات المدرّس', 'اسم شعار توقيع كارنيه هاتف profile logo', () => settings('profile')],
        [
          'shield-check',
          'الأمان',
          'رمز الرقم السري بصمة تسجيل دخول حساب جوجل مستخدمين المستخدمون صلاحيات قفل سجل التدقيق google pin security',
          () => go(securityPage),
        ],
        [
          'sun',
          'المظهر واللغة',
          'خط لون حجم ليلي غامق font color language display dark',
          () => settings('display'),
        ],
        [
          'database',
          'النسخ والاستعادة',
          'نسخة احتياطية استعادة درايف drive backup restore',
          () => go(backupPage),
        ],
        device &&
          space === 'main' && ['bell', 'الإشعارات', 'تنبيه تذكير notifications', () => settings('alerts')],
        ['settings', 'تفضيلات الدفتر', 'عملة توقيت إظهار أقسام ledger', () => settings('ledger')],
      ]
        .filter(Boolean)
        .map(([n, t, h, f]) => '<div data-hint="' + h + '">' + btn(t, f, n, 'toolAction') + '</div>')
        .join('')
    : ''
  return (
    '<div class="moreHead"><div class="grow"><strong>' +
    e(owner() ? cfg().name : b.user.name) +
    '</strong><small>' +
    e(b.user.role) +
    '</small></div>' +
    (cfg().pin ? btn('قفل وتبديل', lock, 'lock', 'soft') : '') +
    icon(isDark() ? 'sun' : 'moon', 'الوضع الليلي', toggleDark) +
    '</div><label class="search">' +
    ic('search') +
    '<input id="toolSearch" type="search" placeholder="' +
    tr('ابحث عن أداة أو إعداد', 'Find a tool or setting') +
    '"></label><div id="quickSettings" hidden>' +
    quickSettings +
    '</div><div id="toolGroups">' +
    sections.join('') +
    '</div><small id="noTools" hidden>' +
    tr('لا توجد نتائج', 'No matches') +
    '</small>' +
    (owner() && space === 'main' ? btn('فتح التجربة المنفصلة', demo, 'circle-play', 'soft full') : '') +
    (owner() && space === 'demo'
      ? btn('خروج من التجربة', () => boot('main'), 'arrow-right', 'soft full') +
        btn(
          'مسح بيانات التجربة',
          () =>
            confirmDo('مسح التجربة', 'ستظل بيانات الدفتر الحقيقي كما هي', () => {
              write('demo', [], true)
              boot('main')
            }),
          'x',
          'warn full',
        )
      : '')
  )
}
function archiveOne(s) {
  confirmDo('نقل للأرشيف', s.name + ' • يتم إيقاف العضويات من الغد مع حفظ الحساب والسجل السابق', () => {
    b.commit('owner', archivedStudents(s), 'أرشفة')
    back()
  })
}
function archive() {
  b.require('owner')
  const people = all('student').filter((s) => s.trash),
    items = archivedItems()
  return (
    '<h2>الأرشيف والسلة</h2>' +
    (items || people.length
      ? hint(
          'اضغط على أي عنصر علشان ترجّعه، أو اضغط مطوّلًا لتحديد أكتر من عنصر. الحسابات والسجل القديم محفوظين.',
        )
      : empty('مفيش حاجة في الأرشيف')) +
    items +
    people
      .map((s) =>
        recordTile(
          s,
          s.name,
          s.trash + ' • ' + s.code,
          () =>
            form('ملف مؤرشف', [['action', 'الإجراء', ['استرجاع', 'محو بيانات الاتصال والصور']]], (v) => {
              if (v.action === 'استرجاع') return restoreSelection([s])
              else
                confirmDo(
                  'محو دائم',
                  'ستُحذف بيانات الاتصال والصور لهذا الملف من الدفتر الحالي. تظل النسخ السابقة منفصلة.',
                  () =>
                    b.commit(
                      'owner',
                      [
                        {
                          ...s,
                          photo: null,
                          phone: '',
                          studentPhone: '',
                          parents: [],
                          address: '',
                          note: '',
                          school: '',
                          importKey: null,
                        },
                      ],
                      'محو بيانات',
                    ),
                )
            }),
          'rotate-ccw',
        ),
      )
      .join('')
  )
}
function years() {
  b.require('owner')
  return (
    '<h2>نهاية العام</h2>' +
    hint(
      'اعمل مجموعة السنة الجديدة الأول، وبعدها انقل الطلاب ليها. كل طالب بيفضل بنفس الكود والحساب والسجل.',
    ) +
    primary(
      'نقل طلاب لسنة جديدة',
      () =>
        form(
          'العام الجديد',
          [
            groupField(null, groups(), 'المجموعة الحالية'),
            ['dest', ...groupField(null, groups(), 'المجموعة الجديدة').slice(1)],
            ['grade', 'الصف الجديد', 'text', '', true],
            ['date', 'السريان', 'date', day(), true],
          ],
          (v) => {
            check(v.g !== v.dest, 'أنشئ مجموعة مستقلة للعام الجديد')
            let ss = members(v.g, v.date)
            const packs = ss.map((s) => b.transferable(s.id, v.g, v.date))
            const counts = packs.map((arr) => arr.reduce((a, sub) => a + b.remaining(sub), 0))
            form(
              'معاينة الترحيل',
              [
                ['wallet', 'إتاحة رصيد المحفظة في العام الجديد', 'check', true],
                ['debt', 'استمرار الدين في الحساب', 'check', true],
                ['passes', 'استمرار حقوق التعويض', 'check', true],
                counts.some(Boolean) && [
                  'packages',
                  'نقل الحصص الباقية لباقة جديدة بنفس تاريخ الانتهاء دون رسوم • يلزم أن تكون المجموعة الجديدة بنظام الباقة',
                  'check',
                  get('group', v.dest).plan === 'باقة',
                ],
                ...ss.map((s, i) => [
                  's' + i,
                  s.name +
                    ' • دين ' +
                    fmt(b.balance(s.id).debt) +
                    ' • رصيد ' +
                    fmt(b.balance(s.id).wallet) +
                    ' • حصص ' +
                    counts[i],
                  'check',
                  true,
                ]),
              ],
              (values) => {
                const yearId = uid()
                let selected = ss.filter((s, i) => values['s' + i]),
                  rows = []
                check(
                  selected.length &&
                    b.members(v.dest, v.date).length + selected.length <= get('group', v.dest).capacity,
                  'راجع السعة والاختيار',
                )
                for (let s of selected) {
                  let m = b.members(v.g, v.date).find((m) => m.s === s.id),
                    amount = b.balance(s.id)
                  check(!b.members(v.dest, v.date).some((x) => x.s === s.id), 'عضوية مكررة')
                  check(values.wallet || !amount.wallet, 'سوِّ رصيد المحفظة قبل إنهاء العام دون ترحيله')
                  check(values.debt || !amount.debt, 'سوِّ الديون قبل إنهاء العام دون ترحيلها')
                  rows.push(
                    { ...m, end: v.date },
                    { t: 'member', id: uid(), g: v.dest, s: s.id, start: v.date },
                    { ...s, grade: v.grade },
                  )
                  if (values.packages) {
                    for (const sub of packs[ss.indexOf(s)])
                      rows.push(...b.transferPackage(sub, v.dest, v.date, yearId))
                  }
                  if (!values.passes)
                    rows.push(
                      ...all('pass', 's', s.id)
                        .filter((x) => x.g === v.g && x.until >= v.date)
                        .map((x) => ({ ...x, until: addDays(v.date, -1), booked: '' })),
                    )
                }
                rows.push({
                  t: 'year',
                  id: yearId,
                  packages: !!values.packages,
                  passes: values.passes,
                  ...v,
                  previous: ss.map((s) => [s.id, s.grade]),
                  selected: selected.map((s) => s.id),
                })
                b.commit('owner', rows, 'ترحيل سنوي')
              },
              'اعتماد',
              '<p>الطالب يحتفظ بنفس الحساب. الترحيل لا يُنشئ دفعة أو دينًا جديدًا. لإيقاف الترحيل سوِّ المبالغ أولًا. الحصص غير المنقولة تظل مرتبطة بالباقة القديمة.</p>',
            )
          },
          'التالي',
        ),
      'calendar-days',
    ) +
    all('year')
      .map((x) =>
        tile(
          gname(x.g) + ' ← ' + gname(x.dest),
          longDate(x.date) + ' • استمر ' + x.selected.length + ' من ' + x.previous.length,
          () =>
            go(() => {
              const [a, z] = b.compareYears(x)
              const ratio = (p) => (p.count ? Math.round((p.present * 100) / p.count) + '٪' : '—')
              return (
                '<h2>مقارنة العامين</h2><p>للطلاب المنقولين فقط، حسب السجلات المتاحة قبل تاريخ النقل وبعده. لا تشمل الحصص الملغاة أو نتائج غير منشورة.</p>' +
                table(
                  ['المؤشر', gname(x.g), gname(x.dest)],
                  [
                    ['من', longDate(a.start), longDate(z.start)],
                    ['إلى', longDate(a.end), longDate(z.end)],
                    ['نسبة الحضور المسجّل', ratio(a), ratio(z)],
                    ['مرات الحضور', a.present, z.present],
                    ['درجات منشورة', a.exams, z.exams],
                    ['متوسط النسب', a.avg == null ? '—' : a.avg + '٪', z.avg == null ? '—' : z.avg + '٪'],
                    ['رسوم المجموعة', fmt(a.amounts.fee), fmt(z.amounts.fee)],
                    ['سداد مخصص للمجموعة', fmt(a.amounts.paid), fmt(z.amounts.paid)],
                  ],
                ) +
                head('استمر ' + x.selected.length + ' • لم يُنقل ' + (x.previous.length - x.selected.length)) +
                table(
                  ['الطالب', 'الصف السابق', 'الحالة'],
                  x.previous.map(([s, grade]) => [
                    sname(s),
                    grade,
                    x.selected.includes(s) ? 'استمر' : 'لم يُنقل',
                  ]),
                )
              )
            }),
          'calendar-clock',
        ),
      )
      .join('')
  )
}
window.voiceText = (text) => {
  let n = $('dialog[open] [name=q]')
  if (n && !locked) n.value = text
}
window.unlockOwner = () => {
  if (!locked || !cfg().bio || !device || !dlg.open || !biometricForm?.isConnected) return
  biometricForm = null
  hide = false
  locked = false
  b.user = { id: 'owner', role: 'مالك' }
  lastTouch = Date.now()
  home()
}
function thermal(r) {
  check(!hide, 'أظهر المبالغ أولًا')
  form(
    'طباعة حرارية',
    [
      [
        'width',
        'عرض الورق',
        [
          [384, '58 مم'],
          [576, '80 مم'],
        ],
      ],
    ],
    async (v) => {
      await document.fonts.ready
      let c = document.createElement('canvas'),
        w = +v.width
      let lines = [
        cfg().name,
        ...[cfg().specialty, cfg().center, cfg().contact, cfg().location].filter(Boolean),
        'إيصال رقم ' + r.number,
        (r.date ? longDate(r.date) : momentLabel(r.at)) + ' • ' + r.method,
      ]
      for (let a of r.items) {
        b.require('pay', a.g, a.s)
        let n = sname(a.s)
        for (let i = 0; i < n.length; i += 24) lines.push(n.slice(i, i + 24))
        lines.push(itemName(a) + ' ' + fmt(a.cash || a.paid || a.fee), 'متبقي ' + owes(a.after))
      }
      lines.push('صافي المقبوض ' + fmt(sum(r.items, 'cash')))
      c.width = w
      c.height = lines.length * 41 + 24
      check(c.height <= 6000, 'استخدم PDF للإيصالات الطويلة')
      let ctx = c.getContext('2d')
      ctx.fillStyle = 'white'
      ctx.fillRect(0, 0, w, c.height)
      ctx.fillStyle = 'black'
      ctx.font = 'bold 24px Cairo'
      ctx.direction = 'rtl'
      ctx.textAlign = 'right'
      lines.forEach((t, i) => ctx.fillText(t, w - 12, 39 + 41 * i, w - 24))
      device.thermal(c.toDataURL().split(',')[1])
    },
    'اختيار الطابعة',
    '<small>طابعات ESC/POS المتوافقة المقترنة فقط. تأكد من اسم الطابعة قبل الإرسال.</small>',
  )
}
const picCache = new WeakMap()
async function portrait(file) {
  if (picCache.has(file)) return picCache.get(file)
  const job = (async () => {
    check(
      file.size <= 15000000 && ['image/jpeg', 'image/png', 'image/webp'].includes(file.type),
      'اختر صورة JPG أو PNG أو WebP حتى 15 ميجابايت',
    )
    const img = new Image()
    const url = URL.createObjectURL(file)
    try {
      await new Promise((ok, no) => {
        img.onload = ok
        img.onerror = () => no(Error('تعذّر قراءة الصورة'))
        img.src = url
      })
    } finally {
      URL.revokeObjectURL(url)
    }
    const canvas = document.createElement('canvas'),
      ratio = Math.min(1, 480 / Math.max(img.width, img.height))
    canvas.width = Math.max(1, Math.round(img.width * ratio))
    canvas.height = Math.max(1, Math.round(img.height * ratio))
    canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height)
    return canvas.toDataURL('image/webp', 0.86)
  })()
  picCache.set(file, job)
  return job
}
function cloudPanel() {
  if (!device || space !== 'main' || !owner()) return ''
  const email = device.googleAccount()
  return (
    '<section class="cloud">' +
    (email ? '<bdi>' + e(email) + '</bdi>' : '') +
    wrap(
      btn(
        email ? 'تسجيل الخروج من جوجل' : 'تسجيل الدخول بجوجل',
        () => device.googleLogin(!!email),
        'user-round',
      ),
    ) +
    '<small>حساب جوجل اختياري. يظل رمز الدفتر مستقلًا.</small></section>'
  )
}
window.accountChanged = (name) => {
  if (locked || space !== 'main' || !owner()) return
  if (!cfg().name && name) {
    form(
      'بيانات المدرس',
      [['name', 'اسم المدرس', 'text', name, true]],
      (v) => {
        init(v.name)
        groupForm()
      },
      'متابعة',
    )
  } else {
    refresh()
    toast(name ? 'تم تسجيل الدخول' : 'تم تسجيل الخروج')
  }
}
function privacy() {
  form('سياسة الخصوصية', [], () => {}, 'إغلاق', privacyText(english()))
}
function developer() {
  if (dlg.open) dlg.close()
  const en = english()
  const whatsapp =
    '<path fill="currentColor" stroke="none" d="M12 1a10.8 10.8 0 0 0-9.36 16.2L1.1 23l5.92-1.54A10.8 10.8 0 1 0 12 1zm0 2a8.8 8.8 0 1 1-4.7 16.23l-3.4.88.9-3.34A8.8 8.8 0 0 1 12 3zm-3.65 3.9c-.4 0-1.8 1.22-1.8 2.86 0 2.1 2.54 5.41 5.81 6.82 2.27.98 3.34.84 4.45-.08.5-.4.76-1.67.6-1.98-.1-.18-2.47-1.39-2.81-1.42-.42-.04-1.11 1.48-1.54 1.4-1.48-.4-3.04-1.88-3.65-3.09-.1-.34 1.16-1.05.94-1.69l-1-2.46c-.16-.42-.62-.36-1-.36Z"/>'
  const facebook =
    '<path fill="currentColor" stroke="none" d="M14 22V13h3l.5-3.5H14V7.3c0-1 .3-1.8 1.9-1.8H18V2.3c-.7-.1-1.7-.3-3-.3-3.2 0-5 1.9-5 5v2.5H7V13h3v9Z"/>'
  const contact = (label, url, mark) =>
    `<button type="button" aria-label="${label}" data-a="${action(() => send('', url))}"><svg aria-hidden="true" viewBox="0 0 24 24">${mark}</svg></button>`
  dlg.innerHTML = `<div class="devHandle"></div>
    <div class="bar devBar"><h2>عن المطوّر</h2>${icon('x', 'إغلاق', () => dlg.close())}</div>
    <div class="developer">
      <section class="devBio">
        <img src="developer.png" alt="م. أحمد حسن عبدالله" draggable="false">
        <span>${en ? 'Designed and developed by' : 'صمّمه وطوّره'}</span>
        <h2>م. أحمد حسن عبدالله</h2>
        <div>${en ? 'Designer and developer of Daftarino' : 'مطوّر ومصمّم تطبيق ' + e(brand.name)}</div>
      </section>
      <div class="devLinks">
        ${contact(en ? 'Primary WhatsApp' : 'واتساب الأساسي', 'https://wa.me/201015421255', whatsapp)}
        ${contact(en ? 'Alternate WhatsApp' : 'واتساب الإضافي', 'https://wa.me/201017452196', whatsapp)}
        ${contact(en ? 'Facebook' : 'فيسبوك', 'https://www.facebook.com/share/1EEHVLdMi2/', facebook)}
      </div>
      <div class="devPrayer">
        <svg aria-hidden="true" viewBox="0 0 24 24" stroke="currentColor" fill="none" stroke-linejoin="round"><path d="M12 21 3.7 12.6C-1.4 7.1 6 0 11 5.3l1 1 1-1C18 0 25.4 7.1 20.3 12.6Z"/></svg>
        <p>${en ? 'If Daftarino makes your work easier, please keep me and my family in your prayers. May God bless you and your family too.' : 'لو «دفترينو» نفعك في شغلك وسهّل عليك حساباتك، متنساش تدعي لي ولأسرتي بالخير والستر والبركة وراحة البال، ولكم بالمثل.'}</p>
      </div>
    </div>`
  dlg.showModal()
  dlg.scrollTop = 0
}
localize()
boot()

function quickWhats(s, g, l) {
  if (!can('report', g, s.id) || self()) return ''
  const people = recipients(s).filter((p) => !p.pref || p.pref === 'واتساب')
  if (!people.length) return ''
  function open(p) {
    const a = personal('attendance', s.id).filter(
      (x) =>
        x.g === g &&
        x.state &&
        !get('lesson', x.l)?.cancel &&
        x.date.slice(0, 7) === (l?.date || day()).slice(0, 7),
    )
    const score = l && get('quick', l.id + '_' + s.id),
      state = l && att(l.id, s.id)?.state
    const text = [
      'السلام عليكم، متابعة ' + s.name + ' • ' + gname(g),
      l ? 'حصة ' + sayDay(l.date) + (state ? ': ' + statuses[state] : '') : '',
      l?.topic ? 'الدرس: ' + l.topic : '',
      a.length ? 'حضور الشهر حتى الآن ' + a.filter((x) => attending(x.state)).length + ' من ' + a.length : '',
      score && quickValue(score) ? 'نقاط الحصة ' + quickValue(score) : '',
      score?.quiz != null ? 'الاختبار السريع ' + score.quiz + ' من ' + score.max : '',
      cfg().name,
    ]
      .filter(Boolean)
      .join('\n')
    return toWhatsApp(p.phone, text)
  }
  return icon('message-circle', 'واتساب ولي أمر ' + s.name, () =>
    people.length === 1
      ? open(people[0])
      : menu(
          'ابعت لمين؟',
          s.name,
          people.map((x) => [x.name + ' • ' + x.phone, () => open(x), 'message-circle']),
        ),
  )
}
function quickValue(x) {
  return (x.hw || 0) + (x.focus || 0) + (x.quiz || 0)
}
function marksOf(s) {
  return personal('quick', s).filter((x) => !get('lesson', x.l)?.cancel)
}
function quickTotal(s, from = '') {
  return marksOf(s).reduce((n, x) => n + (x.date >= from ? quickValue(x) : 0), 0)
}
function scoreHistory(s) {
  const a = marksOf(s),
    single = a.every((x) => x.g === a[0].g)
  return a.length
    ? head('نقاط الحصص', badge(many(quickTotal(s), 'نقطة'))) +
        table(
          ['الحصة', 'واجب', 'تركيز', 'اختبار'],
          a
            .slice()
            .sort((x, y) => y.date.localeCompare(x.date))
            .map((x) => [
              (single ? '' : gname(x.g) + ' • ') + shortDate(x.date),
              x.hw,
              x.focus,
              x.quiz == null ? '—' : x.quiz + '/' + x.max,
            ]),
        )
    : ''
}
function rollCard(l, s, r, i) {
  const id = l.id + '_' + s.id,
    q = get('quick', id) || { id, t: 'quick', s: s.id, g: l.g, l: l.id, date: l.date, hw: 0, focus: 0 },
    stop = !i && planStop(whyStopped(l, s.id))
  function save(data) {
    check(!get('lesson', l.id).closed && !get('lesson', l.id).cancel, 'الحصة مغلقة')
    b.commit('teach', [{ ...q, ...data }], 'تقييم في الحصة')
    refresh()
  }
  const edit = () =>
    form(
      'تقييم ' + s.name,
      [
        ['hw', 'نقاط الواجب', 'int', q.hw],
        ['focus', 'نقاط التركيز', 'int', q.focus],
        ['quiz', 'درجة الاختبار • اتركها فارغة لو لم يُختبر', 'text', q.quiz ?? ''],
        ['max', 'من', 'int', q.max || 10, true],
      ],
      (v) => {
        v.quiz = v.quiz === '' ? null : Number(digits(v.quiz))
        check(
          v.max > 0 && (v.quiz === null || (Number.isSafeInteger(v.quiz) && v.quiz >= 0 && v.quiz <= v.max)),
          'راجع درجة الاختبار',
        )
        save(v)
      },
      'حفظ التقييم',
      '<small>كل درجة في الاختبار تساوي نقطة. يمكن تصحيح الأرقام هنا.</small>',
    )
  return (
    '<section ' +
    pickAttr(s) +
    ' class="roll st' +
    i +
    '"><div class="row"><div class="grow"><strong>' +
    e(s.name) +
    '</strong><small>' +
    e(
      [
        s.code,
        i && statuses[i],
        r?.exit && 'انصرف',
        r?.trial && 'تجربة',
        r?.free && 'من غير خصم',
        r?.subscription &&
          r.policy.plan === 'باقة' &&
          'باقي ' + b.remaining(b.unitAccount(get('sub', r.subscription))),
      ]
        .filter(Boolean)
        .join(' • '),
    ) +
    (stop ? '<i class="chip stop">' + e(stop) + '</i>' : '') +
    '</small></div>' +
    quickWhats(s, l.g, l) +
    icon('ellipsis-vertical', 'خيارات ' + s.name, () => studentActions(l, s, r)) +
    '</div>' +
    '<div class="states">' +
    [1, 3, 4, 2]
      .map((k) =>
        btn(k === 4 ? 'بعذر' : statuses[k], () => mark(l.id, s.id, k), '', i === k ? 'chosen state' + k : ''),
      )
      .join('') +
    '</div>' +
    (can('teach', l.g) && scoring()
      ? '<div class="scores">' +
        btn('واجب +' + q.hw, () => save({ hw: q.hw + 1 }), '', '') +
        btn('تركيز +' + q.focus, () => save({ focus: q.focus + 1 }), '', '') +
        btn(q.quiz == null ? 'اختبار' : q.quiz + ' / ' + q.max, edit, 'pencil', '') +
        '</div>'
      : '') +
    '</section>'
  )
}
function honors(grade = '') {
  b.require('teach')
  const gs = groups().filter((g) => matchesPeriod(g) && (!grade || gradeOf(g) === grade))
  const ranking = (rows) => {
    const scores = new Map()
    for (const g of rows)
      for (const s of members(g.id)) {
        const n = all('quick', 's', s.id)
          .filter((x) => x.g === g.id && !get('lesson', x.l)?.cancel)
          .reduce((a, x) => a + quickValue(x), 0)
        if (n) scores.set(s.id, (scores.get(s.id) || 0) + n)
      }
    return [...scores].sort((x, y) => y[1] - x[1] || collator.compare(sname(x[0]), sname(y[0])))
  }
  const list = ranking(gs),
    grades = gradeNames().filter((n) => groups().some((g) => gradeOf(g) === n))
  return (
    '<h2>لائحة الشرف</h2>' +
    hint('نقاط الواجب والتركيز والاختبار السريع • قبل استبدال المكافآت') +
    (grades.length > 1
      ? chooser('الصف', [['', 'كل الصفوف'], ...grades], grade, (v) => replace(honors, v))
      : '') +
    head('أفضل 10 طلاب') +
    (box(
      list
        .slice(0, 10)
        .map(([s, n]) =>
          tile(
            sname(s),
            'المركز ' + (list.findIndex((x) => x[1] === n) + 1),
            () => go(profile, s, 4),
            list.findIndex((x) => x[1] === n) < 3 ? 'trophy' : 'star',
            badge(many(n, 'نقطة')),
            list.findIndex((x) => x[1] === n) < 3 ? 'gold' : '',
          ),
        ),
    ) || empty('ابدأ بإضافة نقاط من كشف الحصة')) +
    (!grade && grades.length > 1 && list.length
      ? head('أوائل الصفوف') +
        box(
          grades.map((n) => {
            const winners = ranking(gs.filter((g) => gradeOf(g) === n))
            return winners.length
              ? tile(
                  n,
                  winners
                    .filter((x) => x[1] === winners[0][1])
                    .map((x) => sname(x[0]))
                    .join(' • '),
                  () => go(honors, n),
                  'trophy',
                  badge(many(winners[0][1], 'نقطة')),
                  'gold',
                )
              : ''
          }),
        )
      : '')
  )
}
function scheduledExams(start, end, g) {
  if (!can('grade')) return []
  return all('exam')
    .filter(
      (x) =>
        !get('group', x.g)?.archived &&
        !x.cancel &&
        x.date >= start &&
        x.date <= end &&
        (!g || x.g === g) &&
        can('grade', x.g),
    )
    .sort((a, b) => (a.date + (a.time || '')).localeCompare(b.date + (b.time || '')))
}
function examTile(x, under = '') {
  return recordTile(
    x,
    'امتحان • ' + x.name,
    [under || x.date === day() ? '' : dayLabel(x.date), gname(x.g)].filter(Boolean).join(' • '),
    () => go(examPage, x.id),
    x.time ? timeBox(x.time) : 'timer',
  )
}
function pdfShelf(grade = '') {
  b.require('grade')
  const docs = all('pdf').filter((x) => x.file?.data && can('grade', x.g))
  function add() {
    check(groups().length, 'أنشئ مجموعة أولًا')
    form(
      'أرشفة امتحان',
      [
        ['g', 'المجموعة والصف', groups().map((g) => [g.id, gradeOf(g) + ' • ' + groupLabel(g)]), null, true],
        ['name', 'عنوان اختياري'],
        ['file', 'ملف PDF', 'file', '', true],
      ],
      async (v) => {
        const file = await attachment(v.file)
        check(file.data.startsWith('JVBERi0'), 'اختر ملف PDF صحيح')
        const grade = gradeOf(get('group', v.g))
        b.commit(
          'grade',
          [
            {
              t: 'pdf',
              id: uid(),
              name: v.name || file.name,
              g: v.g,
              grade,
              date: day(),
              file: { ...file, type: 'application/pdf' },
            },
          ],
          'أرشفة امتحان',
        )
        replace(pdfShelf, grade)
      },
    )
  }
  const names = [...new Set(docs.map((x) => x.grade))]
  return (
    '<h2>أرشيف الامتحانات</h2>' +
    primary('إضافة PDF', add, 'plus') +
    wrap(
      btn('الكل', () => replace(pdfShelf)),
      ...names.map((n) => btn(n, () => replace(pdfShelf, n), '', n === grade ? 'primary' : 'soft')),
    ) +
    (names
      .filter((n) => !grade || n === grade)
      .map(
        (n) =>
          head(n) +
          docs
            .filter((x) => x.grade === n)
            .reverse()
            .map((x) => {
              const show = (share) => {
                b.require('grade', x.g)
                if (device) return device.pdfFile(x.file.data, share)
                saveAttachment(x.file)
              }
              return (
                '<section ' +
                pickAttr(x) +
                '><strong>' +
                e(x.name) +
                '</strong><small>' +
                e(dayLabel(x.date) + ' • ' + gname(x.g)) +
                '</small>' +
                wrap(
                  btn('فتح', () => show(false), 'file-text'),
                  btn('مشاركة', () => show(true), 'share-2'),
                  btn('حفظ', () => saveAttachment(x.file), 'download'),
                  owner()
                    ? btn(
                        'حذف',
                        () =>
                          confirmDo('حذف الملف', x.name, () =>
                            b.commit('owner', [{ ...x, deleted: true }], 'حذف ملف'),
                          ),
                        '',
                        'warn',
                      )
                    : '',
                ) +
                '</section>'
              )
            })
            .join(''),
      )
      .join('') || empty('احفظ امتحاناتك هنا للرجوع إليها في أي وقت'))
  )
}
function dues(g = groups()[0]?.id, month = day().slice(0, 7), filter = 0) {
  if (!g) return '<h2>دفع الشهر</h2>' + empty('أضف مجموعة أولًا')
  b.require('finance', g)
  const { list, data } = monthLedger(g, month),
    pending = list.filter((x) => x.left > 0),
    settled = list.filter((x) => x.left <= 0 && x.paid > 0),
    choices = [list, pending, settled][filter],
    paid = sum(list, 'paid'),
    wanted = paid + sum(pending, 'left')
  return (
    '<h2>دفع الشهر</h2>' +
    (groups().length > 1
      ? chooser('المجموعة', options(groups()), g, (v) => replace(dues, v, month, filter))
      : '<small>' + e(gname(g)) + '</small>') +
    monthBar(month, (m) => replace(dues, g, m, filter)) +
    '<section class="figure"><div class="row"><b class="grow">' +
    e(fmt(paid)) +
    '</b><small>' +
    e('من ' + fmt(wanted)) +
    '</small></div><div class="track"><i style="width:' +
    (wanted && !hide ? Math.round((paid * 100) / wanted) : 0) +
    '%"></i></div></section>' +
    tabs(
      ['الكل • ' + list.length, 'عليهم باقي • ' + pending.length, 'دفعوا • ' + settled.length],
      filter,
      (i) => replace(dues, g, month, i),
    ) +
    searchList(
      choices.map((x) => x.student),
      (s) => {
        const x = data.get(s.id),
          info = [
            'حضر ' + x.count + ' من ' + x.total,
            !x.paid
              ? 'المطلوب ' + fmt(x.fee)
              : x.left
                ? 'دفع ' + (hide ? '••••' : tidy(x.paid)) + ' من ' + fmt(x.fee)
                : 'دفع ' + fmt(x.paid),
            x.left && (x.left < 0 ? 'زيادة ' : 'باقي ') + fmt(Math.abs(x.left)),
          ]
            .filter(Boolean)
            .join(' • ')
        // Whoever has paid takes one short line, so the rest stay easy to reach.
        if (x.left <= 0)
          return recordTile(
            s,
            s.name,
            info,
            () =>
              menu(s.name, info, [
                ['ملف الطالب', () => go(profile, s.id), 'user-round'],
                ['دفعة أو خصم للشهر ده', () => collect(x), 'wallet'],
              ]),
            'user-round',
            badge(x.state),
          )
        return (
          '<section ' +
          pickAttr(s) +
          ' class="bill">' +
          nameBar(s, badge(x.state)) +
          '<small>' +
          e(info) +
          '</small>' +
          wrap(
            btn('تسجيل الدفع', () => collect(x), 'wallet', 'primary'),
            can('report')
              ? btn(
                  reminded.has(day() + s.id) ? 'اتفتحت الرسالة' : 'تذكير',
                  () => remind(s),
                  'message-circle',
                )
              : '',
            callButton(s),
          ) +
          '</section>'
        )
      },
    ) +
    hint('الحساب هنا لرسوم المجموعة بس، من غير المذكرات والعربون.')
  )
}
// Fees, payments and attendance of one group in one month. Fees that were never billed are estimates.
function monthLedger(g, month) {
  const group = get('group', g),
    start = month + '-01',
    end = monthEnd(start),
    ledger = new Map(),
    links = new Map(),
    data = new Map()
  for (const x of all('entry', 'g', g)) {
    if (!x.s || x.item || x.booking || b.billedMonth(x) !== month) continue
    if (!ledger.has(x.s)) ledger.set(x.s, [])
    ledger.get(x.s).push(x)
  }
  const held = lessons().filter(
    (x) =>
      x.g === g &&
      x.date >= start &&
      x.date <= end &&
      (x.started || x.closed || all('attendance', 'l', x.id).length),
  )
  for (const m of all('member', 'g', g)) {
    if (m.start > end || (m.end && m.end <= start) || m.start === m.end) continue
    if (!links.has(m.s)) links.set(m.s, [])
    links.get(m.s).push(m)
  }
  for (const [s, ms] of links) {
    const student = get('student', s)
    if (!student || student.trash) continue
    const eligible = held.filter((x) => ms.some((m) => active(m, x.date))),
      first = ms.map((m) => m.start).sort()[0],
      from = first > start ? first : start,
      t = totals(ledger.get(s) || []),
      dueNew =
        group.plan === 'شهري' &&
        !all('sub', 's', s).some((x) => x.g === g && x.start <= end && x.end >= start) &&
        !t.fee,
      fee = dueNew ? quote(group, student, from) : t.fee,
      left = fee - t.paid
    data.set(s, {
      s,
      g,
      month,
      student,
      from,
      end,
      dueNew,
      fee,
      left,
      paid: t.paid,
      state:
        left > 0
          ? t.paid > 0
            ? 'جزئي'
            : 'لم يدفع'
          : left < 0
            ? 'رصيد دائن'
            : fee || t.paid
              ? 'دفع'
              : dueNew
                ? 'بدون رسوم'
                : 'لا مستحقات',
      count: eligible.filter((l) => attending(att(l.id, s)?.state)).length,
      total: eligible.length,
    })
  }
  return { list: [...data.values()].sort((x, y) => byName(x.student, y.student)), data }
}
function collect(x) {
  const key = uid()
  form(
    x.student.name,
    [
      ['amount', 'المدفوع فعليًا', 'cash', tidy(Math.max(0, x.left)), true],
      ['discount', 'خصم من المتبقي', 'cash', '0'],
      ['method', 'طريقة الدفع', methods],
      ['more', 'الدفع كان في يوم تاني؟', 'more'],
      ['date', 'تاريخ الدفع', 'date', day(), true],
    ],
    (v) => {
      check(v.amount + v.discount > 0 || x.dueNew, 'اكتب المبلغ')
      check(v.discount <= Math.max(0, x.left), 'الخصم أكبر من الباقي')
      check(v.date <= day(), 'راجع تاريخ الدفع')
      const left = x.left - v.discount - v.amount,
        parts = [{ s: x.s, value: v.amount, discount: v.discount, bill: x.dueNew ? x : undefined }],
        shared = {
          g: x.g,
          month: x.month,
          method: v.method,
          ref: x.month,
          date: v.date === day() ? undefined : v.date,
        }
      confirmDo(
        'مراجعة السداد',
        [
          x.student.name,
          monthName(x.month),
          'تحصيل ' + fmt(v.amount),
          v.discount && 'خصم ' + fmt(v.discount),
          (left < 0 ? 'رصيد دائن ' : 'باقي ') + fmt(Math.abs(left)),
        ]
          .filter(Boolean)
          .join(' • '),
        () => {
          if (!b.settle(parts, shared, key)) return
          toast(v.amount ? 'تم الحفظ • إيصال ' + get('receipt', key).number : 'تم حفظ التسوية')
        },
        'اعتماد',
      )
    },
    'مراجعة',
    hint(monthName(x.month) + ' • حضر ' + x.count + ' من ' + x.total + ' • باقي ' + fmt(x.left)),
  )
}
