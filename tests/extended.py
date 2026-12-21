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
  if p.locator('dialog[open] .error').count():
   assert not p.inner_text('dialog[open] .error'),p.inner_text('dialog[open] .error')
 def setv(key,v):
  p.fill('dialog [name="'+key+'"]',str(v))
 def select(key,value):
  p.select_option('dialog [name="'+key+'"]',label=value)
 def back():
  p.evaluate('backApp()')
 def rows(kind):
  return p.evaluate('kind=>JSON.parse(localStorage.demo).filter(r=>r.t===kind)', kind)
 click('جرّب ببيانات تدريبية')
 click('المجموعات');click('تالتة إعدادي • السبت والثلاثاء')
 click('تقارير');click('رسائل للأسر');save()
 click('نور أحمد علي • 1001');save()
 assert 'نور أحمد علي' in p.input_value('dialog textarea')
 assert 'عمر أحمد علي' not in p.inner_text('dialog')
 assert '01000000001' in p.inner_text('dialog')
 back()
 click('عمر أحمد علي • 1002');save()
 assert 'عمر أحمد علي' in p.input_value('dialog textarea')
 assert 'نور أحمد علي' not in p.inner_text('dialog')
 back()
 click('الطلاب');click('نور أحمد علي');click('نقل أو إيقاف')
 select('old','تالتة إعدادي • السبت والثلاثاء')
 day=p.input_value('dialog [name=date]')
 import datetime as dt
 later=(dt.date.fromisoformat(day)+dt.timedelta(days=14)).isoformat()
 setv('returnOn',later);save()
 first=rows('student')[0]['id']
 data=[m for m in rows('member') if m['s']==first]
 assert len(data)==2 and data[0]['end']==day and data[1]['start']==later
 assert not errors,errors
 print('Individual previews for siblings, no external share, temporary pause and scheduled return passed')
 click('المزيد');click('إدارة الدفتر');click('المذكرات');click('صنف جديد');setv('name','الهندسة');setv('initial',20);setv('price',30);setv('cost',10);save()
 click('تسليم أو حجز');select('act','تسليم آجل');save();save()
 click('الحسابات');click('تحصيل');setv('value',30);p.check('dialog [name=allocate]');save()
 setv('c0',30);save();save()
 assert rows('order')[0]['status']=='مكتمل'
 assert 'الهندسة' in p.inner_text('article')
 print('Settling a deferred item from the main payment screen updated inventory and its receipt')
 click('المجموعات');click('مجموعة جديدة')
 setv('name','دفعة جديدة');select('plan','باقة');setv('price',350);save()
 click('المزيد');click('إدارة الدفتر');click('نهاية العام');click('إعداد ترحيل')
 select('g','تالتة إعدادي • السبت والثلاثاء');p.select_option('dialog [name=dest]',next(r['id'] for r in rows('group') if r['name']=='دفعة جديدة'))
 setv('grade','الأول الثانوي');setv('date',(dt.date.fromisoformat(day)+dt.timedelta(days=1)).isoformat());save()
 assert p.is_checked('dialog [name=packages]')
 p.uncheck('dialog [name=s0]')
 receipts=len(rows('receipt'))
 save()
 assert len(rows('year'))==1 and len(rows('year')[0]['selected'])==4
 assert len(rows('receipt'))==receipts
 assert sum(e.get('units',0) for e in rows('entry'))==48
 assert len([x for x in rows('sub') if x.get('transferredTo')])==4
 p.get_by_text('استمر 4 من 5',exact=False).first.click()
 assert 'مقارنة العامين' in p.inner_text('body')
 assert 'متوسط النسب' in p.inner_text('body')
 assert not errors,errors
 print('Year transfer, excluded students, package units, receipts and comparison screen passed')
 p.evaluate("localStorage.clear()")
 p.reload()
 click('جرّب ببيانات تدريبية')
 click('ابدأ الحصة'); click('حاضر')
 assert sum(e.get('units',0) for e in rows('entry'))==47
 back();click('المزيد');click('المواعيد والحجوزات');click('الجدول');click('تعديل أو إلغاء')
 p.check('dialog [name=cancel]');save()
 assert 'ستُعكس الخصومات لعدد 1' in p.inner_text('dialog')
 setv('reason','تعطل القاعة');save()
 assert sum(e.get('units',0) for e in rows('entry'))==48
 assert rows('lesson')[0]['cancelReason']=='تعطل القاعة'
 assert not errors,errors
 print('Started lesson cancellation, policy preview, reason and restored package passed')
