import os
from pathlib import Path
from playwright.sync_api import sync_playwright
out=Path('build/school')
out.mkdir(exist_ok=True,parents=True)
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.getenv('CHROME','/usr/bin/chromium'),args=['--no-sandbox'])
 p=b.new_page(viewport={'width':390,'height':850},has_touch=True)
 p.set_default_timeout(4300)
 errors=[]
 p.on('pageerror',lambda e:errors.append(str(e)))
 def click(name): p.get_by_text(name,exact=True).first.click()
 def save():
  p.locator('dialog form button.primary').last.click()
  p.wait_for_selector('dialog[open]',state='hidden')
 def hold(item):
  item.scroll_into_view_if_needed()
  item.click(delay=650)
  p.locator('#pickBar').wait_for()
 def snap(name):
  p.evaluate('document.fonts.ready')
  p.screenshot(path=str(out/(name+'.png')))
 def data(t):return p.evaluate('t=>JSON.parse(localStorage.demo).filter(r=>r.t===t)',t)
 p.goto('http://127.0.0.1:4567/')
 click('جرّب ببيانات تدريبية')
 click('المجموعات')
 cards=p.locator('.groupcard')
 base=data('group')[0]
 original=data('member')
 click('سنة جديدة');p.fill('[name=startYear]','2031');save()
 assert not cards.count()
 p.select_option('#schoolYear','none')
 hold(cards.first.locator('.tile'))
 click('نسخ بدون طلاب')
 p.select_option('[name=academicYear]','2031')
 p.select_option('[name=semester]','first')
 save()
 assert cards.count()==1 and '0 طالب' in cards.first.inner_text()
 assert data('member')==original
 clone=next(g for g in data('group') if g.get('academicYear')=='2031')
 assert clone['id']!=base['id'] and clone['name']==base['name']
 assert not any(l['g']==clone['id'] for l in data('lesson'))
 snap('year')
 click('الترم الثاني')
 assert not cards.count()
 click('مجموعة جديدة')
 p.fill('[name=name]',base['name'])
 assert p.input_value('[name=semester]')=='second'
 p.fill('[name=price]','200')
 save()
 p.evaluate('backApp()')
 click('الكل')
 assert cards.count()==2
 hold(cards.first.locator('.tile'))
 cards.nth(1).locator('.tile').click()
 assert p.locator('.picked').count()==2
 snap('select')
 click('نقل لسنة أو ترم')
 p.select_option('[name=academicYear]','2030') if p.locator('[name=academicYear] option[value="2030"]').count() else p.select_option('[name=academicYear]',index=1)
 p.select_option('[name=semester]','first')
 save()
 assert cards.count()==2
 hold(cards.first.locator('.tile'));click('تحديد الكل');click('حذف')
 assert not any(g.get('archived') for g in data('group'))
 save()
 assert not cards.count()
 click('المزيد');p.fill('#toolSearch','السلة');click('الأرشيف والسلة')
 p.locator('main .tile').first.click();save()
 assert sum(bool(g.get('archived')) for g in data('group'))==1
 click('الطلاب')
 students=p.locator('#results [data-record]')
 hold(students.first);students.nth(1).click();click('حذف');save()
 assert sum(bool(s.get('trash')) for s in data('student'))==2
 assert not errors,errors
 print('PASS year, term, empty clone, schedule and roster isolation, multi-select, move, trash and restore')
 p.evaluate("localStorage.clear()")
 p.reload();click('جرّب ببيانات تدريبية')
 before={t:data(t) for t in ['entry','receipt','member','sub','student']}
 click('المجموعات')
 touch=p.context.new_cdp_session(p)
 item=cards.first.locator('.tile')
 item.scroll_into_view_if_needed()
 rect=item.bounding_box()
 touch.send('Input.dispatchTouchEvent',{'type':'touchStart','touchPoints':[{'x':rect['x']+70,'y':rect['y']+15}]})
 p.wait_for_timeout(750)
 touch.send('Input.dispatchTouchEvent',{'type':'touchEnd','touchPoints':[]})
 p.locator('#pickBar').wait_for()
 click('حذف');save()
 assert data('lesson')[0]['cancel']
 p.reload();click('جرّب ببيانات تدريبية')
 click('المزيد');p.fill('#toolSearch','السلة');click('الأرشيف والسلة')
 p.locator('main .tile').first.click();save()
 assert not data('lesson')[0]['cancel']
 assert all(before[t]==data(t) for t in before)
 click('اليوم');click('ابدأ الحصة');click('حاضر')
 p.evaluate('backApp()')
 click('المجموعات')
 hold(cards.first.locator('.tile'))
 click('حذف');p.locator('dialog form button.primary').click()
 assert 'الجارية' in p.inner_text('dialog .error')
 assert not data('group')[0].get('archived')
 assert not errors,errors
 print('PASS touch hold, archive/reload/restore with bookings, ledger preservation, active lesson block')
