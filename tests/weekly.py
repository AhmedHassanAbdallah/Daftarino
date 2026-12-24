import os,datetime
from pathlib import Path
from playwright.sync_api import sync_playwright
out=Path('build/weekly')
out.mkdir(exist_ok=True,parents=True)
with sync_playwright() as pw:
 browser=pw.chromium.launch(executable_path=os.getenv('CHROME','/usr/bin/chromium'),args=['--no-sandbox'])
 p=browser.new_page(viewport={'width':390,'height':850})
 p.set_default_timeout(5000)
 p.on('pageerror',lambda e:print(e))
 # Keep the demo lesson away from all tested slots, even around Cairo midnight.
 p.clock.set_fixed_time(datetime.datetime(2026,12,22,10,0,tzinfo=datetime.timezone.utc))
 p.goto('http://127.0.0.1:4567/')
 def click(t):p.get_by_text(t,exact=True).first.click()
 def fill(key,v):p.fill('dialog [name='+key+']',str(v))
 def save():p.locator('dialog form button.primary').last.click()
 def add(i):p.locator(f'[data-weekday="{i}"]').click()
 def slot(i,t):return p.locator(f'[data-row="{i}"] [data-slot="{t}"]')
 def pick(i,t):
  # The list of hours folds once the day has a time, and opens again from its link.
  if not slot(i,t).is_visible():p.locator(f'[data-row="{i}"] [data-times]').click()
  slot(i,t).click()
 def rows():return p.evaluate("JSON.parse(localStorage.demo).filter(r=>r.t==='lesson')")
 click('جرّب ببيانات تدريبية');click('المجموعات');click('مجموعة جديدة')
 fill('name','مجموعة أ');fill('price',300)
 today=datetime.date.fromisoformat(p.input_value('[name=first]'))
 start=today+datetime.timedelta(days=7)
 add(2);add(4);add(0)
 fill('first',start)
 times={0:'14:00',2:'19:00',4:'11:00'}
 pick(0,times[0])
 assert [p.input_value(f'[data-row="{i}"] input') for i in (2,4)]==['14:00','14:00']
 for i,t in times.items():pick(i,t)
 assert '12 حصة' in p.inner_text('.weekTotal')
 save()
 assert not p.locator('dialog[open]').count(),p.inner_text('dialog')
 lessons=rows()[1:]
 assert len(lessons)==12 and len(set(x['series'] for x in lessons))==3
 for x in lessons:
  d=datetime.date.fromisoformat(x['date'])
  assert start<=d<start+datetime.timedelta(days=28) and times[(d.weekday()+1)%7]==x['time']
 click('مواعيد أسبوعية');add(2)
 p.uncheck('[name=repeat]');fill('weeks',1)
 assert not slot(2,'19:00').is_disabled()
 fill('weeks',2)
 for t in ['18:30','19:00','19:30']:assert slot(2,t).is_disabled()
 for t in ['18:00','20:00']:assert not slot(2,t).is_disabled()
 p.locator('[data-row] input').fill('19:15')
 slot(2,'19:00').evaluate("x=>x.scrollIntoView({block:'center'})")
 p.screenshot(path=str(out/'busy.png'))
 save()
 assert 'محجوز' in p.inner_text('dialog .error') and len(rows())==13
 slot(2,'20:00').click();save()
 assert len(rows())==15
 click('مواعيد أسبوعية');i=(today.weekday()+1)%7;add(i);p.uncheck('[name=repeat]');fill('weeks',1)
 p.locator('[data-row] input').fill('08:15');save()
 assert len(rows())==16
 p.reload();click('جرّب ببيانات تدريبية')
 # The additional Tuesday series starts today only on Tuesdays.
 expected=3 if today.weekday()==1 else 2
 assert sum(x['date']==str(today) for x in rows())==expected
 assert 'مجموعة أ' in p.inner_text('main') and f'الحصص {expected}' in p.inner_text('.todaySummary')
 p.screenshot(path=str(out/'today.png'))
 print('PASS three independent series, next-week conflict, boundaries, manual time rejection, daily agenda and reload')
