# Printed pages: every design in both languages, cards, certificates, receipts, reports, and reading a whole printed answer sheet.
from playwright.sync_api import sync_playwright
import base64, os, re
from pathlib import Path
out=Path('build/press');out.mkdir(exist_ok=True,parents=True)
# The first exams are kept in samples/, for a person to look at.
samples=Path(os.getenv('SAMPLES_DIR','samples'));samples.mkdir(exist_ok=True)
EN=[('اختيار','What do you do .......... school?',['after','keep','tidy'],'1'),
 ('اختيار','She is .......... . She makes her friends laugh.',['helpful','tall','funny'],'3'),
 ('اختيار','The baker .......... delicious food.',['bakes','travels','visits'],'1'),
 ('اختيار','My father .......... me to school.',['takes','take','taking'],'1'),
 ('اختيار','Lana .......... my best friend.',['am','is','are'],'2'),
 ('اختيار','She .......... straight hair.',['is','have','has'],'3'),
 ('رتّب','your - What - is - name?',[],'What is your name?'),
 ('رتّب','your - hand - Raise - when - the teacher - asks.',[],'Raise your hand when the teacher asks.'),
 ('رتّب','bakes - delicious - food - *The* - baker.',[],'The baker bakes delicious food.'),
 ('رتّب','reads - My - a story - grandmother - me.',[],'My grandmother reads me a story.')]
AR=[('اختيار','ناتج جمع 125 + 375 يساوي ..........',['400','500','600','250'],'2'),
 ('اختيار','العدد الأولي من بين الأعداد الآتية هو ..........',['9','15','17','21'],'3'),
 ('اختيار','محيط مربع طول ضلعه 6 سم يساوي .......... سم',['12','24','36','18'],'2'),
 ('اختيار','إذا كان س + 7 = 15 فإن قيمة س تساوي',['8','22','7','15'],'1'),
 ('صح أو خطأ','مجموع قياسات زوايا المثلث الداخلة 180 درجة.',['صح','خطأ'],'1'),
 ('صح أو خطأ','كل مستطيل هو مربع.',['صح','خطأ'],'2'),
 ('أكمل','مساحة المستطيل = الطول × ..........',[],'العرض'),
 ('أكمل','العدد 7 هو العامل المشترك الأكبر للعددين 14 و ..........',[],'21'),
 ('صوّب','عدد أضلاع الشكل السداسي *خمسة* أضلاع.',[],'ستة'),
 ('مقالي','مع أحمد 250 جنيهًا، اشترى كتابين سعر الواحد 65 جنيهًا. كم يتبقى معه؟',[],'250 − (2 × 65) = 120 جنيهًا'),
 ('مقالي','ارسم مثلثًا متساوي الساقين طول قاعدته 6 سم وطول كل من ساقيه 5 سم، ثم احسب محيطه.',[],'المحيط = 6 + 5 + 5 = 16 سم')]
