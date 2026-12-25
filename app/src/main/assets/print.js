// Printed matter: exam papers, cards, certificates and the letterhead.
// Everything here turns plain data into pages. Reading the ledger and checking rights stay in ui.js.
import brand from './brand.js'
import { paperLanguage, examLanguage, optionNames } from './exams.js'
export const e = (s) =>
  String(s ?? '').replace(
    /[&<>"']/g,
    (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c],
  )
const rgb = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16)),
  hex = (list) => '#' + list.map((n) => Math.round(n).toString(16).padStart(2, '0')).join(''),
  mix = (a, b, n) => hex(rgb(a).map((x, i) => x * (1 - n) + rgb(b)[i] * n))
const light = (color) => {
  const [r, g, b] = rgb(color).map((n) => {
    const c = n / 255
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4
  })
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}
// White letters are printed on the teacher's colour, so a light one gets darker until they are easy to read.
export function mainInk(color) {
  let k = /^#[0-9a-f]{6}$/i.test(color) ? color : brand.primary
  while (1.05 / (light(k) + 0.05) < 4.5) k = mix(k, '#0b0824', 0.06)
  return k
}
// The mint of the logo goes with its own violet. Another colour gets a bright, light tone of itself.
export function accentOf(k) {
  if (k.toLowerCase() === brand.primary.toLowerCase()) return brand.accent
  const list = rgb(k),
    low = Math.min(...list),
    range = Math.max(...list) - low
  let tone = range < 24 ? mix(k, '#ffffff', 0.6) : hex(list.map((n) => 107 + ((n - low) / range) * 128))
  while (light(tone) < 0.26) tone = mix(tone, '#ffffff', 0.08)
  return tone
}
// One colour becomes the family that every printed page uses.
export function tones(color) {
  const k = mainInk(color)
  return {
    k,
    kd: mix(k, '#0b0824', 0.5),
    kl: mix(k, '#ffffff', 0.62),
    ks: mix(k, '#ffffff', 0.89),
    kp: mix(k, '#ffffff', 0.955),
    ka: accentOf(k),
  }
}
export function inks(color) {
  const family = tones(color)
  // The dark tone without any of its strength. Fading to 'transparent' prints a black haze on older phones.
  return Object.entries({ ...family, kd0: 'rgba(' + rgb(family.kd) + ',0)' })
    .map(([name, value]) => '--' + name + ':' + value)
    .join(';')
}
// A saved choice that this version does not know falls back to the first design.
const known = (designs, design) => (designs.some((d) => d[0] === design) ? design : designs[0][0])
const symbol = (css = '', view = 'viewBox="0 0 1024 1024"') =>
  `<svg class="seal ${css}" ${view} aria-hidden="true"><path class="body" d="${brand.symbol}"/><path class="rings" d="${brand.rings}"/><path class="vee" fill="none" stroke-width="${brand.stroke}" stroke-linecap="round" stroke-linejoin="round" d="${brand.mark}"/></svg>`

// The large pale symbol in an upper corner, without the strips that would stand past the top and the side. The drawing
// is cut in itself: a browser that finds anything past the edge of the paper prints the whole page smaller.
const corner = (dir, side, top) =>
  symbol(
    'ghost',
    `viewBox="${dir === 'rtl' ? side : 0} ${top} ${1024 - side} ${1024 - top}" preserveAspectRatio="xMidYMin slice"`,
  )

// --- Exam papers ---
export const examDesigns = [
  ['book', 'كتاب'],
  ['cover', 'دفترينو'],
  ['plain', 'موفّر للحبر'],
]
const eastern = (s) => String(s).replace(/[0-9]/g, (d) => '٠١٢٣٤٥٦٧٨٩'[d])
const plural = (n, one, two, few, many) =>
  n === 1 ? one : n === 2 ? two : n + ' ' + (n % 100 > 2 && n % 100 < 11 ? few : many)
