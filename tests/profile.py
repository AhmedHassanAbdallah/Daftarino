import os
from pathlib import Path
from playwright.sync_api import sync_playwright
out=Path('build/profile')
out.mkdir(parents=True,exist_ok=True)
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.getenv('CHROME','/usr/bin/chromium'),args=['--no-sandbox'])
 p=b.new_page(viewport={'width':390,'height':850})
 p.set_default_timeout(9000)
 errors=[]
 p.on('pageerror',lambda e:errors.append(str(e)))
 def click(t):
  p.get_by_text(t,exact=True).first.click()
 def fill(k,v):p.fill('dialog [name='+k+']',v)
 def save():
  p.locator('dialog form button.primary').last.click()
  p.wait_for_selector('dialog[open]',state='hidden')
 def back():p.evaluate('backApp()')
 def upload(k,img):
  p.set_input_files('dialog [name='+k+']',str(img))
  p.wait_for_selector('dialog img.previewPic')
 def portrait():
  # decode() waits for the picture itself. wait_for_function checks again with eval, which the app's own policy refuses.
  p.evaluate("document.querySelector('.developer img').decode()")
  assert p.evaluate("document.querySelector('.developer img').naturalWidth")==1254
 def snap(name):
  p.evaluate("document.fonts.ready")
  p.screenshot(path=str(out/(name+'.png')))
 p.goto('http://127.0.0.1:4567')
 p.locator('.logo').screenshot(path=str(out/'logo.png'))
 click('عن المطوّر')
 portrait()
 snap('developer')
 assert p.evaluate('''()=>{const img=document.querySelector('.developer img')
 return getComputedStyle(img).borderRadius==='50%'&&img.width===img.height&&!img.closest('button')}''')
 assert not any(t in p.inner_text('.developer') for t in ['2010','واتساب','فيسبوك','WhatsApp','Facebook','الحجم الأصلي'])
 links=p.locator('.devLinks button')
 assert links.count()==3 and links.all_inner_texts()==['','','']
 p.evaluate('window.open=u=>window.link=u')
 for i,url in enumerate(['https://wa.me/201015421255','https://wa.me/201017452196','https://www.facebook.com/share/1EEHVLdMi2/']):
  links.nth(i).click()
  assert p.evaluate('link')==url
 p.locator('.devBar button').click()
 p.emulate_media(color_scheme='dark')
 p.reload();click('عن المطوّر')
 portrait()
 assert p.get_attribute('.developer img','src')=='developer.png'
 assert not p.locator('dialog input[type=file]').count()
 assert __import__('hashlib').sha256(p.request.get('http://127.0.0.1:4567/developer.png').body()).hexdigest()=='e0b8a4f9c119b280c047204258ff2901d2353efe9a6020cae1ab819b0fd2d94c'
 snap('developer-dark')
 p.set_viewport_size({'width':320,'height':620})
 assert p.evaluate("document.querySelector('dialog').scrollWidth<=document.querySelector('dialog').clientWidth")
 p.locator('.devBar button').click()
 p.emulate_media(color_scheme='light')
 p.set_viewport_size({'width':390,'height':850})
 p.reload()
 print('PASS original developer PNG SHA-256 and reload')
 click('سياسة الخصوصية');assert 'Android Keystore' in p.inner_text('dialog');save()
 click('جرّب ببيانات تدريبية');click('المزيد');click('الإعدادات')
 click('بيانات المدرّس');fill('specialty','مدرسة الرياضيات');fill('center','مركز النور');fill('contact','01000000000');fill('location','القاهرة')
 upload('logo',out/'logo.png');save();click('المظهر واللغة')
 p.select_option('[name=theme]','plum');save()
 assert p.evaluate("getComputedStyle(document.documentElement).getPropertyValue('--brand-primary').trim()")=='#7040af'
 click('عن المطوّر')
 assert '112, 64, 175' in p.evaluate("getComputedStyle(document.querySelector('.devBio')).backgroundImage")
 snap('developer-plum')
 p.locator('.devBar button').click()
 click('الحسابات');p.locator('main .tile',has_text='إيصال 1 •').click()
 assert 'مركز النور' in p.inner_text('article') and 'أحمد حسن عبدالله' not in p.inner_text('article')
 p.pdf(path=str(out/'receipt.pdf'),format='A4',print_background=True)
 click('الطلاب');click('إضافة طالب');fill('name','ريم أحمد')
 p.locator('dialog summary').click()
 upload('photo',out/'logo.png');save()
 p.wait_for_selector('img.portrait')
 src=p.get_attribute('img.portrait','src')
 click('كارنيه');save()
 p.wait_for_selector('.card .photo')
 assert src==p.get_attribute('.card .photo','src')
 assert 'مدرسة الرياضيات' in p.inner_text('.card')
 snap('card')
 p.pdf(path=str(out/'card.pdf'),format='A4',print_background=True)
 p.reload();click('جرّب ببيانات تدريبية');click('الطلاب');click('ريم أحمد')
 assert src==p.get_attribute('.portrait','src')
 click('تعديل');p.locator('dialog summary').click();p.check('[name=clearPortrait]');save()
 assert not p.locator('img.portrait').count()
 click('المزيد');click('الإعدادات');click('المظهر واللغة');p.select_option('[name=language]','en');save()
 click('Today');snap('english');click('More');click('Settings');click('Display and language')
 p.select_option('[name=language]','ar');save()
 click('اليوم');snap('theme')
 assert not errors,errors
 print('PASS developer portrait and 3 links, privacy, theme, teacher logo and receipt, student photo create, card, reload, delete, language round trip')
 # Capture the encrypted bytes at the Android boundary without contacting Google.
 p.evaluate("localStorage.main=localStorage.demo")
 p.add_init_script("""window.Device={
 read:s=>localStorage[s]||'[]',save:()=>true,visits:()=>{},supportsBio:()=>false,offlineVoice:()=>false,
 look:(dark,english)=>{window.dark=dark;window.said=english},driveBackup:data=>window.exported=data
 }""")
 p.reload()
 # The window behind the clock is told once which colours the page has, and again when they change.
 assert p.evaluate('window.dark')==p.evaluate("document.documentElement.classList.contains('dark')")
 click('المزيد');p.get_by_label('الوضع الليلي').click()
 assert p.evaluate('window.dark')==p.evaluate("document.documentElement.classList.contains('dark')")
 p.get_by_label('الوضع الليلي').click()
 assert p.evaluate('window.dark')==p.evaluate("document.documentElement.classList.contains('dark')")
 click('الإعدادات');click('الأمان')
 assert 'جوجل' not in p.inner_text('main')
 for include in [True,False]:
  if include:back();click('النسخ والاستعادة')
  p.locator('main').get_by_text('نسخة على Google Drive',exact=True).click()
  fill('pass','test-secret');fill('repeat','test-secret')
  p.set_checked('[name=files]',include)
  save()
  assert p.evaluate("""async include=>{
   const {un64,unseal}=await import('./files.js')
   const bytes=un64(window.exported)
   const rows=await unseal(bytes,'test-secret')
   window.exported=null
   return rows.some(x=>x.t==='student'&&x.name==='ريم أحمد')&&rows.some(x=>!!x.logo)===include
  }""",include)
 assert not errors,errors
 print('PASS mocked Android bridge: colours of the window, no sign-in, and encrypted Drive payload with and without images')