# Lists what a reader would see as a fault: something outside its box, a clipped line, or a heading alone at the foot of a page.
FAULTS="""function faults(){
 const bad=[],holds=(box,n)=>{const a=n.getBoundingClientRect(),b=box.getBoundingClientRect();return a.left>=b.left-1&&a.right<=b.right+1&&a.top>=b.top-1&&a.bottom<=b.bottom+1}
 for(const leaf of document.querySelectorAll('.leaf')){
  if(leaf.offsetHeight>(leaf.matches('.wide')?791:1120)) bad.push('a page that older phones print with a blank one after it')
  // A browser that finds anything past the edge of the paper, even if it is cut there, prints the whole page smaller.
  for(const n of leaf.querySelectorAll('*')) if((n.matches('svg')||!n.closest('svg'))&&n.getClientRects().length&&!holds(leaf,n)) bad.push((n.getAttribute('class')||n.tagName)+' stands past the edge of the paper')
  for(const n of leaf.querySelectorAll('.item,.head,.end,.who,.foot,.note,.title,.cardMain,.cardEnd,.winner,.reason,.signs,.from,.answers img')) if(!holds(leaf,n)) bad.push(n.className+' leaves the page')
  for(const box of leaf.querySelectorAll('.foot,.top,.rule,.grid3,.grid3>div,.plate,.who,.score,.cardTop,.cardMain,.cardEnd,.frame')) for(const n of box.children) if(!n.matches('.ghost')&&!holds(box,n)) bad.push((n.innerText||n.outerHTML).slice(0,60)+' leaves '+box.className)
  for(const n of leaf.querySelectorAll('.fill,.fit,.folio,.badge')) if(n.scrollHeight>n.clientHeight+2||n.scrollWidth>n.clientWidth+2) bad.push(n.className+' is cut: '+n.innerText)
  for(const n of leaf.querySelectorAll('.fill')) if(n.lastElementChild&&n.lastElementChild.matches('.keep')) bad.push('a heading alone at the foot')
  // The dots of an Arabic letter reach below its line, so a box that cuts holds no words of its own.
  for(const n of leaf.querySelectorAll('*')) if(getComputedStyle(n).overflowY!=='visible'&&(n.matches('.fit')||[...n.childNodes].some(x=>x.nodeType===3&&x.data.trim()))) bad.push('letters may lose their dots in '+n.className+': '+n.innerText)
 }
 return bad};"""
def questions(rows,times=1):
 rows=sorted(rows*times,key=lambda r:['اختيار','صح أو خطأ','أكمل','رتّب','صوّب','مقالي'].index(r[0]))
 return [dict(type=a,name=b,options=c,key=d,points=2 if a=='مقالي' else 1,explain='',lesson='الوحدة') for a,b,c,d in rows]
def exam(id,name,rows,times=1):
 qs=questions(rows,times)
 return dict(t='exam',id=id,name=name,date='2026-10-20',duration=60,instructions='',max=sum(q['points'] for q in qs),models={c:qs for c in 'ABCD'})
kept={'كتاب-شهر أكتوبر':'exam','دفترينو-شهر أكتوبر':'exam-cover','موفّر للحبر-شهر أكتوبر':'exam-plain','كتاب-October Test':'exam-english','key-شهر أكتوبر':'key',
 'omr-sheet':'omr','card-bars':'card','award-دفترينو':'certificate','receipt':'receipt','report':'report'}