const texts = {
  ar: {
    of: 'من',
    model: 'نموذج',
    time: 'الزمن',
    name: 'الاسم',
    group: 'المجموعة',
    code: 'الكود',
    date: 'التاريخ',
    mark: 'الدرجة',
    answers: 'نموذج الإجابة',
    end: 'انتهت الأسئلة • مع أطيب الأمنيات بالنجاح والتوفيق',
    tests: (month) => 'امتحانات ' + month,
    subject: (s) => (/^مادة|^مادّة/.test(s) ? s : 'مادة ' + s),
    minutes: (n) =>
      n % 60
        ? plural(n, 'دقيقة', 'دقيقتان', 'دقائق', 'دقيقة')
        : plural(n / 60, 'ساعة', 'ساعتان', 'ساعات', 'ساعة'),
    marks: (n) => plural(n, 'درجة واحدة', 'درجتان', 'درجات', 'درجة'),
    locale: 'ar-EG-u-nu-latn',
    heads: {
      اختيار: () => 'اختر الإجابة الصحيحة من بين الإجابات المعطاة',
      'صح أو خطأ': () => 'ضع علامة (✓) أمام العبارة الصحيحة وعلامة (✗) أمام العبارة الخطأ',
      أكمل: () => 'أكمل ما يأتي',
      رتّب: () => 'رتّب الكلمات لتكوّن جملًا مفيدة',
      صوّب: () => 'صوّب ما تحته خط',
      مقالي: () => 'أجب عن الأسئلة الآتية',
      '': () => 'أجب عن جميع الأسئلة',
    },
  },
  en: {
    of: 'of',
    model: 'Model',
    time: 'Time',
    name: 'Name',
    group: 'Class',
    code: 'Code',
    date: 'Date',
    mark: 'Mark',
    answers: 'Answer key',
    end: 'End of the questions • Good luck!',
    tests: (month) => month + ' Tests',
    subject: (s) => s,
    minutes: (n) => (n % 60 ? n + ' minutes' : n === 60 ? '1 hour' : n / 60 + ' hours'),
    marks: (n) => n + (n === 1 ? ' Mark' : ' Marks'),
    locale: 'en-GB',
    heads: {
      اختيار: (n) => {
        const list = [...'abcdefgh'].slice(0, n)
        return 'Choose the correct answer from ' + list.slice(0, -1).join(', ') + ', or ' + list[n - 1]
      },
      'صح أو خطأ': () => 'Put (✓) for true or (✗) for false',
      أكمل: () => 'Complete the following',
      رتّب: () => 'Reorder the words to make correct sentences',
      صوّب: () => 'Correct the underlined words',
      مقالي: () => 'Answer the following questions',
      '': () => 'Answer all the questions',
    },
  },
}
const latin = /[a-z]/i,
  arabic = /[\u0621-\u064a]/
// Questions of one kind stand together under one heading, as in a printed exam book.
export function sections(questions) {
  const runs = []
  questions.forEach((q, index) => {
    const last = runs[runs.length - 1]
    if (last?.type === q.type) last.items.push({ q, index })
    else runs.push({ type: q.type, items: [{ q, index }] })
  })
  // An exam saved in a mixed order keeps it, so the numbers agree with the marks already entered.
  const mixed = runs.length > new Set(questions.map((q) => q.type)).size,
    list = mixed ? [{ type: '', items: questions.map((q, index) => ({ q, index })) }] : runs,
    // The bubble sheet counts from the first question to the last, so its paper does too.
    through = questions.every((q) => q.options.length)
  for (const part of list) {
    part.points = part.items.reduce((n, x) => n + x.q.points, 0)
    part.even = part.items.every((x) => x.q.points === part.items[0].q.points)
    part.items.forEach((x, i) => (x.number = through ? x.index + 1 : i + 1))
  }
  return list
}
// The place of a question on the paper, for the person who enters its mark.
export function questionLabel(parts, index) {
  const at = parts.findIndex((p) => p.items.some((x) => x.index === index)),
    { number } = parts[at].items.find((x) => x.index === index)
  return parts.length > 1 ? 'س' + (at + 1) + ' رقم ' + number : String(number)
}
// How many choices fit on one line, so that they line up under each other.
function across(options, width) {
  const longest = Math.max(...options.map((x) => [...x].length)) + 5,
    fits = (n) => longest <= width / n
  return options.length <= 5 && fits(options.length) ? options.length : options.length > 2 && fits(2) ? 2 : 1
}
const dots = /\.{3,}|_{3,}|…+/g
// «*word*» is printed bold with a line under it, as in WhatsApp. A star between numbers stays a star.
const stars = /(^|[\s\-–(/])\*([^\s*](?:[^*\n]*[^\s*])?)\*(?=$|[\s\-–)/.,:;!?،؛؟])/g
const rich = (text, answer) =>
  e(text)
    .replace(stars, '$1<u>$2</u>')
    .replace(dots, () => '<span class="gap">' + (answer ? '<b>' + e(answer) + '</b>' : '') + '</span>')
