import datetime,os,re
from pathlib import Path
from playwright.sync_api import sync_playwright
# One working day of a new teacher, from the first group to the month's sheets.
out=Path('build/daily')
out.mkdir(exist_ok=True,parents=True)
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.getenv('CHROME','/usr/bin/chromium'),args=['--no-sandbox'])
 p=b.new_page(viewport={'width':390,'height':844})
 p.set_default_timeout(5000)
 errors=[]
 p.on('pageerror',lambda e:errors.append(str(e)))
 # Tuesday 22 December 2026, five in the afternoon in Cairo.
 p.clock.set_fixed_time(datetime.datetime(2026,12,22,15,0,tzinfo=datetime.timezone.utc))
 p.add_init_script("window.sent=[];window.open=url=>{window.sent.push(decodeURIComponent(url))}")
 p.goto('http://127.0.0.1:4567/')
 def click(t):p.get_by_text(t,exact=True).first.click()
 def nav(t):p.locator('nav button',has_text=t).click()
 def tool(t):nav('المزيد');p.locator('.toolGroup button',has_text=t).first.click()
 def fill(k,v):p.fill('dialog [name="'+k+'"]',str(v))
 def save():
  p.locator('dialog form button.primary').last.click()
  error=p.evaluate("(document.querySelector('dialog[open] .error')||{}).innerText||''")
  assert not error,error
 def main():return p.inner_text('main')
 def rows(t):return p.evaluate("t=>JSON.parse(localStorage.main).filter(r=>r.t===t)",t)
 def student(name):return next(s for s in rows('student') if s['name']==name)
 def snap(name):
  p.evaluate('document.fonts.ready')
  p.screenshot(path=str(out/(name+'.png')))
 try:
  # An empty ledger says what to do next.
  click('ابدأ على الجهاز');fill('name','أ. ياسر');save()
  fill('name','أولى ثانوي');fill('price',300)
  p.locator('[data-weekday="2"]').click();p.locator('[data-row="2"] [data-slot="18:00"]').click();save()
  assert len(rows('lesson'))==4
  nav('اليوم')
  assert p.locator('.steps .step.done').count()==2;snap('steps')
  # A pasted list keeps what is written, reads Arabic digits and explains what it leaves out.
  click('ضيف أسماء طلابك')
  fill('names','1- أحمد محمد 01012345678\n٢) منى حسام ٠١١١٢٣٤٥٦٧٨\nسارة علي\nكريم أشرف 0100');save()
  assert 'رقم غير صحيح' in p.inner_text('dialog');click('إضافة 3 طلاب')
  assert [(s['name'],s['phone'],s['code']) for s in rows('student')]==[('أحمد محمد','01012345678','1001'),('منى حسام','01112345678','1002'),('سارة علي','','1003')]
  # Attendance, then the lesson's summary with whoever was absent.
  nav('اليوم');click('ابدأ الحصة')
  p.locator('.roll',has_text='منى حسام').get_by_text('غائب',exact=True).click()
  click('حضور الباقي (2)');save()
  assert sorted(x['state'] for x in rows('attendance'))==[1,1,3]
  nav('اليوم')
  assert not p.locator('.steps').count()
  click('كمّل الحصة');click('إنهاء الحصة');click('تأكيد الإغلاق')
  assert next(l for l in rows('lesson') if l['date']=='2026-12-22')['closed']
  snap('summary')
  p.get_by_label('اتصال بولي أمر منى حسام').click()
  assert p.evaluate('sent.pop()')=='tel:+201112345678'
  p.get_by_label('رسالة غياب منى حسام').click()
  text=p.input_value('dialog textarea')
  assert 'منى حسام' in text and 'أحمد' not in text and 'سارة' not in text
  click('افتح واتساب')
  assert p.evaluate('sent.pop()').startswith('https://wa.me/201112345678?text=')
  p.locator('main .tile',has_text='ملخص لجروب الأهالي').click()
  text=p.input_value('dialog textarea')
  assert 'أولى ثانوي' in text and not any(s['name'] in text for s in rows('student')),text
  p.get_by_label('إغلاق').click()
  # Everyone who was taught this month owes it; paying clears it and a mistake is reversed, not erased.
  nav('الحسابات');p.locator('main .tile',has_text='عليهم فلوس').click()
  assert p.locator('section.bill').count()==3 and '900' in main();snap('unpaid')
  row=p.locator('section.bill',has_text='أحمد محمد')
  row.get_by_text('تذكير',exact=True).click()
  text=p.input_value('dialog textarea')
  assert '300' in text and 'أحمد محمد' in text and 'منى' not in text
  p.get_by_label('إغلاق').click()
  row.get_by_text('تحصيل',exact=True).click()
  assert p.input_value('dialog [name=value]')=='300'
  save()
  assert 'اشتراك ديسمبر 2026' in p.inner_text('dialog');save()
  p.wait_for_selector('dialog[open]',state='hidden')
  assert p.locator('section.bill').count()==2 and '600' in main()
  nav('الحسابات');p.locator('main .tile',has_text='إيصال 1 •').click()
  click('واتساب لولي الأمر')
  text=p.input_value('dialog textarea')
  assert 'اشتراك ديسمبر 2026' in text and 'المدفوع: 300' in text and 'مفيش أي مبالغ متبقية' in text
  p.get_by_label('إغلاق').click()
  before=[x for x in rows('entry')]
  click('تصحيح أو رد');fill('reason','اتسجل بالغلط');save()
  p.wait_for_selector('dialog[open]',state='hidden')
  after=rows('entry')
  assert after[:len(before)]==before and len(after)==len(before)+1 and after[-1]['reverse'] and after[-1]['cash']==-30000
  nav('اليوم')
  assert p.locator('main .grid button',has_text='تحصيل اليوم').locator('b').inner_text().split()[0]=='0',main()
  nav('الحسابات');p.locator('main .tile',has_text='عليهم فلوس').click()
  assert p.locator('section.bill').count()==3
  # The month's attendance on one sheet, and the same sheet in Excel.
  tool('كشف الحضور')
  cells=[r.split('\t') for r in p.inner_text('.gridSheet').split('\n')]
  assert cells[0][:3]==['الطالب','حضر','22'] and ['منى حسام','0/1','غ'] in cells and ['سارة علي','1/1','✓'] in cells,cells
  # The paper holds the same cells, in a table that does not slide sideways.
  same="()=>document.querySelector('.listPaper').textContent===document.querySelector('.gridSheet').textContent"
  assert p.evaluate(same)
  snap('sheet')
  with p.expect_download() as d:click('Excel')
  d.value.save_as(out/'attendance.xlsx')
  bytes_=list((out/'attendance.xlsx').read_bytes())
  sheet=p.evaluate("async a=>(await import('./files.js')).sheet(new Uint8Array(a))",bytes_)
  assert sheet[0]==['الكود','الاسم','2026-12-22','حضر','غاب','المسجل'] and ['1002','منى حسام','غائب','0','1','1'] in sheet,sheet
  assert p.evaluate("""async()=>{const f=await import('./files.js')
   const rows=Array.from({length:4},(_,r)=>Array.from({length:60},(_,c)=>'خلية '+r+'-'+c))
   return JSON.stringify(f.sheet(f.xlsx(rows)))===JSON.stringify(rows)}""")
  # Marks are typed one after the other and end on the marks sheet.
  tool('الامتحانات');click('امتحان جديد');fill('name','امتحان الوحدة');save();save()
  click('رصد الدرجات');p.locator('dialog input').first.click()
  for mark in ('18','','15.5'):p.keyboard.type(mark);p.keyboard.press('Enter')
  p.wait_for_selector('dialog[open]',state='hidden')
  assert sorted(r['total'] for r in rows('result') if r.get('total') is not None)==[15.5,18]
  tool('كشف الدرجات')
  assert '90٪' in p.inner_text('.gridSheet') and 'امتحان الوحدة /20' in p.inner_text('.gridSheet') and p.evaluate(same)
  # A holiday stops the lessons inside it only.
  tool('إجازة');fill('from','2026-12-25');fill('to','2026-12-31');save()
  assert 'حصة واحدة' in p.inner_text('dialog');save()
  assert '25/12' in p.input_value('dialog textarea') or 'الجمعة' in p.input_value('dialog textarea')
  p.get_by_label('إغلاق').click()
  assert {l['date']:bool(l.get('cancel')) for l in rows('lesson')}=={'2026-12-22':False,'2026-12-29':True,'2027-01-05':False,'2027-01-12':False}
  tool('الجدول');click('شهر');snap('month')
  assert 'ديسمبر' in main()
  # An online group keeps one link, taken out of a pasted invitation, and every reminder carries it.
  nav('المجموعات');p.locator('main .tile',has_text='أولى ثانوي').first.click();click('تعديل');click('إعدادات إضافية')
  fill('online','zoom.us/j/123');p.locator('dialog form button.primary').last.click()
  assert 'https://' in p.inner_text('dialog .error')
  fill('online','Join Zoom Meeting https://zoom.us/j/123?pwd=abc Meeting ID: 123');save()
  p.wait_for_selector('dialog[open]',state='hidden')
  assert rows('group')[-1]['online']=='https://zoom.us/j/123?pwd=abc' and 'أونلاين' in p.inner_text('.meta')
  p.locator('main .tile',has_text='5/1').click();click('افتح الحصة الأونلاين')
  assert p.evaluate('sent.pop()')=='https://zoom.us/j/123?pwd=abc'
  p.locator('main .tile',has_text='5/1').click();click('رسالة لجروب الأهالي')
  assert 'https://zoom.us/j/123?pwd=abc' in p.input_value('dialog textarea')
  p.get_by_label('إغلاق').click()
  # Columns are recognised whatever their order, and a code already written on cards stays.
  nav('الطلاب');click('استيراد')
  p.set_input_files('dialog [name=file]',{'name':'names.csv','mimeType':'text/csv','buffer':'م,الكود,رقم ولي الأمر,اسم الطالب,رقم الطالب\n1,705,01098765432,يوسف كمال,01198765432\n2,1001,,ملك سمير,\n'.encode()})
  save();p.wait_for_selector("dialog h2:text('مطابقة الأعمدة')");save()
  assert 'هياخد كود جديد' in p.inner_text('dialog');click('إضافة طالبين')
  p.wait_for_selector('dialog[open]',state='hidden')
  assert [student('يوسف كمال')[k] for k in ('code','phone','studentPhone')]==['705','01098765432','01198765432'] and student('ملك سمير')['code']=='1004'
  # The chosen look and language stay after closing the app.
  nav('المزيد');p.get_by_label('الوضع الليلي').click();p.reload();p.wait_for_selector('nav')
  assert p.evaluate("document.documentElement.classList.contains('dark')")
  p.evaluate("()=>{const r=JSON.parse(localStorage.main);r.find(x=>x.t==='settings').language='en';localStorage.main=JSON.stringify(r)}")
  p.reload();p.wait_for_selector('nav')
  names=[r['name'] for t in ('student','group','settings','exam') for r in rows(t)]
  def arabic():
   text=p.inner_text('body')
   for n in names:text=text.replace(n,'')
   return re.findall('[\u0600-\u06ff][\u0600-\u06ff ]*',text)
  for i in range(5):
   p.locator('nav button').nth(i).click()
   assert not arabic(),(i,arabic())
  snap('english')
  assert p.evaluate('document.documentElement.scrollWidth<=innerWidth')
  assert not errors,errors
  print('PASS first steps, pasted names, attendance, absences, unpaid list, reversal, sheets, marks, holiday, online link, import, look and language')
 except:
  p.screenshot(path='/tmp/daily.png');print(p.inner_text('body')[:900],errors);raise
