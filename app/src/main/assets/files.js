import { check, norm, digits } from './model.js'
const enc = new TextEncoder(),
  dec = new TextDecoder()
export function base64(bytes) {
  let data = ''
  for (let i = 0; i < bytes.length; i += 16384) data += String.fromCharCode(...bytes.slice(i, i + 16384))
  return btoa(data)
}
export const un64 = (str) => Uint8Array.from(atob(str), (c) => c.charCodeAt(0))
export async function derive(pass, salt, count = 310000) {
  let ref = await crypto.subtle.importKey('raw', enc.encode(pass), 'PBKDF2', false, ['deriveBits'])
  return new Uint8Array(
    await crypto.subtle.deriveBits({ name: 'PBKDF2', salt, iterations: count, hash: 'SHA-256' }, ref, 256),
  )
}
export async function seal(rows, pass) {
  const salt = crypto.getRandomValues(new Uint8Array(16)),
    iv = crypto.getRandomValues(new Uint8Array(12))
  const key = await crypto.subtle.importKey('raw', await derive(pass, salt), 'AES-GCM', false, ['encrypt'])
  const bytes = await crypto.subtle.encrypt(
    { name: 'AES-GCM', iv },
    key,
    enc.encode(JSON.stringify({ schema: 2, rows })),
  )
  return enc.encode(
    JSON.stringify({ salt: base64(salt), iv: base64(iv), body: base64(new Uint8Array(bytes)) }),
  )
}
export async function unseal(bytes, pass) {
  const data = JSON.parse(dec.decode(bytes)),
    iv = un64(data.iv)
  const key = await crypto.subtle.importKey('raw', await derive(pass, un64(data.salt)), 'AES-GCM', false, [
    'decrypt',
  ])
  const { schema, rows } = JSON.parse(
    dec.decode(await crypto.subtle.decrypt({ name: 'AES-GCM', iv }, key, un64(data.body))),
  )
  check(
    [1, 2].includes(schema) &&
      Array.isArray(rows) &&
      rows.some((r) => r.t === 'settings' && r.id === 'config' && r.name),
    'نسخة غير متوافقة',
  )
  let seen = new Set()
  for (let r of rows) {
    check(/^[a-zA-Z]+$/.test(r.t) && typeof r.id === 'string' && !seen.has(r.t + '/' + r.id), 'سجل غير صالح')
    seen.add(r.t + '/' + r.id)
  }
  const codes = new Set(),
    numbers = new Set(),
    opIds = new Set()
  const c = rows.find((r) => r.t === 'settings' && r.id === 'config')
  check(c && /^[A-Z]{3}$/.test(c.currency) && c.tz, 'إعدادات العملة أو التوقيت غير صالحة')
  new Intl.DateTimeFormat('ar', { timeZone: c.tz }).format(new Date())
  for (let r of rows) {
    check(!r.deleted, 'سجل محذوف غير متوقع')
    if (r.t === 'student') {
      check(/^\d+$/.test(r.code) && !codes.has(r.code) && r.name, 'كود طالب مكرر أو غير صالح')
      codes.add(r.code)
    }
    if (r.t === 'entry') {
      check(r.currency === c.currency, 'عملة مختلفة')
      for (let f of ['fee', 'cash', 'wallet', 'units', 'due', 'cost', 'paid', 'expense', 'settled'])
        check(r[f] == null || Number.isSafeInteger(r[f]), 'قيمة مالية غير سليمة')
      if (r.receipt) check(seen.has('receipt/' + r.receipt), 'إيصال غير موجود')
    }
    if (r.t === 'receipt') {
      check(
        Number.isInteger(r.number) && r.number > 0 && !numbers.has(r.number) && r.items?.length,
        'رقم إيصال مكرر أو غير صالح',
      )
      numbers.add(r.number)
      for (const item of r.items)
        check(seen.has('entry/' + item.id) && item.receipt === r.id, 'عدم اتساق الإيصال مع الدفتر')
    }
    if (r.t === 'attendance') {
      check(
        r.id === r.l + '_' + r.s && !opIds.has(r.id) && [0, 1, 2, 3, 4].includes(r.state),
        'بيانات حضور غير صالحة',
      )
      opIds.add(r.id)
    }
    if (r.l) check(seen.has('lesson/' + r.l), 'حصة مفقودة')
    if (r.s) check(seen.has('student/' + r.s), 'طالب مفقود')
    if (r.g) check(seen.has('group/' + r.g), 'مجموعة مفقودة')
  }
  return rows
}
export function saveFile(name, mime, bytes) {
  if (window.Device) return Device.exportFile(name, mime, base64(bytes))
  let a = document.createElement('a')
  a.download = name
  a.href = URL.createObjectURL(new Blob([bytes], { type: mime }))
  a.click()
  setTimeout(() => URL.revokeObjectURL(a.href), 30000)
}
export function csv(rows) {
  return enc.encode(
    '\uFEFF' +
      rows
        .map((row) =>
          row
            .map(
              (x) =>
                '"' +
                String(x ?? '')
                  .replace(/^([\s]*[=+@-])/, "'$1")
                  .split('"')
                  .join('""') +
                '"',
            )
            .join(','),
        )
        .join('\r\n'),
  )
}
export function parseCSV(text) {
  let rows = [],
    row = [],
    cell = '',
    inside = false
  const sep = text.split('\n')[0].includes(';') ? ';' : ','
  text = text.replace(/^\uFEFF/, '') + '\n'
  for (let i = 0; i < text.length; i++) {
    let c = text[i]
    if (c === '"') {
      if (inside && text[i + 1] === '"') {
        cell += '"'
        i++
      } else inside = !inside
    } else if (!inside && (c === sep || c === '\n')) {
      row.push(cell.trim())
      cell = ''
      if (c === '\n') {
        if (row.some(Boolean)) rows.push(row)
        row = []
      }
    } else if (c !== '\r') cell += c
  }
  check(!inside, 'علامات تنصيص غير مكتملة')
  return rows
}
export function xlsx(rows) {
  const escape = (v) =>
    String(v ?? '')
      .split('&')
      .join('&amp;')
      .split('<')
      .join('&lt;')
      .split('>')
      .join('&gt;')
  const ns = 'http://schemas.openxmlformats.org/',
    main = ns + 'spreadsheetml/2006/main',
    rel = ns + 'officeDocument/2006/relationships'
  const column = (n) => (n > 25 ? column(Math.floor(n / 26) - 1) : '') + String.fromCharCode(65 + (n % 26))
  const links = (type, target) =>
    enc.encode(
      '<Relationships xmlns="' +
        ns +
        'package/2006/relationships"><Relationship Id="rId1" Type="' +
        rel +
        '/' +
        type +
        '" Target="' +
        target +
        '"/></Relationships>',
    )
  return fflate.zipSync({
    '[Content_Types].xml': enc.encode(
      '<Types xmlns="' +
        ns +
        'package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/></Types>',
    ),
    '_rels/.rels': links('officeDocument', 'xl/workbook.xml'),
    'xl/workbook.xml': enc.encode(
      '<workbook xmlns="' +
        main +
        '" xmlns:r="' +
        rel +
        '"><sheets><sheet name="كشف" sheetId="1" r:id="rId1"/></sheets></workbook>',
    ),
    'xl/_rels/workbook.xml.rels': links('worksheet', 'worksheets/sheet1.xml'),
    'xl/worksheets/sheet1.xml': enc.encode(
      '<worksheet xmlns="' +
        main +
        '"><sheetViews><sheetView workbookViewId="0" rightToLeft="1"/></sheetViews><sheetData>' +
        rows
          .map(
            (row, i) =>
              '<row r="' +
              (i + 1) +
              '">' +
              row
                .map(
                  (x, j) =>
                    '<c r="' + column(j) + (i + 1) + '" t="inlineStr"><is><t>' + escape(x) + '</t></is></c>',
                )
                .join('') +
              '</row>',
          )
          .join('') +
        '</sheetData></worksheet>',
    ),
  })
}
export function sheet(bytes) {
  if (bytes[0] !== 80 || bytes[1] !== 75) return parseCSV(dec.decode(bytes))
  let total = 0
  const files = fflate.unzipSync(bytes, {
    filter: (x) => {
      total += x.originalSize
      check(total < 25000000, 'الملف كبير')
      return /xl\/(sharedStrings|worksheets\/sheet1)\.xml$/.test(x.name)
    },
  })
  const nodes = (name, tag) => [
    ...new DOMParser()
      .parseFromString(dec.decode(files['xl/' + name + '.xml'] || new Uint8Array()), 'application/xml')
      .getElementsByTagName(tag),
  ]
  const strings = nodes('sharedStrings', 'si').map((x) => x.textContent)
  return nodes('worksheets/sheet1', 'row').map((r) => {
    let a = []
    for (let c of r.children) {
      let index =
        [...(c.getAttribute('r') || '').replace(/\d/g, '')].reduce(
          (n, x) => n * 26 + x.charCodeAt(0) - 64,
          0,
        ) - 1
      check(index >= 0 && index < 200, 'راجع عدد الأعمدة')
      a[index] = c.getAttribute('t') === 's' ? strings[+c.textContent] : c.textContent
    }
    return a
  })
}
// One student per line: a name with the guardian's number, and the student's own after it if written.
export function parseNames(text) {
  const mobile = /(?<!\d)(?:(?:\+|00)?20?[\s-]?)?0?1[0125](?:[\s-]?\d){8}(?!\d)/g,
    size = (x) => x.replace(/\D/g, '').length
  return text
    .split('\n')
    .map((line) => {
      const clean = digits(line)
          .replace(/[\u200e\u200f\u202a-\u202e\u2066-\u2069]/g, '')
          // The place in the list is not part of the name or the number.
          .replace(/^\s*[1-9]\d{0,2}\s*(?:[-.)•–:\\/]+\s*(?=\D|0|\+)|\s+(?=[^\d\s]|0\d{9}|\+))/, ''),
        mobiles = clean.match(mobile) || [],
        numbers = clean.match(/(?:\+|00)?\d[\d\s-]*\d/g) || [],
        // A short number is kept as the phone, so the review points at it instead of adding it to the name.
        phones = mobiles.length
          ? mobiles.slice(0, 2)
          : [numbers.find((x) => size(x) >= 7) || numbers.find((x) => size(x) >= 4) || '']
      const name = phones
        .reduce((left, x) => left.replace(x, ' '), clean)
        .replace(/[\t,،;|/]+/g, ' ')
        .replace(/^[\s•*–.-]+|[\s•–.:+-]+$/g, '')
        .replace(/\s+/g, ' ')
      return [name, phones[0], phones[1] || '']
    })
    .filter((x) => x[0] || x[1])
}
// Finds which column holds what, from its title first and then from what it contains.
export function guessColumns(columns, rows) {
  const heads = columns.map((x) => norm(x || '')),
    number = /هاتف|تليفون|تلفون|موبايل|واتس|رقم|phone|mobile/,
    child = /طالب|تلميذ|student/,
    parent = /ولي|الاب|الام|parent|guardian|father|mother/,
    // Empty cells and "لا يوجد" say nothing, so only the cells that hold a number are counted.
    longNumbers = heads.map((_, i) => {
      const sizes = rows.map((r) => digits(r[i] || '').replace(/\D/g, '').length).filter(Boolean)
      return sizes.filter((n) => n >= 8).length * 2 > sizes.length
    }),
    find = (test) => heads.findIndex(test),
    pick = (...tests) => {
      const i = tests.map(find).find((x) => x >= 0)
      return i === undefined ? '' : i
    }
  const studentPhone = pick((h, i) => child.test(h) && number.test(h) && (longNumbers[i] || !/رقم/.test(h))),
    phone = pick(
      (h) => parent.test(h) && number.test(h),
      (h, i) => i !== studentPhone && number.test(h) && (longNumbers[i] || !/رقم/.test(h)),
      (_, i) => i !== studentPhone && longNumbers[i],
    )
  return {
    name:
      pick(
        (h) => /اسم|name/.test(h) && !parent.test(h),
        (_, i) => !longNumbers[i] && rows.some((r) => /\p{L}/u.test(r[i] || '')),
      ) || 0,
    phone,
    studentPhone,
    grade: pick((h) => /صف|مرحله|grade|class/.test(h)),
    code: pick(
      (h) => /كود|code/.test(h),
      (h, i) => /رقم/.test(h) && child.test(h) && !longNumbers[i],
    ),
  }
}
// "لا يوجد" or a dash means there is no number. Spreadsheets drop the first zero of an Egyptian mobile.
const typedPhone = (value) => {
  const typed = digits(value || '').replace(/[\s-]/g, '')
  return /\d/.test(typed) ? typed : ''
}
const localPhone = (typed) => typed.replace(/^(1[0125]\d{8})$/, '0$1')
export function previewImport(rows, map, existing) {
  const names = new Set(existing.map((x) => norm(x.name)))
  const phones = new Set(existing.map((x) => x.phone).filter(Boolean))
  const codes = new Set(existing.map((x) => x.code))
  let accepted = [],
    errors = [],
    keys = new Set(existing.map((x) => x.importKey).filter(Boolean))
  rows.forEach((row, i) => {
    const name = row[map.name]?.trim(),
      typed = digits(row[map.phone] || '').replace(/[\s-]/g, ''),
      phone = localPhone(typedPhone(row[map.phone])),
      studentPhone = localPhone(typedPhone(row[map.studentPhone])),
      grade = row[map.grade] || '',
      written = digits(row[map.code] || '').trim(),
      // A code that is taken or is not a number is replaced by the next free one.
      code = /^\d{1,12}$/.test(written) && !codes.has(written) ? written : ''
    let key = JSON.stringify([name, typed, grade, row[map.code] || ''])
    let problem = !name
      ? 'الاسم مطلوب'
      : [phone, studentPhone].some((x) => x && !/^\+?\d{7,15}$/.test(x))
        ? 'رقم غير صحيح'
        : keys.has(key)
          ? 'صف مستورد من قبل'
          : ''
    if (problem) errors.push([i + 2, name, phone, problem])
    else {
      keys.add(key)
      accepted.push({
        name,
        phone,
        grade,
        ...(studentPhone && { studentPhone }),
        ...(code && { code }),
        importKey: key,
        similar: names.has(norm(name)) || phones.has(phone),
        renumbered: !!written && !code,
      })
      if (code) codes.add(code)
      names.add(norm(name))
      if (phone) phones.add(phone)
    }
  })
  return { accepted, errors }
}