export const plainText = (text) => String(text).replace(stars, '$1$2')
const words = (text) => String(text).split(/\s+/).filter(Boolean)
// An English sentence starts with a capital letter, so its first word is underlined for the student.
function scrambled(q) {
  const first = words(q.key)[0] || ''
  if (q.name.includes('*') || !/^[A-Z]/.test(first)) return q.name
  const at = q.name.split(/(\s+)/).findIndex((w) => w === first)
  return q.name
    .split(/(\s+)/)
    .map((w, i) => (i === at ? '*' + w + '*' : w))
    .join('')
}
// The words of a sentence in another order: «your - What - is - name?».
export function scramble(sentence, shuffle) {
  const list = words(sentence)
  for (let i = 0; i < 20 && list.length > 1; i++) {
    const next = shuffle(list)
    if (next.join(' ') !== list.join(' ')) return next.join(' - ')
  }
  return list.join(' - ')
}
const lines = (n) => '<div class="lines">' + '<i></i>'.repeat(n) + '</div>'
function examItem({ q, number }, { lang, num, key, width, showPoints }) {
  // The answers are kept with the digits 0-9, and are printed with the digits of the paper.
  const marks = showPoints ? '<span class="points">(' + num(q.points) + ')</span>' : '',
    right = key && q.key != null ? num(q.key) : '',
    answer = key ? '<div class="answer">' + e(right) + '</div>' : '',
    hasGap = q.name.match(dots)
  let text = rich(
      q.type === 'رتّب' ? scrambled(q) : q.name,
      q.type === 'أكمل' && hasGap?.length === 1 && right,
    ),
    under = ''
  if (q.type === 'اختيار') {
    const names = optionNames(q, lang)
    under =
      '<div class="options" style="grid-template-columns:repeat(' +
      across(q.options, width) +
      ',1fr)">' +
      q.options
        .map(
          (x, i) =>
            '<div' +
            (key && String(i + 1) === q.key ? ' class="right"' : '') +
            '><b>' +
            names[i] +
            '</b><span dir="auto">' +
            e(x) +
            '</span></div>',
        )
        .join('') +
      '</div>'
  } else if (q.type === 'صح أو خطأ')
    text += '<span class="bracket">(<b>' + (key ? (q.key === '1' ? '✓' : '✗') : '') + '</b>)</span>'
  else if (q.type === 'أكمل') {
    if (!hasGap) text += '<span class="gap wide">' + (key ? '<b>' + e(right) + '</b>' : '') + '</span>'
    else if (key && hasGap.length > 1) under = answer
  } else
    under = key ? answer : lines(['رتّب', 'صوّب'].includes(q.type) ? 1 : Math.min(8, Math.max(2, q.points)))
  return (
    '<div class="item ' +
    (q.options.length ? 'choice' : 'open') +
    '"><b class="no">' +
    num(number) +
    '</b><div class="ask"><div class="text">' +
    text +
    marks +
    '</div>' +
    (q.image ? '<img class="shot" src="' + e(q.image) + '" alt="">' : '') +
    under +
    (key && q.explain ? '<div class="why">' + e(q.explain) + '</div>' : '') +
    '</div></div>'
  )
}
function examHead(part, i, { t, num, look, key }) {
  const n = Math.max(0, ...part.items.map((x) => x.q.options.length)),
    title = look.heads?.[part.type] || t.heads[part.type](n)
  return (
    '<div class="head keep"><b class="badge">' +
    num(i + 1) +
    '</b><b class="grow">' +
    e(title) +
    ': <span class="worth">(' +
    num(t.marks(part.points)) +
    ')</span></b>' +
    (key ? '' : '<span class="score"><i></i><b>' + num(part.points) + '</b></span>') +
    '</div>'
  )
}
// The headings of a paper as the teacher finds them in the options.
export const examHeads = (questions, lang) =>
  sections(questions).map((p) => [
    p.type,
    texts[lang].heads[p.type](Math.max(0, ...p.items.map((x) => x.q.options.length))),
  ])
const line = (label, value = '') =>
  '<div class="line"><b>' + e(label) + '</b><span class="fit">' + (value ? e(value) : '') + '</span></div>'
