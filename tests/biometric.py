from playwright.sync_api import sync_playwright
import os
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.getenv('CHROME','/usr/bin/chromium'),args=['--no-sandbox'])
 p=b.new_page()
 p.set_default_timeout(5000)
 p.add_init_script("""window.calls=0;window.Device={
 read:s=>localStorage[s]||'[]',save:()=>true,visits:()=>{},supportsBio:()=>!localStorage.unavailable,
 offlineVoice:()=>false,googleAccount:()=>'',bio:()=>{window.calls++}
 }""")
 p.goto('http://127.0.0.1:4567/')
 p.evaluate("""async()=>{const {derive,base64}=await import('./files.js')
 localStorage.main=JSON.stringify([{t:'settings',id:'config',name:'Test',currency:'EGP',tz:'Africa/Cairo',bio:true,salt:'test',pin:base64(await derive('1234',new TextEncoder().encode('test')))}])}""")
 def click(t):p.get_by_text(t,exact=True).first.click()
 p.reload()
 assert p.evaluate('calls')==0
 click('تسجيل الدخول')
 assert p.evaluate('calls')==1
 p.evaluate('backApp();unlockOwner()')
 assert 'دفتر مقفول' in p.inner_text('body')
 click('تسجيل الدخول');click('بصمة المالك')
 assert p.evaluate('calls')==3
 p.evaluate('unlockOwner()')
 p.wait_for_selector('nav')
 p.reload();click('تسجيل الدخول')
 p.fill('[name=pin]','1234');p.locator('dialog form button.primary').click()
 p.wait_for_selector('nav')
 p.evaluate("localStorage.unavailable='yes'");p.reload();click('تسجيل الدخول')
 assert p.evaluate('calls')==0 and p.is_visible('[name=pin]')
 print('PASS automatic prompt on login only, dismissed dialog, retry, success, PIN fallback, unavailable hardware')
