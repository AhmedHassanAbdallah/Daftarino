from playwright.sync_api import sync_playwright
import os
with sync_playwright() as pp:
 browser=pp.chromium.launch(executable_path=os.getenv('CHROME','/usr/bin/chromium'),args=['--no-sandbox'])
 p=browser.new_page(viewport={'width':360,'height':780})
 errors=[]
 p.on('pageerror',lambda err:errors.append(str(err)))
 p.set_default_timeout(4500)
 p.goto('http://127.0.0.1:4567/')
 def click(text):
  p.get_by_text(text,exact=True).first.click()
 def save():
  p.locator('dialog button.primary').last.click()
  error=p.evaluate("(document.querySelector('dialog[open] .error')||{}).innerText||''")
  assert not error,error
 def setv(key,v):
  p.fill('dialog [name="'+key+'"]',str(v))
 def select(key,value):
  p.select_option('dialog [name="'+key+'"]',label=value)
 def back():
  p.evaluate('backApp()')
 def rows(kind):
  return p.evaluate('kind=>JSON.parse(localStorage.demo).filter(r=>r.t===kind)', kind)
 p.set_default_timeout(7000)
 click('جرّب ببيانات تدريبية');click('المجموعات');click('حصة جديدة')
 p.evaluate('document.fonts.ready')
 p.screenshot(path='/tmp/roll.png')
 for w in [320,360,412]:
  p.set_viewport_size({'width':w,'height':820})
  for zoom in [100,135]:
   p.evaluate('z=>document.documentElement.style.fontSize=z+"%"',zoom)
   assert p.evaluate("document.body.scrollWidth<=innerWidth && [...document.querySelectorAll('.tabs button,.states button,.scores button')].every(x=>x.scrollWidth<=x.clientWidth+1 && x.getBoundingClientRect().height>=43)"), (w,zoom)
 p.evaluate("document.documentElement.style.fontSize='100%'")
 click('غائب');click('بعذر');click('متأخر');click('حاضر')
 assert rows('attendance')[0]['state']==1
 click('واجب +0');click('تركيز +0');click('اختبار');setv('quiz','٨');save()
 assert rows('quick')[0]['quiz']==8
 p.evaluate("window.open=url=>{window.draft=decodeURIComponent(url)}")
 p.locator('button[aria-label="واتساب ولي أمر نور أحمد علي"]').click()
 assert 'نور أحمد علي' in p.evaluate('window.draft') and 'عمر أحمد' not in p.evaluate('window.draft')
 click('المجموعات');click('لائحة الشرف')
 assert '10 نقاط' in p.inner_text('body')
 p.screenshot(path='/tmp/honor.png')
 click('المجموعات');click('صف جديد');setv('name','أولى إعدادي');save();setv('name','مجموعة أ');setv('price','300')
 dow=p.evaluate("new Date(document.querySelector('[name=first]').value+'T12:00:00Z').getUTCDay()")
 p.locator(f'[data-weekday="{dow}"]').click()
 p.locator('[data-row] input').fill('10:00')
 click('إعدادات إضافية')
 setv('teacher','مدرس آخر');save()
 assert len(rows('lesson'))==5
 click('طالب جديد');setv('name','منى محمود');setv('studentPhone','01112345678');save()
 back();click('ابدأ الحصة');click('حاضر');back();click('دفع الشهر')
 assert 'حضر 1 من 1' in p.inner_text('body')
 click('تسجيل الدفع');setv('amount',200);setv('discount',30);save();save()

 assert 'باقي 70' in p.inner_text('body')
 p.wait_for_timeout(2700);p.screenshot(path='/tmp/pay.png')
 click('تسجيل الدفع');save();save()
 paid=p.locator('main .tile',has_text='منى محمود').inner_text()
 assert 'دفع 270' in paid and 'باقي' not in paid,paid
 click('المزيد');click('أرشيف الامتحانات');click('إضافة PDF')
 p.set_input_files('dialog input[type=file]','samples/exam.pdf');save()
 p.wait_for_selector('dialog[open]',state='hidden')
 assert len(rows('pdf'))==1
 p.reload();click('جرّب ببيانات تدريبية');click('المزيد');click('أرشيف الامتحانات')
 with p.expect_download() as download:click('حفظ')
 assert download.value.path().read_bytes()==open('samples/exam.pdf','rb').read()
 click('المزيد');click('الامتحانات');click('امتحان جديد');p.locator('dialog [name=g]').select_option(index=1);setv('name','جبر');setv('time','17:30');save();save()
 click('اليوم')
 assert 'امتحان • جبر' in p.inner_text('body') and '5:30 م' in p.inner_text('body')
 assert not errors,errors
 print('PASS roll, scale, quick marks, WhatsApp draft, honors, class, monthly split, PDF bytes')