// The words of a paper that the teacher may change before printing.
export function examWords(x, info, lang) {
  const t = texts[lang],
    ar = texts.ar,
    year = x.date.slice(0, 4),
    month = (style, locale = t.locale) =>
      new Intl.DateTimeFormat(locale, { month: 'long', timeZone: 'UTC', ...style }).format(
        new Date(x.date + 'T12:00:00Z'),
      ),
    // A name written in English stands beside the date, and the full Arabic line keeps the rest.
    foreign = latin.test(x.name) && !arabic.test(x.name),
    native = arabic.test((info.subject || '') + (info.grade || '')),
    dated = (text) => (text.includes(year) ? text : text + ' ' + year),
    named = foreign
      ? // «October Test» names the month of its date, so the Arabic line says it as well.
        'امتحان' +
        (x.name.toLowerCase().includes(month({}, 'en-GB').toLowerCase())
          ? ' شهر ' + month({}, ar.locale)
          : '')
      : /^(امتحان|اختبار|تقييم|مراجع|واجب|كويز|تدريب|نموذج)/.test(x.name)
        ? x.name
        : 'امتحان ' + x.name
  return {
    tab: t.tests(month()),
    title:
      foreign && !native
        ? dated([x.name, info.subject, info.grade].filter(Boolean).join(' • '))
        : dated(
            [
              named,
              info.subject && (arabic.test(info.subject) ? 'في ' + ar.subject(info.subject) : info.subject),
              info.grade &&
                (arabic.test(info.grade) ? 'للصف ' + info.grade.replace(/^(ال)?صف\s+/, '') : info.grade),
            ]
              .filter(Boolean)
              .join(' '),
          ),
    place: info.center || info.teacher,
    period: foreign ? dated(x.name) : month({ year: 'numeric' }),
    end: t.end,
  }
}
export function examPaper(x, code, key, info, look = {}) {
  const questions = x.models[code],
    lang = look.lang || paperLanguage(questions),
    t = texts[lang],
    side = lang === 'en' ? 'ltr' : 'rtl',
    asked = questions.map((q) => q.name + q.options.join('')).join(''),
    // Numbers are printed in the digits that the questions are typed in.
    east = lang === 'ar' && (asked.match(/[٠-٩]/g) || []).length > (asked.match(/[0-9]/g) || []).length,
    num = (s) => (east ? eastern(s) : String(s)),
    says = { ...examWords(x, info, lang), ...Object.fromEntries(Object.entries(look).filter((p) => p[1])) },
    design = known(examDesigns, look.design),
    columns = look.columns === 2 && !key ? 2 : 1,
    room = { small: 104, normal: 92, large: 78 },
    size = room[look.size] ? look.size : 'normal',
    ctx = {
      t,
      lang,
      num,
      key,
      look,
      width: room[size] / columns - (columns > 1 ? 4 : 0),
    },
    parts = sections(questions),
    total = num(x.max),
    phone = look.phone === false ? '' : info.contact,
    foot =
      '<div class="foot"><b class="fit">' +
      e(info.teacher) +
      '</b><span class="folio" data-of="' +
      t.of +
      '" data-east="' +
      (east ? 1 : '') +
      '"></span><b class="fit" dir="ltr">' +
      e(phone) +
      '</b></div>',
    fill = '<div class="fills">' + '<div class="fill"></div>'.repeat(columns) + '</div>',
    who =
      '<div class="who"><div class="lineBox">' +
      '<div class="pair">' +
      line(t.name) +
      line(t.code) +
      '</div><div class="pair">' +
      line(t.group, info.group) +
      line(t.date, num(x.date.split('-').reverse().map(Number).join('/'))) +
      '</div></div><div class="total"><b>' +
      total +
      '</b><i>' +
      e(t.mark) +
      '</i></div></div>',
    model = '<div class="model"><span>' + t.model + '</span><b>' + code + '</b></div>',
    open =
      '<div class="leaf exam d-' +
      design +
      ' ' +
      size +
      (columns > 1 ? ' columns' : '') +
      (key ? ' key' : '') +
      '" translate="no" lang="' +
      lang +
      '" dir="' +
      side +
      '" style="' +
      (design === 'plain' ? '' : inks(info.color)) +
      '">',
    logo = info.logo ? '<img class="logo" src="' + e(info.logo) + '" alt="">' : '',
    dir = (text) => (arabic.test(text) ? 'rtl' : 'ltr'),
    title = '<div class="title" dir="' + dir(says.title) + '">' + e(num(says.title)) + '</div>',
    subject = info.subject ? t.subject(info.subject) : info.group || '',
    note = x.instructions ? '<div class="note">' + e(x.instructions) + '</div>' : '',
    banner = key ? '<div class="banner">' + t.answers + '</div>' : ''
  const top = {
    book:
      '<div class="top">' +
      logo +
      '<div class="owner fit">' +
      e(info.grade || info.group) +
      '</div><div class="tab">' +
      e(num(says.tab)) +
      '</div></div><div class="grid3"><div>' +
      e(says.place) +
      '</div>' +
      model +
      '<div>' +
      e(num(says.period)) +
      '</div><div>' +
      e(subject) +
      '</div><div>' +
      t.time +
      ': ' +
      num(t.minutes(x.duration)) +
      '</div>' +
      title +
      '</div>',
    cover:
      '<div class="plate">' +
      corner(side, 110, 299) +
      logo +
      '<div class="grow"><div class="over">' +
      e(says.place) +
      '</div>' +
      title +
      '<div class="chips"><span>' +
      e(num(says.period)) +
      '</span><span>' +
      num(t.minutes(x.duration)) +
      '</span><span>' +
      num(t.marks(x.max)) +
      '</span></div></div>' +
      model +
      '</div>',
    plain:
      '<div class="rule"><div>' +
      e(says.place) +
      '<br>' +
      e(subject) +
      '</div>' +
      model +
      '<div>' +
      e(num(says.period)) +
      '<br>' +
      t.time +
      ': ' +
      num(t.minutes(x.duration)) +
      '</div></div>' +
      title,
  }[design]
  const small =
    '<div class="again"><b>' + e(num(says.title)) + '</b><span>' + t.model + ' ' + code + '</span></div>'
  // The student writes the name on the first sheet, above or below the questions.
  const below = design === 'book'
  const blocks = parts.flatMap((part, i) => [
    examHead(part, i, ctx),
    ...part.items.map((item) => examItem(item, { ...ctx, showPoints: !part.even })),
  ])
  if (!key) blocks.push('<div class="end">' + e(num(says.end)) + '</div>')
  return (
    '<div class="pages" data-size="A4"><template>' +
    open +
    top +
    banner +
    (key || below ? '' : who) +
    note +
    fill +
    (!key && below ? who : '') +
    foot +
    '</div>' +
    open +
    small +
    fill +
    foot +
    '</div><div class="flow">' +
    blocks.join('') +
    '</div></template></div>'
  )
}

