from pathlib import Path
from playwright.sync_api import sync_playwright
import os
out=Path('build/school')
out.mkdir(exist_ok=True,parents=True)
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.getenv('CHROME','/usr/bin/chromium'),args=['--no-sandbox'])
 p=b.new_page(viewport={'width':360,'height':810})
 p.set_default_timeout(5000)
 errors=[]
 p.on('pageerror',lambda e:errors.append(str(e)))
 def click(label):p.get_by_text(label,exact=True).first.click()
 def save():
  p.locator('dialog form button.primary').last.click()
  p.wait_for_selector('dialog[open]',state='hidden')
 def records(t):return p.evaluate("t=>JSON.parse(localStorage.demo).filter(r=>r.t===t)",t)
 p.goto('http://127.0.0.1:4567/')
 click('جرّب ببيانات تدريبية')
 p.evaluate("""()=>{
  const rows=JSON.parse(localStorage.demo),g=rows.find(x=>x.t==='group'),s=rows.find(x=>x.t==='student'),m=rows.find(x=>x.t==='member')
  Object.assign(g,{academicYear:'2025',semester:'first',capacity:100})
  rows.push({...g,id:'more',academicYear:'2026',semester:'second'})
  for(let i=0;i<45;i++)rows.push({...s,id:'s'+i,code:'B'+i,token:'token'+i},{...m,id:'m'+i,s:'s'+i,g:'more'})
  localStorage.demo=JSON.stringify(rows)
 }""")
 p.reload();click('جرّب ببيانات تدريبية');click('الطلاب')
 before=records('entry')
 click('تصفية الطلاب')
 p.select_option('[name=year]','2026')
 p.select_option('[name=term]','second')
 p.select_option('[name=group]','more')
 save()
 people=p.locator('#results [data-kind=student]')
 assert people.count()==40 and '2026/2027' in people.first.inner_text()
 p.screenshot(path=str(out/'students.png'))
 people.first.click(delay=650);click('تحديد الكل')
 assert p.locator('.picked').count()==45
 click('حذف');save()
 assert sum(bool(s.get('trash')) for s in records('student'))==45
 click('المزيد');p.fill('#toolSearch','السلة');click('الأرشيف والسلة')
 p.locator('[data-kind=student]').first.click(delay=650);click('تحديد الكل')
 p.locator('#pickBar button.primary').click()
 assert p.is_checked('input[name=members]')
 save()
 assert not any(s.get('trash') for s in records('student'))
 assert all(not m.get('end') for m in records('member') if m['g']=='more')
 assert before==records('entry')
 assert not errors,errors
 print('PASS filters, 45 selected beyond pagination, bulk restore with memberships, no ledger changes')
