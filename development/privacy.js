// Writes the web page of the privacy policy, which Google Play links to, from the words that the app itself shows.
// Run it after a change to those words: npm run privacy
import { writeFileSync } from 'node:fs'
import { pathToFileURL } from 'node:url'
import brand from '../app/src/main/assets/brand.js'
import { privacyText } from '../app/src/main/assets/preferences.js'

const logo = `<svg viewBox="0 0 1024 1024" width="56" height="56" aria-hidden="true"><path fill="${brand.primary}" d="${brand.symbol}"/><path fill="${brand.accent}" d="${brand.rings}"/><path fill="none" stroke="#fff" stroke-width="${brand.stroke}" stroke-linecap="round" stroke-linejoin="round" d="${brand.mark}"/></svg>`
const links = (en) =>
  ['201015421255', '201017452196']
    .map((n, i) => `<a href="https://wa.me/${n}">${en ? 'WhatsApp' : 'واتساب'} ${i + 1}</a>`)
    .join(' • ')
const part = (
  en,
  name,
  title,
) => `<section id="${en ? 'en' : 'ar'}" lang="${en ? 'en' : 'ar'}" dir="${en ? 'ltr' : 'rtl'}">
<header>${logo}<div><strong>${name}</strong><h1>${title}</h1></div></header>
<p class="id">${en ? 'Android app' : 'تطبيق أندرويد'} <bdi>app.lessonbook.tutor</bdi></p>
${privacyText(en)}
<p>${links(en)}</p>
</section>
`
export const page = () => `<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>سياسة الخصوصية | دفترينو | Daftarino Privacy Policy</title>
<meta name="description" content="سياسة خصوصية تطبيق دفترينو. Privacy policy of the Daftarino app.">
<style>
body{margin:0;background:#f6f6fc;color:#191735;font:17px/1.8 system-ui,"Segoe UI",Tahoma,Arial,sans-serif}
nav,section{max-width:760px;margin:0 auto;padding:0 20px;box-sizing:border-box}
nav{padding-top:20px}
section{margin:20px auto;padding:28px 24px;background:#fff;border-radius:20px}
header{display:flex;align-items:center;gap:16px}
header strong{color:#503ce4}
h1{margin:0;font-size:26px;line-height:1.4}
h3{margin:22px 0 4px;color:#503ce4;font-size:19px}
p{margin:0 0 8px}
small,.id{color:#63617b}
a{color:#503ce4}
@media print{body,section{background:none}nav{display:none}section{margin:0;padding:0}#en{break-before:page}}
</style>
</head>
<body>
<nav><a href="#ar" lang="ar">العربية</a> • <a href="#en" lang="en">English</a></nav>
<main>
${part(false, 'دفترينو', 'سياسة الخصوصية')}${part(true, 'Daftarino', 'Privacy Policy')}</main>
</body>
</html>
`
if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href)
  for (const file of ['docs/privacy.html', 'PRIVACY.html']) writeFileSync(file, page())
