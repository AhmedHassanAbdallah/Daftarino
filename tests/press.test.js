import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync, writeFileSync } from 'node:fs'
import {
  accentOf,
  answerPage,
  cardPages,
  certificatePages,
  examDesigns,
  examHeads,
  examPaper,
  examWords,
  inks,
  letterhead,
  listPaper,
  plainText,
  questionLabel,
  receiptSlips,
  reportBody,
  reportFiles,
  scramble,
  sections,
} from '../app/src/main/assets/print.js'
import {
  examLanguage,
  forms,
  optionNames,
  optionNumber,
  paperLanguage,
  questionTypes,
} from '../app/src/main/assets/exams.js'
import { translated } from '../app/src/main/assets/english.js'
const ask = (type, name, options = [], key = '1', points = 1) => ({ type, name, options, key, points })
const info = {
  teacher: 'أ. مريم حسن',
  contact: '01000000000',
  center: 'سنتر النور',
  specialty: 'رياضيات',
  subject: 'رياضيات',
  grade: 'الثالث الإعدادي',
  group: 'السبت',
  dir: 'rtl',
  color: '#503CE4',
}
const exam = (list, more = {}) => ({
  id: 'abcdef1234',
  name: 'شهر أكتوبر',
  date: '2026-10-20',
  duration: 60,
  max: list.reduce((n, q) => n + q.points, 0),
  instructions: '',
  models: { A: list },
  ...more,
})
const text = (html) => html.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ')

