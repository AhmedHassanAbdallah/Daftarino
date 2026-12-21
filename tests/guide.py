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
    app.get_by_text('المجموعات',exact=True).first.click()
    app.get_by_text('لائحة الشرف',exact=True).first.click()
    honors=enc(app.screenshot())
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
        s=f'<section><header><b>دفترينو &nbsp; / &nbsp; دليل البداية</b><span>الإصدار &nbsp; ١٫٣٫١</span></header><h1>{title}</h1><p>{desc}</p><main><div>'
        for h,p in steps:
            s+=f'<h2>{h}</h2><p>{p}</p>'
        return s+f'</div><img src="data:image/png;base64,{shot}"></main><aside>{tip}</aside><footer>صور من اختبار الواجهة في المتصفح ببيانات وهمية<b>{i} / ٣</b></footer></section>'
    html+=page("١","أول خمس دقايق في الدفتر","ابدأ بالتجربة المعزولة علشان تتعرّف على الحصة والتحصيل من غير بيانات طلاب حقيقيين.",home,[
        ("١ &nbsp; ثبّت دفترينو","على أندرويد ٩ أو أحدث، افتح ملف <bdi>Daftarino-1.3.1.apk</bdi> من «الملفات». لو سمحت بالتثبيت من المصدر ده، اقفل السماح بعد ما تخلص."),
        ("٢ &nbsp; افتح الدفتر التدريبي","اختار «جرّب ببيانات تدريبية». هتلاقي مجموعة تالتة إعدادي وفيها ٦ طلاب. اضغط علامة العين لإخفاء المبالغ قبل ما توري الشاشة لأي حد."),
        ("٣ &nbsp; ابدأ الحصة","اضغط «ابدأ الحصة». اكتب ٠٠٠١ في البحث. هتظهر نور وعمر بنفس رقم ولي الأمر، ولكل واحد كود مختلف.")],
        "لو الواجهة ما فتحتش، تأكد من تحديث Android System WebView. حصل عطل في محرّك العرض على أحد المحاكيات. لا تعتمد على النسخة لحسابات حقيقية قبل التحقق من التشغيل والنسخ والاستعادة على جهازك.")
    html+=page("٢","من الحضور للإيصال","تسجيل الحضور يطبّق شروط الباقة. سجّل التحصيل مرة واحدة عند استلام الفلوس.",roster,[
        ("٤ &nbsp; اختار الطالب بالكود","اضغط «حاضر» قدام نور. المفروض يتبقّى ٧ حصص من ٨. من خيارات الطالب سجّل الانصراف، وراجع غير المسجلين قبل «تأكيد الإغلاق»."),
        ("٥ &nbsp; جرّب التحصيل","من «الحسابات» اختار «تحصيل» وطالبًا عليه رسوم، زي ملك خالد. سجّل ٣٥٠ جنيه سداد وراجع الباقي. لإعادة الطباعة افتح نفس الإيصال من الحسابات."),
        ("٦ &nbsp; ارجع للدفتر الأساسي","من «المزيد» اختار «مسح بيانات التجربة». لاستخدام دفتر جديد اختار «ابدأ على الجهاز». أضف اسمك والمجموعة ثم طالبًا. فعّل الباقة من «اشتراك» قبل حضور الطالب.")],
        "احتفظ بنسخة احتياطية مشفّرة خارج الهاتف وجرّب فتحها. فقد كلمة المرور يمنع الاستعادة. ملفات PDF وExcel العادية غير مشفّرة، فشارك تقرير كل أسرة وحده.")
    html+=page("٣","التقييم والمتابعة","نقاط الحصة بتتحفظ في ملف الطالب، وترتيب الصفوف بيتحدث تلقائيًا.",honors,[
        ("نقاط بضغطة","اضغط «واجب» أو «تركيز» لإضافة نقطة. من قلم «اختبار» صحّح الأرقام أو سجّل الدرجة. افتح لائحة الشرف من المجموعات."),
        ("دفع الشهر","افتح المجموعة واضغط «دفع الشهر». راجع الحضور واكتب المبلغ والخصم. لو الاشتراك الشهري غير مفعّل، راجع رسومه قبل الاعتماد."),
        ("التواصل والأرشيف","أيقونة المحادثة بجوار الطالب تفتح مسودة ولي الأمر. من «المزيد» افتح «أرشيف الامتحانات» لحفظ ملفات PDF حسب الصف.")],
        "للتذكير بالمواعيد فعّل الإشعارات من إعدادات الدفتر الأساسي. القيمة الأولية ٦٠ دقيقة قبل الموعد، وقد يؤخرها نظام الهاتف.")
    pdf.set_content(html+'</html>')
    pdf.evaluate('document.fonts.ready')
    pdf.pdf(path=out,format="A4",print_background=True)
