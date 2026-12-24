"""Generate the illustrated Arabic quick start from the offline demo."""
import os, base64
from pathlib import Path
from playwright.sync_api import sync_playwright
out=Path(os.getenv("GUIDE_OUT","build/guide.pdf"))
out.parent.mkdir(exist_ok=True,parents=True)
enc=lambda raw:base64.b64encode(raw).decode('ascii')
with sync_playwright() as ctx:
    browser=ctx.chromium.launch(executable_path=os.getenv("CHROME","/usr/bin/chromium"),args=['--no-sandbox'])
    app=browser.new_page(viewport={'width':390,'height':844},device_scale_factor=1.5)
    app.goto("http://127.0.0.1:4567/")
    app.get_by_text("جرّب ببيانات تدريبية", exact=True).click()
    app.wait_for_selector('nav')
    app.evaluate("document.fonts.ready")
    home=enc(app.screenshot())
    app.get_by_text("ابدأ الحصة",exact=True).first.click()
    app.fill('#q','٠٠٠١')
    assert app.locator('#results section').count()==2
    roster=enc(app.screenshot())
    app.get_by_text('حاضر',exact=True).first.click()
    app.get_by_text('واجب +0',exact=True).first.click()
    app.get_by_text('تركيز +0',exact=True).first.click()
    app.get_by_text('الحسابات',exact=True).first.click()
    app.locator('main .tile',has_text='عليهم فلوس').click()
    assert 'ملك خالد' in app.inner_text('main')
    unpaid=enc(app.screenshot())
    app.get_by_text('المجموعات',exact=True).first.click()
    app.get_by_text('لائحة الشرف',exact=True).first.click()
    honors=enc(app.screenshot())
    app.evaluate('''()=>{const rows=JSON.parse(localStorage.demo),g=rows.find(r=>r.t==='group'),own=rows.filter(r=>r.t==='settings').pop()
      const ask=(type,name,options=[],points=1)=>({type,name,options,points,key:'1',explain:'',lesson:'الأعداد'})
      const list=[ask('اختيار','ناتج جمع 125 + 375 يساوي ..........',['400','500','600','250']),ask('اختيار','العدد الأولي من بين الأعداد الآتية هو ..........',['9','15','17','21']),
       ask('اختيار','محيط مربع طول ضلعه 6 سم يساوي .......... سم',['12','24','36','18']),ask('صح أو خطأ','كل مستطيل هو مربع.',['صح','خطأ']),ask('أكمل','مساحة المستطيل = الطول × ..........'),
       ask('مقالي','مع أحمد 250 جنيهًا، اشترى كتابين سعر الواحد 65 جنيهًا. كم يتبقى معه؟',[],3)]
      rows.push({...own,specialty:'الرياضيات',center:'سنتر النور',contact:'01000000000'},{t:'exam',id:'guide',name:'شهر أكتوبر',g:g.id,date:'2026-10-20',duration:60,instructions:'',max:8,models:{A:list,B:list,C:list,D:list}})
      localStorage.demo=JSON.stringify(rows)}''')
    app.reload()
    app.get_by_text("جرّب ببيانات تدريبية", exact=True).click()
    app.wait_for_selector('nav')
    app.locator('nav button').last.click()
    app.get_by_text('الامتحانات',exact=True).first.click()
    app.locator('main .tile',has_text='شهر أكتوبر').click()
    app.get_by_text('الأسئلة',exact=True).first.click()
    app.wait_for_function("()=>!!document.querySelector('.pages.ready')")
    exam=enc(app.screenshot())
    pdf=browser.new_page()
    font=enc(Path("app/src/main/assets/Cairo.ttf").read_bytes())
    html="""<!doctype html><html lang="ar" dir="rtl"><meta charset="utf-8"><style>
    @page{size:A4;margin:0} @font-face{font-family:Cairo;src:url(data:font/ttf;base64,FONTDATA)}
    *{box-sizing:border-box} body{margin:0;color:#191735;font:17px/1.8 Cairo}
    section{height:297mm;padding:14mm 15mm;position:relative;break-after:page}
    section:last-child{break-after:auto} header,footer{display:flex;justify-content:space-between;align-items:center;color:#503CE4}
    header{border-bottom:2px solid #45E6BC;padding-bottom:13px}b{font-weight:800}
    h1{font-size:37px;line-height:1.5;margin:25px 0 10px}span{background:#ECEAFF;border-radius:14px;padding:3px 14px;font-size:14px}
    main{display:grid;grid-template-columns:1fr 250px;gap:35px;margin:30px 0;align-items:start}
    img{width:250px;border:4px solid #191735;border-radius:24px}
    h2{font-size:21px;color:#503CE4;margin:0 0 5px}
    p{margin:0 0 18px}aside{padding:16px 21px;background:#ECEAFF;border-radius:18px;font-size:16px}
    footer{position:absolute;bottom:12mm;right:15mm;left:15mm;font-size:14px}
    </style>""".replace('FONTDATA',font)
    def page(i,title,desc,shot,steps,tip):
        s=f'<section><header><b>دفترينو &nbsp; / &nbsp; دليل البداية</b><span>الإصدار &nbsp; 1.5.0</span></header><h1>{title}</h1><p>{desc}</p><main><div>'
        for h,p in steps:
            s+=f'<h2>{h}</h2><p>{p}</p>'
        return s+f'</div><img src="data:image/png;base64,{shot}"></main><aside>{tip}</aside><footer>صور من اختبار الواجهة في المتصفح ببيانات وهمية<b>{i} من 5</b></footer></section>'
    html+=page(1,"أول خمس دقايق","ابدأ بالدفتر التدريبي علشان تتعرّف على الحصة والتحصيل من غير بيانات طلاب حقيقيين.",home,[
        ("1 &nbsp; ثبّت دفترينو","على أندرويد 9 أو أحدث، افتح ملف التطبيق من «الملفات». لو سمحت بالتثبيت من المصدر ده، اقفل السماح بعد ما تخلص."),
        ("2 &nbsp; افتح الدفتر التدريبي","اختار «جرّب ببيانات تدريبية». هتلاقي مجموعة تالتة إعدادي وفيها 6 طلاب. علامة العين فوق بتخفي المبالغ قبل ما تورّي الشاشة لحد."),
        ("3 &nbsp; شاشة «اليوم»","الحصة القادمة فوق ومعاها «ابدأ الحصة». تحتها «محتاج انتباهك» بعدد كل حاجة، واضغط على أي سطر علشان تشوف أصحابه.")],
        "عايز دفترك الحقيقي؟ من «المزيد» اختار «مسح بيانات التجربة»، وبعدها «ابدأ على الجهاز». «خطوات البداية» هتمشي معاك من أول مجموعة لحد أول حضور.")
    html+=page(2,"الحصة","ضغطة للغايب، وضغطة واحدة لباقي الطلاب.",roster,[
        ("4 &nbsp; سجّل الحضور","اضغط «غائب» أو «متأخر» للي محتاج، وبعدها «حضور الباقي». البحث بيقبل الاسم أو الكود أو آخر أرقام الهاتف. اكتب 0001 وهتظهر نور وعمر بنفس رقم ولي الأمر، ولكل واحد كود."),
        ("5 &nbsp; الباقة بتتخصم لوحدها","اضغط «حاضر» عند نور والمفروض يتبقّى 7 حصص من 8. لو الباقة خلصت، التطبيق بيسألك: تجديد ولا من غير خصم."),
        ("6 &nbsp; اقفل الحصة","«إنهاء الحصة» بيوريك اللي لسه متسجلش. بعد «تأكيد الإغلاق» هتلاقي الغايبين ومعاهم اتصال ورسالة، وملخص لجروب الأهالي من غير أسماء.")],
        "التطبيق مبيحوّلش حد لغائب من نفسه، ومبيبعتش أي رسالة لوحده.")
    html+=page(3,"الفلوس","مين دفع ومين لسه، من غير حسابات بإيدك.",unpaid,[
        ("7 &nbsp; عليهم فلوس","من «الحسابات» افتح «عليهم فلوس». اضغط «تحصيل» عند ملك خالد. المبلغ اللي عليها مكتوب جاهز، راجعه وأكّد والإيصال هيطلع."),
        ("8 &nbsp; ابعت الإيصال أو صحّحه","افتح الإيصال من «الحسابات»: «واتساب لولي الأمر» أو طباعة. لو غلطت اضغط «تصحيح أو رد»، والعملية القديمة بتفضل متسجلة بسبب التصحيح."),
        ("9 &nbsp; ذكّر المتأخرين","«تذكير» بيجهّز رسالة فيها المبلغ. راجعها وابعتها بنفسك.")],
        "سجّل الدفعة مرة واحدة بعد ما تستلم الفلوس فعلًا. التحويلات و InstaPay بتتسجل بإيدك.")
    html+=page(4,"المتابعة والنسخ","نقاط الحصة بتتحفظ في ملف الطالب، وترتيب الصفوف بيتحدث لوحده.",honors,[
        ("10 &nbsp; نقاط بضغطة","في الحصة اضغط «واجب» أو «تركيز» لإضافة نقطة، و«اختبار» لتسجيل الدرجة. الترتيب في «لائحة الشرف» من المجموعات."),
        ("11 &nbsp; كشوف جاهزة","من «المزيد» افتح «كشف الحضور» أو «كشف الدرجات»، واطبع أو احفظ PDF أو Excel."),
        ("12 &nbsp; نسخة احتياطية","من «المزيد» افتح «نسخة أمان» واحفظ نسخة بكلمة مرور بره الموبايل، وجرّب تفتحها.")],
        "مفيش طريقة لاسترجاع كلمة مرور النسخة، فاحتفظ بيها في مكان آمن. ملفات PDF وExcel مش مشفّرة، فابعت لكل أسرة تقرير ابنها لوحده.")
    html+=page(5,"الامتحانات والمطبوعات","ورقة بشكل كتاب مدرسي، والتطبيق بيظبط الأرقام والدرجات والمسافات.",exam,[
        ("13 &nbsp; اكتب الأسئلة مرة","من «المزيد» افتح «بنك الأسئلة»: اختيار، صح أو خطأ، أكمل، رتّب، صوّب، ومقالي. مكان الفراغ اكتب نقط ورا بعض."),
        ("14 &nbsp; اختار الشكل","«امتحان جديد» بيعمل أربع نماذج. افتح «الأسئلة» واختار «كتاب» أو «دفترينو» أو «موفّر للحبر»، ومن «خيارات الورقة» حجم الخط والأعمدة والكلام."),
        ("15 &nbsp; لونك على كل المطبوعات","من «الإعدادات» افتح «بيانات المدرّس» واكتب المادة والهاتف واختار اللون. بيظهروا على الامتحانات والكارنيهات والشهادات والإيصالات والتقارير.")],
        "الصفحة اللي قدامك على الشاشة هي الورقة اللي بتطلع من الطابعة. اطبع ورقة واحدة الأول وراجعها.")
    pdf.set_content(html+'</html>')
    pdf.evaluate('document.fonts.ready')
    pdf.pdf(path=out,format="A4",print_background=True)