test('questions of one kind stand together, and older exams keep their order and numbers', () => {
  const list = [
    ask('مقالي', 'اشرح', [], 'لأن', 3),
    ask('اختيار', 'كام؟', ['1', '2']),
    ask('صح أو خطأ', 'صح؟', ['صح', 'خطأ']),
  ]
  for (const questions of Object.values(forms(list)))
    assert.deepEqual(
      questions.map((q) => q.type),
      ['اختيار', 'صح أو خطأ', 'مقالي'],
    )
  const many = [...Array(9)].map((_, i) => ask(questionTypes[i % 3], 'سؤال ' + i)),
    parts = sections(forms(many).B)
  assert.deepEqual(
    parts.map((p) => [p.type, p.items.map((x) => x.number)]),
    [
      ['اختيار', [1, 2, 3]],
      ['صح أو خطأ', [1, 2, 3]],
      ['أكمل', [1, 2, 3]],
    ],
  )
  assert.equal(questionLabel(parts, 4), 'س2 رقم 2')
  // Marks were entered for an exam that was saved in a mixed order, so its paper stays as it was.
  const mixed = [many[0], many[1], many[3]],
    whole = sections(mixed)
  assert.equal(whole.length, 1)
  assert.equal(questionLabel(whole, 2), '3')
  // Choices only are counted through, as on the bubble sheet.
  const choices = [ask('اختيار', 'أ', ['1', '2']), ask('صح أو خطأ', 'ب', ['صح', 'خطأ'])]
  assert.deepEqual(
    sections(choices).map((p) => p.items[0].number),
    [1, 2],
  )
  assert.equal(sections([list[0], { ...list[0], points: 1 }])[0].even, false)
})
test('an answer is understood by its letter, its number or its words, and never guessed', () => {
  const numbers = ['2', '٤', '6', '8']
  assert.equal(optionNumber('ب', numbers), '2')
  assert.equal(optionNumber('B', numbers), '2')
  assert.equal(optionNumber(' (ج) ', numbers), '3')
  assert.equal(optionNumber('ا', numbers), '1')
  assert.equal(optionNumber('هـ', ['1', '2', '3', '4', '5']), '5')
  assert.equal(optionNumber('3', numbers), '3')
  assert.equal(optionNumber('8', numbers), '4')
  // «4» is the second choice, and also the number of the last one.
  assert.equal(optionNumber('4', numbers), '')
  assert.equal(optionNumber('٤', numbers), '')
  assert.equal(optionNumber('2', numbers), '')
  assert.equal(optionNumber('2', ['1', '2', '3']), '2')
  assert.equal(optionNumber('القاهرة', ['أسوان', 'القاهرة']), '2')
  assert.equal(optionNumber('د', ['1', '2', '3']), '')
  const either = ['صح', 'خطأ']
  for (const [typed, key] of [
    ['صح', '1'],
    ['✓', '1'],
    ['True', '1'],
    ['غلط', '2'],
    ['✗', '2'],
    ['2', '2'],
    ['يمكن', ''],
  ])
    assert.equal(optionNumber(typed, either), key, typed)
  assert.deepEqual(optionNames(ask('اختيار', '', ['1', '2', '3']), 'en'), ['a', 'b', 'c'])
  assert.deepEqual(optionNames(ask('صح أو خطأ', '', either), 'ar'), either)
  assert.equal(optionNames(ask('اختيار', '', [...Array(9)].map(String)), 'ar')[8], '9')
})
test('the paper speaks the language of its questions unless the teacher chose another', () => {
  const english = [ask('اختيار', 'She is ..........', ['tall', 'fun']), ask('أكمل', 'It ..........')],
    arabic = [ask('اختيار', 'مرادف happy ..........', ['a', 'b'])]
  assert.equal(paperLanguage(english), 'en')
  assert.equal(paperLanguage(arabic), 'ar')
  assert.equal(examLanguage(exam(english)), 'en')
  assert.equal(examLanguage(exam(english, { paper: { lang: 'ar' } })), 'ar')
  assert.match(examPaper(exam(english), 'A', false, info), /lang="en" dir="ltr"/)
  assert.match(examPaper(exam(arabic), 'A', false, info), /lang="ar" dir="rtl"/)
  assert.match(answerPage(exam(english), 'data:,', info), /translate="no" dir="ltr"/)
  assert.deepEqual(examHeads(english, 'en')[0], ['اختيار', 'Choose the correct answer from a, or b'])
})
test('the paper of a student never holds an answer', () => {
  const list = [
      { ...ask('اختيار', 'كام؟', ['واحد', 'اتنين', 'تلاتة'], '3'), explain: 'سر الشرح' },
      ask('صح أو خطأ', 'الأرض كرة', ['صح', 'خطأ'], '1'),
      ask('أكمل', 'عاصمة مصر ..........', [], 'سر القاهرة'),
      ask('رتّب', 'ball - The - red - is', [], 'The ball is red'),
      ask('صوّب', 'عاصمة مصر *أسوان*', [], 'سر التصويب'),
      ask('مقالي', 'اشرح', [], 'سر المقال', 3),
    ],
    x = exam(list)
  for (const [design] of examDesigns) {
    const paper = examPaper(x, 'A', false, info, { design }),
      key = examPaper(x, 'A', true, info, { design })
    assert.doesNotMatch(paper, /سر |The ball is red|class="right"|class="answer"|class="why"|✓<\/b>|✗<\/b>/)
    for (const word of [
      'سر الشرح',
      'سر القاهرة',
      'The ball is red',
      'سر التصويب',
      'سر المقال',
      'class="right"',
      '✓</b>',
    ])
      assert.ok(key.includes(word), design + ' ' + word)
    assert.match(text(key), /نموذج الإجابة/)
    // Whoever sees the pages of one design apart still knows the version.
    assert.equal(paper.match(/>A</g).length + paper.match(/نموذج A/g).length, 2)
  }
})
test('the key is printed in the digits that the questions are typed in', () => {
  const list = [
      ask('أكمل', 'ناتج ٥ + ١٠ = ..........', [], '15'),
      ask('أكمل', 'ناتج ٢٠ + ٥', [], '25'),
      ask('مقالي', 'اجمع ٣٠ + ٥', [], '35', 2),
    ],
    key = text(examPaper(exam(list), 'A', true, info)),
    latin = list.map((q) => ({ ...q, name: q.name.replace(/[٠-٩]/g, (d) => d.charCodeAt(0) - 1632) }))
  for (const answer of ['١٥', '٢٥', '٣٥']) assert.ok(key.includes(answer), answer)
  assert.doesNotMatch(key, /15|25|35/)
  for (const answer of ['15', '25', '35'])
    assert.ok(text(examPaper(exam(latin), 'A', true, info)).includes(answer), answer)
})
test('a card has a strip at its foot only when there is something to write on it', () => {
  const student = { name: 'نور أحمد علي', group: 'السبت', code: '1001' },
    strip = (who, more = {}) => cardPages([{ ...student, ...more }], who, 'cover').includes('cardEnd')
  assert.ok(strip(info))
  assert.ok(strip({ ...info, contact: '', location: 'شارع النصر' }))
  assert.ok(!strip({ ...info, contact: '', location: '' }))
  assert.ok(!strip(info, { bars: 'data:image/png;base64,AAAA' }))
})
test('what the teacher types cannot break a printed page', () => {
  const evil = '<img src=x onerror=alert(1)>"\'&',
    list = [ask('اختيار', evil, [evil, evil]), ask('أكمل', evil + ' ......', [], evil)],
    who = Object.fromEntries(
      Object.keys(info).map((k) => [k, k === 'color' || k === 'dir' ? info[k] : evil]),
    ),
    look = { title: evil, tab: evil, place: evil, period: evil, end: evil, heads: { اختيار: evil } },
    student = { name: evil, group: evil, code: evil, note: evil, year: evil },
    pages = [
      examPaper(exam(list, { name: evil, instructions: evil }), 'A', true, who, look),
      letterhead(who),
      listPaper([evil], [[evil]]),
      cardPages([student], who, 'cover'),
      certificatePages([evil], { title: evil, body: evil, date: evil }, who, 'cover'),
      answerPage(exam(list, { name: evil }), 'data:,', who),
      receiptSlips({ title: evil, when: evil, head: [evil], rows: [[evil]], net: evil, note: [evil] }, who),
      reportBody(
        {
          student,
          period: evil,
          figures: [[evil, evil, evil, 50]],
          exams: [[evil, evil, evil, 50]],
          change: evil,
          lessons: [[evil, evil, evil, evil]],
          plan: evil,
          note: evil,
          money: evil,
        },
        who,
      ),
    ]
  // A design or a size that came with a changed backup is not a part of the page.
  const odd = [
    examPaper(exam(list), 'A', false, info, { design: evil, size: evil, columns: evil }),
    cardPages([student], info, evil),
    certificatePages(['نور'], { title: 'شهادة', body: '', date: '' }, info, evil),
  ]
  assert.match(odd[0], /class="leaf exam d-book normal"/)
  assert.match(odd[1], /class="leaf cards d-cover"/)
  assert.match(odd[2], /class="leaf wide award d-cover"/)
  for (const html of [...pages, ...odd]) {
    assert.doesNotMatch(html, /<img src=x/)
    assert.doesNotMatch(html, /undefined|\[object/)
    // A sign that is made safe twice comes out of the printer as '&amp;'.
    assert.doesNotMatch(html, /&amp;(amp|lt|gt|quot|#39);/)
  }
})
// What the app sends to Android for the file of each family. The emulators draw this very file, so it is kept beside
// their test. After a change here or in reportFiles: UPDATE=1 npm test, then look at the reports in the new pictures.
test('the reports that Android draws are made of what the page shows, in both languages', () => {
  const path = new URL('../app/src/androidTest/assets/reports.json', import.meta.url),
    saved = JSON.parse(readFileSync(path, 'utf8')),
    { logo, sign } = saved.ar,
    photo = saved.ar.students[0].photo
  const row = (name, date, got, max = 20) =>
    got == null ? [name, date, 'غائب', null] : [name, date, got + ' من ' + max, Math.round((100 * got) / max)]
  const usual = {
    student: { code: '1001', name: 'نور أحمد علي', group: 'تالتة إعدادي • السبت والثلاثاء', photo },
    period: '1/12/2026 – 25/12/2026',
    figures: [
      ['الحضور', '7 من 8', 'التأخير 1 • المشاركة 3', 88],
      ['متوسط الامتحانات', '79٪', '3 امتحانات', 79],
      ['الواجبات', '5 من 6', 'واجبات مسلّمة', 83],
    ],
    exams: [
      row('امتحان الوحدة الأولى', '3/12/2026', 14),
      row('مراجعة سريعة', '10/12/2026', 9, 10),
      row('امتحان شهر ديسمبر في الجبر والهندسة وحساب المثلثات', '17/12/2026', 31, 40),
      row('امتحان الوحدة الثانية', '20/12/2026'),
    ],
    change: 'آخر درجة أقل من اللي قبلها بـ 12 نقطة مئوية',
    lessons: [
      ['المعادلات', '12 من 14', 6, 'نقطة قوة'],
      ['حساب المثلثات والنسب المثلثية للزوايا الحادة', '9 من 16', 8, 'مراجعة'],
      ['الهندسة', '20 من 24', 9, 'نقطة قوة'],
    ],
    plan: 'مراجعة الدروس المحددة وإعادة حل التدريبات.',
  }
  const list = (length, make) => Array.from({ length }, (_, i) => make(i, i + 1))
  const long = {
    student: {
      code: '1002',
      name: 'عبد الرحمن محمد عبد العزيز السيد إبراهيم الشرقاوي',
      group: 'تالتة إعدادي • السبت والثلاثاء • مراجعة نهائية • الجمعة',
    },
    period: '1/9/2026 – 25/12/2026',
    figures: [usual.figures[0], usual.figures[1], ['الواجبات', '—', 'لا واجبات', null]],
    exams: list(22, (i, n) => row('امتحان الوحدة ' + n, (i % 28) + 1 + '/11/2026', 11 + ((i * 7) % 10))),
    change: 'آخر درجة أعلى من اللي قبلها بـ 5 نقاط مئوية',
    lessons: list(14, (i, n) => [
      'الدرس رقم ' + n,
      5 + (i % 5) + ' من 10',
      3,
      i % 5 > 2 ? 'نقطة قوة' : 'مراجعة',
    ]),
    plan: list(9, (i, n) => n + '. حل تدريبات الدرس رقم ' + n + '، وبعدها امتحان قصير في البيت.').join('\n'),
  }
  const empty = {
    student: { code: '1003', name: 'Laila Hossam', group: '' },
    period: usual.period,
    figures: [
      ['الحضور', '—', 'مفيش حصص في الفترة', null],
      ['متوسط الامتحانات', '—', 'لسه مفيش نتايج', null],
      ['الواجبات', '—', 'لا واجبات', null],
    ],
    exams: [],
    change: '',
    lessons: [],
    plan: usual.plan,
  }
  const teacher = { ...info, color: '#0f766e' },
    // In English the app counts in English before the words are put in its language.
    english = {
      ...usual,
      student: { ...usual.student, photo: null },
      figures: [usual.figures[0], ['متوسط الامتحانات', '79٪', '3 exams', 79], usual.figures[2]],
      change: 'آخر درجة أقل من اللي قبلها بـ 12 points',
    },
    made = {
      ar: reportFiles([usual, long, empty], { ...teacher, logo, sign }),
      en: reportFiles([english, empty], { ...teacher, dir: 'ltr' }, translated),
    }
  if (process.env.UPDATE) writeFileSync(path, JSON.stringify(made, null, 1) + '\n')
  else assert.deepEqual(JSON.parse(JSON.stringify(made)), saved)
  // Every word of the app has its English form, and the names stay as they are typed.
  const { teacher: a, details, students, ...words } = made.en
  assert.doesNotMatch(JSON.stringify(words), /[\u0600-\u06ff]/)
  assert.doesNotMatch(JSON.stringify(students[1]), /[\u0600-\u06ff]/)
  const { spell, figures, change, plan } = students[0]
  assert.doesNotMatch(JSON.stringify([spell, figures, change, plan]), /[\u0600-\u06ff]/)
  assert.equal(change, 'Last mark 12 points below the one before')
  assert.deepEqual([a, students[0].name], [info.teacher, usual.student.name])
  assert.match(details, /سنتر النور/)
  // The page has the same words: nothing is written twice.
  const page = reportBody({ ...usual, note: '', money: '' }, info)
  for (const text of [made.ar.exams, made.ar.lessons, made.ar.plan, ...made.ar.columns, ...made.ar.signs])
    assert.ok(page.includes('>' + text + '<'), text)
})
test('stars and dots are drawn as lines, and sums stay as they are typed', () => {
  assert.equal(plainText('حوّل *الكلمة* دي'), 'حوّل الكلمة دي')
  assert.equal(plainText('3*4*5 = ؟'), '3*4*5 = ؟')
  assert.equal(plainText('5 * 6 * 2'), '5 * 6 * 2')
  const paper = examPaper(exam([ask('أكمل', '7 * 8 = ..... و *تحته* خط')]), 'A', false, info)
  assert.match(paper, /7 \* 8 = <span class="gap"><\/span> و <u>تحته<\/u> خط/)
  const same = (list) => list
  assert.equal(scramble('one two', same), 'one - two')
  assert.equal(
    scramble('What is your name?', (list) => [...list].reverse()),
    'name? - your - is - What',
  )
})
test('the heading of a paper is built from what is known and nothing else', () => {
  const x = exam([ask('اختيار', 'كام؟', ['1', '2'])])
  assert.equal(examWords(x, info, 'ar').title, 'امتحان شهر أكتوبر في مادة رياضيات للصف الثالث الإعدادي 2026')
  assert.equal(examWords(x, info, 'ar').tab, 'امتحانات أكتوبر')
  assert.equal(
    examWords({ ...x, name: 'مراجعة نهائية 2026' }, { teacher: 'أ. مريم' }, 'ar').title,
    'مراجعة نهائية 2026',
  )
  const english = examWords({ ...x, name: 'October Test' }, info, 'en')
  assert.equal(english.tab, 'October Tests')
  assert.equal(english.period, 'October Test 2026')
  assert.equal(english.title, 'امتحان شهر أكتوبر في مادة رياضيات للصف الثالث الإعدادي 2026')
  assert.equal(
    examWords({ ...x, name: 'Unit 3' }, info, 'en').title,
    'امتحان في مادة رياضيات للصف الثالث الإعدادي 2026',
  )
  const bare = text(examPaper(x, 'A', false, { teacher: 'أ. مريم', color: '#503CE4' }))
  assert.doesNotMatch(bare, /undefined|null|NaN/)
})
const light = (hex) => {
    const [r, g, b] = [1, 3, 5]
      .map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
      .map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4))
    return 0.2126 * r + 0.7152 * g + 0.0722 * b
  },
  contrast = (a, b) => (Math.max(light(a), light(b)) + 0.05) / (Math.min(light(a), light(b)) + 0.05),
  family = (color) =>
    Object.fromEntries(
      inks(color)
        .split(';')
        .map((x) => x.slice(2).split(':')),
    )
test('any colour that the teacher picks prints readable letters', () => {
  assert.equal(accentOf('#503CE4'), '#45E6BC')
  assert.equal(family('red').k, family('#503CE4').k)
  for (const color of [
    '#503CE4',
    '#0f766e',
    '#b91c1c',
    '#ffe600',
    '#ffffff',
    '#000000',
    '#9adcff',
    '#ff9ecb',
    '#7f7f7f',
    '#0000ff',
    '#00ff00',
  ]) {
    const { k, kd, ks, kp, kl, ka } = family(color)
    assert.ok(contrast('#ffffff', k) >= 4, color + ' white on the main colour ' + contrast('#ffffff', k))
    assert.ok(contrast(kd, ks) >= 7, color + ' titles ' + contrast(kd, ks))
    assert.ok(contrast(k, kp) >= 3.5, color + ' numbers ' + contrast(k, kp))
    assert.ok(contrast('#14112e', ka) >= 4.5, color + ' dark on the accent ' + contrast('#14112e', ka))
    assert.ok(contrast(kl, kd) >= 4, color + ' small letters on the cover ' + contrast(kl, kd))
  }
})
const css = (name) => readFileSync(new URL('../app/src/main/assets/' + name, import.meta.url), 'utf8')
test('printed pages share only three class names with the screens of the app', () => {
  const used = new Set()
  for (const [, list] of css('print.js').matchAll(/class="([^"]*)/g))
    for (const name of list.split(/\s+/)) if (/^[a-zA-Z][\w-]*$/.test(name)) used.add(name)
  assert.ok(used.size > 60)
  const app = new Set([...css('style.css').matchAll(/\.([a-zA-Z][\w-]*)/g)].map((m) => m[1]))
  assert.deepEqual([...used].filter((x) => app.has(x)).sort(), ['grow', 'photo'])
})
test('print styles use only what older phones understand', () => {
  const rules = css('print.css').replace(/\/\*[\s\S]*?\*\//g, '')
  assert.doesNotMatch(
    rules,
    /:is\(|:where\(|:has\(|\binset:|aspect-ratio|\bmin\(|(?<!minmax|[a-z])max\(|clamp\(/,
  )
  assert.doesNotMatch(rules, /(padding|margin)-(inline|block):|(^|[\s;{])(row-)?gap:|anywhere/)
})