// --- Receipts, reports and lists ---
// The letterhead is the logo's outline laid flat: a spine with two rings and a round far side.
const contacts = (info) => [info.specialty, info.center, info.contact, info.location].filter(Boolean)
export const letterhead = (info) =>
  '<div class="letter"><i class="spine"></i><i class="ring"></i><i class="ring"></i>' +
  (info.logo ? '<img src="' + e(info.logo) + '" alt="">' : symbol()) +
  '<div class="grow"><h2>' +
  e(info.teacher) +
  '</h2><div>' +
  contacts(info)
    .map((x) => '<bdi>' + e(x) + '</bdi>')
    .join(' · ') +
  '</div></div></div>'
export const titled = (text) => '<h3 class="docTitle"><span>' + e(text) + '</span></h3>'
const cells = (tag, row) =>
  '<tr>' + row.map((v) => '<' + tag + '>' + e(v) + '</' + tag + '>').join('') + '</tr>'
const grid = (head, rows) =>
  '<table><thead>' +
  cells('th', head) +
  '</thead><tbody>' +
  rows.map((row) => cells('td', row)).join('') +
  '</tbody></table>'
// On a narrow screen a wide table slides under the finger and the page stays in its place. Paper shows all of it.
const sliding = (head, rows) => '<div class="sliding">' + grid(head, rows) + '</div>'
// A class list for paper, where nothing slides sideways: all its columns stand between the margins.
export const listPaper = (head, rows) =>
  '<div class="listPaper onPaper"><div>' + grid(head, rows) + '</div></div>'
// A receipt slip fills half a page, so the family's copy and the teacher's copy share one sheet.
export function receiptSlips(r, info) {
  const slip = (copy, css) =>
    '<div class="slip ' +
    css +
    '">' +
    letterhead(info) +
    '<div class="slipHead"><b class="tab">' +
    e(r.title) +
    '</b><span>' +
    e(r.when) +
    '</span></div>' +
    sliding(r.head, r.rows) +
    '<div class="net"><span class="grow">صافي المقبوض</span><b>' +
    e(r.net) +
    '</b></div><div class="slipFoot"><small class="grow">' +
    r.note.map((x) => '<span>' + e(x) + '</span>').join(' • ') +
    '</small><div class="sign"><small>التوقيع</small>' +
    (info.sign ? '<img src="' + e(info.sign) + '" alt="">' : '') +
    '</div></div><small class="copy onPaper">' +
    copy +
    '</small></div>'
  return (
    slip('نسخة ولي الأمر', '') +
    '<div class="cut onPaper"></div>' +
    slip('نسخة المدرّس', 'onPaper').replace('<div', '<div aria-hidden="true"')
  )
}
// The words of a report. The page and the files that Android draws have the same ones.
export const reportWords = {
  title: 'تقرير الطالب',
  exams: 'الامتحانات',
  lessons: 'الدروس',
  columns: ['الدرس', 'المكتسب', 'الأسئلة', 'المتابعة'],
  plan: 'خطة المتابعة',
  signs: ['توقيع ولي الأمر', 'توقيع المدرّس'],
}
const bar = (percent) =>
  '<div class="bar100"><i style="width:' + Math.max(0, Math.min(100, percent)) + '%"></i></div>'