with sync_playwright() as pp:
 browser=pp.chromium.launch(executable_path=os.getenv('CHROME','/usr/bin/chromium'),args=['--no-sandbox'])
 p=browser.new_page(viewport={'width':390,'height':844});p.set_default_timeout(5500);errors=[]
 p.on('pageerror',lambda err:errors.append(str(err)));p.on('console',lambda m:m.type=='error' and errors.append(m.text))
 click=lambda s:p.get_by_text(s,exact=True).first.click()
 back=lambda:p.evaluate('backApp()')
 def save():
  p.locator('dialog button.primary').last.click()
  error=p.evaluate("(document.querySelector('dialog[open] .error')||{}).innerText||''")
  assert not error,error
 def sheets(name):
  'What the printer gets: the size of every page.'
  data=p.pdf(path=str(out/(name+'.pdf')),prefer_css_page_size=True,print_background=True)
  if name in kept:(samples/(kept[name]+'.pdf')).write_bytes(data)
  assert len(re.findall(rb'/Type\s*/Page\b',data))==len(re.findall(rb'/MediaBox',data))
  return [tuple(round(float(x)) for x in m.split()[2:]) for m in re.findall(rb'/MediaBox\s*\[([^\]]+)\]',data)]
 def pages(name,size=(595,842)):
  'Every page on the screen is one page on paper, and nothing on it is cut.'
  p.wait_for_function("()=>{const a=[...document.querySelectorAll('.pages')];return a.length&&a.every(n=>n.classList.contains('ready'))}")
  cut=p.evaluate('()=>{'+FAULTS+'return faults()}')
  assert not cut,(name,cut[:5])
  got=sheets(name);leaves=p.locator('.leaf').count()
  assert len(got)==leaves and all(abs(a-b)<3 for s in got for a,b in zip(s,size)),(name,leaves,got)
  # Android names its own paper, a hair smaller than A4. No page may spill over to a blank sheet there.
  if leaves>1:
   android=p.pdf(width=f'{size[0]/72:.2f}in',height=f'{size[1]/72:.2f}in',print_background=True)
   assert len(re.findall(rb'/Type\s*/Page\b',android))==leaves,(name,'blank sheets on Android paper')
  return leaves
 p.goto('http://127.0.0.1:4567/');click('جرّب ببيانات تدريبية');p.wait_for_selector('nav')
 p.evaluate("""exams=>{const rows=JSON.parse(localStorage.demo),g=rows.find(r=>r.t==='group'),c=rows.filter(r=>r.t==='settings').pop(),s=rows.filter(r=>r.t==='student'),m=rows.find(r=>r.t==='member')
  rows.push({...c,specialty:'الرياضيات',center:'سنتر النور',contact:'01000000000',location:'شارع المدرسة'},{...s[1],name:'عبد الرحمن محمد عبد العزيز السيد إبراهيم'})
  rows.push({...g,id:'english',name:'تالتة ابتدائي',subject:'اللغة الإنجليزية',grade:'الثالث الابتدائي'})
  for(const x of exams) rows.push({...x,g:x.id==='press-en'?'english':g.id})
  for(let i=0;i<6;i++) rows.push({...s[0],id:'more'+i,code:String(2000+i),name:['آدم سامي','جنى طارق','كريم وائل','ليلى حسام','زياد عمرو','سلمى أيمن'][i]},{...m,id:'mm'+i,s:'more'+i})
  localStorage.demo=JSON.stringify(rows)}""",[exam('press-ar','شهر أكتوبر',AR),exam('press-en','October Test',EN),exam('press-long','شامل الترم الأول',AR,4),
  dict(exam('press-omr','تظليل كامل',[r for r in AR if r[2]],3))])
 p.reload();click('جرّب ببيانات تدريبية');p.wait_for_selector('nav')
 def open_exam(name):
  p.locator('nav button').last.click();click('الامتحانات');p.locator('main .tile',has_text=name).first.click()
 # Exams: three designs, both languages, the key, all versions together, and a long exam in one and two columns.
 for name,title,count in (('شهر أكتوبر','امتحان شهر أكتوبر في مادة الرياضيات',11),('October Test','امتحان شهر أكتوبر في مادة اللغة الإنجليزية للصف الثالث الابتدائي',10)):
  open_exam(name);click('الأسئلة')
  for design in ('كتاب','دفترينو','موفّر للحبر'):
   click(design)
   assert pages(design+'-'+name)==1
   text=p.inner_text('.leaf')
   assert title in text and '01000000000' in text and 'أ. مريم' in text,text
   assert p.locator('.leaf .item').count()==count and p.locator('.leaf .who').count()==1
  english=name=='October Test'
  assert p.get_attribute('.leaf','dir')==('ltr' if english else 'rtl')
  assert p.locator('.leaf .options b').first.inner_text()==('a' if english else 'أ')
  # The first word of an English sentence is underlined for the student, and so is a word between two stars.
  assert p.locator('.leaf .text u').all_inner_texts()==(['What','Raise','The','My'] if english else ['خمسة'])
  assert '*' not in p.inner_text('.leaf')
  p.select_option('main select','');assert pages('all-'+name)==4
  assert [x.strip() for x in p.locator('.leaf .model b').all_inner_texts()]==['A','B','C','D']
  back();click('المفتاح');pages('key-'+name)
  kinds=[q[0] for q in (EN if english else AR)]
  assert p.locator('.leaf .options .right').count()==kinds.count('اختيار')
  assert p.locator('.leaf .answer').count()==len([1 for k in kinds if k in ('رتّب','صوّب','مقالي')])
 open_exam('شامل الترم الأول');click('الأسئلة');one=pages('long')
 assert one>1 and p.locator('.leaf .item').count()==44
 assert p.locator('.folio').last.inner_text()==f'{one} من {one}'
 # A drop-down box shows its arrow, and its line has room for the tails of Arabic letters.
 boxes=lambda:p.eval_on_selector_all('select',"l=>l.filter(n=>n.offsetWidth).map(n=>{const s=getComputedStyle(n),line=parseFloat(s.lineHeight);return s.backgroundImage.includes('svg')&&line>=1.8*parseFloat(s.fontSize)&&n.clientHeight-parseFloat(s.paddingTop)-parseFloat(s.paddingBottom)>=line-1})")
 assert boxes()==[True],boxes()
 click('خيارات الورقة');assert boxes()==[True]*4,boxes()
 p.select_option('dialog [name=columns]','2');p.select_option('dialog [name=size]','small');p.locator('dialog summary').click()
 p.fill('dialog [name=title]','اختبار تجريبي للصف الثالث');p.fill('dialog [name=head0]','اختر الإجابة المناسبة');save()
 two=pages('long-columns')
 assert two<=one and p.locator('.leaf .item').count()==44 and p.locator('.leaf').first.locator('.fill').count()==2
 assert 'اختبار تجريبي للصف الثالث' in p.inner_text('.leaf') and 'اختر الإجابة المناسبة' in p.inner_text('.leaf')
 # The next exam starts with the same look, and never with the words of another exam.
 look=p.evaluate("JSON.parse(localStorage.demo).filter(r=>r.id==='press-long').pop().paper")
 assert look['columns']==2 and look['heads']=={'اختيار':'اختر الإجابة المناسبة'} and not look['tab'],look
 open_exam('تظليل كامل');click('الأسئلة');pages('omr-questions')
 assert p.locator('.leaf').first.locator('.fill').count()==2 and 'اختبار تجريبي' not in p.inner_text('.leaf')
 # An exam of choices only is numbered through, as on its answer sheet.
 assert p.locator('.leaf .no').all_inner_texts()==[str(i+1) for i in range(18)]
 # A photo of the whole printed sheet: on a desk, turned a little, with a shadow. The filled circles are read as they are.
 back();click('ورقة تظليل');pages('omr-sheet')
 p.set_viewport_size({'width':900,'height':1300})
 p.evaluate("()=>{const n=document.querySelector('.pages');document.body.replaceChildren(n);n.style.setProperty('--fit',1)}")
 photo=base64.b64encode(p.locator('.leaf').screenshot(scale='css')).decode()
 read=p.evaluate("""async photo=>{
  const {scan}=await import('./exams.js'),exam=JSON.parse(localStorage.demo).find(r=>r.id==='press-omr')
  const leaf=document.querySelector('.leaf').getBoundingClientRect(),box=document.querySelector('.answers img').getBoundingClientRect(),img=new Image()
  img.src='data:image/png;base64,'+photo;await img.decode()
  const answers=[]
  for(const [turn,zoom] of [[0,1],[.025,.93],[-.03,.9]]){
   const c=document.createElement('canvas'),k=1.5,ctx=c.getContext('2d');c.width=leaf.width*k;c.height=leaf.height*k
   ctx.fillStyle='#b9b2a6';ctx.fillRect(0,0,c.width,c.height)
   ctx.translate(c.width/2,c.height/2);ctx.rotate(turn);ctx.scale(k*zoom,k*zoom);ctx.translate(-leaf.width/2,-leaf.height/2)
   ctx.drawImage(img,0,0,leaf.width,leaf.height)
   const s=box.width/1000;ctx.fillStyle='#26304a'
   exam.models.A.forEach((q,i)=>{ctx.beginPath();ctx.arc(box.left-leaf.left+(260+155*(i%q.options.length))*s,box.top-leaf.top+(230+45*i)*s,13*s,0,7);ctx.fill()})
   ctx.setTransform(1,0,0,1,0,0);const shade=ctx.createLinearGradient(0,0,c.width,c.height);shade.addColorStop(0,'rgba(0,0,0,.18)');shade.addColorStop(1,'rgba(0,0,0,0)');ctx.fillStyle=shade;ctx.fillRect(0,0,c.width,c.height)
   answers.push(scan(c,exam,'A').map(r=>r.answer||r.reason))
  }
  return [answers,exam.models.A.map((q,i)=>i%q.options.length+1)]}""",photo)
 assert all(a==read[1] for a in read[0]),read
 p.set_viewport_size({'width':390,'height':844});p.reload();click('جرّب ببيانات تدريبية');p.wait_for_selector('nav')
 # Any number of questions flows well: all of them once and in order, whatever falls at the foot of a page.
 flows=p.evaluate("async()=>{"+FAULTS+"""
  const {examPaper,examDesigns,layoutPages}=await import('./print.js'),bad=[]
  const q=(type,i)=>({type,name:'سؤال رقم '+i+' ..........',options:type==='اختيار'?['أول','ثاني','ثالث','رابع']:[],key:'1',points:type==='مقالي'?3:1})
  const holder=document.createElement('div');document.body.append(holder)
  for(let n=2;n<=44;n+=3) for(const columns of [1,2]){
   const list=[...Array(n)].map((_,i)=>q('اختيار',i+1)).concat([...Array(n>>1)].map((_,i)=>q('أكمل',i+1)),[...Array(4)].map((_,i)=>q('مقالي',i+1)))
   const x={name:'شهر أكتوبر',date:'2026-10-20',duration:60,max:50,instructions:'',models:{A:list}}
   holder.innerHTML=examPaper(x,'A',false,{teacher:'أ. مريم',contact:'01000000000',subject:'الرياضيات',grade:'',group:'السبت',color:'#503CE4'},{design:examDesigns[n%3][0],columns})
   await layoutPages(holder)
   const seen=[...holder.querySelectorAll('.item .text')].map(x=>x.innerText.trim()),want=list.map(x=>x.name.replace(' ..........',''))
   if(seen.length!==want.length||seen.some((t,i)=>!t.startsWith(want[i]))) bad.push(n+'/'+columns+' questions lost or moved')
   bad.push(...faults().map(f=>n+'/'+columns+' '+f))
  }
  holder.remove();return bad}""")
 assert not flows,flows[:6]
 # Class lists hold every column on paper: twelve exams with long names, a lesson on every day, and words that do not break.
 p.evaluate("""async()=>{
  const {letterhead,titled,listPaper,layoutPages,inks}=await import('./print.js'),names=['نور أحمد علي','عبد الرحمن محمد عبد العزيز السيد إبراهيم','ليلى حسام']
  const holder=document.createElement('div');holder.id='lists';document.body.append(holder)
  for(const [columns,name] of [[2,'شهر أكتوبر /40'],[12,'امتحان شامل على الوحدة الثانية /100'],[31,''],[12,'Comprehension-and-Vocabulary /20']])
   holder.innerHTML+='<article class="sheet" style="break-after:page;'+inks('#503CE4')+'">'+letterhead({teacher:'أ. مريم'})+titled('كشف')+
    listPaper(['الطالب','المتوسط',...Array(columns).fill(0).map((_,i)=>name||i+1)],Array(30).fill(0).map((_,i)=>[names[i%3],'74٪',...Array(columns).fill(name?'غائب':'✓')]))+'</article>'
  await layoutPages(holder)
  document.querySelector('#app').hidden=true}""")
 p.emulate_media(media='print');p.set_viewport_size({'width':703,'height':1000})
 lists=p.evaluate("""()=>[...document.querySelectorAll('#lists .sheet')].map(n=>{const a=n.getBoundingClientRect(),t=n.querySelector('table')
  return {letters:Math.round(parseFloat(getComputedStyle(t).fontSize)*7.5)/10,lost:[...t.querySelectorAll('th,td')].filter(c=>{const b=c.getBoundingClientRect();return !b.width||b.left<a.left-1||b.right>a.right+1||c.scrollWidth>c.clientWidth+1}).length}})""")
 assert [x['lost'] for x in lists]==[0]*4 and lists[0]['letters']==10 and min(x['letters'] for x in lists)>=6,lists
 p.emulate_media(media='null');p.set_viewport_size({'width':390,'height':844});sheets('lists')
 p.evaluate("()=>{document.querySelector('#lists').remove();document.querySelector('#app').hidden=false}")
 # Cards of the size of a bank card, ten on a page. The choice of a design stays.
 p.locator('nav button').last.click();click('تقارير وكارنيهات')
 p.locator('dialog[open] button',has_text='تالتة إعدادي').first.click()
 click('كارنيهات المجموعة');save()
 for design in ('كتاب','موفّر للحبر','دفترينو'):
  click(design);assert pages('card-'+design)==2 and p.locator('.card').count()==12
 card=p.evaluate("(()=>{const n=document.querySelector('.card'),z=document.querySelector('.leaf').getBoundingClientRect().width/document.querySelector('.leaf').offsetWidth,b=n.getBoundingClientRect();return [b.width/z/96*25.4,b.height/z/96*25.4]})()")
 assert abs(card[0]-85.6)<.2 and abs(card[1]-54)<.2,card
 click('كتاب');back();click('كارنيهات المجموعة');p.check('dialog [name=token]');save()
 assert p.get_attribute('.leaf','class')=='leaf cards d-book' and pages('card-book-bars')==2
 click('دفترينو');assert pages('card-bars')==2
 assert all(n['w']>300 for n in p.evaluate("[...document.querySelectorAll('.bars')].map(n=>({w:n.naturalWidth}))"))
 # Certificates lie on their side, one for each student.
 back();click('شهادات');p.select_option('dialog [name=occasion]','1')
 assert p.input_value('dialog [name=title]')=='شهادة تفوّق';save()
 for design in ('دفترينو','كلاسيك','موفّر للحبر'):
  click(design);assert pages('award-'+design,(842,595))==12
 assert 'عبد الرحمن محمد عبد العزيز السيد إبراهيم' in p.inner_text('.leaves')
 # A receipt shows once on the screen, and prints a copy for the family and a copy for the teacher on one sheet.
 p.locator('nav button',has_text='الحسابات').click();p.locator('main .tile',has_text='إيصال 1 •').click();p.wait_for_selector('article .slip')
 assert p.locator('.slip:visible').count()==1 and sheets('receipt')==[(595,842)]
 p.emulate_media(media='print');assert p.locator('.slip:visible').count()==2 and p.locator('.copy:visible').all_inner_texts()==['نسخة ولي الأمر','نسخة المدرّس'];p.emulate_media(media='null')
 # A report of a usual length is one sheet, and its signature lines are never alone on another one.
 p.locator('nav button',has_text='الطلاب').click();click('نور أحمد علي');click('تقرير');p.fill('dialog [name=plan]','مراجعة الوحدة الأولى.');save();p.wait_for_selector('.sheet .signs')
 assert sheets('report')==[(595,842)] and p.locator('.figures > div').count()==3
 # The head of the page follows what the teacher types and the colour that is picked, before saving.
 p.locator('nav button').last.click();click('الإعدادات');click('بيانات المدرّس')
 p.fill('dialog [name=name]','أ. سارة كمال');p.fill('dialog [name=color]','#0f766e')
 assert 'أ. سارة كمال' in p.inner_text('#paperPreview .letter')
 assert p.evaluate("getComputedStyle(document.querySelector('#paperPreview .spine')).backgroundColor")=='rgb(15, 118, 110)'
 save();open_exam('شهر أكتوبر');click('الأسئلة');click('كتاب')
 assert pages('own-colour')==1 and p.evaluate("getComputedStyle(document.querySelector('.leaf .badge')).backgroundColor")=='rgb(15, 118, 110)'
 assert not errors,errors
 print('PASS printed exams in 3 designs and 2 languages, versions, columns, answer sheet read from a photo of the page, cards, certificates, receipt copies, report, own colour')
