# Signs in with every role and presses each kind of button that the role can see.
# A visible button must be allowed for its role, and a family never meets another family's child.
from playwright.sync_api import sync_playwright
import os
ROLES={'مدرس':'الأستاذ حازم','سكرتير':'هدى','مساعد':'حسن','محاسب':'منى','مصحح':'سمير','مدير فرع':'كمال','طالب':'حساب نور','ولي أمر':'أم نور'}
WALK="""async strangers => {
 const all = (s, root = document) => [...root.querySelectorAll(s)]
 const problems = [], wait = () => new Promise(r => setTimeout(r, 8))
 window.open = () => null
 const at = path => {
  const open = document.querySelector('dialog[open]')
  if (open) open.close()
  all('nav button')[path[0]].click()
  for (const step of path.slice(1)) document.querySelector('main ' + step).click()
 }
 const look = where => {
  const root = document.querySelector('dialog[open]') || document.querySelector('main')
  const text = root.innerText + '\\n' + document.querySelector('#toast').textContent
  if (/غير مصرح|خارج النطاق/.test(text)) problems.push(where + ': denied')
  for (const name of strangers) if (text.includes(name)) problems.push(where + ': shows ' + name)
  if (document.documentElement.scrollWidth > innerWidth) problems.push(where + ': too wide')
  document.querySelector('#toast').textContent = ''
 }
 const visible = () => {
  const seen = new Set()
  return all('main button').map((n, i) => [i, n]).filter(([i, n]) => {
   const name = (n.innerText || n.getAttribute('aria-label') || '').trim().split('\\n')[0]
   const kind = n.closest('.roll,.person,.groupcard,.bill') ? n.closest('div').className + n.className + (n.getAttribute('aria-label') || '').split(' ')[0] : name
   if (!n.offsetWidth || n.disabled || /قفل وتبديل|التجربة/.test(name) || seen.has(kind)) return false
   seen.add(kind)
   return true
  }).map(([i, n]) => [i, (n.innerText || n.getAttribute('aria-label') || '').trim().split('\\n')[0]])
 }
 let presses = 0
 const walk = async (where, path) => {
  at(path)
  look(where)
  for (const [i, name] of visible()) {
   at(path)
   all('main button')[i].click()
   await wait()
   presses++
   look(where + ' › ' + name)
  }
 }
 const tabs = all('nav button').map(n => n.innerText.trim())
 for (const [i, tab] of tabs.entries()) {
  await walk(tab, [i])
  if (tab === 'المجموعات') await walk('مجموعة', [i, '.groupcard .tile'])
  if (tab === 'الطلاب') {
   await walk('ملف الطالب', [i, '#results .tile'])
   const parts = all('main .tabs button').length
   for (let k = 2; k <= parts; k++) await walk('ملف الطالب ' + k, [i, '#results .tile', '.tabs button:nth-of-type(' + k + ')'])
  }
 }
 at([tabs.length - 1])
 return { tabs, presses, problems }
}"""
with sync_playwright() as pp:
 browser=pp.chromium.launch(executable_path=os.getenv('CHROME','/usr/bin/chromium'),args=['--no-sandbox'])
 p=browser.new_page(viewport={'width':360,'height':780},color_scheme='light')
 errors=[]
 p.on('pageerror',lambda err:errors.append(str(err)))
 p.set_default_timeout(5000)
 # WhatsApp, maps and the dialler stay outside the test.
 p.context.route(lambda url:not url.startswith(('http://127.0.0.1','data:','blob:')),lambda route:route.abort())
 p.goto('http://127.0.0.1:4567/')
 def click(text): p.get_by_text(text,exact=True).first.click()
 def save(): p.locator('dialog button.primary').last.click()
 def setv(key,value): p.fill('dialog [name="'+key+'"]',value)
 def gone(): p.wait_for_selector('dialog',state='hidden')
 try:
  click('جرّب ببيانات تدريبية');p.wait_for_selector('nav')
  strangers=p.evaluate("JSON.parse(localStorage.demo).filter(r=>r.t==='student'&&r.code!=='1001').map(r=>r.name)")
  assert len(strangers)==5,strangers
  click('المزيد');click('الإعدادات');click('الأمان');click('الرمز والبصمة');setv('pin','4321');save();gone()
  click('المستخدمون')
  codes={}
  for role,name in ROLES.items():
   click('دعوة مستخدم');setv('name',name);p.select_option('dialog [name=role]',label=role)
   if role=='مدرس':p.select_option('dialog [name=g]',index=1)
   if role=='مدير فرع':setv('branch',p.evaluate("JSON.parse(localStorage.demo).find(r=>r.t==='group').branch"))
   if role in ('طالب','ولي أمر'):setv('ids','1001')
   save();p.wait_for_selector('dialog h2:text("رمز الدعوة")')
   codes[name]=p.inner_text('dialog p').split(' ')[0];save();gone()
  click('المزيد');click('قفل وتبديل')
  for name,code in codes.items():
   click('تسجيل الدخول');click('استخدام دعوة');setv('code',code);setv('pin','6543');save();gone()
  for role,name in ROLES.items():
   click('تسجيل الدخول');p.select_option('dialog [name=id]',label=name);setv('pin','6543');save();p.wait_for_selector('nav')
   result=p.evaluate(WALK,strangers if role in ('طالب','ولي أمر') else [])
   assert not result['problems'],(role,result['problems'])
   assert ('الحسابات' in result['tabs'])==(role in ('محاسب','مدير فرع')),(role,result['tabs'])
   print(role,result['presses'],'buttons')
   click('قفل وتبديل');p.wait_for_selector('nav',state='detached')
  assert not errors,errors
  print('every visible button is allowed for its role')
 except:
  p.screenshot(path='/tmp/roles.png');print(p.inner_text('body')[-600:],errors);raise
