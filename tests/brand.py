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
 # Whoever installs the app from a store can choose the language before anything else, and the sample data follows it.
 facts=lambda:p.evaluate('[document.documentElement.lang,document.documentElement.dir,document.title].join()')
 arabic=lambda:p.evaluate("(document.body.innerText.match(/[\\u0600-\\u06ff][^\\n]*/g)||[]).join()")
 p.get_by_text('English',exact=True).click()
 assert facts()=='en,ltr,Daftarino' and arabic()=='العربية',arabic()
 snap('welcome-english')
 p.get_by_text('العربية',exact=True).click()
 assert facts()=='ar,rtl,دفترينو'
 p.get_by_text('English',exact=True).click()
 p.get_by_text('Try it with sample data',exact=True).click()
 p.locator('nav').wait_for()
 assert facts()=='en,ltr,Daftarino' and arabic()=='',arabic()
 snap('sample-english')
 p.get_by_text('Exit demo',exact=True).click()
 assert facts()=='en,ltr,Daftarino' and p.locator('nav').count()==0
 # The same sample data opened again after the language is changed: its screens follow, and what is in it stays.
 p.get_by_text('العربية',exact=True).click()
 p.get_by_text('جرّب ببيانات تدريبية',exact=True).click()
 p.locator('nav').wait_for()
 assert facts()=='ar,rtl,دفترينو' and 'Ms. Mariam' in p.inner_text('main')
 p.get_by_text('الخروج من التجربة',exact=True).click()
 p.get_by_text('English',exact=True).click()
 p.get_by_text('Start on this device',exact=True).click()
 p.fill('dialog [name=name]','Ms. Mariam')
 p.locator('dialog button.primary').click()
 p.evaluate("document.querySelector('dialog').close()")
 p.reload()
 p.locator('nav').wait_for()
 assert facts()=='en,ltr,Daftarino' and arabic()=='',arabic()
 p.evaluate('localStorage.clear()')
 p.reload()
 assert facts()=='ar,rtl,دفترينو'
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
