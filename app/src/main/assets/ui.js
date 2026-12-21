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
import { forms, grade, rank, answerSheet, scan } from './exams.js'
import { saveFile, sheet, xlsx, csv, base64, un64, seal, unseal, derive, previewImport } from './files.js'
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
  dark = matchMedia('(prefers-color-scheme:dark)').matches,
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
const students = () => {
  let ids = new Set(groups().flatMap((x) => all('member', 'g', x.id).map((m) => m.s)))
  return all('student').filter((s) => !s.trash && can('read', null, s.id) && (owner() || ids.has(s.id)))
}
const personal = (t, s) => {
  b.require('read', null, s)
  check(owner() || all('member', 's', s).some((m) => can('read', m.g, s)), 'خارج نطاق الحساب')
  return all(t, 's', s).filter((r) => b.inScope(r))
}
const gname = (id) => (get('group', id) ? groupLabel(get('group', id)) : 'عام'),
  sname = (id) => get('student', id)?.name || 'عام'
const moneyIn = (v) => money(v, cfg().currency),
  decimal = (n) => (n / 10 ** places(cfg().currency)).toFixed(places(cfg().currency)),
  fmt = (n) =>
    hide
      ? '••••'
      : decimal(n || 0).replace(/\.0+$/, '') + ' ' + (cfg().currency === 'EGP' ? 'ج.م' : cfg().currency)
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
const tile = (title, sub, f, name = 'book-open', end = '', css = '') =>
  '<button type="button" class="tile" data-a="' +
  action(f) +
  '"><span class="ic ' +
  css +
  '">' +
  ic(name) +
  '</span><span class="grow"><strong>' +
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
const grid = (...items) => '<div class="grid">' + items.join('') + '</div>'
const wrap = (...items) => '<div class="wrap">' + items.join('') + '</div>'
const stat = (title, v, f) =>
  '<button data-a="' + action(f) + '"><small>' + e(title) + '</small><b>' + e(v) + '</b></button>'
const table = (headers, rows) =>
  '<div style="overflow:auto"><table><thead><tr>' +
  headers.map((v) => '<th>' + e(v) + '</th>').join('') +
  '</tr></thead><tbody>' +
  rows.map((row) => '<tr>' + row.map((v) => '<td>' + e(v) + '</td>').join('') + '</tr>').join('') +
  '</tbody></table></div>'