export function reportBody(r, info) {
  const block = (title, html) => (html ? '<div class="block"><h3>' + title + '</h3>' + html + '</div>' : '')
  return (
    '<div class="about">' +
    face(r.student) +
    '<div class="grow"><h2 translate="no">' +
    e(r.student.name) +
    '</h2><div translate="no">' +
    e(r.student.group) +
    '</div><div class="spell"><b>كود ' +
    e(r.student.code) +
    '</b><span>' +
    e(r.period) +
    '</span></div></div></div><div class="figures">' +
    r.figures
      .map(
        ([label, value, note, percent]) =>
          '<div><small>' +
          e(label) +
          '</small><b>' +
          e(value) +
          '</b>' +
          (percent == null ? '' : bar(percent)) +
          '<small>' +
          e(note) +
          '</small></div>',
      )
      .join('') +
    '</div>' +
    block(
      reportWords.exams,
      r.exams
        .map(
          ([name, when, mark, percent]) =>
            '<div class="examRow"><div><b translate="no">' +
            e(name) +
            '</b><small>' +
            e(when) +
            '</small></div>' +
            (percent == null ? '<i></i>' : bar(percent)) +
            '<b>' +
            e(mark) +
            '</b></div>',
        )
        .join('') + (r.change ? '<small>' + e(r.change) + '</small>' : ''),
    ) +
    block(reportWords.lessons, r.lessons.length && sliding(reportWords.columns, r.lessons)) +
    '<div class="block plan"><h3>' +
    reportWords.plan +
    '</h3><p>' +
    e(r.plan) +
    '</p></div>' +
    block('ملحوظة للأسرة', r.note && '<p translate="no">' + e(r.note) + '</p>') +
    (r.money ? '<div class="net"><b>' + e(r.money) + '</b></div>' : '') +
    '<div class="signs"><div><span>' +
    reportWords.signs[0] +
    '</span><b></b></div><i></i><div><span>' +
    reportWords.signs[1] +
    '</span><b>' +
    (info.sign ? '<img src="' + e(info.sign) + '" alt="">' : '') +
    '</b></div></div>'
  )
}
// The same report as data, for the file of each family: Reports.java draws it. «say» puts the app's own words in the
// language of the screen, and names stay as they are.
export function reportFiles(reports, info, say = (text) => text) {
  const words = (list) => list.map((x) => (typeof x === 'string' ? say(x) : x)),
    // Without this mark a phone number after Latin letters changes its place.
    dot = ' · ' + (info.dir === 'rtl' ? '\u200f' : '\u200e')
  return {
    title: say(reportWords.title),
    exams: say(reportWords.exams),
    lessons: say(reportWords.lessons),
    columns: words(reportWords.columns),
    plan: say(reportWords.plan),
    signs: words(reportWords.signs),
    dir: info.dir,
    tones: tones(info.color),
    teacher: info.teacher,
    details: contacts(info).join(dot),
    logo: info.logo || '',
    sign: info.sign || '',
    students: reports.map((r) => ({
      code: r.student.code,
      name: r.student.name,
      group: r.student.group,
      photo: r.student.photo || '',
      spell: say('كود ' + r.student.code) + ' • ' + r.period,
      figures: r.figures.map(words),
      exams: r.exams.map(([name, ...rest]) => [name, ...words(rest)]),
      change: say(r.change),
      lessons: r.lessons.map((row) => words(row).map(String)),
      plan: say(r.plan),
    })),
  }
}

// --- Student cards ---
export const cardDesigns = [
  ['cover', 'دفترينو'],
  ['book', 'كتاب'],
  ['plain', 'موفّر للحبر'],
]
// The logo's outline holds the photo, or the first letter of the name when there is no photo.
const face = (s) =>
  '<div class="face">' +
  (s.photo
    ? '<img class="photo" src="' + e(s.photo) + '" alt="">'
    : '<b translate="no">' + e([...s.name][0]) + '</b>') +
  '</div>'
const card = (s, info) =>
  '<div class="card">' +
  corner(info.dir, 184, 184) +
  '<div class="cardTop">' +
  (info.logo ? '<img src="' + e(info.logo) + '" alt="">' : symbol()) +
  '<div class="grow"><b class="fit">' +
  e(info.teacher) +
  '</b><small class="fit">' +
  [info.specialty, info.center]
    .filter(Boolean)
    .map((x) => '<bdi>' + e(x) + '</bdi>')
    .join(' • ') +
  '</small></div></div><div class="cardMain">' +
  face(s) +
  '<div class="grow"><b class="cardName fit" translate="no">' +
  e(s.name) +
  '</b><small class="fit" translate="no">' +
  e(s.group) +
  '</small>' +
  (s.note ? '<small class="fit" translate="no">' + e(s.note) + '</small>' : '') +
  '<div class="cardTags"><span class="cardNo">كود ' +
  e(s.code) +
  '</span>' +
  (s.year ? '<span>' + e(s.year) + '</span>' : '') +
  '</div></div></div>' +
  (s.bars
    ? '<img class="bars" src="' + s.bars + '" alt="">'
    : info.location || info.contact
      ? '<div class="cardEnd"><span class="fit"><bdi>' +
        e(info.location || '') +
        '</bdi></span><b dir="ltr">' +
        e(info.contact || '') +
        '</b></div>'
      : '') +
  '</div>'
