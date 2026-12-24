import { shuffle, check, sum, digits } from './model.js'
export const questionTypes = ['اختيار', 'صح أو خطأ', 'أكمل', 'رتّب', 'صوّب', 'مقالي']
// Questions of one kind stay together as on a printed paper, and only change places among themselves.
const inKinds = (questions) => {
  const place = (q) => questionTypes.indexOf(q.type) + 1 || questionTypes.length + 1
  return questions
    .map((q, i) => [q, i])
    .sort((x, y) => place(x[0]) - place(y[0]) || x[1] - y[1])
    .map((x) => x[0])
}
export function forms(questions) {
  return Object.fromEntries(
    ['A', 'B', 'C', 'D'].map((code) => [
      code,
      inKinds(code === 'A' ? questions : shuffle(questions)).map((q) => {
        const order = q.options.map((_, i) => i),
          indices = code === 'A' || !q.mix ? order : shuffle(order)
        return {
          ...q,
          options: indices.map((i) => q.options[i]),
          key: q.options.length ? String(indices.indexOf(+q.key - 1) + 1) : q.key,
        }
      }),
    ]),
  )
}
const latin = /[a-z]/i,
  arabic = /[\u0621-\u064a]/
// The paper follows the language that most of its questions are written in.
export const paperLanguage = (questions) =>
  questions.filter((q) => latin.test(q.name) && !arabic.test(q.name)).length * 2 > questions.length
    ? 'en'
    : 'ar'
