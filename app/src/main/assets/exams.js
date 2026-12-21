import { shuffle, check, sum } from './model.js'
export function forms(questions) {
  return Object.fromEntries(
    ['A', 'B', 'C', 'D'].map((code) => [
      code,
      (code === 'A' ? questions : shuffle(questions)).map((q) => {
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
    n = qs.length
  check(
    n > 0 && n <= 24 && qs.every((q) => q.options.length >= 2 && q.options.length <= 5),
    'القالب يدعم من ١ إلى ٢٤ سؤال اختيار، من ٢ إلى ٥ بدائل',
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
  ctx.fillText('نموذج ' + code + '   •   ' + exam.id.slice(0, 8) + '   •   ' + n + ' أسئلة', 500, 74)
  ;[...headerCode(exam.id, code, n)].forEach((bit, i) => {
    if (+bit) ctx.fillRect(110 + i * 25, 110, 16, 16)
  })
  ctx.font = '22px Cairo'
  ctx.fillText('الاسم .....................................     ظلّل دائرة واحدة بالكامل لكل سؤال', 500, 170)
  qs.forEach((q, i) => {
    ctx.fillText(i + 1, 120, center(i, 0)[1] + 7)
    q.options.forEach((_, j) => {
      let [x, y] = center(i, j)
      ctx.beginPath()
      ctx.arc(x, y, 14, 0, Math.PI * 2)
      ctx.lineWidth = 2
      ctx.stroke()
      ctx.fillText(j + 1, x - 37, y + 7)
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
