from pathlib import Path
from playwright.sync_api import sync_playwright
import os
out=Path('build/brand')
out.mkdir(exist_ok=True,parents=True)
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.getenv('CHROME','/usr/bin/chromium'),args=['--no-sandbox'])
 p=b.new_page(viewport={'width':390,'height':830})
 p.set_default_timeout(5000)
 p.goto("http://127.0.0.1:4567/")
 def snap(name):
  p.evaluate('document.fonts.ready')
  p.screenshot(path=str(out/(name+'.png')))
 assert p.title()=='دفترينو'
 snap('welcome')
 p.get_by_text('جرّب ببيانات تدريبية',exact=True).click()
 p.evaluate('localStorage.main=localStorage.demo')
 p.reload()
 p.locator('header .wordmark').wait_for()
 assert p.evaluate("getComputedStyle(document.body).backgroundColor==='rgb(246, 246, 252)'")
 for w in (320,360,390):
  p.set_viewport_size({'width':w,'height':830})
  assert p.evaluate("document.body.scrollWidth<=innerWidth && document.querySelector('header').offsetHeight<100")
 snap('today')
 p.get_by_text('المزيد',exact=True).click()
 p.get_by_label('الوضع الليلي').click()
 assert p.evaluate("JSON.parse(localStorage.main).filter(r=>r.t==='settings').pop().mode")=='dark'
 p.get_by_text('اليوم',exact=True).first.click()
 p.get_by_text('ابدأ الحصة',exact=True).first.click()
 p.get_by_text('حاضر',exact=True).first.click()
 p.get_by_text('غائب',exact=True).nth(1).click()
 assert p.evaluate("getComputedStyle(document.body).backgroundColor==='rgb(18, 17, 36)'")
 snap('attendance')
 p.evaluate("""const rows=JSON.parse(localStorage.main);Object.assign(rows.find(r=>r.t==='settings'),{language:'en',theme:'plum'});localStorage.main=JSON.stringify(rows)""")
 p.reload()
 p.locator('header .wordmark').wait_for()
 assert p.title()=='Daftarino' and p.evaluate("getComputedStyle(document.documentElement).getPropertyValue('--brand-primary')").strip()=='#7040af'
 assert p.locator('header .wordmark').evaluate('el=>el.getBBox().x+el.getBBox().width<=el.viewBox.baseVal.width')
 snap('english')
 print('PASS Daftarino Arabic/English, colours, mobile widths, saved preferences')
