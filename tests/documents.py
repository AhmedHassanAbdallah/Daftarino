from playwright.sync_api import sync_playwright
import os, json
from pathlib import Path
out=Path(os.getenv('SAMPLES_DIR','samples'))
out.mkdir(exist_ok=True)
with sync_playwright() as pp:
 browser=pp.chromium.launch(executable_path=os.getenv('CHROME','/usr/bin/chromium'),args=['--no-sandbox'])
 p=browser.new_page(viewport={'width':390,'height':844})
 errors=[]
 p.on('pageerror',lambda err: errors.append(str(err)))
 p.set_default_timeout(5500)
 p.goto('http://127.0.0.1:4567/')
 def click(s):
  p.get_by_text(s,exact=True).first.click()
 def setv(k,v):
  p.locator('dialog [name='+k+']').fill(v)
 def save():
  p.locator('dialog button.primary').last.click()
  error=p.evaluate("(document.querySelector('dialog[open] .error')||{}).innerText||''")
  assert not error,error
 def pdf(name):
  p.wait_for_selector('article')
  p.evaluate("document.fonts.ready")
  for dark in (True,False):
   p.evaluate("dark=>document.documentElement.classList.toggle('dark',dark)",dark)
   p.emulate_media(media='print')
   assert p.evaluate('''()=>[document.documentElement,document.body].every(el=>{
    const css=getComputedStyle(el)
    return css.backgroundColor==='rgb(255, 255, 255)' && css.colorScheme.includes('light')
   })''')
   file=out/(name+'.pdf') if not dark else Path('build/dark-print')/(name+'.pdf')
   file.parent.mkdir(exist_ok=True,parents=True)
   p.pdf(path=str(file),format='A4',print_background=True)
   p.emulate_media(media='screen')
   if dark: assert p.evaluate("getComputedStyle(document.documentElement).colorScheme==='dark'")
 def back():
  p.evaluate('backApp()')
 try:
  click('جرّب ببيانات تدريبية')
  p.wait_for_selector('nav')
  p.evaluate("document.fonts.ready")
  p.screenshot(path='/tmp/home.png')
  click('الحسابات');p.locator('main .tile',has_text='إيصال 1 •').click();pdf('receipt')
  click('الطلاب');click('نور أحمد علي');click('كارنيه');p.check('dialog [name=token]');save();pdf('card');back()
  click('تقرير');save();pdf('report');back()
  click('المزيد');click('بنك الأسئلة')
  for i in range(3):
   click('سؤال جديد');setv('name',f'احسب مساحة مربع طول ضلعه {i+2} سم.')
   setv('choices','٤\n٩\n١٦\n٢٥');setv('key',str(i+1));setv('lesson','المساحة');save()
  click('المزيد');click('الامتحانات');click('امتحان جديد')
  setv('name','مراجعة الهندسة');p.locator('dialog summary').first.click();setv('count','3');save();save()
  click('الأسئلة');pdf('exam');back();click('المفتاح');pdf('key');back()
  click('ورقة تظليل');pdf('omr');back()
  result=p.evaluate("""async()=>{
   let {answerSheet,scan}=await import('./exams.js')
   let x=JSON.parse(localStorage.demo).find(r=>r.t==='exam')
   let sheet=answerSheet(x,'A'),ctx=sheet.getContext('2d')
   const dot=(a,b)=>{ctx.beginPath();ctx.arc(a,b,13,0,Math.PI*2);ctx.fill()}
   dot(260,230);dot(415,275);dot(260,275)
   let r=scan(sheet,x,'A')
   let wrong=false,blur=false
   try{scan(sheet,x,'B')}catch(e){wrong=true}
   ctx.fillStyle='#fff';ctx.fillRect(0,0,1000,1400)
   try{scan(sheet,x,'A')}catch(e){blur=true}
   return [r[0].answer,r[1].reason,r[2].reason,wrong,blur]
  }""")
  print("OMR",result)
  assert result==[1,'متعددة','فارغة',True,True]
  click('رصد الدرجات');setv('s0','3');setv('s1','2');save();click('اعتماد');save()
  p.locator('nav button',has_text='الطلاب').click();click('نور أحمد علي');click('تقرير');setv('plan','التدريب على حساب المساحات وحل ورقة المراجعة.');save();pdf('report')
  click('الطلاب')
  with p.expect_download() as d:
   click('استيراد');click('قالب Excel')
  d.value.save_as(out/'template.xlsx')
  assert p.evaluate("""async()=>{const f=await import('./files.js');let rows=[['الاسم','الهاتف'],['أحمد','01012345678']];return JSON.stringify(f.sheet(f.xlsx(rows)))===JSON.stringify(rows)}""")
  back()
  click('المزيد');click('الإعدادات');click('النسخ والاستعادة');click('نسخة احتياطية')
  setv('pass','abcdefgh');setv('repeat','abcdefgh')
  with p.expect_download() as d:save()
  d.value.save_as('/tmp/test.lbk')
  p.evaluate('localStorage.clear()');p.reload();click('استعادة نسخة')
  p.set_input_files('dialog input[type=file]','/tmp/test.lbk')
  setv('pass','abcdefgh');save();p.wait_for_selector('dialog[open] h2:text("استبدال الدفتر")');save()
  assert p.evaluate("JSON.parse(localStorage.main).filter(r=>r.t==='student').length") == 6
  assert not errors,errors
  print('documents, OMR, Excel and fresh restore passed')
 except:
  p.screenshot(path='/tmp/docfail.png');print(p.inner_text('body')[-700:],errors);raise