// Ten cards of the bank-card size fill one A4 page.
export function cardPages(list, info, look) {
  const pages = [],
    design = known(cardDesigns, look)
  for (let i = 0; i < list.length; i += 10)
    pages.push(
      '<div class="leaf cards d-' +
        design +
        '" dir="' +
        info.dir +
        '" style="' +
        (design === 'plain' ? '' : inks(info.color)) +
        '">' +
        list
          .slice(i, i + 10)
          .map((s) => card(s, info))
          .join('') +
        '</div>',
    )
  return '<div class="pages">' + pages.join('') + '</div>'
}

// --- Certificates ---
export const certificateDesigns = [
  ['cover', 'دفترينو'],
  ['book', 'كلاسيك'],
  ['plain', 'موفّر للحبر'],
]
const medal =
  '<svg class="medal" viewBox="0 0 100 132" aria-hidden="true"><path class="ribbon" d="M27 78 L17 130 L36 116 L47 132 L52 86 Z M73 78 L83 130 L64 116 L53 132 L48 86 Z"/><path class="rosette" d="' +
  Array.from({ length: 32 }, (_, i) => {
    const r = i % 2 ? 43 : 49,
      a = (i * Math.PI) / 16
    return (i ? 'L' : 'M') + (50 + r * Math.sin(a)).toFixed(1) + ' ' + (50 - r * Math.cos(a)).toFixed(1)
  }).join(' ') +
  ' Z"/><circle class="disc" cx="50" cy="50" r="34"/><path class="star" d="M50 27 L56.5 41.6 L72 43 L60.3 53.4 L63.8 69 L50 60.8 L36.2 69 L39.7 53.4 L28 43 L43.5 41.6 Z"/></svg>'
export const certificatePages = (people, words, info, look) =>
  '<div class="pages">' +
  people
    .map(
      (name) =>
        '<div class="leaf wide award d-' +
        known(certificateDesigns, look) +
        '" dir="' +
        info.dir +
        '" style="' +
        (look === 'plain' ? '' : inks(info.color)) +
        '"><i class="corner one"></i><i class="corner two"></i>' +
        symbol('ghost') +
        '<div class="frame"><div class="from">' +
        (info.logo ? '<img src="' + e(info.logo) + '" alt="">' : symbol()) +
        '<div><b translate="no">' +
        e(info.teacher) +
        '</b><small translate="no">' +
        e([info.specialty, info.center].filter(Boolean).join(' • ')) +
        '</small></div></div><h1 class="fit">' +
        e(words.title) +
        '</h1><p class="given">تُمنح هذه الشهادة إلى</p><div class="winner fit" translate="no">' +
        e(name) +
        '</div><p class="reason fit">' +
        e(words.body) +
        '</p><div class="signs"><div><span>التاريخ</span><b>' +
        e(words.date) +
        '</b></div>' +
        medal +
        '<div><span>التوقيع</span><b translate="no">' +
        (info.sign ? '<img src="' + e(info.sign) + '" alt="">' : '') +
        e(info.teacher) +
        '</b></div></div></div></div>',
    )
    .join('') +
  '</div>'

// The shaded answer sheet. Nothing dark stands near its corner squares, because the reader looks for them there.
export const answerPage = (x, picture, info) =>
  '<div class="pages"><div class="leaf answers" translate="no" dir="' +
  (examLanguage(x) === 'en' ? 'ltr' : 'rtl') +
  '" style="' +
  inks(info.color) +
  '"><div class="again"><b>' +
  e(x.name) +
  '</b><span>' +
  e([info.teacher, info.group].filter(Boolean).join(' • ')) +
  '</span></div><img src="' +
  picture +
  '" alt=""></div></div>'

