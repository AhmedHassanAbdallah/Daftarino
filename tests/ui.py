from playwright.sync_api import sync_playwright
import os
with sync_playwright() as pp:
 browser=pp.chromium.launch(executable_path=os.getenv("CHROME","/usr/bin/chromium"),args=['--no-sandbox'])
 p=browser.new_page(viewport={'width':390,'height':844})
 p.on('console',lambda m:print('log',m.text));p.on("pageerror",lambda err: print('JS',err))
 p.set_default_timeout(3000)
 p.goto('http://127.0.0.1:4567/')
 def click(s):
  p.get_by_text(s,exact=True).first.click()
 def setv(k,v):
  p.locator('dialog [name='+k+']').fill(v)
 def save():
  p.locator('dialog button.primary').last.click()
 def shot(n):
  p.screenshot(path='/tmp/'+n+'.png',full_page=True)
 def back():
  p.evaluate('backApp()')
 try:
  click('ابدأ على الجهاز');setv('name','أ. مريم');save()
  setv('name','تالتة إعدادي');p.select_option('[name=plan]','باقة');setv('price','350');save()
  click('طالب جديد');setv('name','أحمد عبد الله');setv('phone','01001234567');save()
  click('اشتراك');save();save()
  click('تحصيل');setv('value','350');save();save()
  assert 'إيصال رقم 1' in p.inner_text('body')
  back();back();click('ابدأ الحصة');click('حاضر')
  assert 'باقي 7' in p.inner_text('body')
  click('إنهاء الحصة');click('تأكيد الإغلاق')
  p.reload();p.wait_for_selector('nav');assert 'انتهت' in p.inner_text('body')
  print('offline flow passed')
  p.evaluate('localStorage.clear()');p.reload();click('جرّب ببيانات تدريبية');shot('dashboard')
 except:
  shot('fail');raise
