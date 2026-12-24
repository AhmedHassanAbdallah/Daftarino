import os
from pathlib import Path
from playwright.sync_api import sync_playwright
out=Path('build/menus')
out.mkdir(exist_ok=True,parents=True)
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.getenv('CHROME','/usr/bin/chromium'),args=['--no-sandbox'])
 p=b.new_page(viewport={'width':390,'height':850})
 p.set_default_timeout(4500)
 errors=[]
 p.on('pageerror',lambda e:errors.append(str(e)))
 def click(s):p.get_by_text(s,exact=True).first.click()
 def snap(file):
  p.evaluate('document.fonts.ready')
  p.screenshot(path=str(out/(file+'.png')))
 def save():
  p.locator('dialog form button.primary').last.click()
  p.wait_for_selector('dialog[open]',state='hidden')
 def cfg():return p.evaluate("JSON.parse(localStorage.main).find(r=>r.t==='settings')")
 def back():p.evaluate('backApp()')
 p.goto('http://127.0.0.1:4567')
 click('جرّب ببيانات تدريبية')
 p.evaluate("localStorage.main=localStorage.demo")
 p.add_init_script("""window.Device={read:s=>localStorage[s]||'[]',save:(s,r)=>{let rows=JSON.parse(localStorage[s]||'[]');for(let x of JSON.parse(r)){rows=rows.filter(y=>x.id!==y.id||x.t!==y.t);rows.push(x)}localStorage[s]=JSON.stringify(rows);return true},visits:()=>{},supportsBio:()=>true,offlineVoice:()=>false,googleAccount:()=>''}""")
 p.reload()
 p.locator('header [aria-label="الإعدادات"]').click();snap('settings')
 click('الأمان');snap('security');click('الرمز والبصمة')
 p.fill('[name=pin]','3827');p.check('[name=bio]');save()
 pin=cfg()['pin']
 back();click('بيانات المدرّس');p.fill('[name=center]','المستقبل');save()
 click('الإشعارات');p.check('[name=alerts]');save()
 click('تفضيلات الدفتر');p.uncheck('[name=stock]');save()
 click('النسخ والاستعادة');click('تذكير النسخ');p.fill('[name=remind]','14');save()
 assert cfg()['pin']==pin and cfg()['bio'] and cfg()['center']=='المستقبل' and cfg()['alerts'] and not cfg()['stock'] and cfg()['remind']==14
 click('المزيد');snap('more')
 p.fill('#toolSearch','بصمة')
 p.locator('#quickSettings button:visible').click()
 assert 'المستخدمون' in p.inner_text('main')
 click('المزيد');p.fill('#toolSearch','امتحان')
 shown=p.locator('.toolGroup button:visible').all_inner_texts()
 assert 'الامتحانات' in shown and 'المذكرات' not in shown and p.locator('.toolGroup:visible').count()==1,shown
 assert not errors,errors
 print('PASS isolated settings saves, shortcuts, search and menus')