// --- Laying blocks out on pages ---
const over = (n) => n.scrollHeight > n.clientHeight + 1
// The last two columns end at the same height, unless they stand on different pages.
function balance([a, b]) {
  if (!b || a.parentNode !== b.parentNode) return
  const list = [...a.children, ...b.children],
    sizes = list.map((n) => n.offsetHeight),
    sum = (from, to) => sizes.slice(from, to).reduce((n, x) => n + x, 0)
  let best = a.children.length,
    high = Math.max(sum(0, best), sum(best))
  for (let i = 1; i < list.length; i++) {
    const h = Math.max(sum(0, i), sum(i))
    if (h < high && !list[i - 1].matches('.keep')) [best, high] = [i, h]
  }
  a.append(...list.slice(0, best))
  b.append(...list.slice(best))
}
// Moves the blocks of a template to as many pages as they need. A heading never stays alone at the foot of a page.
function flow(box, parts, snug) {
  const [first, next, source] = parts.map((n) => document.importNode(n, true)),
    slots = []
  for (const old of box.querySelectorAll('.leaf')) old.remove()
  const open = () => {
    const page = slots.length ? next.cloneNode(true) : first
    page.classList.toggle('snug', snug)
    box.append(page)
    slots.push(...page.querySelectorAll('.fill'))
  }
  open()
  let at = 0
  const slot = () => {
    if (!slots[at]) open()
    return slots[at]
  }
  // A block higher than a whole page is made smaller rather than cut.
  const shrink = (n) => {
    for (let size = 95; size > 40 && over(slot()); size -= 5) n.style.fontSize = size + '%'
  }
  for (const block of [...source.children]) {
    slot().append(block)
    if (!over(slot())) continue
    if (block.matches('.end')) {
      block.remove()
      continue
    }
    const moved = [block]
    while (moved[0].previousElementSibling?.matches('.keep')) moved.unshift(moved[0].previousElementSibling)
    if (moved.length === slot().children.length) {
      shrink(block)
      continue
    }
    at++
    slot().append(...moved)
    if (over(slot())) shrink(block)
  }
  balance(slots.slice(-2))
  // The free room at the foot of a page is shared between its lines.
  for (const n of slots) {
    const items = [...n.children],
      last = items[items.length - 1]
    if (!last) continue
    const free =
      n.getBoundingClientRect().height - (last.offsetTop + last.offsetHeight - items[0].offsetTop) - 14
    if (free > 0 && items.length > 1) n.style.setProperty('--air', Math.min(15, free / items.length) + 'px')
  }
  return box.querySelectorAll('.leaf').length
}
// Pages keep their printed size in millimetres. On the screen they shrink to its width.
export function fitPages(root) {
  for (const box of root.querySelectorAll('.pages')) {
    const page = box.querySelector('.leaf')
    if (page) box.style.setProperty('--fit', Math.min(1, box.clientWidth / page.offsetWidth))
  }
}
const faces = ['500 16px NotoSans', '500 16px NotoArabic', '700 16px Kufi', '700 16px Cairo']
// Android enlarges the letters of a page as the owner of the phone asked. Paper keeps the size it was designed for.
function steadyText() {
  // The height of a line follows the enlarged letters in every version of the browser. The width of 1em does not.
  const probe = document.createElement('i')
  probe.style.cssText = 'position:absolute;visibility:hidden;font-size:100px;line-height:1'
  probe.textContent = 'x'
  document.body.append(probe)
  const zoom = probe.getBoundingClientRect().height / 100
  probe.remove()
  document.documentElement.style.setProperty('--pt', 1 / (zoom || 1) + 'pt')
}
// A list with many columns takes smaller letters on paper instead of losing the last ones. Words break in the middle
// only where the letters would be too small to read.
function fitList(list) {
  const table = list.querySelector('table'),
    long = () => table.offsetWidth > table.parentNode.clientWidth
  let size = 100
  const shrink = (least) => {
    while (size > least && long()) list.style.setProperty('--small', (size -= 5) / 100)
  }
  list.classList.add('measured')
  shrink(60)
  list.classList.toggle('tight', long())
  shrink(40)
  list.classList.remove('measured')
}
export async function layoutPages(root) {
  steadyText()
  const boxes = [...root.querySelectorAll('.pages')],
    lists = [...root.querySelectorAll('.listPaper')]
  if (!boxes.length && !lists.length && !root.querySelector('.sheet')) return
  // Paper has a font that the screen may not have used yet. A print that starts without it comes out with no words.
  await Promise.all(faces.map((f) => document.fonts.load(f, 'أبجد Abc 123').catch(() => {})))
  lists.forEach(fitList)
  for (const box of boxes) {
    const template = box.querySelector('template')
    if (template) {
      const parts = [...template.content.children]
      // A picture has to be known before its page is measured.
      await Promise.all(
        [...template.content.querySelectorAll('img')].map(async (n) => {
          const img = new Image()
          img.src = n.getAttribute('src')
          await img.decode().catch(() => {})
          if (!img.naturalWidth) return
          n.width = img.naturalWidth
          n.height = img.naturalHeight
        }),
      )
      if (!box.isConnected) return
      const pages = flow(box, parts, false)
      // Slightly closer lines are better than one more sheet for every student.
      if (pages > 1 && flow(box, parts, true) >= pages) flow(box, parts, false)
    }
    // A long name takes a smaller size instead of losing its end.
    for (const n of box.querySelectorAll('.fit')) {
      const long = () => n.scrollWidth > n.clientWidth + 1
      if (n.matches('.cardName') && long()) n.classList.add('two')
      for (let size = 95; size >= 45 && (long() || over(n)); size -= 5)
        n.style.fontSize = 'calc(var(--size) * ' + size / 100 + ')'
      if (!long() && !over(n)) n.style.overflow = 'visible'
    }
    const pages = box.querySelectorAll('.leaf')
    pages.forEach((page, i) => {
      for (const n of page.querySelectorAll('.folio')) {
        const text = pages.length > 1 ? i + 1 + ' ' + n.dataset.of + ' ' + pages.length : '1'
        n.textContent = n.dataset.east ? eastern(text) : text
      }
    })
    box.classList.add('ready')
  }
  fitPages(root)
}