// The teacher may set the language of a paper, and its answer sheet and marks form then use the same letters.
export const examLanguage = (exam) => exam.paper?.lang || paperLanguage(Object.values(exam.models)[0])
const letters = { ar: [...'أبجدهوزح'], en: [...'abcdefgh'] }
// The names of the choices on the paper, the answer sheet and the marks form.
export function optionNames(q, lang) {
  if (q.type === 'صح أو خطأ') return lang === 'en' ? ['T', 'F'] : ['صح', 'خطأ']
  return q.options.map((_, i) => (q.options.length > letters[lang].length ? String(i + 1) : letters[lang][i]))
}
// «ب», «b», «2», «صح» and «✗» all name a choice. An empty answer means that the teacher has to say it by its letter.
export function optionNumber(text, options) {
  const value = digits(text).trim().replace(/[.)(]/g, ''),
    at = options.findIndex((x) => digits(x).trim() === value)
  if (options.length === 2 && options[0] === 'صح') {
    if (/^(صح|صحيح|صحيحة|✓|✔|t|true)$/i.test(value)) return '1'
    if (/^(خطأ|خطا|خاطئة|غلط|✗|✘|x|f|false)$/i.test(value)) return '2'
  }
  // «4» may be the fourth choice, or the choice that says 4.
  if (/^\d+$/.test(value) && options[+value - 1] != null)
    return at < 0 || at === value - 1 ? String(+value) : ''
  const letter = value
      .replace(/^[إآا]$/, 'أ')
      .replace('ـ', '')
      .toLowerCase(),
    i = Math.max(letters.ar.indexOf(letter), letters.en.indexOf(letter))
  if (i >= 0 && i < options.length) return String(i + 1)
  return at >= 0 ? String(at + 1) : ''
}
export function grade(questions, values) {
  const scores = questions.map((q, i) => {
    let v = values[i]
    if (q.options.length) {
      check(String(v) === '0' || q.options[+v - 1] != null, 'راجع الاختيارات')
      return q.key === String(v) ? q.points : 0
    }
    check(v !== '' && v != null && +v >= 0 && +v <= q.points, 'راجع درجة السؤال ' + (i + 1))
    return +v
  })
  return { scores, total: scores.reduce((n, x) => n + x, 0), max: sum(questions, 'points') }
}
export function rank(rows) {
  const list = rows.filter((r) => r.total != null && r.status === 'مرصود').sort((a, b) => b.total - a.total)
  return list.map((x, i) => ({ ...x, rank: list.findIndex((y) => y.total === x.total) + 1 }))
}
export function headerCode(exam, code, n) {
  let value = 2166136261
  for (let c of exam + ':' + code + ':' + n) value = Math.imul(value ^ c.charCodeAt(0), 16777619)
  return (value >>> 0).toString(2).padStart(32, '0')
}
const markers = [
  [50, 50],
  [950, 50],
  [950, 1350],
  [50, 1350],
]
const center = (i, j) => [260 + 155 * j, 230 + 45 * i]
export function answerSheet(exam, code) {
  let qs = exam.models[code],
    n = qs.length,
    en = examLanguage(exam) === 'en'
  check(
    n > 0 && n <= 24 && qs.every((q) => q.options.length >= 2 && q.options.length <= 5),
    'القالب يدعم من 1 إلى 24 سؤال اختيار، من 2 إلى 5 بدائل',
  )
  let c = document.createElement('canvas')
  c.width = 1000
  c.height = 1400
  let ctx = c.getContext('2d')
  ctx.fillStyle = '#fff'
  ctx.fillRect(0, 0, 1000, 1400)
  ctx.fillStyle = '#000'
  for (let [x, y] of markers) ctx.fillRect(x - 22, y - 22, 44, 44)
  ctx.textAlign = 'center'
  ctx.font = 'bold 27px Cairo'
  ctx.direction = en ? 'ltr' : 'rtl'
  // The marks around each bullet keep the Latin letters and the numbers in their places in an Arabic line.
  const head = [
    (en ? 'Model ' : 'نموذج ') + code,
    exam.id.slice(0, 8),
    (en ? 'Questions: ' : 'عدد الأسئلة ') + n,
  ]
  ctx.fillText(en ? head.join('   •   ') : '\u202b' + head.join('\u200f   •   \u200f') + '\u202c', 500, 74)
  ;[...headerCode(exam.id, code, n)].forEach((bit, i) => {
    if (+bit) ctx.fillRect(110 + i * 25, 110, 16, 16)
  })
  ctx.font = '22px Cairo'
  ctx.fillText(
    en
      ? 'Name .....................................     Fill one whole circle for each question'
      : 'الاسم .....................................     ظلّل دائرة واحدة بالكامل لكل سؤال',
    500,
    170,
  )
  qs.forEach((q, i) => {
    ctx.font = 'bold 22px Cairo'
    ctx.fillText(i + 1, 120, center(i, 0)[1] + 7)
    const names = optionNames(q, en ? 'en' : 'ar')
    q.options.forEach((_, j) => {
      let [x, y] = center(i, j)
      ctx.beginPath()
      ctx.arc(x, y, 14, 0, Math.PI * 2)
      ctx.lineWidth = 2
      ctx.stroke()
      ctx.fillText(names[j], x - 38, y + 7)
    })
  })
  return c
}
function perspective([a, b, c, d]) {
  let dx = b[0] - c[0],
    dy = b[1] - c[1],
    ex = d[0] - c[0],
    ey = d[1] - c[1]
  let sx = a[0] - b[0] + c[0] - d[0],
    sy = a[1] - b[1] + c[1] - d[1],
    det = dx * ey - ex * dy
  check(Math.abs(det) > 1000, 'علامات غير واضحة')
  let g = (sx * ey - ex * sy) / det,
    h = (dx * sy - sx * dy) / det
  return (x, y) => {
    let u = (x - 50) / 900,
      v = (y - 50) / 1300,
      z = 1 + g * u + h * v
    return [0, 1].map((k) => Math.round((a[k] * (1 - u - v) + b[k] * (1 + g) * u + d[k] * (1 + h) * v) / z))
  }
}
export function scan(canvas, exam, code) {
  const w = canvas.width,
    h = canvas.height,
    ctx = canvas.getContext('2d', { willReadFrequently: true }),
    qs = exam.models[code]
  check(w >= 500 && h >= 680 && w < h && w * h <= 5000000, 'صورة رأسية واضحة مطلوبة')
  const data = ctx.getImageData(0, 0, w, h).data,
    gray = new Uint8Array(w * h)
  for (let i = 0; i < gray.length; i++) gray[i] = (data[4 * i] + data[4 * i + 1] * 2 + data[4 * i + 2]) / 4
  const corners = markers.map(([X, Y]) => {
    let x0 = X < 500 ? 0 : Math.floor(w * 0.75),
      y0 = Y < 700 ? 0 : Math.floor(h * 0.77),
      x1 = x0 + Math.floor(w * 0.25),
      y1 = y0 + Math.floor(h * 0.23)
    let side = Math.max(6, Math.round(w * 0.013)),
      best = 0,
      p
    for (let y = y0 + side * 2; y < y1 - side * 2; y += 2)
      for (let x = x0 + side * 2; x < x1 - side * 2; x += 2) {
        let fg = 0,
          bg = 0
        for (let i = -1; i <= 1; i++)
          for (let j = -1; j <= 1; j++) {
            fg += gray[(y + i * side) * w + x + j * side]
            if (i || j) bg += gray[(y + i * side * 2) * w + x + j * side * 2]
          }
        let score = bg / 8 - fg / 9
        if (score > best) {
          best = score
          p = [x, y]
        }
      }
    check(best > 105, 'تعذر تحديد المربعات الأربعة')
    let sx = 0,
      sy = 0,
      n = 0
    for (let y = p[1] - side * 2; y <= p[1] + side * 2; y++)
      for (let x = p[0] - side * 2; x <= p[0] + side * 2; x++)
        if (gray[y * w + x] < 125) {
          sx += x
          sy += y
          n++
        }
    check(n > 6 * side * side, 'تعذر قراءة علامة المحاذاة')
    return [sx / n, sy / n]
  })
  const map = perspective(corners)
  function mean(x, y, r) {
    let n = 0,
      s = 0
    for (let u = -r; u <= r; u += 2)
      for (let v = -r; v <= r; v += 2) {
        let [a, b] = map(x + u, y + v)
        s += gray[b * w + a]
        n++
      }
    return s / n
  }
  let bits = Array.from({ length: 32 }, (_, i) => (mean(118 + i * 25, 118, 4) < 130 ? '1' : '0')).join('')
  check(bits === headerCode(exam.id, code, qs.length), 'الورقة غير مقروءة أو النموذج غير مطابق')
  return qs.map((q, i) => {
    let values = q.options.map((_, j) => {
      let [x, y] = center(i, j)
      return mean(x, y, 7) / Math.max(1, mean(x + 25, y, 4))
    })
    let marks = values.map((v, i) => (v < 0.46 ? i + 1 : 0)).filter(Boolean)
    let reason = values.some((v) => v >= 0.46 && v < 0.79)
      ? 'ثقة منخفضة'
      : marks.length > 1
        ? 'متعددة'
        : !marks.length
          ? 'فارغة'
          : ''
    let crop = document.createElement('canvas')
    crop.width = 780
    crop.height = 42
    let c = crop.getContext('2d'),
      out = c.createImageData(780, 42)
    for (let k = 0; k < 780 * 42; k++) {
      let [x, y] = map(117 + (k % 780), center(i, 0)[1] - 21 + Math.floor(k / 780))
      out.data.fill(gray[y * w + x], 4 * k, 4 * k + 3)
      out.data[4 * k + 3] = 255
    }
    c.putImageData(out, 0, 0)
    return { reason, answer: reason ? '' : marks[0], crop: crop.toDataURL() }
  })
}
