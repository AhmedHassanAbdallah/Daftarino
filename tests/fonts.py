import os
from pathlib import Path
from playwright.sync_api import sync_playwright
out=Path('build/fonts')
out.mkdir(parents=True,exist_ok=True)
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.getenv('CHROME','/usr/bin/chromium'),args=['--no-sandbox'])
 p=b.new_page(viewport={'width':390,'height':820})
 p.set_default_timeout(5000)
 p.goto('http://127.0.0.1:4567')
 def click(s):p.get_by_text(s,exact=True).first.click()
 def select(face,scale):
  click('المزيد');click('الإعدادات');click('المظهر واللغة')
  p.select_option('[name=fontFace]',face)
  p.select_option('[name=fontScale]',str(scale))
  p.locator('.fontPreview').evaluate("el=>el.scrollIntoView({block:'center'})")
  if scale==135:p.screenshot(path=str(out/'settings.png'))
  assert abs(p.eval_on_selector('.fontPreview strong','el=>parseFloat(getComputedStyle(el).fontSize)')-scale*.16)<.1
  p.locator('dialog form button.primary').last.click()
  p.wait_for_selector('dialog[open]',state='hidden')
 click('جرّب ببيانات تدريبية')
 for face,scale in [('phone',135),('cairo',100),('noto',100)]:
  select(face,scale)
  p.reload();click('جرّب ببيانات تدريبية')
  assert ('system-ui' if face=='phone' else 'Cairo' if face=='cairo' else 'NotoSans') in p.evaluate("getComputedStyle(document.body).fontFamily")
  assert abs(p.evaluate("parseFloat(getComputedStyle(document.body).fontSize)")-scale*.16)<.1
  click('المجموعات');click('حصة جديدة')
  for w in (320,360,412):
   p.set_viewport_size({'width':w,'height':820})
   assert p.evaluate("document.body.scrollWidth<=innerWidth && [...document.querySelectorAll('.states button,.scores button')].every(x=>x.scrollWidth<=x.clientWidth+1)"),(face,w)
  p.emulate_media(media='print')
  assert p.evaluate("getComputedStyle(document.body).fontFamily.includes('Cairo') && getComputedStyle(document.documentElement).fontSize==='16px'")
  p.emulate_media(media='screen')
 print('PASS live preview, saved fonts, reload, attendance widths and print isolation')