const tabs = (list, selected, f) =>
  '<div class="tabs">' +
  list.map((x, i) => btn(x, () => f(i), '', i === selected ? 'active' : '')).join('') +
  '</div>'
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
function toast(t) {
  clearTimeout(toastTimeout)
  $('#toast').textContent = t
  toastTimeout = setTimeout(() => ($('#toast').textContent = ''), 3500)
}
function fail(err) {
  let n = $('dialog .error')
  if (dlg.open && n) {
    n.textContent = err.message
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
        (['cash', 'int'].includes(type) ? 'text' : type) +
        '" ' +
        (type === 'cash'
          ? 'inputmode="decimal" dir="ltr"'
          : type === 'int'
            ? 'inputmode="numeric" dir="ltr"'
            : type === 'tel'
              ? 'dir="ltr"'
              : '') +
        ' value="' +
        e(value) +
        '">'
  return '<label class="field">' + e(label) + input + '</label>'
}
function form(title, fields, submit, cta = 'حفظ', intro = '') {
  const list = fields.filter(Boolean)
  if (dlg.open) dlg.close()
  dlg.innerHTML =
    '<div class="bar"><h2>' +
    e(title) +
    '</h2>' +
    icon('x', 'إغلاق', () => dlg.close()) +
    '</div>' +
    intro +
    '<form>' +
    list.map(field).join('') +
    '<p class="error" role="alert"></p><button class="primary full">' +
    e(cta) +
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
  if (form.elements.namedItem('retainOnCancel')) {
    const grades = document.createElement('datalist')
    grades.id = 'grades'
    grades.innerHTML = opt(gradeNames().filter((n) => n !== 'بدون صف'))
    form.elements.namedItem('grade').setAttribute('list', 'grades')
    form.appendChild(grades)
    const details = document.createElement('details')
    details.innerHTML = '<summary>المواعيد والسعة وإعدادات الحساب</summary>'
    let first = form.querySelector('[name=count]').closest('label')
    first.before(details)
    while (details.nextElementSibling?.matches('label')) details.appendChild(details.nextElementSibling)
  }
  form.onsubmit = async (ev) => {
    ev.preventDefault()
    const button = form.querySelector('button.primary')
    button.disabled = true
    try {
      let v = {}
      for (let [k, label, t] of list) {
        if (t === 'html') continue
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
function refresh() {
  if (dlg.open) dlg.close()
  render(scrollY, $('#q')?.value, searchData?.limit)
}
function render(y = 0, query, limit) {
  clearPicks()
  clearInterval(timer)
  actions.clear()
  if (dlg.open) dlg.close()
  dlg.textContent = ''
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
  let nav = names
    .map((n, i) =>
      i === 3 && !can('finance') && !can('pay')
        ? ''
        : btn(n, () => home(i), icons[i], tab === i ? 'active' : ''),
    )
    .join('')
  app.innerHTML =
    '<header><div class="row">' +
    (!page && tab === 0 && space !== 'demo'
      ? brandLogo(true)
      : (page ? icon('arrow-right', 'رجوع', back) : brandLogo()) +
        '<strong>' +
        e(space === 'demo' ? 'تجربة' : page ? brand.name : names[tab]) +
        '</strong>') +
    '</div><div class="row">' +
    (can('pay')
      ? icon(hide ? 'eye-off' : 'eye', 'إخفاء المبالغ', () => {
          hide = !hide
          refresh()
        })
      : '') +
    (!page && tab === 0 && owner() ? icon('settings', 'الإعدادات', () => go(settingsPage)) : '') +
    icon('search', 'بحث شامل', () => go(studentList)) +
    icon(dark ? 'sun' : 'moon', 'المظهر', () => {
      dark = !dark
      refresh()
    }) +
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
  if ($('#rosterFilter'))
    $('#rosterFilter').onchange = (ev) => replace(session, page.args[0], +ev.target.value)
  if ($('#toolSearch'))
    $('#toolSearch').oninput = (ev) => {
      const query = norm(ev.target.value.trim())
      let count = 0
      for (const group of document.querySelectorAll('.toolGroup')) {
        const match = norm(group.querySelector('summary').textContent).includes(query)
        let any = false
        for (const item of group.querySelectorAll('button')) {
          item.hidden = !match && !norm(item.textContent).includes(query)
          if (!item.hidden) any = true
        }
        group.hidden = !any
        group.open = !!query && any
        if (any) count++
      }
      $('#quickSettings').hidden = !query
      for (const item of document.querySelectorAll('#quickSettings [data-hint]')) {
        item.hidden = !norm(item.textContent + ' ' + item.dataset.hint).includes(query)
        if (!item.hidden) count++
      }
      $('#noTools').hidden = !!count || !query
    }
  bindSearch(query, limit)
  window.scrollTo(0, y)
}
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
  lastTouch = Date.now()
  space = mode
  let data = read(mode)
  if (!data) {
    app.textContent = 'تعذر فتح البيانات المشفرة. لم يتم استبدالها.'
    return
  }
  b = new Book(data, (rows) => {
    write(mode, rows)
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
        room: '١',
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
const weekNames = () =>
  english()
    ? ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']
    : ['الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت']
const weekday = (d) => new Date(d + 'T12:00:00Z').getUTCDay()
function hourLabel(t) {
  if (!t) return ''
  const h = +t.slice(0, 2)
  return (h % 12 || 12) + t.slice(2) + ' ' + (english() ? (h < 12 ? 'AM' : 'PM') : h < 12 ? 'ص' : 'م')
}
function weeklyPicker(old) {
  const order = [6, 0, 1, 2, 3, 4, 5],
    names = weekNames(),
    chosen = new Map()
  const fields = [
    [
      'weekly',
      '<div class="weekly"><strong>المواعيد الأسبوعية</strong><small>اختار أيام الحصص وحدد ساعة لكل يوم. تقدر تكتب الوقت بالدقيقة.</small><div class="days">' +
        order
          .map(
            (i) =>
              '<button type="button" aria-pressed="false" data-weekday="' + i + '">' + names[i] + '</button>',
          )
          .join('') +
        '</div><div class="weekConfig" hidden>' +
        field(['first', 'بداية الجدول', 'date', day()]) +
        field(['weeks', 'عدد الأسابيع', 'int', 4]) +
        '<small>الوقت المشطوب محجوز في أسبوع واحد على الأقل.</small><div class="weekRows"></div><strong class="weekTotal" aria-live="polite"></strong></div></div>',
      'html',
    ],
  ]
  let panel, formEl
  const val = (k) => formEl.elements.namedItem(k)?.value.trim()
  function calculate() {
    const first = val('first'),
      weeks = +digits(val('weeks'))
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
    for (const [i, time] of chosen) {
      const row = panel.querySelector('[data-row="' + i + '"]'),
        data = ctx?.calendar.find((x) => x.i === i)
      const clash = time && data?.blocked(time),
        info = row.querySelector('small')
      info.classList.toggle('busyTime', !!clash)
      info.textContent = !data
        ? 'راجع البداية والمدة والأسابيع'
        : clash
          ? 'محجوز • ' + clash.date + ' • ' + hourLabel(clash.time)
          : time
            ? hourLabel(time) + ' • أول حصة ' + data.dates[0]
            : 'حدّد وقت الحصة'
      if (!time || clash) ok = false
      if (data) {
        total += data.dates.length
        last = [last, data.dates[data.dates.length - 1]].sort()[1]
      }
      for (const el of row.querySelectorAll('[data-slot]')) {
        el.disabled = !data || !!data.blocked(el.dataset.slot)
        el.setAttribute('aria-pressed', String(el.dataset.slot === time))
      }
    }
    panel.querySelector('.weekTotal').textContent = ok && total ? total + ' حصة • حتى ' + last : ''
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
          '"></label><small></small><div class="slots">' +
          Array.from({ length: 48 }, (_, j) => {
            const n = (j + 12) % 48,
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
        else chosen.set(i, '')
        button.setAttribute('aria-pressed', String(chosen.has(i)))
        draw()
      } else if (button.dataset.slot) {
        const row = button.closest('[data-row]')
        row.querySelector('input').value = button.dataset.slot
        chosen.set(+row.dataset.row, button.dataset.slot)
        update()
      }
    }
    formEl.addEventListener('input', (ev) => {
      const row = ev.target.closest('[data-row]')
      if (row) chosen.set(+row.dataset.row, ev.target.value)
      if (
        row ||
        ['teacher', 'duration', 'first', 'weeks', 'travel', 'branch', 'room'].includes(ev.target.name)
      )
        update()
    })
  }
  function build(group) {
    if (!chosen.size) return []
    b.require('teach', old?.id)
    const ctx = calculate()
    check(ctx, 'راجع تاريخ البداية والمدة وعدد الأسابيع من ١ إلى ١٠٤')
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
  const picker = weeklyPicker(g)
  form(
    'إضافة مواعيد أسبوعية',
    picker.fields,
    () => {
      const rows = picker.build(g)
      check(rows.length, 'اختر يومًا واحدًا على الأقل')
      b.commit('teach', rows, 'إضافة مواعيد أسبوعية')
    },
    'إضافة للجدول',
    '<small>' + e(g.name) + ' • ' + g.duration + ' دقيقة • المواعيد الحالية ستظل كما هي.</small>',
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
const groupLabel = (g) => g.name + (g.academicYear ? ' • ' + periodLabel(g) : '')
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
function periodPicker() {
  const add = () =>
    form(
      'سنة دراسية جديدة',
      [['startYear', 'سنة البداية مثل 2026', 'int', +schoolYear() + 1, true]],
      (v) => {
        check(v.startYear >= 1900 && v.startYear <= 2199, 'أدخل سنة البداية من ١٩٠٠ إلى ٢١٩٩')
        const y = String(v.startYear)
        if (!(cfg().schoolYears || []).includes(y))
          b.commit(
            'owner',
            [{ ...cfg(), schoolYears: [...(cfg().schoolYears || []), y] }],
            'إضافة سنة دراسية',
          )
        yearFilter = y
        termFilter = ''
      },
      'فتح السنة',
    )
  return (
    '<section class="period">' +
    head('السنة الدراسية', owner() ? btn('سنة جديدة', add, 'plus', 'link') : '') +
    '<select id="schoolYear" aria-label="السنة الدراسية">' +
    opt([['', 'كل السنوات'], ...schoolYears(), ['none', 'غير مصنّفة']], yearFilter) +
    '</select>' +
    (yearFilter === 'none'
      ? ''
      : tabs(['الكل', 'الترم الأول', 'الترم الثاني'], ['', 'first', 'second'].indexOf(termFilter), (i) => {
          termFilter = ['', 'first', 'second'][i]
          refresh()
        })) +
    '<small>اضغط مطوّلًا على مجموعة للتحديد' +
    (owner() ? ' أو النقل أو النسخ لسنة جديدة' : '') +
    '</small></section>'
  )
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
      rows.length +
      ' مجموعة • ' +
      (copy
        ? 'هننسخ الاسم والتسعير والإعدادات فقط، بدون طلاب أو حصص أو مدفوعات.'
        : 'ستتغير السنة والترم مع الاحتفاظ بالطلاب وكل السجلات.') +
      '</p>',
  )
}

function groupForm(old = {}) {
  const picker = !old.id && can('teach') ? weeklyPicker() : null
  form(
    old.id ? 'تعديل المجموعة' : 'مجموعة جديدة',
    [
      ['name', 'اسم المجموعة', 'text', old.name, true],
      ...periodFields(old),
      ['subject', 'المادة', 'text', old.subject],
      ['grade', 'المرحلة والصف', 'text', old.grade],
      ['plan', 'التسعير', plans, old.plan || 'شهري'],
      ['price', 'السعر • ' + cfg().currency, 'cash', decimal(old.price || 0)],
      ['duration', 'مدة الحصة بالدقائق', 'int', old.duration || 60, true],
      ...(picker?.fields || []),
      ['count', 'عدد حصص الباقة', 'int', old.count || 8, true],
      ['capacity', 'السعة • ١ للدرس الفردي', 'int', old.capacity || 30, true],
      ['branch', 'الفرع', 'text', old.branch || b.user.branch || 'الرئيسي'],
      ['room', 'القاعة', 'text', old.room],
      ['teacher', 'المدرس', 'text', old.teacher || cfg().name],
      ['travel', 'مدة الانتقال بالدقائق', 'int', old.travel || 0],
      [
        'retainOnCancel',
        'عند إلغاء حصة بدأت، أبقِ ما خُصم بالفعل بدل إعادته للطالب • باستثناء التعويض',
        'check',
        old.retainOnCancel,
      ],
      ['prorate', 'حساب نسبي لأول شهر', 'check', old.prorate],
      ...statuses
        .slice(1)
        .map((x, i) => ['b' + i, 'احتساب • ' + x, 'check', (old.bill || [1, 2]).includes(i + 1)]),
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
}
const lessons = () => {
  const ids = new Set(groups().map((g) => g.id))
  return all('lesson')
    .filter((l) => ids.has(l.g) && !l.cancel && (!self() || members(l.g, l.date).length))
    .sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time))
}
const lessonTile = (l) =>
  recordTile(
    l,
    gname(l.g),
    [
      l.date === day() ? '' : weekNames()[weekday(l.date)] + ' ' + l.date,
      hourLabel(l.time),
      l.kind,
      l.topic,
      l.room && 'قاعة ' + l.room,
    ]
      .filter(Boolean)
      .join(' • '),
    () => openLesson(l),
    'clock-3',
    badge(l.closed ? 'انتهت' : l.started ? 'جارية' : 'موعد'),
  )
function dashboard() {
  if (owner()) {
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
  }
  let ls = lessons(),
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
    ].sort((x, y) => x.time.localeCompare(y.time))
  let html =
    '<small>' +
    e(
      new Intl.DateTimeFormat(english() ? 'en-GB' : 'ar-EG', {
        timeZone: cfg().tz,
        weekday: 'long',
        day: 'numeric',
        month: 'long',
      }).format(new Date()),
    ) +
    '</small><h2>أهلًا، ' +
    e(owner() ? cfg().name : b.user.name) +
    '</h2>'
  if (next)
    html +=
      '<section class="hero"><div class="row">' +
      badge(next.started ? 'الحصة الجارية' : 'الحصة القادمة') +
      '<small>' +
      e(next.date === day() ? 'اليوم' : next.date) +
      '</small></div><h1>' +
      e(gname(next.g)) +
      '</h1><div class="row">' +
      ic('clock-3') +
      e(hourLabel(next.time) + ' • ' + next.duration + ' دقيقة' + (next.room ? ' • قاعة ' + next.room : '')) +
      '</div>' +
      btn(
        can('attend') ? (next.started ? 'كمّل الحصة' : 'ابدأ الحصة') : 'تفاصيل الحصة',
        () => openLesson(next),
        'circle-play',
      ) +
      '</section>'
  else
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
    html +=
      '<div class="grid three">' +
      (can('roster') ? btn('طالب جديد', () => studentForm(), 'user-plus', '') : '') +
      (can('pay') ? btn('تحصيل', () => payment(), 'receipt', '') : '') +
      btn('الجدول', () => go(calendar), 'calendar-days', '') +
      '</div>'
  html +=
    head(
      'جدول اليوم',
      btn('التقويم', () => go(calendar), 'chevron-left', 'link'),
    ) +
    '<section>' +
    (agenda.length
      ? '<div class="todaySummary">' +
        (english() ? 'Lessons' : 'الحصص') +
        ' ' +
        daily.length +
        ' • ' +
        (english() ? 'Exams' : 'الامتحانات') +
        ' ' +
        examsToday.length +
        ' • ' +
        (english() ? 'Completed' : 'حصص انتهت') +
        ' ' +
        daily.filter((l) => l.closed).length +
        '</div>' +
        agenda.map((x) => x.html).join('')
      : empty('لا توجد مواعيد اليوم')) +
    '</section>'
  if (can('finance')) {
    let a = reportRows({ from: day(), to: day() })
    html += grid(
      ...[
        ['تحصيل اليوم', 'cash'],
        ['مصروفات', 'expense'],
      ].map(([title, k]) => {
        let rows = a.filter((r) => (k === 'cash' ? r.cash > 0 && !r.internal : r.expense))
        return stat(title, fmt(sum(rows, k)), () => go(entries, rows, title))
      }),
    )
  }
  if (!self()) html += tile('مهام المتابعة', 'الغياب والتأخير والواجبات', () => go(follow), 'list-checks')
  if (can('finance'))
    html += tile(
      'اشتراكات قاربت على الانتهاء',
      'خلال ٧ أيام أو بقيت حصة واحدة',
      () => go(subList),
      'bell',
      '',
      'gold',
    )
  if (self()) html += students().map(studentTile).join('')
  if (owner() && (!cfg().backupAttempt || addDays(cfg().backupAttempt, cfg().remind || 7) <= day()))
    html += tile('تذكير بالنسخ الاحتياطي', 'احفظ نسخة مشفّرة في مكان آمن', backup, 'database')
  if (can('finance')) html += recurring()
  if (space === 'demo' && owner())
    html += btn('الخروج من التجربة', () => boot('main'), 'arrow-right', 'soft full')
  return html
}
const gradeOf = (g) => g.grade?.trim() || 'بدون صف'
function gradeNames() {
  return [...new Set([...(owner() ? all('schoolgrade').map((x) => x.name) : []), ...groups().map(gradeOf)])]
}
function groupList() {
  const visible = groups().filter(matchesPeriod)
  const upcoming = new Map()
  for (const lesson of lessons())
    if (!lesson.closed && lesson.date >= day() && !upcoming.has(lesson.g)) upcoming.set(lesson.g, lesson)
  const gradeHeader = (grade) => {
    const row = owner() && all('schoolgrade').find((x) => x.name === grade)
    return (
      '<div ' +
      (row ? pickAttr(row) : '') +
      '>' +
      head(
        grade,
        can('roster')
          ? btn('مجموعة', () => groupForm({ grade: grade === 'بدون صف' ? '' : grade }), 'plus', 'link')
          : '',
      ) +
      '</div>'
    )
  }
  const grades = gradeNames().filter(
    (n) => (!yearFilter && !termFilter) || visible.some((g) => gradeOf(g) === n),
  )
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
  return (
    periodPicker() +
    wrap(
      owner() ? btn('صف جديد', add, 'plus', 'primary') : '',
      can('roster') ? btn('مجموعة جديدة', () => groupForm(), 'users') : '',
      can('teach') ? btn('لائحة الشرف', () => go(honors), 'trophy') : '',
    ) +
    (!visible.length ? empty('لا توجد مجموعات هنا بعد') : '') +
    grades
      .map(
        (grade) =>
          gradeHeader(grade) +
          visible
            .filter((g) => gradeOf(g) === grade)
            .map((g) => {
              const next = upcoming.get(g.id)
              return (
                '<section class="groupcard" ' +
                pickAttr(g) +
                '>' +
                tile(
                  g.name,
                  [
                    periodLabel(g),
                    g.subject,
                    members(g.id).length + ' طالب',
                    can('finance') ? g.plan + ' ' + fmt(g.price) : '',
                  ]
                    .filter(Boolean)
                    .join(' • '),
                  () => go(groupPage, g.id),
                  'users',
                ) +
                (next ? '<small>' + e(next.date + '  •  ' + next.time) + '</small>' : '') +
                (can('attend')
                  ? wrap(
                      btn('حصة جديدة', () => start(g.id), 'circle-play', 'primary'),
                      can('finance') ? btn('دفع الشهر', () => go(dues, g.id), 'wallet') : '',
                    )
                  : '') +
                '</section>'
              )
            })
            .join(''),
      )
      .join('')
  )
}
function groupPage(id) {
  b.require('read', id)
  let g = get('group', id),
    a = members(id)
  if (g.archived) return empty('المجموعة في السلة')
  return (
    '<h2>' +
    e(g.name) +
    '</h2><small>' +
    e(
      [
        periodLabel(g),
        g.subject,
        g.grade,
        g.teacher,
        g.branch,
        g.room,
        g.duration + ' د',
        can('finance') ? g.plan + ' ' + fmt(g.price) : '',
      ]
        .filter(Boolean)
        .join(' • '),
    ) +
    '</small>' +
    (can('attend') ? primary('ابدأ الحصة', () => start(id), 'circle-play') : '') +
    (can('finance') ? btn('دفع الشهر', () => go(dues, id), 'wallet', 'soft full') : '') +
    wrap(
      can('roster')
        ? btn('طالب جديد', () => studentForm(id), 'user-plus') + btn('تعديل', () => groupForm(g), 'pencil')
        : '',
      can('teach')
        ? btn('مواعيد أسبوعية', () => addWeekly(g), 'calendar-days') +
            btn('موعد', () => schedule(id), 'calendar-days') +
            btn('المنهج', () => go(curriculum, id), 'library-big') +
            btn('واجب', () => go(homework, id), 'notebook-pen')
        : '',
      can('grade') ? btn('امتحان', () => go(exams, id), 'timer') : '',
      can('report') ? btn('تقارير', () => go(batch, id), 'file-text') : '',
    ) +
    head(
      'الحصص',
      btn('التقويم', () => go(calendar, day(), 'شهر', id), '', 'link'),
    ) +
    lessons()
      .filter((x) => x.g === id && x.date >= day())
      .slice(0, 4)
      .map(lessonTile)
      .join('') +
    head('الطلاب') +
    searchList(
      a,
      (s) => '<div class="row"><div class="grow">' + studentTile(s) + '</div>' + quickWhats(s, id) + '</div>',
    )
  )
}
const studentTile = (s) =>
  recordTile(s, s.name, s.code + ' • ' + (s.grade || 'طالب'), () => go(profile, s.id), 'user-round')
let searchData
function searchList(arr, fn = studentTile, extra = false) {
  searchData = { arr, fn, extra }
  return (
    '<label class="search">' +
    ic('search') +
    '<input id="q" type="search" aria-label="البحث" placeholder="الاسم أو الكود أو الهاتف"></label><div id="results"></div>'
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
        .join('') || (!other ? empty('لا توجد نتائج') : '')) +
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
  const label = group
    ? gname(group)
    : [year === 'none' ? 'غير مصنّفة' : year ? yearLabel(year) : '', termNames[term]]
        .filter(Boolean)
        .join(' • ')
  const filter = globalSearch
    ? ''
    : head('الطلاب • ' + people.length, btn('تصفية الطلاب', filterStudents, 'search')) +
      (scoped
        ? head(
            e(label),
            btn(
              'مسح التصفية',
              () => {
                rosterScope = {}
                refresh()
              },
              'x',
              'link',
            ),
          )
        : '')
  const target = group || (scoped ? list[0]?.id : undefined)
  const row = (s) =>
    recordTile(
      s,
      s.name,
      [s.code, ...(memberships.get(s.id) || [])].join(' • '),
      () => go(profile, s.id),
      'user-round',
    )
  return (
    filter +
    (can('roster')
      ? primary('إضافة طالب', () => studentForm(target), 'user-plus') +
        wrap(
          btn('استيراد', () => importFile(target), 'upload'),
          can('export')
            ? btn('تصدير', () => exportStudents(b.search($('#q').value, people)), 'download')
            : '',
        )
      : '') +
    searchList(people, row, scoped ? list : true)
  )
}
function studentForm(g, old) {
  if (!old && !groups().length) return groupForm()
  const s = old || {}
  form(
    old ? 'بيانات الطالب' : 'طالب جديد',
    [
      ['name', 'اسم الطالب', 'text', s.name, true],
      !old && ['g', 'المجموعة', options(groups()), g || groups().find(matchesPeriod)?.id, true],
      ['phone', 'هاتف ولي الأمر', 'tel', s.phone],
      ['studentPhone', 'هاتف الطالب', 'tel', s.studentPhone],
      ['photo', 'صورة الطالب من الملفات • اختياري', 'file'],
      s.photo && ['clearPortrait', 'إزالة الصورة من الملف والكارنيه', 'check'],
      old && ['grade', 'الصف', 'text', s.grade],
      old && ['school', 'المدرسة', 'text', s.school],
      old && ['address', 'العنوان', 'text', s.address],
      old && ['family', 'رمز الأسرة', 'text', s.family],
      old && ['note', 'ملاحظات داخلية', 'area', s.note],
    ],
    async (v) => {
      if (v.photo) v.photo = await portrait(v.photo)
      else v.photo = v.clearPortrait ? null : s.photo
      delete v.clearPortrait
      if (old) b.commit('roster', [{ ...old, ...v }], 'تعديل طالب')
      else {
        let { g, ...info } = v,
          id = b.student(v.name, g, { ...info, grade: get('group', g).grade })
        go(profile, id)
      }
    },
  )
}
function profile(id, k = 0) {
  const s = get('student', id),
    ms = personal('member', id),
    gs = ms.filter((m) => active(m, day())),
    finance = can('finance'),
    balance = finance ? totals(personal('entry', id)) : null
  let names = ['نظرة عامة', 'الحضور', 'الواجبات', 'الامتحانات', 'الأداء']
  if (finance) names.push('الحساب')
  if (!self()) names.push('المذكرات', 'التعويضات', 'الملاحظات', 'التغييرات')
  let body = '',
    title = names[k]
  if (!k)
    body =
      '<section class="pupil">' +
      (s.photo ? '<img alt="صورة الطالب" class="portrait" src="' + e(s.photo) + '">' : '') +
      '<h3>' +
      e([s.grade, s.school].filter(Boolean).join(' • ')) +
      '</h3>' +
      (!self() && can('roster')
        ? '<bdi>' +
          e(
            [s.phone && 'ولي الأمر ' + s.phone, s.studentPhone && 'الطالب ' + s.studentPhone]
              .filter(Boolean)
              .join(' • '),
          ) +
          '</bdi><p>' +
          e(s.address) +
          '</p>' +
          wrap(
            btn('تعديل', () => studentForm(null, s), 'pencil'),
            btn('ولي أمر', () => guardian(s), 'user-plus'),
            btn('نقل أو إيقاف', () => transfer(s, gs)),
            btn('كارنيه', () => cards([s]), 'id-card'),
            owner() ? btn('أرشفة', () => archiveOne(s)) : ' ',
          )
        : '') +
      (!self() && can('roster')
        ? (s.parents || [])
            .map((p, i) => tile(p.name, p.relation + ' • ' + p.phone, () => guardian(s, i), 'user-round'))
            .join('')
        : '') +
      ms
        .map((m) => tile(gname(m.g), m.start + ' • ' + (m.end || 'مستمر'), () => go(groupPage, m.g), 'users'))
        .join('') +
      '</section>' +
      wrap(
        can('report')
          ? btn('تقرير', () => reportStudent(id), 'file-text') +
              btn('رسالة', () => message(s), 'message-circle')
          : '',
        can('pay') ? btn('تحصيل', () => payment(id, gs[0]?.g), 'wallet') : '',
        finance
          ? btn('اشتراك', () => subscribe(id, gs), 'plus') + btn('السعر والخصم', () => discount(s))
          : '',
      ) +
      (finance
        ? '<section>المستحق المتبقي • ' +
          fmt(balance.debt) +
          '<br>المحفظة • ' +
          fmt(balance.wallet) +
          '</section>'
        : '') +
      (finance ? personal('sub', id).map(subTile).join('') : '')
  if (title === 'الحضور')
    body = table(
      ['التاريخ', 'الحالة', 'تأخير'],
      personal('attendance', id)
        .filter((a) => !get('lesson', a.l)?.cancel)
        .map((a) => [a.date, statuses[a.state], a.late]),
    )
  if (title === 'الحساب') body = entries(personal('entry', id), 'كشف الطالب')
  if (title === 'الملاحظات')
    body =
      '<section>' +
      e(s.note) +
      '</section>' +
      personal('note', id)
        .map(
          (n) =>
            '<section>' +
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
        .join('') +
      primary('ملاحظة', () => note(id))
  if (title === 'التغييرات')
    body = table(
      ['الحدث', 'التاريخ'],
      all('log')
        .filter((x) => x.refs.some((r) => r.includes(id)))
        .map((r) => [r.label, r.at.slice(0, 10)]),
    )
  if (title === 'التعويضات') body = passes(id)
  if (title === 'المذكرات')
    body = table(
      ['الصنف', 'الحالة'],
      personal('order', id).map((r) => [get('product', r.product).name, r.status]),
    )
  if (['الواجبات', 'الامتحانات', 'الأداء'].includes(title)) body = academic(id, title)
  return (
    '<h2>' +
    e(s.name) +
    '</h2>' +
    badge('كود ' + s.code) +
    tabs(names, k, (i) => replace(profile, id, i)) +
    (!k ? scoreHistory(id) : '') +
    body
  )
}
function subscribe(s, ms) {
  form(
    'اشتراك جديد',
    [
      ['g', 'المجموعة', ms.map((m) => [m.g, gname(m.g)]), null, true],
      ['start', 'البداية', 'date', day(), true],
      ['end', 'النهاية', 'date', addDays(day(), 30), true],
      ['due', 'الاستحقاق', 'date', day()],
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
              () => b.subscribe(s, v.g, v.start, v.end, v),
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
          ' • ' +
          fmt(quote(g, get('student', s), v.start)) +
          ' • ' +
          v.start +
          ' — ' +
          v.end,
        () => b.subscribe(s, v.g, v.start, v.end, v),
      )
    },
    'مراجعة',
  )
}
function subTile(x) {
  return tile(
    sname(x.s),
    gname(x.g) + (x.transferredTo ? ' • تم نقل الحصص في ' + x.transferredOn : ' • حتى ' + x.end),
    () =>
      form(
        'تجميد الاشتراك',
        [['freeze', 'مجمّد حتى • امسح للتفعيل', 'date', x.freeze]],
        (v) => b.commit('finance', [{ ...x, ...v }], 'تجميد'),
        'حفظ',
        !x.transferredTo && !get('log', 'renew-' + x.id) && !get('log', 'family-' + x.familyId)
          ? wrap(
              btn(
                'تجديد بنفس الشروط',
                () =>
                  confirmDo(
                    'تجديد',
                    addDays(x.end, 1) +
                      ' • ' +
                      (x.familyId
                        ? 'كل الأسرة ' +
                          fmt(
                            sum(
                              all('sub').filter((t) => t.familyId === x.familyId),
                              'share',
                            ),
                          )
                        : fmt(quote(x.plan, get('student', x.s), addDays(x.end, 1)))),
                    () => b.renew(x.id),
                  ),
                'refresh-cw',
              ),
              owner() && x.auto
                ? btn('إلغاء التلقائي', () => {
                    b.commit('owner', [{ ...x, auto: false }], 'تعطيل تجديد')
                    refresh()
                  })
                : '',
            )
          : ' ',
      ),
    'calendar-clock',
    badge(x.plan.plan === 'باقة' ? b.remaining(x) + ' حصة' : x.plan.plan),
  )
}
function subList() {
  return (
    all('sub')
      .filter(
        (x) =>
          can('finance', x.g) &&
          !x.transferredTo &&
          !get('log', 'renew-' + x.id) &&
          !get('log', 'family-' + x.familyId) &&
          x.end >= day() &&
          (x.end <= addDays(day(), 7) || (x.plan.plan === 'باقة' && b.remaining(x) <= 1)),
      )
      .map(subTile)
      .join('') || empty('لا اشتراكات قريبة الانتهاء')
  )
}
function start(g) {
  const begin = (id) => {
    let open = lessons().find((l) => l.g === id && l.started && !l.closed)
    if (open) return go(session, open.id)
    let proposed = lessons().find((l) => l.g === id && l.date === day() && !l.closed)
    if (proposed) {
      b.commit('attend', [{ ...proposed, started: Date.now() }], 'بدء حصة')
      return go(session, proposed.id)
    }
    let l = b.schedule(b.lesson(id, day(), now(), { started: Date.now() }))
    b.commit('attend', [l], 'بدء حصة')
    go(session, l.id)
  }
  if (g) begin(g)
  else form('بدء حصة', [['g', 'المجموعة', options(groups()), null, true]], (v) => begin(v.g), 'بدء')
}
function openLesson(l) {
  if (self() || !can('attend'))
    return go(
      () =>
        '<h2>' +
        e(gname(l.g)) +
        '</h2><section>' +
        e([l.date, l.time, l.topic, l.branch, l.room].join(' • ')) +
        '</section>',
    )
  if (!l.started && l.date === day()) {
    b.commit('attend', [{ ...l, started: Date.now() }], 'بدء حصة')
    return go(session, l.id)
  }
  if (!l.started)
    return confirmDo(
      'بدء الحصة',
      gname(l.g) + ' • ' + l.date + ' ' + l.time,
      () => {
        b.commit('attend', [{ ...l, started: Date.now() }], 'بدء حصة')
        go(session, l.id)
      },
      'ابدأ الحصة',
    )
  go(session, l.id)
}
let undoBatch,
  filter = -1
const att = (l, s) => get('attendance', l + '_' + s)
function roster(l) {
  let ids = new Set([
    ...members(l.g, l.date).map((x) => x.id),
    ...all('attendance', 'l', l.id).map((a) => a.s),
    ...all('pass')
      .filter((p) => p.booked === l.id)
      .map((p) => p.s),
  ])
  return [...ids].map((id) => get('student', id)).filter(Boolean)
}
function mark(l, s, state, out = false, extra = {}) {
  let q = $('#q')?.value,
    y = scrollY
  b.mark(l, [{ s, state, out, makeup: all('pass', 's', s).find((x) => x.booked === l)?.id, ...extra }])
  if (dlg.open) dlg.close()
  render(y, q, searchData?.limit)
}
function session(id, mode = -1) {
  let l = get('lesson', id)
  b.require('attend', l.g)
  let a = roster(l),
    state = (s) => att(id, s.id)?.state || 0,
    un = a.filter((s) => !state(s)),
    here = a.filter((s) => attending(state(s)))
  let html =
    '<h2>' + e(gname(l.g)) + '</h2><small>' + e(l.date + ' • ' + l.time) + ' <bdi id="timer"></bdi></small>'
  if (!l.closed)
    timer = setInterval(() => {
      let t = $('#timer')
      if (t) t.textContent = Math.floor((Date.now() - l.started) / 60000) + ' دقيقة'
    }, 1000)
  const filters = ['الكل', ...statuses].map((name, k) => [
    k - 1,
    name + ' • ' + (k ? a.filter((s) => state(s) === k - 1).length : a.length),
  ])
  html =
    '<div class="rosterHead">' +
    html +
    '<div class="row"><div class="grow"><strong>' +
    here.length +
    ' حاضر من ' +
    a.length +
    '</strong><div class="track"><i style="width:' +
    Math.round((here.length * 100) / (a.length || 1)) +
    '%"></i></div></div>' +
    '<select aria-label="فلترة الحضور" id="rosterFilter">' +
    opt(filters, mode) +
    '</select></div></div>'
  if (l.closed)
    return (
      html +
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
  html +=
    '<div class="classbar">' +
    btn('إنهاء الحصة', () => go(review, id), '', 'primary') +
    btn(
      'حضور الباقي (' + un.length + ')',
      () => {
        check(un.length, 'تم تسجيل الجميع')
        confirmDo('حضور جماعي', 'تسجيل ' + un.length + ' طالبًا دون تعديل الحالات الأخرى', () => {
          b.mark(
            id,
            un.map((s) => ({
              s: s.id,
              state: 1,
              makeup: all('pass', 's', s.id).find((p) => p.booked === id)?.id,
            })),
          )
          undoBatch = { id, items: un.map((s) => att(id, s.id)) }
        })
      },
      'check',
    ) +
    btn(
      'أدوات',
      () => {
        let box = $('#tools')
        box.hidden = !box.hidden
      },
      '',
      'soft',
    ) +
    '</div>' +
    wrap(
      undoBatch?.id === id
        ? btn(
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
          )
        : '',
    ) +
    '<div id="tools" hidden>' +
    wrap(
      btn(
        'تحديد طلاب',
        () =>
          form(
            'تسجيل محدد',
            [
              ['state', 'الحالة', statuses.slice(1).map((x, i) => [i + 1, x])],
              ...un.map((s, i) => ['s' + i, s.name + ' • ' + s.code, 'check']),
            ],
            (v) => {
              let picked = un.filter((s, i) => v['s' + i])
              check(picked.length, 'اختر طالبًا لم يُسجّل بعد')
              confirmDo(
                'تأكيد ' + statuses[+v.state],
                picked.length + ' • ' + picked.map((s) => s.name).join('، '),
                () => {
                  b.mark(
                    id,
                    picked.map((s) => ({
                      s: s.id,
                      state: +v.state,
                      makeup: all('pass', 's', s.id).find((p) => p.booked === id)?.id,
                    })),
                  )
                  undoBatch = { id, items: picked.map((s) => att(id, s.id)) }
                },
              )
            },
            'معاينة',
          ),
        'users',
      ),
      btn('المقاعد', () => go(seats, id), 'layout-grid'),
      btn('اختيار عشوائي', () => pick(l, here), 'star'),
      btn('طالب زائر', () => visitor(l), 'user-plus'),
      can('teach') ? btn('الدرس والواجب', () => go(homework, l.g, id), 'notebook-pen') : '',
      can('finance') ? btn('مصروف', () => expense(l), 'banknote') : '',
    ) +
    '</div>'
  return (
    html +
    searchList(
      a.filter((x) => mode < 0 || state(x) === mode),
      (s) => {
        let r = att(id, s.id),
          i = state(s)
        return rollCard(l, s, r, i)
      },
    )
  )
}
function studentActions(l, s, r) {
  form(
    s.name,
    [['state', 'الحالة', statuses.map((x, i) => [i, x]), r?.state || 0]],
    (v) => mark(l.id, s.id, +v.state),
    'حفظ',
    wrap(
      attending(r?.state) ? btn('انصراف', () => mark(l.id, s.id, r.state, true), 'clock-3') : '',
      btn('ملاحظة', () => note(s.id, l.id)),
      can('pay') ? btn('تحصيل', () => payment(s.id, l.g, l.id), 'receipt') : '',
      can('finance') ? btn('تسليم مذكرة', () => order(s.id, l.id)) : '',
      r?.state >= 3 ? btn('منح تعويض', () => givePass(l, s.id)) : '',
      btn('مشاركة +١', () => {
        b.commit(
          'attend',
          [{ t: 'participation', id: uid(), g: l.g, l: l.id, s: s.id, date: l.date }],
          'مشاركة',
        )
        refresh()
      }),
    ),
  )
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
  form(
    'مراجعة طالب من خارج المجموعة',
    [['s', 'الطالب', options(students().filter((s) => !roster(l).some((x) => x.id === s.id))), null, true]],
    (v) =>
      confirmDo(
        'تجربة مجانية',
        sname(v.s) + ' • لن يتغير تسجيل المجموعة',
        () => mark(l.id, v.s, 1, false, { trial: true }),
        'تأكيد الحضور',
      ),
    'مراجعة',
  )
}
function summary(l, a) {
  let rows = all('entry', 'l', l.id),
    t = totals(rows)
  return (
    table(
      ['الطالب', 'الحالة', 'الدخول', 'الخروج'],
      a.map((s) => {
        let r = att(l.id, s.id),
          time = (v) =>
            v
              ? new Date(v).toLocaleTimeString(english() ? 'en-GB' : 'ar-EG', {
                  timeZone: l.tz,
                  hour: '2-digit',
                  minute: '2-digit',
                })
              : '—'
        return [s.name, statuses[r?.state || 0], time(r?.enter), time(r?.exit)]
      }),
    ) +
    (can('finance')
      ? head('حساب الحصة') +
        table(
          ['رسوم', 'مقبوض', 'مصروفات', 'تسويات حضور'],
          [
            [
              fmt(t.fee),
              fmt(
                sum(
                  rows.filter((r) => r.cash > 0),
                  'cash',
                ),
              ),
              fmt(t.expense),
              fmt(
                sum(
                  rows.filter((r) => r.label === 'تسوية حضور'),
                  'fee',
                ),
              ),
            ],
          ],
        ) +
        btn('الحركات والتسويات', () => go(entries, rows, 'الحصة'), 'receipt', 'soft full')
      : '') +
    btn('المتابعة', () => go(follow, l.g), 'list-checks', 'soft full')
  )
}
function review(id) {
  let l = get('lesson', id),
    a = roster(l),
    un = a.filter((s) => !att(id, s.id)?.state)
  return (
    '<h2>مراجعة الحصة</h2>' +
    head('لم يسجّل • ' + un.length) +
    summary(l, a) +
    primary(
      'تأكيد الإغلاق',
      () => {
        let x = get('lesson', id)
        if (!x.closed) b.commit('attend', [{ ...x, closed: true, ended: Date.now() }], 'إغلاق')
        back()
      },
      'check',
    )
  )
}
const methods = ['نقد', 'InstaPay', 'تحويل بنكي', 'محفظة إلكترونية']
function payment(id, g, l) {
  let ss = students()
  check(ss.length, 'أضف طالبًا أولًا')
  form(
    'تسجيل دفعة',
    [
      [
        'type',
        'نوع الحركة',
        ['سداد', 'إيداع', 'محفظة', ...(can('refund') ? ['رد سداد', 'استرداد محفظة', 'إعفاء'] : [])],
      ],
      ['s', 'الطالب', options(ss), id, true],
      ['g', 'المجموعة', [['', 'عام'], ...options(groups())], g],
      ['value', 'المبلغ', 'cash', '', true],
      ['split', 'توزيع على أكثر من طالب', 'check'],
      can('finance') && ['allocate', 'تحديد بنود السداد أو نسخة آجلة', 'check'],
      ['method', 'وسيلة الدفع', methods],
      ['ref', 'المرجع • تسجيل يدوي', 'text'],
      ['box', 'الخزنة', 'text', b.user.box || 'الرئيسية'],
    ],
    (v) => {
      const preview = (items) => {
        let key = uid()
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
          () => {
            let result = b.payment(items, v.method, v.ref, key)
            if (result) go(receipt, result)
          },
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
      let item = { s: v.s, g: v.g, value: v.value, type: v.type, l, box: v.box }
      if (v.allocate) {
        check(!v.split && ['سداد', 'محفظة'].includes(v.type), 'حدّد طالبًا واحدًا واختر سداد أو محفظة')
        const charges = b.openCharges(v.s)
        check(charges.length, 'لا توجد رسوم مفتوحة على الطالب')
        return form(
          'توزيع الدفعة على البنود',
          charges.map((r, i) => [
            'c' + i,
            [r.date, gname(r.g), r.label, 'متبقي ' + fmt(r.left)].join(' • '),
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
          '<p>يتم تسديد النسخة الآجلة بالكامل. السداد العام غير المخصّص يُوزّع على أقدم رسوم الدراسة عند عرض هذه القائمة.</p>',
        )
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
      if (!v.split && can('finance') && ['سداد', 'محفظة'].includes(v.type)) {
        const copies = b.openCharges(v.s).filter((x) => x.item)
        if (copies.length)
          return form(
            'على الطالب مذكرات آجلة',
            [],
            () => preview([item]),
            'متابعة كسداد عام',
            '<p>لو الدفعة لمذكرة اختار النسخة لتحديث حالتها. السداد العام لا يغيّر حالة الطلب.</p>' +
              copies
                .map((x) =>
                  tile(
                    x.label,
                    fmt(x.left),
                    () => {
                      check(v.value >= x.left, 'سدد ثمن النسخة بالكامل أو اختر تحديد البنود')
                      const result = [{ ...item, appliedTo: x.id, g: x.g, value: x.left }]
                      if (v.value > x.left) result.push({ ...item, value: v.value - x.left })
                      preview(result)
                    },
                    'book-open',
                  ),
                )
                .join(''),
          )
      }
      if (!v.split) return preview([item])
      check(v.type === 'سداد', 'التوزيع للسداد فقط')
      let first = get('student', v.s),
        list = [
          first,
          ...ss.filter(
            (s) =>
              s.id !== v.s &&
              ((first.phone && s.phone === first.phone) || (first.family && s.family === first.family)),
          ),
        ]
      if (list.length < 2) list = ss
      form(
        'توزيع ' + fmt(v.value),
        list.map((s, i) => ['s' + i, s.name + ' • ' + s.code, 'cash']),
        (values) => {
          let a = list.map((s, i) => ({ ...item, s: s.id, value: values['s' + i] })).filter((r) => r.value)
          check(sum(a, 'value') === v.value, 'التوزيع لا يساوي الدفعة')
          preview(a)
        },
        'معاينة',
      )
    },
    'معاينة',
    '<small>سجل يدوي، تأكد من وصول الدفعة بنفسك.</small>',
  )
}
function paper(title, html, extra = '') {
  return (
    wrap(
      btn(
        'طباعة أو حفظ PDF',
        () => {
          b.commit('read', [], 'طباعة ' + title)
          device ? device.print(title) : window.print()
        },
        'printer',
        'primary',
      ),
      extra,
    ) +
    '<article class="sheet"><div class="row paperhead">' +
    (cfg().logo ? '<img class="photo" src="' + e(cfg().logo) + '">' : '') +
    '<div><h2>' +
    e(cfg().name) +
    '</h2>' +
    teacherDetails() +
    '<h3>' +
    e(title) +
    '</h3></div></div>' +
    html +
    '</article>'
  )
}
function receipt(id) {
  let r = get('receipt', id)
  for (let x of r.items) {
    b.require('pay', x.g, x.s)
    check(b.inScope(x), 'خارج النطاق')
  }
  return paper(
    'إيصال رقم ' + r.number,
    '<p>' +
      e(
        new Date(r.at).toLocaleString(english() ? 'en-GB' : 'ar-EG', { timeZone: cfg().tz }) +
          ' • ' +
          r.method +
          ' ' +
          r.ref,
      ) +
      '</p>' +
      table(
        ['الطالب', 'البند', 'القيمة', 'الباقي'],
        r.items.map((x) => [sname(x.s), x.detail || x.label, fmt(x.cash || x.paid || x.fee), fmt(x.after)]),
      ) +
      '<h3>صافي المقبوض • ' +
      fmt(sum(r.items, 'cash')) +
      '</h3><small>تم التسجيل يدويًا • ' +
      e(r.id.slice(0, 8)) +
      '</small>',
    device?.bluetooth() ? btn('طابعة حرارية', () => thermal(r), 'printer') : '',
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
function entries(a, title) {
  b.require('finance')
  check(
    a.every((r) => b.inScope(r)),
    'خارج النطاق',
  )
  return (
    '<h2>' +
    e(title) +
    '</h2>' +
    (can('export')
      ? btn(
          'كشف Excel',
          () =>
            exportTable('الحركات', [
              ['التاريخ', 'البند', 'الطالب', 'الرسوم', 'سداد', 'نقد', 'محفظة', 'العملة'],
              ...a.map((r) => [
                r.date,
                r.label,
                sname(r.s),
                decimal(r.fee || 0),
                decimal(r.paid || 0),
                decimal(r.cash || 0),
                decimal(r.wallet || 0),
                r.currency,
              ]),
            ]),
          'download',
          'soft full',
        )
      : '') +
    table(
      ['البيان', 'الرسوم', 'سداد', 'نقد', 'رصيد'],
      a.map((r) => [r.date + ' ' + r.label, fmt(r.fee), fmt(r.paid), fmt(r.cash), fmt(r.wallet)]),
    ) +
    a
      .slice()
      .reverse()
      .map((r) =>
        recordTile(
          r,
          r.label,
          sname(r.s) + ' • ' + r.date + ' • ' + (r.box || ''),
          () => (r.receipt ? go(receipt, r.receipt) : entryInfo(r)),
          'receipt',
          badge(fmt(r.cash || r.fee || r.due || 0)),
        ),
      )
      .join('')
  )
}
function accounts(f = {}) {
  if (!can('finance'))
    return can('pay') ? primary('تسجيل دفعة', () => payment(), 'receipt') : empty('غير مصرح')
  let rows = reportRows(f),
    t = totals(rows)
  const receiptIds = new Set(rows.map((x) => x.receipt).filter(Boolean))
  return (
    wrap(
      btn('دفع الشهر', () => go(dues), 'wallet', 'primary'),
      btn('تحصيل', () => payment(), 'plus', 'primary'),
      btn('مصروف', () => expense(), 'arrow-up-right'),
      btn('رسوم', () => charge(), 'receipt'),
      btn('فلترة', () => reportFilter(f), 'search'),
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
    wrap(
      btn('الأقساط', () => go(installments), 'calendar-clock'),
      btn('ملخص الشهر', () => go(monthly, day().slice(0, 7)), 'chart-no-axes-combined'),
      btn('الخزائن', () => go(boxes), 'wallet'),
      btn('الاتفاقات', () => go(agreements), 'school'),
      btn('التوقعات', () => go(forecast), 'chart-no-axes-combined'),
      btn('الكل', () => go(entries, rows, 'دفتر الحركات'), 'list-checks'),
    ) +
    '<small>الربح عند استحقاق الرسوم، بعد التكلفة والمصروفات ونصيب الشركاء. قيمة الباقة عند التفعيل.</small>' +
    head('آخر الإيصالات') +
    all('receipt')
      .filter((r) => receiptIds.has(r.id) && r.items.every((x) => b.inScope(x) && can('pay', x.g, x.s)))
      .slice(-10)
      .reverse()
      .map((r) =>
        recordTile(
          r,
          'إيصال ' + r.number,
          r.method,
          () => go(receipt, r.id),
          'receipt',
          badge(fmt(sum(r.items, 'cash'))),
        ),
      )
      .join('')
  )
}
function calendar(date = day(), mode = 'يوم', g = '') {
  const n = ['يوم', 'أسبوع', 'شهر'],
    start = mode === 'شهر' ? date.slice(0, 8) + '01' : date,
    end = mode === 'شهر' ? date.slice(0, 8) + '31' : addDays(start, mode === 'أسبوع' ? 6 : 0)
  let a = lessons().filter((l) => (!g || l.g === g) && l.date >= start && l.date <= end)
  return (
    '<h2>التقويم</h2>' +
    tabs(n, n.indexOf(mode), (i) => replace(calendar, date, n[i], g)) +
    wrap(
      btn('السابق', () => replace(calendar, addDays(start, mode === 'أسبوع' ? -7 : -1), mode, g)),
      btn(
        date,
        () =>
          form(
            'تاريخ العرض',
            [
              ['date', 'اليوم', 'date', date, true],
              ['g', 'المجموعة', [['', 'الكل'], ...options(groups())], g],
            ],
            (v) => replace(calendar, v.date, mode, v.g),
          ),
        'calendar-days',
      ),
      btn('التالي', () =>
        replace(
          calendar,
          addDays(
            mode === 'شهر'
              ? new Date(Date.UTC(+date.slice(0, 4), +date.slice(5, 7), 0)).toISOString().slice(0, 10)
              : end,
            1,
          ),
          mode,
          g,
        ),
      ),
    ) +
    examDates(start, end, g) +
    (can('teach') ? primary('إضافة موعد', () => schedule(g, null, date)) : '') +
    (a
      .map(
        (l) =>
          head(
            l.date,
            can('teach') && !l.closed ? btn('تعديل أو إلغاء', () => schedule(l.g, l), 'pencil', 'link') : '',
          ) + lessonTile(l),
      )
      .join('') || empty('لا توجد حصص'))
  )
}
function schedule(g, old, d = day()) {
  check(groups().length, 'أنشئ مجموعة أولًا')
  form(
    'جدولة حصة',
    [
      !old && ['g', 'المجموعة', options(groups()), g, true],
      ['kind', 'نوع الموعد', ['درس', 'مراجعة', 'امتحان'], old?.kind],
      ['topic', 'الدرس أو المراجعة', 'text', old?.topic],
      ['date', 'التاريخ', 'date', old?.date || d, true],
      ['time', 'الساعة', 'time', old?.time || now(), true],
      !old && ['n', 'عدد مرات التكرار الأسبوعي', 'int', 1, true],
      old && ['scope', 'النطاق', ['هذه الحصة', 'هذه وما بعدها']],
      old && ['cancel', 'إلغاء أو إجازة', 'check'],
      ['address', 'عنوان زيارة منزلية', 'text', old?.address],
      ['fare', 'تكلفة الانتقال التقديرية', 'cash', decimal(old?.fare || 0)],
    ],
    (v) => {
      const series = old?.series || uid(),
        a = old
          ? v.scope === 'هذه الحصة' || !old.series
            ? [old]
            : lessons().filter((x) => x.series === series && x.date >= old.date)
          : Array(v.n <= 104 ? v.n : 0).fill(null)
      check(a.length && !a.some((x) => x?.closed), 'راجع التكرار والحصص المغلقة')
      let out = []
      for (let [i, x] of a.entries()) {
        if (v.cancel) {
          if (x.started) {
            check(a.length === 1, 'ألغِ الجارية منفردة')
            const recorded = all('attendance', 'l', x.id)
            const charges = recorded.filter((r) => r.fee || r.units)
            const keep = charges.filter((r) => r.policy?.retainOnCancel && !r.makeup)
            return form(
              'تأكيد إلغاء الحصة',
              [['reason', 'سبب الإلغاء', 'text', '', true]],
              ({ reason }) => b.mark(x.id, recorded, true, reason),
              'إلغاء الحصة وتسوية الحقوق',
              '<p>حسب شروط كل اشتراك وقت التسجيل، ستُعكس الخصومات لعدد ' +
                (charges.length - keep.length) +
                ' وستبقى لعدد ' +
                keep.length +
                '. تُعاد حقوق التعويض المستخدمة ولا تُسجَّل دفعة نقدية.</p>',
            )
          }
          out.push(
            { ...x, cancel: true },
            ...all('pass')
              .filter((p) => p.booked === x.id)
              .map((p) => ({ ...p, booked: '' })),
          )
          continue
        }
        check(!x?.started, 'لا يمكن نقل حصة بدأت')
        let date = addDays(v.date, x ? (Date.parse(x.date) - Date.parse(old.date)) / 86400000 : i * 7)
        let l = {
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
        out.push(
          b.schedule(
            l,
            out,
            a.filter(Boolean).map((z) => z.id),
          ),
        )
      }
      b.commit('teach', out, v.cancel ? 'إلغاء' : 'موعد')
    },
  )
}
function visits() {
  return (
    lessons()
      .filter((x) => x.address && !x.closed)
      .map((x) =>
        tile(
          gname(x.g) + ' • ' + x.address,
          x.date +
            ' ' +
            x.time +
            ' • تحرّك قبل ' +
            (x.travel || 0) +
            ' د • صافي تقديري ' +
            fmt(x.terms.price - x.fare),
          () => send('', 'geo:0,0?q=' + encodeURIComponent(x.address)),
          'map-pin',
        ),
      )
      .join('') || empty('أضف عنوان زيارة في موعد المجموعة')
  )
}
function guardian(s, i = -1) {
  const parents = s.parents || [],
    p = parents[i] || {}
  form(
    'ولي أمر',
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
      ['pct', 'خصم ٪ • ١٠٠ للمنحة', 'int', s.pct || 0],
      ['off', 'خصم ثابت', 'cash', decimal(s.off || 0)],
      ['limit', 'حد الدين • فارغ لتعطيله', 'text', s.limit == null ? '' : decimal(s.limit)],
    ],
    (v) => {
      check(v.pct <= 100, 'النسبة بحد أقصى ١٠٠')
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
  const bookings = all('booking').filter((x) => !get('group', x.g)?.archived && can('book', x.g))
  return (
    primary('استفسار جديد', () =>
      form(
        'استفسار',
        [
          ['name', 'الاسم', 'text', '', true],
          ['phone', 'الهاتف', 'tel'],
          ['g', 'المجموعة', options(groups()), null, true],
          ['source', 'عرفنا منين؟'],
          ['follow', 'المتابعة', 'date', day()],
        ],
        (v) => b.commit('book', [{ ...v, t: 'booking', id: uid(), status: 'استفسار' }], 'استفسار'),
      ),
    ) +
    groups()
      .map((g) => {
        const first = bookings
          .filter((x) => x.g === g.id && x.status === 'انتظار')
          .sort((a, b) => a.at.localeCompare(b.at))[0]
        const held = bookings.filter((x) => x.g === g.id && x.status === 'مؤقت' && x.until >= day()).length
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
    bookings
      .map((x) =>
        recordTile(
          x,
          x.name,
          x.status + ' • ' + gname(x.g) + ' • ' + (x.until || x.follow),
          () => booking(x),
          'calendar-clock',
          x.status === 'انتظار' &&
            bookings
              .filter((y) => y.status === 'انتظار' && y.g === x.g)
              .sort((a, b) => a.at.localeCompare(b.at))[0]?.id === x.id
            ? badge('أول الانتظار')
            : '',
        ),
      )
      .join('')
  )
}
function booking(x) {
  const update = (status, v = {}, a = []) =>
    b.commit('book', [{ ...x, ...v, status }, ...a], 'حجز • ' + status)
  if (x.status === 'مؤكد') return go(profile, x.s)
  if (x.status === 'اعتذار')
    return confirmDo('حجز مغلق', x.name + ' • ' + x.at.slice(0, 10), () => {}, 'إغلاق')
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
    '<p>العربون مسترد بالكامل عند الاعتذار، ويُنقل لمحفظة الطالب عند التأكيد.</p>' +
      wrap(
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
          'متبقي ' + (p.max - p.uses.length) + ' • ' + p.until,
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
                    ...eligible.map((x) => [x.id, gname(x.g) + ' ' + x.date + ' ' + x.time]),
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
            check(v.cols * v.rows > 0 && v.rows * v.cols <= 500, 'حتى ٥٠٠ مقعد')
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
      ['branch', 'الفرع'],
      ['subject', 'المادة'],
      ['family', 'الأسرة'],
      ['box', 'الخزنة'],
      ['method', 'الدفع', ['', ...methods]],
    ],
    (v) => go(accounts, v),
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
          ['s', 'الطالب', options(students()), null, true],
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
                a.map((x) => [x.date, fmt(x.amount)]),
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
          x.date + ' • ' + fmt(x.amount),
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
    rows = reportRows({ from, to })
  const t = totals(rows)
  let groupsById = new Map()
  for (let r of rows) {
    const g = r.g || ''
    if (!groupsById.has(g)) groupsById.set(g, [])
    groupsById.get(g).push(r)
  }
  let values = [
    ['صافي النقد', t.cash],
    ['الرسوم', t.fee],
    ['المصروفات والتكلفة والاتفاقات', t.expense + t.cost + t.due],
    ['صافي الربح', t.profit],
  ]
  const max = Math.max(1, ...values.map((x) => Math.abs(x[1])))
  return (
    '<h2>ملخص الشهر</h2>' +
    wrap(
      btn('السابق', () => replace(monthly, addDays(from, -1).slice(0, 7))),
      btn(month, () =>
        form('اختيار الشهر', [['m', 'الشهر', 'month', month, true]], (v) => replace(monthly, v.m)),
      ),
      btn('التالي', () => replace(monthly, addDays(to, 1).slice(0, 7))),
    ) +
    '<section>' +
    values
      .map(
        ([title, amount]) =>
          btn(title + ' • ' + fmt(amount), () => go(entries, rows, title), '', 'link') +
          (hide ? '' : meter((Math.abs(amount) * 100) / max)),
      )
      .join('') +
    '</section>' +
    head('الربح حسب المجموعة') +
    [...groupsById]
      .map(([g, items]) =>
        tile(
          g ? gname(g) : 'غير موزع',
          fmt(totals(items).profit),
          () => go(entries, items, g ? gname(g) : 'غير موزع'),
          'receipt',
        ),
      )
      .join('')
  )
}
function charge() {
  form(
    'رسوم على طالب',
    [
      ['s', 'الطالب', options(students()), null, true],
      commonGroup(),
      ['label', 'البيان', ['امتحان', 'مذكرة', 'حصة', 'قسط', 'رصيد سابق', 'أخرى']],
      ['fee', 'المبلغ', 'cash', '', true],
      ['date', 'الاستحقاق', 'date', day(), true],
    ],
    (v) =>
      confirmDo('اعتماد الرسوم', sname(v.s) + ' • ' + fmt(v.fee), () =>
        b.commit('finance', [{ ...v, t: 'entry', id: uid() }], 'رسوم'),
      ),
  )
}
function expense(l) {
  form(
    'مصروف',
    [
      ['label', 'الفئة', ['طباعة', 'انتقال', 'إيجار', 'رواتب', 'أخرى']],
      ['expense', 'المبلغ', 'cash', '', true],
      !l && commonGroup(),
      ['box', 'الخزنة', 'text', 'الرئيسية'],
      ['ref', 'ملاحظة'],
      ['file', 'مرفق اختياري', 'file'],
      ['repeat', 'ذكّرني كل شهر', 'check'],
    ],
    async (v) => {
      if (l) {
        v.l = l.id
        v.g = l.g
      }
      v.file = await attachment(v.file)
      confirmDo('اعتماد المصروف', v.label + ' • ' + fmt(v.expense), () =>
        b.commit('finance', [{ ...v, t: 'entry', id: uid(), cash: -v.expense }], 'مصروف'),
      )
    },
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
      e([r.date, r.ref, r.box, fmt(r.cash || r.fee || r.due)].join(' • ')) +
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
          ['g', 'المجموعة', options(groups()), null, true],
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
    '<h2>توقعات ٣٠ يومًا</h2><small>بفرض تجديد كل اشتراك وتأكيد الحجوزات المؤقتة بسعر المجموعة.</small>' +
    table(
      ['الاسم', 'الموعد', 'التقدير'],
      a.map(([n, d, v]) => [n, d, fmt(v)]),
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
              ['branch', 'الفرع', 'text', b.user.branch || 'الرئيسي'],
              ['edition', 'الإصدار والدفعة'],
              ['initial', 'الكمية', 'int', 0],
              ['min', 'إعادة الطلب عند', 'int', 3],
              ['cost', 'تكلفة النسخة', 'cash'],
              ['price', 'سعر البيع', 'cash'],
            ],
            (v) => b.commit('finance', [{ ...v, t: 'product', id: uid() }], 'صنف'),
          ),
        'plus',
      ),
      btn('تسليم أو حجز', () => order(), 'package'),
    ) +
    products()
      .map((p) => {
        let n = inventory(b, p.id),
          orders = all('order').filter((o) => o.product === p.id && !o.returned && o.delivered)
        return recordTile(
          p,
          p.name + ' • ' + p.branch,
          p.edition +
            ' • هامش ' +
            fmt(sum(orders, 'price') - orders.length * p.cost) +
            ' • تكلفة المجاني ' +
            fmt(orders.filter((o) => !o.price).length * p.cost),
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
                        .map((x) => ({ ...x, name: x.name + ' • ' + x.branch })),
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
          badge(n + ' نسخة' + (n <= p.min ? ' • اطلب' : '')),
        )
      })
      .join('') +
    tabs(filters, filters.indexOf(status), (i) => replace(stock, filters[i])) +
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
function products() {
  return all('product').filter((p) => !b.user.branch || p.branch === b.user.branch)
}
function order(s, l) {
  check(products().length, 'سجّل صنفًا من المذكرات أولًا')
  form(
    'نسخة مذكرة',
    [
      ['s', 'الطالب', options(students()), s, true],
      [
        'product',
        'الصنف',
        options(products().map((x) => ({ ...x, name: x.name + ' • ' + x.branch + ' ' + fmt(x.price) }))),
      ],
      ['act', 'الإجراء', ['حجز', 'تسليم آجل', 'تسليم ودفع', 'تسليم من المحفظة', 'دفع', 'مجاني']],
    ],
    (v) =>
      confirmDo('مراجعة النسخة', sname(v.s) + ' • ' + v.act, () =>
        fulfill(b, { ...v, id: uid(), l, g: get('lesson', l)?.g }, v.act),
      ),
  )
}
const header = ['الاسم', 'الهاتف', 'الصف', 'الكود']
function exportTable(name, rows, type = 'Excel') {
  b.require('export')
  b.commit('export', [], 'تصدير ' + name)
  if (type === 'Excel')
    saveFile(name + '.xlsx', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet', xlsx(rows))
  else saveFile(name + '.csv', 'text/csv', csv(rows))
}
function exportStudents(people = students()) {
  form(
    'تصدير الكشف',
    [
      ['type', 'الصيغة', ['Excel', 'CSV']],
      ['phone', 'تضمين الهاتف', 'check'],
    ],
    (v) =>
      exportTable(
        'الطلاب',
        [header, ...people.map((s) => [s.name, v.phone ? s.phone : '', s.grade, s.code])],
        v.type,
      ),
  )
}
function importFile(target) {
  form(
    'استيراد طلاب',
    [
      ['g', 'المجموعة', options(groups()), target, true],
      ['file', 'ملف CSV أو XLSX', 'file', '', true],
    ],
    async (v) => {
      check(v.file.size <= 5000000, 'الحد ٥ ميجا')
      let [columns, ...data] = sheet(new Uint8Array(await v.file.arrayBuffer()))
      check(columns && data.length, 'لم يتم العثور على صفوف')
      let cols = columns.map((x, i) => [i, x])
      form(
        'مطابقة الأعمدة',
        ['name', 'phone', 'grade', 'code'].map((k, i) => [
          k,
          header[i],
          i ? [['', 'تجاهل'], ...cols] : cols,
          i,
        ]),
        (map) => {
          const { accepted, errors } = previewImport(data, map, students())
          form(
            'مراجعة الاستيراد',
            [],
            () => {
              check(accepted.length, 'لا توجد صفوف جديدة')
              const g = v.g,
                start = day(),
                held = all('booking', 'g', g).filter((x) => x.status === 'مؤقت' && x.until >= start)
              check(
                get('group', g).capacity >= accepted.length + b.members(g).length + held.length,
                'عدّل السعة قبل الاستيراد',
              )
              let serial = cfg().serial || 0,
                out = []
              for (let row of accepted) {
                let id = uid()
                out.push(
                  { ...row, t: 'student', id, start, code: String(1000 + ++serial), token: uid() },
                  { t: 'member', s: id, g, id: uid(), start },
                )
              }
              b.commit('roster', [...out, { ...cfg(), serial }], 'استيراد')
            },
            'إضافة ' + accepted.length + ' طالب',
            '<p>المرفوض ' +
              errors.length +
              ' • تشابه الاسم أو الهاتف لا يدمج الطلاب</p>' +
              table(
                ['الاسم', 'الهاتف', 'تنبيه'],
                accepted.slice(0, 80).map((x) => [x.name, x.phone, x.similar ? 'تشابه' : '']),
              ) +
              (errors.length
                ? table(['صف', 'الاسم', 'الهاتف', 'المشكلة'], errors.slice(0, 50)) +
                  (can('export') ? btn('تقرير المرفوض', () => exportTable('المرفوض', errors, 'CSV')) : '')
                : ''),
          )
        },
        'معاينة',
      )
    },
    'التالي',
    can('export') ? btn('قالب Excel', () => exportTable('قالب', [header]), 'download') : '',
  )
}
async function attachment(file, image = false) {
  if (!file) return null
  const maxSize = device ? device.attachmentLimit() : 2000000
  check(
    file.size <= maxSize,
    maxSize < 2000000 ? 'ذاكرة محدودة • الحد ١٨٠ كيلوبايت للمرفق' : 'الحد ٢ ميجا للملف',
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
      ['pass', 'كلمة مرور • ٨ أحرف على الأقل', 'password', '', true],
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
      test.all('student').length +
      ' طالب • ' +
      test.all('lesson').length +
      ' حصة • ' +
      test.all('entry').length +
      ' حركة. ستحل النسخة محل البيانات الحالية.',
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
  check(/^\d{4,12}$/.test(digits(pin)), 'اكتب من ٤ إلى ١٢ رقمًا')
  return base64(await derive(digits(pin), new TextEncoder().encode(salt)))
}
const tr = (ar, en) => (english() ? en : ar)
function settingsPage() {
  b.require('owner')
  return (
    '<h2>الإعدادات</h2><div class="menuList">' +
    tile(
      tr('بيانات المدرّس', 'Teacher profile'),
      tr('الاسم والتواصل والشعار والتوقيع والكارنيه', 'Name, contact, logo, signature and card'),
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
    display: [tr('المظهر واللغة', 'Display and language'), 'language fontFace fontScale fontPreview theme'],
    security: [tr('الرمز والبصمة', 'PIN and biometrics'), 'pin bio timeout'],
    ledger: [tr('تفضيلات الدفتر', 'Ledger preferences'), 'currency tz stock visits bookings'],
    backup: [tr('تذكير النسخ', 'Backup reminders'), 'remind'],
    alerts: [tr('الإشعارات', 'Notifications'), 'alerts lead notify'],
  }
  const [title, keys] = sections[section]
  const fields = [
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
        (english() ? 'Present 18 • Absent 2' : 'حاضر ١٨ • غائب ٢') +
        '</div></div>',
      'html',
    ],
    ['theme', 'لون التطبيق', Object.entries(palettes).map(([k, v]) => [k, v[0]]), c.theme || 'daftarino'],
    ['name', 'اسم المدرس', 'text', c.name, true],
    ['specialty', 'المادة والتخصص', 'text', c.specialty],
    ['center', 'اسم السنتر', 'text', c.center],
    ['contact', 'هاتف التواصل المطبوع', 'tel', c.contact],
    ['location', 'العنوان المختصر', 'text', c.location],
    ['logo', 'الشعار من ملف', 'file'],
    c.logo && ['clearLogo', 'حذف الشعار', 'check'],
    ['color', 'لون الكارنيه', 'color', c.color || '#503CE4'],
    [
      'currency',
      'العملة',
      ['EGP', 'SAR', 'AED', 'KWD', 'BHD', 'OMR', 'JOD', 'QAR', 'TND', 'MAD', 'IQD', 'LYD', 'USD'],
      c.currency,
    ],
    [
      'tz',
      'المنطقة الزمنية',
      [
        'Africa/Cairo',
        'Asia/Riyadh',
        'Asia/Dubai',
        'Asia/Kuwait',
        'Asia/Amman',
        'Asia/Baghdad',
        'Africa/Tunis',
        'Africa/Casablanca',
        'UTC',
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
    ...['stock', 'visits', 'bookings'].map((k, i) => [
      k,
      ['إظهار المخزون', 'إظهار الزيارات', 'إظهار الحجوزات'][i],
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
          check(v[key].length <= 60, 'اختصر بيانات الطباعة إلى ٦٠ حرفًا لكل سطر')
        v.sign = (await attachment(v.sign, true)) || c.sign
      } else if (section === 'backup') check(v.remind >= 1, 'حدّد يومًا واحدًا على الأقل')
      b.commit('owner', [{ ...cfg(), ...v }], 'إعدادات • ' + title)
      if (section === 'alerts' || section === 'ledger') updateVisits(!!(v.alerts || v.notify))
    },
    'حفظ',
    section === 'profile'
      ? '<section class="identity">' +
          (c.logo ? '<img class="previewPic" src="' + e(c.logo) + '">' : ic('user-round')) +
          '<strong>' +
          e(c.name) +
          '</strong>' +
          teacherDetails() +
          '</section>' +
          '<small>تظهر هذه البيانات على المطبوعات. اترك البيانات الخاصة فارغة.</small>'
      : section === 'display'
        ? '<div class="swatches">' +
          Object.entries(palettes)
            .map(
              ([k, v]) =>
                '<button type="button" style="background:' +
                v[1] +
                '" aria-label="' +
                e(v[0]) +
                '" data-a="' +
                action(() => {
                  dlg.querySelector('[name=theme]').value = k
                  dlg.querySelector('.fontPreview').style.borderColor = v[1]
                }) +
                '"></button>',
            )
            .join('') +
          '</div>'
        : section === 'security'
          ? '<small>اترك الرمز فارغًا للاحتفاظ بالرمز الحالي.</small>'
          : '',
  )
  if (section !== 'display') return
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
function users() {
  b.require('owner')
  return (
    primary(
      'دعوة مستخدم',
      () => {
        check(cfg().pin, 'عيّن رمز المالك أولًا')
        form(
          'دعوة محلية',
          [
            ['name', 'الاسم', 'text', '', true],
            ['role', 'الدور', Object.keys(rights).slice(1)],
            ['branch', 'الفرع • إلزامي لمدير الفرع'],
            ['g', 'نطاق المجموعة', [['', 'كل المجموعات'], ...options(groups())]],
            ['ids', 'أكواد الأبناء مفصولة بمسافات'],
            ['collect', 'السماح للمساعد بالتحصيل', 'check'],
            ['box', 'الخزنة'],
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
            let invite = String(100000 + (crypto.getRandomValues(new Uint32Array(1))[0] % 900000)),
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
                  invite: await pinHash(invite, salt),
                  expires: Date.now() + 3600000,
                },
              ],
              'دعوة',
            )
            confirmDo('رمز الدعوة • ساعة واحدة', invite + ' • استخدمه على هذا الجهاز من شاشة القفل', () => {})
          },
        )
      },
      'user-plus',
    ) +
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
    all('question')
      .filter((q) => !q.g || can('grade', q.g))
      .map((q) =>
        recordTile(q, q.name, q.lesson + ' • ' + q.level + ' • ' + q.points, () => question(q), 'book-open'),
      )
      .join('')
  )
}
function question(q = {}) {
  form(
    'السؤال',
    [
      ['name', 'نص السؤال والمعادلة', 'area', q.name, true],
      ['type', 'النوع', ['اختيار', 'صح أو خطأ', 'أكمل', 'مقالي'], q.type],
      ['subject', 'المادة', 'text', q.subject],
      ['grade', 'الصف', 'text', q.grade],
      ['chapter', 'الباب', 'text', q.chapter],
      ['lesson', 'الدرس', 'text', q.lesson],
      ['level', 'الصعوبة', ['سهل', 'متوسط', 'صعب'], q.level],
      ['points', 'الدرجة', 'int', q.points || 1, true],
      ['choices', 'البدائل • كل بديل في سطر', 'area', q.options?.join('\n')],
      ['key', 'رقم الاختيار الصحيح أو الإجابة', 'text', q.key, true],
      ['explain', 'التفسير', 'area', q.explain],
      ['mix', 'السماح بخلط الاختيارات', 'check', q.mix],
      ['image', 'صورة من ملف', 'file'],
    ],
    async (v) => {
      v.options =
        v.type === 'اختيار'
          ? v.choices.split('\n').filter(Boolean)
          : v.type === 'صح أو خطأ'
            ? ['صح', 'خطأ']
            : []
      v.key = digits(v.key)
      check(
        v.points > 0 &&
          (v.type !== 'اختيار' || v.options.length >= 2) &&
          (!v.options.length || v.options[+v.key - 1]),
        'راجع الاختيارات والمفتاح والدرجة',
      )
      v.image = (await attachment(v.image, true)) || q.image
      b.commit('grade', [{ ...v, t: 'question', id: q.id || uid() }], 'سؤال')
    },
  )
}
function exams(g) {
  b.require('grade', g)
  return (
    '<h2>الامتحانات</h2>' +
    wrap(
      btn('بنك الأسئلة', () => go(bank), 'book-open'),
      btn('امتحان جديد', () => newExam(g), 'plus', 'primary'),
    ) +
    all('exam')
      .filter((x) => (!g || x.g === g) && can('grade', x.g))
      .map((x) =>
        recordTile(
          x,
          x.name,
          gname(x.g) + ' • ' + x.date,
          () => go(examPage, x.id),
          'file-text',
          badge(x.published ? 'معتمد' : 'خاص'),
        ),
      )
      .join('')
  )
}
function newExam(g) {
  let questions = all('question')
  form(
    'إعداد الامتحان',
    [
      ['g', 'المجموعة', options(groups()), g, true],
      ['name', 'الاسم', 'text', '', true],
      ['date', 'التاريخ', 'date', day(), true],
      ['time', 'الساعة', 'time', '16:00', true],
      ['duration', 'الدقائق', 'int', 60, true],
      ['instructions', 'التعليمات', 'area'],
      ['max', 'الدرجة الكلية عند الإدخال اليدوي', 'int', 20],
      ['count', 'عدد أسئلة عشوائية • صفر للاختيار اليدوي', 'int', 0],
      ['lesson', 'قيد الدرس'],
      ['subject', 'قيد المادة'],
      ['grade', 'قيد الصف'],
      ['level', 'قيد الصعوبة', ['', 'سهل', 'متوسط', 'صعب']],
      ...questions.map((q, i) => ['q' + i, q.name, 'check']),
    ],
    (v) => {
      let qs = v.count
        ? shuffle(
            questions.filter((q) =>
              ['lesson', 'subject', 'level', 'grade'].every((k) => !v[k] || q[k] === v[k]),
            ),
          ).slice(0, v.count)
        : questions.filter((q, i) => v['q' + i])
      check(qs.length >= v.count, 'المتاح ' + qs.length + ' أسئلة فقط')
      check(v.duration && (qs.length || v.max), 'راجع المدة والدرجة')
      let x = { ...v, t: 'exam', id: uid(), models: forms(qs), max: qs.length ? sum(qs, 'points') : v.max }
      confirmDo('تثبيت الامتحان', v.name + ' • ' + qs.length + ' سؤال • ' + x.max + ' درجة', () => {
        b.commit('grade', [x], 'امتحان')
        go(examPage, x.id)
      })
    },
  )
}
function examPage(id, code = 'A') {
  let x = get('exam', id)
  b.require('grade', x.g)
  let q = x.models[code],
    ss = members(x.g, x.date),
    results = all('result').filter((r) => r.exam === id),
    list = rank(results),
    wrong = {}
  for (let r of list)
    r.scores?.forEach((p, i) => {
      let item = x.models[r.code][i]
      if (p < item.points) wrong[item.name] = (wrong[item.name] || 0) + 1
    })
  const distribution = [0, 0, 0, 0]
  list.forEach((r) => distribution[Math.min(3, Math.floor((r.total * 4) / x.max))]++)
  return (
    '<h2>' +
    e(x.name) +
    '</h2>' +
    badge(x.published ? 'معتمد' : 'نتائج خاصة') +
    tabs(examForms, examForms.indexOf(code), (i) => replace(examPage, id, examForms[i])) +
    wrap(
      q.length
        ? btn('الأسئلة', () => go(examPaper, x, code, false), 'printer') +
            btn('المفتاح', () => go(examPaper, x, code, true), 'check') +
            btn(
              'ورقة تظليل',
              () =>
                go(() =>
                  paper(
                    'تظليل ' + code,
                    '<img style="width:100%;max-height:230mm;object-fit:contain" src="' +
                      answerSheet(x, code).toDataURL() +
                      '">',
                  ),
                ),
              'scan-line',
            ) +
            (!x.published ? btn('تصحيح OMR', () => omr(x, code), 'scan-line') : '')
        : '',
      btn('المؤقت', () => examTimer(x), 'timer'),
      !x.published ? btn('إدخال جماعي', () => gradesGrid(x, ss, code), 'layout-grid') : '',
      list.length && !x.published
        ? btn(
            'اعتماد',
            () =>
              confirmDo('نشر النتائج محليًا', 'تظهر الدرجات المرصودة للحسابات المرتبطة، ويُقفل التعديل.', () =>
                b.commit('grade', [{ ...x, published: true }], 'اعتماد النتائج'),
              ),
            'check',
            'primary',
          )
        : '',
    ) +
    (list.length
      ? '<section>نسبة النجاح ' +
        Math.round((list.filter((r) => r.total >= x.max / 2).length / list.length) * 100) +
        '٪ من ' +
        list.length +
        table(['أقل من ٢٥٪', '٢٥–٤٩', '٥٠–٧٤', '٧٥ فأكثر'], [distribution]) +
        table(
          ['السؤال', 'أخطاء'],
          Object.entries(wrong).sort((a, b) => b[1] - a[1]),
        ) +
        '</section>'
      : '') +
    ss
      .map((s) => {
        let r = get('result', id + s.id)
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
      })
      .join('')
  )
}
function examPaper(x, code, key) {
  b.require('grade', x.g)
  return paper(
    x.name + ' • ' + code + (key ? ' • نموذج الإجابة' : ''),
    '<p>الاسم ..................................   الكود ..................</p><p>' +
      e(x.instructions) +
      ' • ' +
      x.duration +
      ' دقيقة • ' +
      x.max +
      ' درجة</p>' +
      x.models[code]
        .map(
          (q, i) =>
            '<section class="question"><b>' +
            e(i + 1 + '. ' + q.name + ' (' + q.points + ')') +
            '</b>' +
            (q.image ? '<div><img src="' + e(q.image) + '"></div>' : '') +
            '<p>' +
            e(
              key
                ? q.key + ' • ' + q.explain
                : q.options.length
                  ? q.options.map((x, i) => i + 1 + ' ـ ' + x).join('     ')
                  : '........................................................................',
            ) +
            '</p></section>',
        )
        .join(''),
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
    ss.map((s, i) => ['s' + i, s.name + ' • ' + s.code, 'text', get('result', x.id + s.id)?.total ?? '']),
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
    },
    'حفظ',
    '<small>اترك الخانة فارغة لتظل النتيجة كما هي</small>',
  )
}
function gradeOne(x, s, code, scans) {
  let qs = x.models[code]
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
          i + 1 + ' • ' + q.name + (q.options.length ? '' : ' من ' + q.points),
          q.options.length
            ? [['', 'راجع'], ['0', 'بلا إجابة'], ...q.options.map((x, j) => [j + 1, x])]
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
    remaining = planned - sum(done, 'weight')
  return (
    '<h2>المنهج • ' +
    e(gname(g)) +
    '</h2><section>' +
    percent +
    '٪ • آخر درس ' +
    e(done.sort((a, b) => a.at.localeCompare(b.at)).slice(-1)[0]?.name || '—') +
    meter(percent) +
    'المتاح ' +
    future.length +
    ' • المتبقي ' +
    remaining +
    ' • ' +
    (remaining ? future[remaining - 1]?.date || 'المواعيد لا تكفي للخطة' : 'اكتملت الخطة') +
    '</section>' +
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
          x.term + ' • ' + x.chapter,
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
  let ss = members(g),
    lesson = get('lesson', l)
  return (
    '<h2>الواجبات</h2>' +
    (lesson
      ? btn(
          'تسجيل الدرس',
          () =>
            form('موضوع الحصة', [['topic', 'الدرس', 'text', lesson.topic]], (v) =>
              b.commit('teach', [{ ...lesson, ...v }], 'درس'),
            ),
          'book-open',
          'soft full',
        )
      : '') +
    primary('واجب جديد', () =>
      form(
        'تكليف',
        [
          ['name', 'الوصف والصفحات', 'area', '', true],
          ['due', 'آخر موعد', 'date', addDays(day(), 3), true],
          ['max', 'الدرجة', 'int', 10],
          ['file', 'مرفق', 'file'],
          ...ss.map((s, i) => ['s' + i, s.name, 'check', true]),
        ],
        async (v) => {
          let targets = ss.filter((_, i) => v['s' + i]).map((s) => s.id)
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
      ),
    ) +
    all('hw', 'g', g)
      .map((x) => recordTile(x, x.name, x.due, () => go(hwPage, x.id), 'notebook-pen'))
      .join('')
  )
}
function hwResult(h, s) {
  let r = get('task', h.id + s) || { t: 'task', id: h.id + s, g: h.g, s, hw: h.id, status: 0 }
  return !r.status && h.due < day() ? { ...r, status: 3 } : r
}
function hwPage(id) {
  let h = get('hw', id),
    a = h.targets.map((s) => hwResult(h, s))
  return (
    '<h2>' +
    e(h.name) +
    '</h2>' +
    primary('تحديث الجميع', () =>
      form('إدخال جماعي', [['status', 'حالة غير المرصود', hwStatus.map((x, i) => [i, x]), 1]], (v) =>
        b.commit(
          'teach',
          a.filter((x) => !get('task', x.id)).map((x) => ({ ...x, status: +v.status })),
          'واجبات',
        ),
      ),
    ) +
    a
      .map((r) =>
        tile(
          sname(r.s),
          hwStatus[r.status] + ' • ' + (r.score ?? '—'),
          () =>
            form(
              'تسليم',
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
            ),
          'list-checks',
        ),
      )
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
  let x = stats(s, from, to)
  if (section === 'الواجبات')
    return (
      x.hw
        .map(
          (r) =>
            '<section><b>' +
            e(r.h.name) +
            '</b><p>' +
            e(r.h.due + ' • ' + hwStatus[r.status] + ' • ' + (r.score ?? '—')) +
            '</p>' +
            e(r.note) +
            (r.h.file ? btn('المرفق', () => saveAttachment(r.h.file), 'download') : '') +
            '</section>',
        )
        .join('') || empty('لا واجبات')
    )
  if (section === 'الامتحانات')
    return table(
      ['الامتحان', 'النتيجة'],
      x.exams.map((r) => [
        get('exam', r.exam).name,
        r.status === 'مرصود' ? r.total + ' / ' + r.max : r.status,
      ]),
    )
  return (
    '<section><h3>الحضور ' +
    x.present +
    ' من ' +
    x.a.length +
    '</h3>' +
    meter((100 * x.present) / (x.a.length || 1)) +
    'التأخير ' +
    x.late +
    ' • المشاركة ' +
    x.part +
    ' • واجبات مسلّمة ' +
    x.hw.filter((r) => [1, 2].includes(r.status)).length +
    ' من ' +
    x.hw.filter((r) => ![0, 4].includes(r.status)).length +
    '</section>' +
    '<section><h3>الامتحانات</h3>' +
    x.scores
      .map(
        (r, i) =>
          '<small>' +
          e(get('exam', r.exam).name + ' • ' + r.date + ' • ' + r.total + '/' + r.max) +
          '</small>' +
          meter(x.ratios[i]),
      )
      .join('') +
    'التغير عن السابق • ' +
    (x.delta == null ? '—' : x.delta + ' نقطة مئوية') +
    '</section>' +
    table(
      ['الدرس', 'المكتسب', 'الأسئلة', 'المتابعة'],
      [...x.lessons].map(([n, [v, max, count]]) => [
        n,
        v + '/' + max,
        count,
        v / max >= 0.75 ? 'نقطة قوة' : 'مراجعة',
      ]),
    )
  )
}
function follow(g) {
  let a = g ? members(g) : students(),
    rules = cfg().rules || { absent: 3, late: 3, hw: 2, debt: 10000, days: 21 }
  let rows = []
  for (let s of a) {
    let x = stats(s.id),
      reasons = []
    if (x.a.length >= rules.absent && x.a.slice(-rules.absent).every((r) => r.state === 3))
      reasons.push('غياب متتالٍ ' + rules.absent)
    if (x.late >= rules.late) reasons.push('تأخير ' + x.late)
    if (x.hw.filter((r) => r.status === 3).length >= rules.hw) reasons.push('واجبات غير مسلّمة')
    if (
      x.ratios.length >= 3 &&
      x.ratios.slice(-1)[0] < x.ratios.slice(-2)[0] &&
      x.ratios.slice(-2)[0] < x.ratios.slice(-3)[0]
    )
      reasons.push('انخفاض آخر ٣ نتائج')
    if (x.a.length && x.a.slice(-1)[0].date < addDays(day(), -rules.days))
      reasons.push('انقطاع منذ ' + x.a.slice(-1)[0].date)
    if (can('finance') && !hide && b.balance(s.id).debt >= rules.debt) reasons.push('مراجعة السداد')
    let id = s.id + reasons.join() + (x.a.slice(-1)[0]?.id || ''),
      existing = get('follow', id)
    if (reasons.length && (!existing || existing.until <= day()))
      rows.push(
        tile(
          s.name,
          reasons.join(' • '),
          () =>
            form(
              'خطة المتابعة',
              [
                ['until', 'تأجيل حتى • فارغ للإغلاق', 'date'],
                ['plan', 'الإجراء', 'area', 'مراجعة السجل والتواصل الفردي'],
              ],
              (v) =>
                b.commit(
                  'read',
                  [{ ...v, id, s: s.id, t: 'follow', until: v.until || '9999-12-31' }],
                  'متابعة',
                ),
              'تحديث',
              btn('عرض الأدلة', () => go(profile, s.id, 4)),
            ),
          'bell',
        ),
      )
  }
  return (
    '<h2>مهام المتابعة</h2>' +
    (owner()
      ? btn(
          'ضبط القواعد',
          () =>
            form(
              'حدود المتابعة',
              Object.entries(rules).map(([k, v], i) => [
                k,
                ['غياب متتالٍ', 'تأخير', 'واجبات', 'دين', 'انقطاع بالأيام'][i],
                k === 'debt' ? 'cash' : 'int',
                k === 'debt' ? decimal(v) : v,
                true,
              ]),
              (v) => {
                check(
                  Object.values(v).every((n) => n > 0),
                  'القيم موجبة',
                )
                b.commit('owner', [{ ...cfg(), rules: v }], 'قواعد')
              },
            ),
          'settings',
          'soft full',
        )
      : '') +
    (rows.join('') || empty('لا توجد مهام حالية'))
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
    '<h2>المكافآت الخاصة</h2>' +
    wrap(
      btn('تحديد المجموعة', () => chooseGroup(rewards)),
      owner()
        ? btn('النقاط', () =>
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
          s.points + ' نقطة',
          () =>
            form(
              'استبدال',
              [
                ['spent', 'النقاط', 'int', 1, true],
                ['name', 'المكافأة', 'text', '', true],
              ],
              (v) => {
                check(v.spent <= s.points, 'الرصيد غير كافٍ')
                b.commit('teach', [{ ...v, s: s.id, t: 'reward', id: uid(), g }], 'مكافأة')
              },
              'استبدال',
              table(
                ['المكافأة', 'النقاط'],
                all('reward', 's', s.id).map((r) => [r.name, r.spent]),
              ),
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
function certificates(ss) {
  form(
    'الشهادات',
    [
      ['title', 'العنوان', 'text', 'شهادة تقدير'],
      ['body', 'النص', 'area', 'تقديرًا لاجتهادك ومثابرتك'],
      ...ss.map((s, i) => ['s' + i, s.name, 'check', true]),
    ],
    (v) =>
      go(() =>
        paper(
          v.title,
          ss
            .filter((s, i) => v['s' + i])
            .map(
              (s) =>
                '<section style="text-align:center;border:5px double #b98d32;padding:40px;break-inside:avoid"><h2>' +
                e(v.title) +
                '</h2><h1>' +
                e(s.name) +
                '</h1><p>' +
                e(v.body) +
                '</p><br>' +
                e(cfg().name) +
                '</section>',
            )
            .join(''),
        ),
      ),
  )
}
function chooseGroup(fn) {
  form('اختر مجموعة', [['g', 'المجموعة', options(groups()), null, true]], (v) => go(fn, v.g), 'عرض')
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
  return paper(
    'تقرير الطالب • ' + sname(s),
    '<p>' +
      e(v.from + ' – ' + v.to) +
      '</p>' +
      academic(s, 'الأداء', v.from, v.to) +
      '<h3>خطة المتابعة</h3><p>' +
      e(v.plan || 'مراجعة الدروس المحددة وإعادة حل التدريبات.') +
      '</p><p>' +
      e(v.note) +
      '</p>' +
      (v.finance && can('finance') ? '<p>الرصيد المستحق الآن • ' + fmt(b.balance(s).debt) + '</p>' : '') +
      (cfg().sign ? '<img class="photo" src="' + e(cfg().sign) + '">' : ''),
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
          { text: v.from + ' – ' + v.to },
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
      device.reports(JSON.stringify({ students: list, teacher: cfg().name, logo: cfg().logo }))
    },
    'حفظ الملفات',
    '<p>الأرشيف للمدرّس فقط. أرسل لكل أسرة ملف ابنها منفردًا. لا يتضمن التقرير الجماعي معلومات مالية أو ملاحظات داخلية.</p>',
  )
}
function batch(g) {
  b.require('report', g)
  let a = members(g)
  return (
    '<h2>تقارير ' +
    e(gname(g)) +
    '</h2>' +
    wrap(
      device && can('export') ? btn('تقارير PDF منفصلة', () => batchReports(g), 'download') : '',
      btn('رسائل للأسر', () => familyQueue(g), 'message-circle'),
      btn('كارنيهات المجموعة', () => cards(a), 'id-card'),
      btn('شهادات', () => certificates(a), 'trophy'),
      btn('مكافآت', () => go(rewards, g), 'star'),
    ) +
    '<small>اختر الطالب لمعاينة تقريره منفردًا قبل الطباعة.</small>' +
    a.map((s) => tile(s.name, s.code, () => reportStudent(s.id), 'file-text')).join('')
  )
}
function cardCode(s) {
  const c = document.createElement('canvas')
  JsBarcode(c, s.token.split('-').join('').slice(0, 20), {
    format: 'CODE128',
    height: 55,
    width: 3,
    displayValue: false,
    margin: 25,
  })
  return '<img style="width:100%;height:12mm;border-radius:0" src="' + c.toDataURL() + '">'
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
        paper(
          'كارنيهات الطلاب',
          '<div class="cards">' +
            a
              .map(
                (s) =>
                  '<div class="card" style="--cardcolor:' +
                  (/^#[0-9a-f]{6}$/i.test(cfg().color) ? cfg().color : '#503CE4') +
                  '"><div class="row cardBrand" style="color:var(--cardcolor)' +
                  '">' +
                  (cfg().logo ? '<img style="height:35px" src="' + e(cfg().logo) + '">' : ic('book-open')) +
                  '<div><b>' +
                  e(cfg().name) +
                  '</b>' +
                  teacherDetails() +
                  '</div></div><div class="row studentLine">' +
                  (s.photo ? '<img class="photo" src="' + e(s.photo) + '">' : '') +
                  '<div><h2>' +
                  e(s.name) +
                  '</h2><b>كود ' +
                  s.code +
                  '</b><small>' +
                  e(
                    personal('member', s.id)
                      .filter((m) => active(m, day()))
                      .map((m) => gname(m.g))
                      .join(' • '),
                  ) +
                  '</small></div></div>' +
                  e(v.subtitle) +
                  (v.token ? cardCode(s) : '') +
                  '</div>',
              )
              .join('') +
            '</div>',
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
  حضور: 'تم تسجيل حضور {الطالب} اليوم.',
  غياب: 'لم يحضر {الطالب} حصة اليوم. برجاء الاطمئنان عليه.',
  تأخير: 'وصل {الطالب} متأخرًا.',
  واجب: 'برجاء مراجعة واجب {الطالب}.',
  نتيجة: 'النتيجة المعتمدة الأخيرة للطالب {الطالب} هي {الدرجة}.',
  اشتراك: 'نرجو مراجعة تجديد اشتراك {الطالب}.',
  دفعة: 'تم تسجيل دفعة لحساب {الطالب}.',
  موعد: 'تغيّر موعد حصة {الطالب}.',
  إجازة: 'إجازة لمجموعة {الطالب}.',
  مراجعة: 'موعد مراجعة {الطالب}.',
  حجز: 'نرجو تأكيد حجز {الطالب}.',
}
function send(text, uri = '') {
  if (device) return device.send(text, uri)
  if (uri) return window.open(uri, '_blank', 'noopener,noreferrer')
  if (navigator.share) return navigator.share({ text })
  return navigator.clipboard.writeText(text).then(() => toast('تم النسخ'))
}
function recipients(s) {
  let list = [...(s.parents || [])].filter((p) => p.pref !== 'لا تواصل')
  if (s.phone && !(s.parents || []).some((p) => p.phone === s.phone))
    list.unshift({ name: 'ولي الأمر', phone: s.phone })
  return list.filter((p) => p.phone)
}
function familyQueue(g) {
  b.require('report', g)
  const people = members(g).filter((s) => recipients(s).length)
  check(people.length, 'لا توجد أرقام تواصل متاحة')
  form(
    'اختيار المستلمين',
    [
      ['type', 'القالب', Object.keys(templates)],
      ...people.map((s, i) => ['s' + i, s.name + ' • ' + s.code, 'check', true]),
    ],
    (v) => {
      const items = people.flatMap((s, i) => (v['s' + i] ? recipients(s).map((p) => ({ s, p })) : []))
      check(items.length, 'اختر طالبًا على الأقل')
      go(reviewRecipients, g, v.type, items)
    },
    'مراجعة فردية',
    '<small>تظهر كل وسيلة تواصل مسموح بها في مراجعة مستقلة. لن يتم إرسال أي رسالة تلقائيًا.</small>',
  )
}
function reviewRecipients(g, type, items) {
  b.require('report', g)
  return (
    '<h2>مراجعة رسائل • ' +
    e(type) +
    '</h2><p>اضغط على اسم لمراجعة رسالته وفتح تطبيق المشاركة. فتح التطبيق لا يؤكد الإرسال أو التسليم.</p>' +
    items
      .map((item) => {
        let { s, p } = item
        const ok =
          (!['دفعة', 'اشتراك'].includes(type) || (can('finance', g) && p.finance)) &&
          (type !== 'نتيجة' || (p.reports && stats(s.id).scores.length))
        if (!ok) return empty(s.name + ' • لا توجد صلاحية أو نتيجة معتمدة')
        return tile(
          s.name + ' • ' + s.code,
          p.name + ' • ' + p.phone,
          () => message(s, item, type),
          'message-circle',
          badge(item.opened ? 'طُلب فتح المشاركة' : 'للمراجعة'),
        )
      })
      .join('')
  )
}
function message(s, item, type) {
  b.require('report', null, s.id)
  check(b.visible(s.id), 'خارج النطاق')
  const list = item ? [item.p] : recipients(s)
  check(list.length, 'سجّل ولي أمر أولًا')
  form(
    'رسالة خاصة',
    [
      ['i', 'المستلم', list.map((p, i) => [i, p.name + ' • ' + p.phone])],
      ['type', 'القالب', type ? [type] : Object.keys(templates)],
    ],
    (v) => {
      let p = list[v.i],
        financial = ['اشتراك', 'دفعة'].includes(v.type)
      check(!financial || (can('finance') && p.finance), 'لا توجد صلاحية مالية للمستلم')
      check(v.type !== 'نتيجة' || p.reports, 'غير مصرح بتلقي النتيجة')
      let score = v.type === 'نتيجة' ? stats(s.id).scores.slice(-1)[0] : null
      check(v.type !== 'نتيجة' || score, 'لا توجد نتيجة معتمدة')
      let template = get('template', v.type)?.text || templates[v.type]
      form(
        'معاينة • ' + s.name,
        [
          [
            'text',
            'محتوى الرسالة',
            'area',
            template
              .split('{الطالب}')
              .join(s.name)
              .split('{الدرجة}')
              .join(score ? score.total + '/' + score.max : ''),
            true,
          ],
          ['channel', 'التطبيق', ['واتساب', 'مشاركة']],
        ],
        (r) => {
          let number = digits(p.phone).replace(/\D/g, '').replace(/^0/, '20')
          b.commit('report', [], 'طلب مشاركة فردية')
          if (item) item.opened = true
          return send(
            r.text,
            r.channel === 'واتساب' ? 'https://wa.me/' + number + '?text=' + encodeURIComponent(r.text) : '',
          )
        },
        'فتح التطبيق',
        '<p>' + e(p.name) + ' • <bdi>' + e(p.phone) + '</bdi></p><small>لن تُرسل الرسالة تلقائيًا.</small>',
      )
    },
    'التالي',
  )
}
function templateList() {
  return Object.entries(templates)
    .map(([id, v]) => {
      let text = get('template', id)?.text || v
      return tile(
        id,
        text,
        () =>
          form(id, [['text', 'استخدم {الطالب} و{الدرجة}', 'area', text, true]], (r) =>
            b.commit('owner', [{ ...r, id, t: 'template' }], 'قالب'),
          ),
        'message-circle',
      )
    })
    .join('')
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
                debt ? fmt(value) : absent ? a.map((r) => r.date).join(' • ') : value + ' نقطة مئوية',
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
        .map((x) => [
          x.label,
          x.by === 'owner' ? cfg().name : get('user', x.by)?.name,
          new Date(x.at).toLocaleString(english() ? 'en-GB' : 'ar-EG'),
        ]),
    )
  )
}
function toolsPage() {
  const groups = []
  function group(title, en, icon, items) {
    const rows = items.filter(Boolean)
    if (!rows.length) return
    groups.push(
      '<details class="toolGroup"><summary><span class="ic">' +
        ic(icon) +
        '</span><strong>' +
        tr(title, en) +
        '</strong>' +
        ic('chevron-left') +
        '</summary><div class="toolRows">' +
        rows.map(([name, label, fn]) => btn(label, fn, name, 'toolAction')).join('') +
        '</div></details>',
    )
  }
  group('المواعيد والحجوزات', 'Schedule and bookings', 'calendar-days', [
    ['calendar-days', 'الجدول', () => go(calendar)],
    can('book') && cfg().bookings !== false && ['calendar-clock', 'الحجوزات', () => go(bookings)],
    can('teach') && cfg().visits !== false && ['map-pin', 'زيارات منزلية', () => go(visits)],
  ])
  group('الدروس والتقييم', 'Teaching and assessment', 'book-open', [
    can('teach') && ['library-big', 'المنهج', () => chooseGroup(curriculum)],
    can('teach') && ['notebook-pen', 'الواجبات', () => chooseGroup(homework)],
    can('grade') && ['timer', 'الامتحانات', () => go(exams)],
    can('grade') && ['book-open', 'بنك الأسئلة', () => go(bank)],
    can('grade') && ['file-text', 'أرشيف الامتحانات', () => go(pdfShelf)],
    can('teach') && ['trophy', 'لائحة الشرف', () => go(honors)],
    can('teach') && ['star', 'المكافآت', () => chooseGroup(rewards)],
  ])
  group('الطلاب والتواصل', 'Students and communication', 'users', [
    !self() && ['list-checks', 'المتابعة', () => go(follow)],
    can('report') && ['file-text', 'تقارير وكارنيهات', () => chooseGroup(batch)],
    owner() && ['message-circle', 'قوالب الرسائل', () => go(templateList)],
  ])
  group('إدارة الدفتر', 'Ledger management', 'school', [
    can('finance') && cfg().stock !== false && ['package', 'المذكرات', () => go(stock)],
    owner() && ['calendar-days', 'نهاية العام', () => go(years)],
    owner() && ['rotate-ccw', 'الأرشيف والسلة', () => go(archive)],
  ])
  group('أدوات مساعدة', 'Utilities', 'calculator', [
    ['calculator', 'آلة حاسبة', calculator],
    ['search', 'اسأل دفترَك', assistant],
  ])
  const shortcuts = owner()
    ? tile(
        'الإعدادات',
        tr('بيانات المدرّس • الأمان • المظهر • النسخ', 'Profile • Security • Display • Backup'),
        () => go(settingsPage),
        'settings',
      )
    : ''
  return (
    '<div class="moreHead"><div><h2>' +
    e(owner() ? cfg().name : b.user.name) +
    '</h2><small>' +
    e(b.user.role) +
    '</small></div>' +
    (cfg().pin ? btn('قفل وتبديل', lock, 'lock', 'soft') : '') +
    '</div>' +
    shortcuts +
    '<label class="search"><span>' +
    ic('search') +
    '</span><input id="toolSearch" placeholder="' +
    tr('ابحث عن أداة أو إعداد', 'Find a tool or setting') +
    '"></label>' +
    '<div id="toolGroups">' +
    groups.join('') +
    '</div><div id="quickSettings" hidden>' +
    (owner()
      ? [
          [
            'user-round',
            'بيانات المدرّس',
            'اسم شعار توقيع كارنيه هاتف profile logo',
            () => settings('profile'),
          ],
          [
            'shield-check',
            'الأمان',
            'رمز الرقم السري بصمة تسجيل دخول حساب جوجل مستخدمين المستخدمون صلاحيات قفل سجل التدقيق google pin security',
            () => go(securityPage),
          ],
          ['sun', 'المظهر واللغة', 'خط لون حجم font color language display', () => settings('display')],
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
      : '') +
    '</div><small id="noTools" hidden>' +
    tr('لا توجد نتائج', 'No matches') +
    '</small>' +
    wrap(
      btn('سياسة الخصوصية', privacy, 'shield-check', 'link'),
      btn('عن المطوّر', developer, 'user-round', 'link'),
    ) +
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
function recurring() {
  let month = day().slice(0, 7)
  return reportRows()
    .filter(
      (r) =>
        r.repeat &&
        r.expense > 0 &&
        r.date.slice(0, 7) < month &&
        !get('log', month + r.id) &&
        !all('entry').some((x) => x.reverse === r.id),
    )
    .map((r) =>
      tile(
        'تذكير شهري • ' + r.label,
        fmt(r.expense),
        () =>
          confirmDo('تسجيل مصروف هذا الشهر', fmt(r.expense), () =>
            b.commit(
              'finance',
              [{ ...r, id: uid(), date: day(), repeat: false, source: r.id }],
              'مصروف شهري',
              month + r.id,
            ),
          ),
        'bell',
      ),
    )
    .join('')
}
function archiveOne(s) {
  confirmDo('نقل للأرشيف', s.name + ' • يتم إيقاف العضويات من الغد مع حفظ الحساب والسجل السابق', () => {
    b.commit('owner', archivedStudents(s), 'أرشفة')
    back()
  })
}
function archive() {
  b.require('owner')
  return (
    '<h2>الأرشيف والسلة</h2><small>تظل العمليات المعتمدة محفوظة. اضغط مطوّلًا لاسترجاع عدة عناصر من النوع نفسه. يمكن استرجاع العضويات المحفوظة عند حذف الطالب.</small>' +
    archivedItems() +
    all('student')
      .filter((s) => s.trash)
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
    primary(
      'إعداد ترحيل',
      () =>
        form(
          'العام الجديد',
          [
            ['g', 'المجموعة الحالية', options(groups()), null, true],
            ['dest', 'المجموعة الجديدة', options(groups()), null, true],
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
          x.date + ' • استمر ' + x.selected.length + ' من ' + x.previous.length,
          () =>
            go(() => {
              const [a, z] = b.compareYears(x)
              const ratio = (p) => (p.count ? Math.round((p.present * 100) / p.count) + '٪' : '—')
              return (
                '<h2>مقارنة العامين</h2><p>للطلاب المنقولين فقط، حسب السجلات المتاحة قبل تاريخ النقل وبعده. لا تشمل الحصص الملغاة أو نتائج غير منشورة.</p>' +
                table(
                  ['المؤشر', gname(x.g), gname(x.dest)],
                  [
                    ['من', a.start, z.start],
                    ['إلى', a.end, z.end],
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
          [384, '٥٨ مم'],
          [576, '٨٠ مم'],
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
        r.at.slice(0, 10) + ' • ' + r.method,
      ]
      for (let a of r.items) {
        b.require('pay', a.g, a.s)
        let n = sname(a.s)
        for (let i = 0; i < n.length; i += 24) lines.push(n.slice(i, i + 24))
        lines.push((a.detail || a.label) + ' ' + fmt(a.cash || a.paid || a.fee), 'متبقي ' + fmt(a.after))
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
      'اختر صورة JPG أو PNG أو WebP حتى ١٥ ميجابايت',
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
function teacherDetails() {
  const c = cfg()
  return (
    '<div class="teacherDetails">' +
    [c.specialty, c.center, c.contact, c.location]
      .filter(Boolean)
      .map((x) => '<bdi>' + e(x) + '</bdi>')
      .join(' · ') +
    '</div>'
  )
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
    const score = l && get('quick', l.id + '_' + s.id)
    const text = [
      'السلام عليكم، متابعة ' + s.name + ' • ' + gname(g),
      l ? l.date + ' • ' + statuses[att(l.id, s.id)?.state || 0] : '',
      'حضور الشهر حتى الآن ' + a.filter((x) => attending(x.state)).length + ' من ' + a.length + ' حصص مسجلة',
      score ? 'نقاط الحصة ' + quickValue(score) : '',
      score?.quiz != null ? 'الاختبار السريع ' + score.quiz + ' من ' + score.max : '',
      cfg().name,
    ]
      .filter(Boolean)
      .join('\n')
    const phone = digits(p.phone).replace(/\D/g, '').replace(/^00/, '').replace(/^0/, '20')
    check(/^\d{8,15}$/.test(phone), 'راجع هاتف ولي الأمر')
    b.commit('report', [], 'فتح مسودة واتساب')
    return send(text, 'https://wa.me/' + phone + '?text=' + encodeURIComponent(text))
  }
  return icon('message-circle', 'واتساب ولي أمر ' + s.name, () =>
    people.length === 1
      ? open(people[0])
      : form(
          'ولي الأمر',
          [['contact', 'المستلم', people.map((x, i) => [i, x.name + ' • ' + x.phone])]],
          (v) => open(people[v.contact]),
          'فتح واتساب',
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
  const a = marksOf(s)
  return a.length
    ? '<section>' +
        head('نقاط الحصص', badge(quickTotal(s) + ' نقطة')) +
        table(
          ['الحصة', 'واجب', 'تركيز', 'اختبار'],
          a
            .sort((a, b) => b.date.localeCompare(a.date))
            .map((x) => [
              gname(x.g) + ' • ' + x.date,
              x.hw,
              x.focus,
              x.quiz == null ? '—' : x.quiz + '/' + x.max,
            ]),
        ) +
        '</section>'
    : ''
}
function rollCard(l, s, r, i) {
  const id = l.id + '_' + s.id,
    q = get('quick', id) || { id, t: 'quick', s: s.id, g: l.g, l: l.id, date: l.date, hw: 0, focus: 0 }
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
    e(s.code) +
    ' • ' +
    statuses[i] +
    (r?.exit ? ' • انصرف' : '') +
    (r?.subscription && r.policy.plan === 'باقة'
      ? ' • باقي ' + b.remaining(b.unitAccount(get('sub', r.subscription)))
      : '') +
    '</small></div>' +
    quickWhats(s, l.g, l) +
    icon('menu', 'خيارات ' + s.name, () => studentActions(l, s, r)) +
    '</div>' +
    '<div class="states">' +
    [1, 3, 4, 2]
      .map((k) =>
        btn(k === 4 ? 'بعذر' : statuses[k], () => mark(l.id, s.id, k), '', i === k ? 'chosen state' + k : ''),
      )
      .join('') +
    '</div>' +
    (can('teach', l.g)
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
  let gs = groups().filter((g) => matchesPeriod(g) && (!grade || gradeOf(g) === grade))
  const ranking = (rows) => {
    let scores = new Map()
    for (const g of rows)
      for (const s of members(g.id)) {
        let n = all('quick', 's', s.id)
          .filter((x) => x.g === g.id && !get('lesson', x.l)?.cancel)
          .reduce((a, x) => a + quickValue(x), 0)
        if (n) scores.set(s.id, (scores.get(s.id) || 0) + n)
      }
    return [...scores].sort((a, b) => b[1] - a[1] || sname(a[0]).localeCompare(sname(b[0]), 'ar'))
  }
  const list = ranking(gs)
  return (
    '<section class="hero">' +
    ic('trophy') +
    '<h1>لائحة الشرف</h1><small>نقاط الواجب والتركيز والاختبار السريع • قبل استبدال المكافآت</small></section>' +
    wrap(
      btn('كل الصفوف', () => replace(honors), '', !grade ? 'primary' : 'soft'),
      ...gradeNames().map((n) => btn(n, () => replace(honors, n), '', grade === n ? 'primary' : 'soft')),
    ) +
    (!grade
      ? head('أوائل الصفوف') +
        gradeNames()
          .map((n) => {
            let winners = ranking(gs.filter((g) => gradeOf(g) === n))
            return winners.length
              ? tile(
                  n,
                  winners
                    .filter((x) => x[1] === winners[0][1])
                    .map((x) => sname(x[0]))
                    .join(' • '),
                  () => go(honors, n),
                  'trophy',
                  badge(winners[0][1] + ' نقطة'),
                  'gold',
                )
              : ''
          })
          .join('')
      : '') +
    head('أفضل ١٠ طلاب') +
    (list
      .slice(0, 10)
      .map(([s, n], i) =>
        tile(
          sname(s),
          'المركز ' + (list.findIndex((x) => x[1] === n) + 1),
          () => go(profile, s),
          'star',
          badge(n + ' نقطة'),
          i < 3 ? 'gold' : '',
        ),
      )
      .join('') || empty('ابدأ بإضافة نقاط من كشف الحصة'))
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
function examTile(x) {
  return recordTile(
    x,
    'امتحان • ' + x.name,
    gname(x.g) + ' • ' + x.date + ' ' + (x.time ? hourLabel(x.time) : ''),
    () => go(examPage, x.id),
    'timer',
  )
}
function examDates(start, end, g) {
  return scheduledExams(start, end, g).map(examTile).join('')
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
                e(x.date + ' • ' + gname(x.g)) +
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
  b.require('finance', g)
  if (!g) return empty('أضف مجموعة أولًا')
  const group = get('group', g),
    start = month + '-01',
    end = monthEnd(start)
  const roster = all('member', 'g', g).filter(
    (m) => m.start <= end && (!m.end || m.end > start) && m.start !== m.end,
  )
  const entries = all('entry', 'g', g).filter((x) => x.s && !x.item && !x.booking)
  const period = (x) => {
    if (x.billMonth) return x.billMonth
    if (x.sub) return get('sub', x.sub)?.start.slice(0, 7)
    if (x.l) return get('lesson', x.l)?.date.slice(0, 7)
    return x.date.slice(0, 7)
  }
  const ledger = new Map()
  for (const x of entries) {
    const source = get('entry', x.reverse) || x
    if (period(get('entry', source.appliedTo) || source) !== month) continue
    if (!ledger.has(x.s)) ledger.set(x.s, [])
    ledger.get(x.s).push(x)
  }
  const ls = lessons().filter(
    (x) =>
      x.g === g &&
      x.date >= start &&
      x.date <= end &&
      (x.started || x.closed || all('attendance', 'l', x.id).length),
  )
  const ms = new Map()
  for (const m of roster) {
    if (!ms.has(m.s)) ms.set(m.s, [])
    ms.get(m.s).push(m)
  }
  const data = new Map()
  for (const [s, links] of ms) {
    const student = get('student', s)
    if (!student || student.trash) continue
    const eligible = ls.filter((x) => links.some((m) => active(m, x.date)))
    const from = links.map((m) => m.start).sort()[0] > start ? links.map((m) => m.start).sort()[0] : start
    const sum = totals(ledger.get(s) || [])
    const dueNew =
      group.plan === 'شهري' &&
      !all('sub', 's', s).some((x) => x.g === g && x.start <= end && x.end >= start) &&
      !sum.fee
    const fee = dueNew ? quote(group, student, from) : sum.fee
    const left = fee - sum.paid
    const state =
      left > 0
        ? sum.paid > 0
          ? 'جزئي'
          : 'لم يدفع'
        : left < 0
          ? 'رصيد دائن'
          : fee || sum.paid
            ? 'دفع'
            : dueNew
              ? 'بدون رسوم'
              : 'لا مستحقات'
    data.set(s, {
      student,
      from,
      dueNew,
      fee,
      left,
      state,
      paid: sum.paid,
      count: eligible.filter((l) => attending(att(l.id, s)?.state)).length,
      total: eligible.length,
    })
  }
  const list = [...data.values()],
    pending = list.filter((x) => x.left > 0)
  function collect(x) {
    const s = x.student.id,
      key = uid()
    form(
      x.student.name,
      [
        ['amount', 'المدفوع فعليًا', 'cash', decimal(Math.max(0, x.left)), true],
        ['discount', 'خصم من المتبقي', 'cash', '0'],
        ['method', 'طريقة الدفع', ['نقد', 'InstaPay', 'تحويل بنكي', 'محفظة إلكترونية']],
      ],
      (v) => {
        check(v.amount + v.discount > 0 || x.dueNew, 'اكتب المبلغ')
        check(v.discount <= Math.max(0, x.left), 'الخصم أكبر من الباقي')
        const balance = x.left - v.discount - v.amount
        confirmDo(
          'مراجعة السداد',
          x.student.name +
            ' • ' +
            month +
            ' • تحصيل ' +
            fmt(v.amount) +
            ' • خصم ' +
            fmt(v.discount) +
            (balance < 0 ? ' • رصيد دائن ' : ' • باقي ') +
            fmt(Math.abs(balance)) +
            (x.dueNew ? ' • تفعيل اشتراك الشهر' : ''),
          () => {
            if (get('log', key)) return
            const batch = []
            const shadow = new Book(b.rows(), (items) => batch.push(...items.filter((y) => y.t !== 'log')))
            shadow.user = b.user
            if (x.dueNew) shadow.subscribe(s, g, x.from, end, { due: x.from })
            if (v.discount)
              shadow.commit(
                'finance',
                [{ t: 'entry', id: uid(), s, g, fee: -v.discount, billMonth: month, label: 'خصم ' + month }],
                'خصم',
              )
            if (v.amount) shadow.payment([{ s, g, value: v.amount }], v.method, month, key)
            for (const row of batch) if (row.t === 'entry') row.billMonth = month
            b.commit('finance', batch, 'دفع الشهر ' + month, key)
            toast(v.amount ? 'تم الحفظ • إيصال ' + get('receipt', key).number : 'تم حفظ التسوية')
          },
          'اعتماد',
        )
      },
      'مراجعة',
      '<p>' +
        e(month + ' • حضر ' + x.count + ' من ' + x.total + ' • باقي ' + fmt(x.left)) +
        '</p>' +
        (x.dueNew
          ? '<small>الاشتراك غير مفعّل. سيتم تسجيل رسوم هذا الشهر مرة واحدة عند الاعتماد.</small>'
          : ''),
    )
  }
  const choices = list.filter((x) => !filter || (filter === 1 ? x.left > 0 : x.left <= 0 && x.paid > 0))
  return (
    head(
      'دفع الشهر',
      btn(
        month,
        () =>
          form(
            'الشهر والمجموعة',
            [
              ['g', 'المجموعة', options(groups()), g, true],
              ['month', 'الشهر', 'month', month, true],
            ],
            (v) => replace(dues, v.g, v.month),
            'عرض',
          ),
        'calendar-days',
      ),
    ) +
    '<section class="hero"><small>' +
    e(groupLabel(group)) +
    '</small><h2>' +
    e(fmt(sum(list, 'paid'))) +
    '</h2><small>سداد الشهر • ' +
    pending.length +
    ' عليهم باقي</small></section>' +
    (groups().length > 1
      ? '<div class="tabs">' +
        groups()
          .map((x) => btn(groupLabel(x), () => replace(dues, x.id, month), '', x.id === g ? 'active' : ''))
          .join('') +
        '</div>'
      : '') +
    '<small>للمجموعة فقط، دون المذكرات والعربون. السداد العام يُحسب في شهر الدفع. الرسوم التقديرية لا تدخل الدفتر قبل اعتمادها.</small>' +
    tabs(['الكل', 'عليهم باقي', 'دفعوا'], filter, (i) => replace(dues, g, month, i)) +
    searchList(
      choices.map((x) => x.student),
      (s) => {
        const x = data.get(s.id)
        return (
          '<section ' +
          pickAttr(s) +
          ' class="bill">' +
          head(s.name, badge(x.state)) +
          '<small>حضر ' +
          x.count +
          ' من ' +
          x.total +
          ' • ' +
          e(x.dueNew ? 'رسوم متوقعة ' : 'رسوم ') +
          e(fmt(x.fee)) +
          '</small><strong>' +
          e('دفع ' + fmt(x.paid) + (x.left < 0 ? ' • زيادة ' : ' • باقي ') + fmt(Math.abs(x.left))) +
          '</strong>' +
          wrap(
            btn(x.left > 0 ? 'تسجيل الدفع' : 'تسوية', () => collect(x), 'wallet', 'primary'),
            btn('الملف', () => go(profile, s.id)),
          ) +
          '</section>'
        )
      },
    )
  )
}
