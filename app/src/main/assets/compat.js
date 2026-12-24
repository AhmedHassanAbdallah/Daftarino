var Zt={daftarino:["دفترينو","#503CE4","#503CE4","#BBB1FF","#ECEAFF","#38335D"],jade:["زمردي","#00685c","#004239","#7fe9ce","#def4ed","#15463f"],ocean:["أزرق","#1656af","#122b61","#9aceff","#e4efff","#183552"],plum:["بنفسجي","#7040af","#331565","#d2b2ff","#f0e7ff","#3d2858"],berry:["توتي","#a32954","#5e1034","#ffacc7","#fce7f0","#501c34"],copper:["نحاسي","#964213","#532308","#ffc39b","#ffecdf","#522e21"],slate:["كحلي","#36506b","#122535","#b8d8ee","#e0edf5","#243849"]},te=()=>document.documentElement.lang==="en",va=[90,100,110,120,135];function Ca(e,t,n){let a=va.includes(Number(n))?Number(n):100;e.style.setProperty("--text-scale",a+"%"),e.style.setProperty("--text-face",t==="phone"?"system-ui, sans-serif":t==="cairo"?"Cairo, sans-serif":"NotoSans, NotoArabic, sans-serif"),e.style.setProperty("--heading-face",t==="phone"||t==="cairo"?"var(--text-face)":"NotoSans, Kufi, sans-serif")}function As(e,t){let[,n,a,r,s,i]=Object.prototype.hasOwnProperty.call(Zt,e.theme)?Zt[e.theme]:Zt.daftarino,o=document.documentElement;Ca(o,e.fontFace,e.fontScale),o.lang=e.language==="en"?"en":"ar",document.title=te()?"Daftarino":"دفترينو",o.dir=te()?"ltr":"rtl";for(let[l,d]of Object.entries({"brand-primary":n,"brand-night":r,"brand-bg":a,mint:t?i:s}))o.style.setProperty("--"+l,d)}function qs(e){return"<small>14 December 2026</small>"+(e?[["Who controls the data?","Teachers decide what to collect. Only enter necessary details with permission, especially for minors. The developer cannot access your local ledger."],["On your device","Student and guardian details, attendance, photos, marks, payments, settings and files are stored in encrypted SQLite using Android Keystore. Photos are optional, selected from files and used for profiles and cards, never for identification or attendance."],["Google and backups","Google sign-in is optional. Google Play services manages your session. Your name can prefill the teacher field and the email identifies the account. Signing out does not erase the ledger. Drive opens separately only on request. Confirm the destination account. A password-encrypted copy can include attachments. Keep the password separately. Google policies apply to its services."],["Sharing and permissions","No advertising or analytics. You choose exports and communications. PDF, spreadsheets and shared copies may be unencrypted. A WhatsApp draft shares the number and message with WhatsApp. Device permissions support reminders, dictation, Bluetooth printing and system biometrics. Only the optional answer sheet tool can open an external camera app."],["Retention and deletion","Remove a photo from Edit. Archiving does not erase financial records. Clearing app storage deletes the local ledger and keys. Delete exports and Drive backups separately. Sign out or revoke Google access in your Google Account. Contact the developer via About without student information."]]:[["مسؤولية البيانات","المدرّس يحدد ما يجمعه وأسباب استخدامه. اكتفِ بالضروري واحصل على الموافقات اللازمة، خصوصًا لبيانات القاصرين وصورهم. لا يستطيع المطوّر الاطلاع على دفترك المحلي."],["ما يُحفظ على الجهاز","يحفظ التطبيق بيانات المدرّس والطلاب والأسر والحضور والدرجات والحسابات والإعدادات والمرفقات في SQLite مشفّرة بمفاتيح يحميها Android Keystore. صورة الطالب اختيارية من ملف، وتظهر في ملفه وكارنيهه دون تحليل الوجه أو إثبات الحضور بها."],["جوجل والنسخ الاحتياطي","تسجيل الدخول اختياري وتدير خدمات Google Play الجلسة. نعرض البريد لتحديد الحساب ويمكن استخدام الاسم لملء بيانات المدرّس. تسجيل الخروج لا يمسح الدفتر. لا يتم رفع نسخة تلقائيًا. عند طلب الحفظ يفتح Drive لاختيار الحساب والمجلد. راجع الحساب، فقد يختلف عن حساب الدخول. النسخة مشفّرة بكلمة مرور وقد تتضمن المرفقات والصور. احتفظ بالكلمة منفصلة. تخضع خدمات جوجل لسياستها."],["المشاركة والأذونات","لا توجد إعلانات أو أدوات تتبّع. تحدد بنفسك الملفات والمستلمين. قد تكون ملفات الطباعة والجداول والنسخ المؤقتة غير مشفّرة. فتح مسودة واتساب يمرّر الرقم والنص إلى الخدمة. الأذونات الاختيارية للتنبيهات والإملاء والطباعة بالبلوتوث وقفل النظام. أداة ورقة الإجابة وحدها قد تفتح تطبيق تصوير خارجي."],["الاحتفاظ والحذف","يمكن تغيير الصورة أو حذفها من تعديل الطالب. الأرشفة لا تمحو السجلات المالية. مسح بيانات التطبيق يحذف الدفتر المحلي ومفاتيحه. احذف النسخ الخارجية وملفات Drive بشكل منفصل. يمكنك تسجيل الخروج أو إلغاء الإذن من حساب جوجل. للتواصل افتح «عن المطوّر» ولا ترسل بيانات طلاب."]]).map(([n,a])=>"<h3>"+n+"</h3><p>"+a+"</p>").join("")}var ka=new Map(`اليوم|Today
المجموعات|Groups
الطلاب|Students
الحسابات|Accounts
المزيد|More
الجدول|Schedule
آلة حاسبة|Calculator
اسأل دفترَك|Ask your ledger
الحجوزات|Bookings
زيارات منزلية|Home visits
المذكرات|Booklets
المنهج|Syllabus
الواجبات|Homework
لائحة الشرف|Honor roll
المكافآت|Rewards
أرشيف الامتحانات|Exam archive
بنك الأسئلة|Question bank
الامتحانات|Exams
تقارير وكارنيهات|Reports and ID cards
المتابعة|Follow-up
نهاية العام|Year-end
الأرشيف والسلة|Archive and trash
قوالب الرسائل|Message templates
الإعدادات|Settings
المستخدمون|Users
سجل التدقيق|Audit log
نسخة احتياطية|Backup
استعادة نسخة|Restore backup
سياسة الخصوصية|Privacy policy
عن المطوّر|About the developer
قفل وتبديل|Lock and switch
العودة لنسخة الأمان|Restore safety copy
فتح التجربة المنفصلة|Open demo
خروج من التجربة|Exit demo
الخروج من التجربة|Exit demo
مسح بيانات التجربة|Clear demo data
إعدادات الدفتر|Ledger settings
لغة التطبيق • Language|Language
لون التطبيق|App color
زمردي|Emerald
أزرق|Ocean
بنفسجي|Violet
توتي|Berry
نحاسي|Copper
كحلي|Navy
اسم المدرس|Teacher name
المادة والتخصص|Subject and specialty
اسم السنتر|Center name
هاتف التواصل المطبوع|Public phone number
العنوان المختصر|Short address
الشعار من ملف|Upload a logo
حذف الشعار|Remove logo
التوقيع من ملف|Upload signature
لون الكارنيه|Card color
العملة|Currency
المنطقة الزمنية|Time zone
تعيين رمز المالك أو تغييره|Set or change owner PIN
القفل بعد دقائق من الخمول|Auto-lock after idle minutes
تذكير النسخ بالأيام|Backup interval in days
إظهار المخزون|Show inventory
إظهار الزيارات|Show visits
إظهار الحجوزات|Show bookings
السماح لأي بصمة مسجلة بالجهاز بفتح حساب المالك|Allow device biometrics to unlock the owner account
تنبيه التحرك للزيارات • توقيت تقريبي حسب النظام|Departure alerts for visits
تذكير الحصص والمراجعات والامتحانات|Lesson and exam reminders
قبل الموعد بالدقائق|Minutes before the event
بيانات المدرس التالية تظهر على المطبوعات. اترك البيانات الخاصة فارغة.|These details appear on printed documents. Leave private fields blank.
الحساب اختياري. الاستعادة من «استعادة نسخة» ثم اختيار Drive في تطبيق الملفات.|Sign-in is optional. To restore, choose Drive in the file picker.
حفظ|Save
حذف|Delete
تعديل|Edit
إغلاق|Close
رجوع|Back
التالي|Next
السابق|Previous
تأكيد|Confirm
متابعة|Continue
فقط|Only
الكل|All
التقويم|Calendar
جدول اليوم|Today's schedule
لا توجد مواعيد اليوم|No events today
لا توجد حصة قادمة|No upcoming lesson
جدولك|Your schedule
ابدأ حصة|Start lesson
ابدأ الحصة|Start lesson
أنشئ مجموعة|Create group
الحصة القادمة|Next lesson
الحصة الجارية|Current lesson
كمّل الحصة|Resume lesson
الحصص|Lessons
حصة جديدة|New lesson
إضافة موعد|Add event
تعديل أو إلغاء|Edit or cancel
جدولة حصة|Schedule lesson
نوع الموعد|Event type
الدرس أو المراجعة|Topic
التاريخ|Date
الساعة|Time
يوم|Day
أسبوع|Week
شهر|Month
صف جديد|New grade
مجموعة|Group
مجموعة جديدة|New group
تعديل المجموعة|Edit group
اسم المجموعة|Group name
اسم الصف مثل أولى إعدادي|Grade name
المرحلة والصف|School grade
التسعير|Pricing
المادة|Subject
حفظ وإضافة مجموعة|Save and add group
بدون صف|No grade
شهري|Monthly
باقة|Package
بالحصة|Per lesson
بالساعة|Hourly
فترة متجددة|Recurring period
ترم|Term
سنة|Year
عائلي|Family
درس خاص|Private lesson
مراجعة|Revision
كورس مكثف|Intensive course
المواعيد والسعة وإعدادات الحساب|Schedule, capacity and billing
أول حصة • اختياري|First lesson (optional)
وقت الحصة|Lesson time
عدد الأسابيع|Weeks
عدد حصص الباقة|Package size
مدة الحصة بالدقائق|Lesson duration in minutes
الفرع|Branch
القاعة|Room
المدرس|Teacher
طالب جديد|New student
إضافة طالب|Add student
بيانات الطالب|Student details
اسم الطالب|Student name
هاتف ولي الأمر|Guardian phone
هاتف الطالب|Student phone
صورة الطالب من الملفات • اختياري|Student photo (optional)
إزالة الصورة من الملف والكارنيه|Remove photo from profile and card
الصف|Grade
المدرسة|School
العنوان|Address
رمز الأسرة|Family ID
ملاحظات داخلية|Private notes
استيراد|Import
تصدير|Export
الاسم أو الكود أو الهاتف|Name, code or phone
لا توجد نتائج|No results
نظرة عامة|Overview
الحضور|Attendance
الأداء|Performance
الحساب|Account
التعويضات|Make-up lessons
الملاحظات|Notes
التغييرات|History
ولي أمر|Guardian
نقل أو إيقاف|Move or pause
كارنيه|ID card
أرشفة|Archive
تقرير|Report
رسالة|Message
اشتراك|Subscription
اشتراك جديد|New subscription
طلب|Order
الطالب|Student
الاسم|Name
المجموعة|Group
مستمر|Active
موعد|Schedule
امتحان|Exam
تقارير|Reports
واجب|Homework
حاضر|Present
متأخر|Late
غائب|Absent
بعذر|Excused
غياب بعذر|Excused absence
لم يُسجّل|Unmarked
انصراف|Check out
إنهاء الحصة|End lesson
تأكيد الإغلاق|Confirm close
إعادة فتح|Reopen
أدوات|Tools
تحديد طلاب|Select students
المقاعد|Seats
اختيار عشوائي|Random pick
طالب زائر|Guest
الدرس والواجب|Lesson and homework
اختبار|Quiz
نقاط الواجب|Homework points
نقاط التركيز|Focus points
حفظ التقييم|Save scores
نقاط الحصص|Lesson points
دفع الشهر|Monthly payments
تحصيل|Collect
تسجيل الدفع|Record payment
المدفوع فعليًا|Amount received
خصم من المتبقي|Discount
طريقة الدفع|Payment method
نقد|Cash
محفظة إلكترونية|Mobile wallet
تحويل بنكي|Bank transfer
عليهم باقي|Outstanding
دفعوا|Paid
دفع|Paid
لم يدفع|Unpaid
جزئي|Partial
الباقي|Balance
المبلغ|Amount
مراجعة السداد|Review payment
اعتماد|Confirm
مصروف|Expense
رسوم|Fees
فلترة|Filter
الرسوم|Fees
صافي النقد|Net cash
ديون بعد السداد|Outstanding debt
المحافظ|Wallets
المصروفات|Expenses
صافي الربح|Net profit
آخر الإيصالات|Recent receipts
تحصيل اليوم|Today's payments
ملخص الشهر|Month summary
الأقساط|Installments
الخزائن|Cash boxes
القيمة|Amount
البند|Item
إيصالات|Receipts
معاينة|Preview
طباعة|Print
طابعة حرارية|Thermal printer
طباعة أو PDF|Print or PDF
تصميم الكارنيه|ID card design
إظهار رمز عشوائي قابل للتبديل|Show revocable barcode
سطر إضافي|Extra line
صورة اختيارية من ملف|Optional photo
كارنيهات الطلاب|Student ID cards
تسجيل الدخول بجوجل|Sign in with Google
تسجيل الخروج من جوجل|Sign out of Google
نسخة على Google Drive|Back up to Google Drive
فتح Google Drive|Open Google Drive
نسخة مشفّرة|Encrypted backup
كلمة مرور • ٨ أحرف على الأقل|Password (8+ characters)
التأكيد|Confirm password
تضمين المرفقات والصور|Include attachments and photos
اختيار مكان الحفظ|Choose destination
اختر ملف lbk|Choose an lbk file
كلمة مرور النسخة|Backup password
تحقق ومعاينة|Verify and preview
تأكيد الاستعادة|Confirm restore
تذكير بالنسخ الاحتياطي|Backup reminder
احفظ نسخة مشفّرة في مكان آمن|Keep an encrypted copy in a safe place
بحث شامل|Search
إخفاء المبالغ|Hide amounts
المظهر|Appearance
إضافة PDF|Add PDF
إضافة|Add
ملف PDF|PDF file
فتح|Open
مشاركة|Share
امتحان جديد|New exam
واجب جديد|New assignment
تراجع|Undo
كل الصفوف|All grades
أوائل الصفوف|Top students by grade
أفضل ١٠ طلاب|Top 10 students
مالك|Owner
على هذا الجهاز|On this device
دفترينو|Daftarino
تجربة|Demo
السنة الدراسية|Academic year
سنة جديدة|New year
سنة دراسية جديدة|New academic year
كل السنوات|All years
سنة البداية مثل 2026|Starting year, e.g. 2026
فتح السنة|Open year
الفصل الدراسي|Term
الترم الأول|First term
الترم الثاني|Second term
العام كامل|Full year
غير مصنّفة|Unassigned
تحديد الكل|Select all
نسخ بدون طلاب|Copy without students
نقل لسنة أو ترم|Move to year or term
تصدير كشف|Export roster
مشاركة العناوين|Share titles
تأكيد الحذف|Confirm deletion
نقل إلى السلة|Move to trash
تصنيف المجموعات|Assign groups
نسخ مجموعات فارغة|Copy empty groups
إنشاء نسخ فارغة|Create empty copies
نقل مع السجلات|Move with records
لا توجد مجموعات هنا بعد|No groups here yet
اضغط مطوّلًا على مجموعة للتحديد أو النقل أو النسخ لسنة جديدة|Hold a group to select, move or copy it to another year
تصفية الطلاب|Filter students
كل المجموعات|All groups
مسح التصفية|Clear filters
الترمان|Both terms
عرض الطلاب|Show students
استرجاع عضويات المجموعات السابقة|Restore previous group memberships
تجربة دفترينو|Daftarino demo`.split(`
`).map(e=>e.split("|")));function Ds(e){let t=e.trim();if(ka.has(t))return e.replace(t,ka.get(t));let n=t.match(/^(إيصال رقم|إيصال|كود|تركيز|واجب|حضور الباقي|أهلًا،|السعر|تقييم) (.+)$/);return n?{"إيصال رقم":"Receipt #",إيصال:"Receipt",كود:"Code",تركيز:"Focus",واجب:"Homework","حضور الباقي":"Mark remaining","أهلًا،":"Welcome,",السعر:"Price",تقييم:"Score"}[n[1]]+" "+n[2]:e.split(" • ").map(a=>ka.get(a)||a).join(" • ")}function Ts(){let e=t=>{if(t.nodeType===3){if(!t.parentElement||t.parentElement.closest("textarea,bdi,script,style,svg,[translate=no]"))return;let n=Ds(t.data);n!==t.data&&(t.data=n)}else if(t.nodeType===1){for(let n of["aria-label","placeholder"])t.hasAttribute(n)&&t.setAttribute(n,Ds(t.getAttribute(n)));for(let n of t.childNodes)e(n)}};new MutationObserver(t=>{if(te())for(let n of t)for(let a of n.addedNodes)e(a)}).observe(document.body,{childList:!0,subtree:!0})}var Re={name:"دفترينو",primary:"#503CE4",night:"#BBB1FF",accent:"#45E6BC",background:"#503CE4",symbol:"M169 0 H502 C784.8 0 1014 229.2 1014 512 S784.8 1024 502 1024 H169 Q102 1024 102 957 V67 Q102 0 169 0 Z",rings:"M51.2 266.3 H163.8 a51.2 51.2 0 0 1 0 102.4 H51.2 a51.2 51.2 0 0 1 0 -102.4 Z M51.2 655.3 H163.8 a51.2 51.2 0 0 1 0 102.4 H51.2 a51.2 51.2 0 0 1 0 -102.4 Z",mark:"M337.92 522.24 L491.52 675.84 L798.72 348.16",ar:"M671.648,254.536L685.568,254.536C684.985,251.974 684.290,249.899 683.484,248.312C682.651,246.725 681.595,245.360 680.317,244.219C679.066,243.049 677.524,242.089 675.691,241.337L678.024,235.489C681.748,236.993 684.734,239.304 686.985,242.423C689.236,245.541 690.861,249.635 691.861,254.703L691.861,259.548L671.648,259.548L671.648,254.536M658.353,235.280C657.491,235.280 656.811,235.016 656.311,234.486C655.810,233.930 655.560,233.192 655.560,232.273C655.560,231.326 655.797,230.588 656.269,230.059C656.769,229.530 657.464,229.265 658.353,229.265C659.214,229.265 659.881,229.530 660.353,230.059C660.853,230.588 661.103,231.326 661.103,232.273C661.103,233.192 660.853,233.930 660.353,234.486C659.853,235.016 659.186,235.280 658.353,235.280M642.682,259.548C642.543,259.548 642.474,259.479 642.474,259.339L642.474,254.703C642.474,254.592 642.543,254.536 642.682,254.536L648.642,254.536C647.308,252.949 646.641,251.111 646.641,249.022C646.641,245.903 647.711,243.439 649.851,241.629C651.990,239.791 654.977,238.872 658.811,238.872L666.230,238.872L666.230,259.548L642.682,259.548M658.853,254.536L660.020,254.536L660.020,243.885L658.936,243.885C657.047,243.885 655.588,244.358 654.560,245.305C653.532,246.224 653.018,247.574 653.018,249.356C653.018,250.999 653.518,252.280 654.518,253.199C655.519,254.090 656.964,254.536 658.853,254.536M629.846,235.280C628.984,235.280 628.303,235.016 627.803,234.486C627.303,233.930 627.053,233.192 627.053,232.273C627.053,231.326 627.303,230.588 627.803,230.059C628.303,229.530 628.984,229.265 629.846,229.265C630.707,229.265 631.374,229.530 631.846,230.059C632.346,230.588 632.596,231.326 632.596,232.273C632.596,233.219 632.346,233.957 631.846,234.486C631.346,235.016 630.679,235.280 629.846,235.280M636.931,235.280C636.069,235.280 635.389,235.016 634.888,234.486C634.388,233.930 634.138,233.192 634.138,232.273C634.138,231.326 634.388,230.588 634.888,230.059C635.389,229.530 636.069,229.265 636.931,229.265C637.792,229.265 638.459,229.530 638.931,230.059C639.431,230.588 639.681,231.326 639.681,232.273C639.681,233.192 639.431,233.930 638.931,234.486C638.431,235.016 637.764,235.280 636.931,235.280M624.177,259.548C624.039,259.548 623.969,259.479 623.969,259.339L623.969,254.703C623.969,254.592 624.039,254.536 624.177,254.536L630.637,254.536L630.637,238.872L636.847,238.872L636.847,254.536L643.099,254.536C643.238,254.536 643.307,254.592 643.307,254.703L643.307,259.339C643.307,259.479 643.238,259.548 643.099,259.548L624.177,259.548M619.176,259.548L619.176,260.217C619.176,263.085 618.384,265.354 616.801,267.025C615.217,268.724 613.105,269.573 610.466,269.573C609.049,269.573 607.743,269.406 606.548,269.072C605.353,268.738 604.103,268.125 602.797,267.234L605.298,263.182C606.020,263.656 606.659,263.976 607.215,264.143C607.798,264.310 608.479,264.393 609.257,264.393C610.368,264.393 611.257,263.962 611.924,263.099C612.619,262.263 612.966,261.205 612.966,259.924L612.966,238.872L619.176,238.872L619.176,254.536L624.594,254.536C624.733,254.536 624.803,254.592 624.803,254.703L624.803,259.339C624.803,259.479 624.733,259.548 624.594,259.548L619.176,259.548M587.418,259.548C587.279,259.548 587.210,259.479 587.210,259.339L587.210,254.703C587.210,254.592 587.279,254.536 587.418,254.536L594.712,254.536L594.712,238.872L600.922,238.872L600.922,259.548L587.418,259.548M590.794,269.991C589.933,269.991 589.252,269.712 588.752,269.155C588.252,268.626 588.002,267.902 588.002,266.983C588.002,266.064 588.252,265.326 588.752,264.769C589.252,264.240 589.933,263.976 590.794,263.976C591.655,263.976 592.322,264.240 592.794,264.769C593.295,265.298 593.545,266.036 593.545,266.983C593.545,267.930 593.295,268.668 592.794,269.197C592.294,269.726 591.628,269.991 590.794,269.991M597.879,269.991C597.018,269.991 596.337,269.712 595.837,269.155C595.337,268.626 595.087,267.902 595.087,266.983C595.087,266.064 595.337,265.326 595.837,264.769C596.337,264.240 597.018,263.976 597.879,263.976C598.740,263.976 599.407,264.240 599.880,264.769C600.380,265.326 600.630,266.064 600.630,266.983C600.630,267.902 600.380,268.626 599.880,269.155C599.379,269.712 598.713,269.991 597.879,269.991M579.249,235.280C578.388,235.280 577.707,235.016 577.207,234.486C576.707,233.930 576.457,233.192 576.457,232.273C576.457,231.326 576.693,230.588 577.166,230.059C577.666,229.530 578.360,229.265 579.249,229.265C580.111,229.265 580.778,229.530 581.250,230.059C581.750,230.588 582.000,231.326 582.000,232.273C582.000,233.192 581.750,233.930 581.250,234.486C580.750,235.016 580.083,235.280 579.249,235.280M570.997,259.548C570.858,259.548 570.789,259.479 570.789,259.339L570.789,254.703C570.789,254.592 570.858,254.536 570.997,254.536L576.207,254.536L576.207,238.872L582.417,238.872L582.417,254.536L587.835,254.536C587.974,254.536 588.043,254.592 588.043,254.703L588.043,259.339C588.043,259.479 587.974,259.548 587.835,259.548L570.997,259.548M555.202,269.573C553.312,269.573 551.673,269.420 550.284,269.113C548.922,268.835 547.602,268.320 546.324,267.568L548.742,263.015C549.881,263.600 550.951,264.004 551.951,264.226C552.951,264.477 553.993,264.602 555.077,264.602C556.660,264.602 557.869,264.185 558.703,263.349C559.564,262.542 559.995,261.525 559.995,260.300L559.995,259.548L555.868,259.548C552.896,259.548 550.603,258.713 548.992,257.042C547.408,255.343 546.616,252.935 546.616,249.816C546.616,247.449 547.186,245.458 548.325,243.843C549.492,242.200 551.076,240.961 553.076,240.125C555.077,239.290 557.341,238.872 559.869,238.872L566.204,238.872L566.204,254.536L571.414,254.536C571.553,254.536 571.622,254.592 571.622,254.703L571.622,259.339C571.622,259.479 571.553,259.548 571.414,259.548L566.204,259.548L566.204,260.300C566.177,263.113 565.204,265.354 563.287,267.025C561.370,268.724 558.675,269.573 555.202,269.573L555.202,269.573M559.995,254.536L559.995,243.885L558.661,243.885C556.883,243.885 555.493,244.386 554.493,245.388C553.493,246.391 552.993,247.811 552.993,249.649C552.993,252.907 554.368,254.536 557.119,254.536L559.995,254.536",en:"M628.800,346.510C628.800,350.897 627.545,354.205 625.034,356.435C622.548,358.640 619.050,359.743 614.541,359.743L607.155,359.743L607.155,333.786L615.345,333.786C618.075,333.786 620.439,334.271 622.438,335.241C624.461,336.210 626.021,337.640 627.118,339.530C628.239,341.396 628.800,343.723 628.800,346.510L628.800,346.510M623.060,346.656C623.060,343.772 622.426,341.663 621.158,340.330C619.891,338.973 618.051,338.294 615.638,338.294L612.676,338.294L612.676,355.199L615.053,355.199C620.391,355.199 623.060,352.351 623.060,346.656L623.060,346.656M640.556,339.494C643.237,339.494 645.285,340.076 646.699,341.239C648.137,342.378 648.856,344.135 648.856,346.510L648.856,359.743L645.053,359.743L643.993,357.053L643.847,357.053C642.994,358.119 642.092,358.895 641.141,359.379C640.191,359.864 638.887,360.106 637.229,360.106C635.450,360.106 633.975,359.597 632.805,358.580C631.635,357.537 631.050,355.950 631.050,353.817C631.050,351.709 631.793,350.158 633.280,349.164C634.767,348.146 636.997,347.589 639.971,347.492L643.445,347.383L643.445,346.510C643.445,345.468 643.164,344.705 642.604,344.220C642.068,343.735 641.312,343.493 640.337,343.493C639.362,343.493 638.411,343.638 637.485,343.929C636.559,344.196 635.633,344.535 634.706,344.947L632.915,341.275C633.987,340.718 635.169,340.282 636.461,339.967C637.778,339.651 639.143,339.494 640.556,339.494L640.556,339.494M641.324,350.618C639.569,350.667 638.350,350.982 637.668,351.563C636.985,352.145 636.644,352.908 636.644,353.854C636.644,354.678 636.888,355.271 637.375,355.635C637.863,355.974 638.497,356.144 639.277,356.144C640.447,356.144 641.434,355.805 642.238,355.126C643.042,354.423 643.445,353.442 643.445,352.181L643.445,350.545L641.324,350.618M664.086,343.965L659.369,343.965L659.369,359.743L653.921,359.743L653.921,343.965L650.923,343.965L650.923,341.348L653.921,339.894L653.921,338.440C653.921,336.743 654.202,335.434 654.762,334.513C655.347,333.568 656.164,332.902 657.212,332.514C658.284,332.126 659.540,331.932 660.978,331.932C662.050,331.932 663.013,332.017 663.866,332.187C664.744,332.357 665.451,332.550 665.987,332.768L664.598,336.731C664.183,336.610 663.732,336.501 663.245,336.404C662.757,336.283 662.197,336.222 661.563,336.222C660.807,336.222 660.247,336.452 659.881,336.913C659.540,337.373 659.369,337.955 659.369,338.658L659.369,339.894L664.086,339.894L664.086,343.965M674.197,355.780C674.806,355.780 675.391,355.720 675.952,355.599C676.512,355.477 677.073,355.332 677.633,355.162L677.633,359.198C677.048,359.440 676.317,359.646 675.440,359.816C674.587,360.009 673.648,360.106 672.624,360.106C671.430,360.106 670.357,359.913 669.407,359.525C668.481,359.137 667.737,358.470 667.177,357.525C666.640,356.556 666.372,355.223 666.372,353.526L666.372,343.965L663.776,343.965L663.776,341.675L666.774,339.857L668.347,335.677L671.820,335.677L671.820,339.894L677.414,339.894L677.414,343.965L671.820,343.965L671.820,353.526C671.820,354.278 672.039,354.847 672.478,355.235C672.917,355.599 673.490,355.780 674.197,355.780L674.197,355.780M688.439,339.494C691.120,339.494 693.168,340.076 694.582,341.239C696.020,342.378 696.739,344.135 696.739,346.510L696.739,359.743L692.936,359.743L691.876,357.053L691.730,357.053C690.877,358.119 689.975,358.895 689.024,359.379C688.073,359.864 686.769,360.106 685.112,360.106C683.332,360.106 681.858,359.597 680.688,358.580C679.518,357.537 678.933,355.950 678.933,353.817C678.933,351.709 679.676,350.158 681.163,349.164C682.650,348.146 684.880,347.589 687.854,347.492L691.327,347.383L691.327,346.510C691.327,345.468 691.047,344.705 690.487,344.220C689.950,343.735 689.195,343.493 688.220,343.493C687.245,343.493 686.294,343.638 685.368,343.929C684.442,344.196 683.515,344.535 682.589,344.947L680.797,341.275C681.870,340.718 683.052,340.282 684.344,339.967C685.660,339.651 687.025,339.494 688.439,339.494L688.439,339.494M689.207,350.618C687.452,350.667 686.233,350.982 685.551,351.563C684.868,352.145 684.527,352.908 684.527,353.854C684.527,354.678 684.771,355.271 685.258,355.635C685.746,355.974 686.379,356.144 687.159,356.144C688.329,356.144 689.317,355.805 690.121,355.126C690.925,354.423 691.328,353.442 691.328,352.181L691.328,350.545L689.207,350.618M712.078,339.530C712.346,339.530 712.663,339.542 713.029,339.567C713.394,339.591 713.687,339.627 713.906,339.676L713.504,344.765C713.333,344.717 713.078,344.680 712.736,344.656C712.419,344.608 712.139,344.583 711.895,344.583C710.969,344.583 710.079,344.753 709.226,345.092C708.373,345.407 707.678,345.928 707.142,346.656C706.630,347.383 706.374,348.376 706.374,349.637L706.374,359.743L700.927,359.743L700.927,339.894L705.058,339.894L705.862,343.238L706.118,343.238C706.703,342.220 707.508,341.348 708.532,340.621C709.555,339.894 710.737,339.530 712.078,339.530M718.862,332.114C719.666,332.114 720.361,332.308 720.946,332.696C721.531,333.059 721.823,333.750 721.823,334.768C721.823,335.762 721.531,336.452 720.946,336.840C720.361,337.228 719.666,337.422 718.862,337.422C718.033,337.422 717.326,337.228 716.741,336.840C716.181,336.452 715.900,335.762 715.900,334.768C715.900,333.750 716.181,333.059 716.741,332.696C717.326,332.308 718.033,332.114 718.862,332.114M721.568,339.894L721.568,359.743L716.120,359.743L716.120,339.894L721.568,339.894M737.199,339.530C739.344,339.530 741.063,340.112 742.355,341.275C743.647,342.414 744.292,344.256 744.292,346.801L744.292,359.743L738.845,359.743L738.845,348.146C738.845,346.716 738.589,345.650 738.077,344.947C737.565,344.220 736.748,343.856 735.627,343.856C733.970,343.856 732.836,344.426 732.227,345.565C731.617,346.680 731.313,348.291 731.313,350.400L731.313,359.743L725.865,359.743L725.865,339.894L730.033,339.894L730.764,342.439L731.057,342.439C731.691,341.421 732.556,340.681 733.653,340.221C734.774,339.760 735.956,339.530 737.199,339.530L737.199,339.530M766.615,349.782C766.615,353.078 765.738,355.623 763.983,357.416C762.252,359.210 759.888,360.106 756.890,360.106C755.037,360.106 753.380,359.707 751.917,358.907C750.479,358.107 749.346,356.944 748.517,355.417C747.688,353.866 747.274,351.987 747.274,349.782C747.274,346.486 748.139,343.953 749.870,342.184C751.600,340.415 753.977,339.530 756.999,339.530C758.876,339.530 760.534,339.930 761.972,340.730C763.410,341.530 764.543,342.693 765.372,344.220C766.201,345.723 766.615,347.577 766.615,349.782L766.615,349.782M752.831,349.782C752.831,351.745 753.148,353.236 753.782,354.253C754.440,355.247 755.500,355.744 756.963,355.744C758.401,355.744 759.437,355.247 760.071,354.253C760.729,353.236 761.058,351.745 761.058,349.782C761.058,347.819 760.729,346.353 760.071,345.383C759.437,344.390 758.389,343.893 756.926,343.893C755.488,343.893 754.440,344.390 753.782,345.383C753.148,346.353 752.831,347.819 752.831,349.782L752.831,349.782",stroke:122.88};function P(){if(crypto.randomUUID)return crypto.randomUUID();let e=crypto.getRandomValues(new Uint8Array(16));return e[6]=64|e[6]&15,e[8]=128|e[8]&63,Array.from(e,(t,n)=>([4,6,8,10].includes(n)?"-":"")+t.toString(16).padStart(2,"0")).join("")}var se=e=>String(e!=null?e:"").replace(/[٠-٩۰-۹]/g,t=>t.charCodeAt(0)&15).replace("٫","."),Q=e=>se(e).normalize("NFKD").replace(/[\u0640\u064B-\u065F]/g,"").replace(/ى/g,"ي").replace(/ة/g,"ه").toLowerCase().trim(),p=(e,t)=>{if(!e)throw Error(t)},mr={EGP:"20",SAR:"966",AED:"971",KWD:"965",BHD:"973",OMR:"968",JOD:"962",QAR:"974",TND:"216",MAD:"212",IQD:"964",LYD:"218"};function ja(e,t="EGP"){let n=se(e).replace(/[^\d+]/g,""),a=n.replace(/\D/g,"");if(n[0]!=="+"){let r=mr[t]||"20";a.slice(0,2)==="00"?a=a.slice(2):a[0]==="0"?a=r+a.slice(1):(r==="20"&&/^1[0125]\d{8}$/.test(a)||r!=="20"&&a.length<=9)&&(a=r+a)}return/^[1-9]\d{8,14}$/.test(a)?a:""}var _t=e=>["KWD","BHD","OMR","JOD","TND","IQD","LYD"].includes(e)?3:2;function Es(e,t="EGP"){let n=_t(t),a=se(e||0).trim();p(new RegExp("^\\d+(?:\\.\\d{1,"+n+"})?$").test(a),"راجع المبلغ وعدد المنازل العشرية");let[r,s=""]=a.split("."),i=Number(r+s.padEnd(n,"0"));return p(Number.isSafeInteger(i)&&i<=1e12,"المبلغ كبير جدًا"),i}var U=(e,t)=>e.reduce((n,a)=>n+(+a[t]||0),0),V=(e,t)=>new Date(Date.parse(e+"T12:00:00Z")+t*864e5).toISOString().slice(0,10),Ma=new Map;function fr(e="Africa/Cairo"){return Ma.has(e)||Ma.set(e,new Intl.DateTimeFormat("sv-SE",{timeZone:e})),Ma.get(e).format(new Date)}function ot(e){return new Date(Date.UTC(+e.slice(0,4),+e.slice(5,7),0)).toISOString().slice(0,10)}function Pn(e,t){return p(Number.isSafeInteger(e)&&e>=0&&Number.isInteger(t)&&t>0&&t<=5e3,"راجع المبلغ وعدد الأنصبة"),Array.from({length:t},(n,a)=>Math.floor(e/t)+(a<e%t?1:0))}function La(e,t,n,a){return p(Number.isInteger(n)&&n>=1&&n<=120&&a>0&&a<=366,"راجع عدد الأقساط والفاصل"),Pn(e,n).map((r,s)=>({amount:r,date:V(t,s*a)}))}function gr(e){var t;return Q([e.name,e.code,e.phone,e.studentPhone,...(e.parents||[]).map(n=>n.phone),e.token,(t=e.token)==null?void 0:t.split("-").join("")].join(" "))}var xa=e=>new Set(Array.from({length:Math.max(e.length-2,0)},(t,n)=>e.slice(n,n+3))),En=e=>new Intl.DateTimeFormat("en-GB",{timeZone:e,hour:"2-digit",minute:"2-digit"}).format(new Date),it=e=>+e.slice(0,2)*60+ +e.slice(3,5),We=["لم يُسجّل","حاضر","متأخر","غائب","غياب بعذر"],Ba=["بالحصة","بالساعة","باقة","شهري","فترة متجددة","ترم","سنة","درس خاص","مراجعة","كورس مكثف","عائلي"],Ee={none:"فعّل الاشتراك أولًا",used:"انتهت الحصص • راجع الباقة",cycle:"انتهت حصص الدورة الأصلية",frozen:"الاشتراك مجمد",limit:"تجاوز حد الدين"},Da={مالك:"*",مدرس:"read roster attend teach grade report",سكرتير:"read roster book",مساعد:"read attend",محاسب:"read finance pay refund export",مصحح:"read grade","مدير فرع":"read roster attend teach grade report book finance pay refund export",طالب:"read self","ولي أمر":"read self"};function mt(e,t,n,a){var r,s;return e.role==="مالك"?!0:n&&e.branch&&e.branch!==n.branch||n&&((r=e.groups)!=null&&r.length)&&!e.groups.includes(n.id)||e.children&&a&&!e.children.includes(a)?!1:((s=Da[e.role])==null?void 0:s.split(" ").includes(t))||!!(t==="pay"&&e.collect)}var $e=(e,t)=>e.start<=t&&(!e.end||e.end>t),Ae=e=>e===1||e===2,Pt=e=>{let t=e.slice();for(let n=t.length-1;n>0;n--){let a=Math.floor(Math.random()*(n+1));[t[n],t[a]]=[t[a],t[n]]}return t};function Ze(e){let t={};for(let n of["fee","paid","cash","wallet","cost","expense","units","due","settled"])t[n]=U(e,n);return{...t,debt:t.fee-t.paid,profit:t.fee-t.cost-t.expense-t.due,outstanding:t.due-t.settled}}function rt(e,t,n,a=e.duration){let r=e.price;if(t.special!=null&&t.from<=n&&(r=t.special),e.plan==="بالساعة"&&(r=Math.round(r*a/60)),e.plan==="شهري"&&e.prorate){let s=new Date(Date.UTC(+n.slice(0,4),+n.slice(5,7),0)).getUTCDate();r=Math.round(r*(s-Number(n.slice(-2))+1)/s)}return Math.max(0,Math.round(r*(100-(+t.pct||0))/100)-(t.off||0))}function Sa(e,t){let n=(Date.parse(t.date)-Date.parse(e.date))/864e5*1440+it(t.time)-it(e.time);return(n>=0?n-e.duration:-n-t.duration)<(e.branch===t.branch?0:Math.max(e.travel||0,t.travel||0))}var Wt=class e{constructor(t=[],n=()=>{}){this.save=n,this.data=Object.create(null),this.index=new Map,this.studentTerms=new Map,this.searchIndex=new Map,t.forEach(a=>this.apply(a)),this.user={role:"مالك",id:"owner"}}apply(t){var r;let n=this.data[t.t]||(this.data[t.t]=new Map),a=n.get(t.id);if(a)for(let s of["s","g","l"])a[s]&&((r=this.index.get(a.t+s+a[s]))==null||r.delete(t.id));if(t.t==="student"){for(let s of xa(this.studentTerms.get(t.id)||"")){let i=this.searchIndex.get(s);i==null||i.delete(t.id),i!=null&&i.size||this.searchIndex.delete(s)}if(this.studentTerms.delete(t.id),!t.deleted){let s=gr(t);this.studentTerms.set(t.id,s);for(let i of xa(s))this.searchIndex.has(i)||this.searchIndex.set(i,new Set),this.searchIndex.get(i).add(t.id)}}if(t.deleted){n.delete(t.id);return}n.set(t.id,t);for(let s of["s","g","l"])if(t[s]){let i=t.t+s+t[s];this.index.has(i)||this.index.set(i,new Map),this.index.get(i).set(t.id,t)}}all(t,n,a){var r;return[...((r=n?this.index.get(t+n+a):this.data[t])==null?void 0:r.values())||[]]}get(t,n){var a;return(a=this.data[t])==null?void 0:a.get(n)}rows(){return Object.values(this.data).flatMap(t=>[...t.values()])}get cfg(){return this.get("settings","config")||{currency:"EGP",tz:"Africa/Cairo"}}day(){return fr(this.cfg.tz)}require(t,n,a){p(mt(this.user,t,n?this.get("group",n):null,a),"غير مصرح بهذا الإجراء")}checkMemberships(t){let n=t.filter(d=>d.t==="member");if(!n.length)return;let a=new Set(n.map(d=>d.id)),r=this.all("member").filter(d=>!a.has(d.id)),s=new Map(this.all("booking").map(d=>[d.id,d]));for(let d of t)d.t==="booking"&&s.set(d.id,d);let i=[...r,...n],o=this.day();for(let d of new Set(n.map(u=>u.g))){let u=i.filter(j=>j.g===d),c=this.get("group",d);if(!c)continue;let h=new Map,m=(j,g)=>h.set(j,(h.get(j)||0)+g);for(let j of u)m(j.start,1),j.end&&m(j.end,-1);for(let j of s.values())j.g===d&&j.status==="مؤقت"&&j.until>=o&&(m(o,1),m(V(j.until,1),-1));m(o,0);let w=0;for(let j of[...h.keys()].sort())w+=h.get(j),j>=o&&p(w<=c.capacity,"تجاوز السعة في "+j)}let l=new Map;for(let d of i)l.has(d.s)||l.set(d.s,[]),l.get(d.s).push(d);for(let d of n)if(!(d.end&&d.end<=o))for(let u of l.get(d.s)){if(d.id===u.id||u.end&&u.end<=d.start||d.end&&d.end<=u.start)continue;p(d.g!==u.g,"توجد عضوية أخرى في نفس الفترة");let c=this.all("lesson","g",u.g).filter(h=>!h.cancel&&$e(u,h.date));for(let h of this.all("lesson","g",d.g))h.cancel||!$e(d,h.date)||p(!c.some(m=>Sa(m,h)),"الطالب عنده حصة تانية في نفس الوقت • "+h.date+" "+h.time)}}checkGuest(t,n,a){let r=n.id,s=new Set([...this.members(n.g,n.date).map(i=>i.s),...this.all("attendance","l",r).filter(i=>i.state!==0).map(i=>i.s),...this.all("pass").filter(i=>i.booked===r&&i.id!==a).map(i=>i.s)]);p(s.has(t)||s.size<n.terms.capacity,"اكتمل عدد الحصة");for(let i of this.all("member","s",t))p(!this.all("lesson","g",i.g).some(o=>o.id!==r&&!o.cancel&&$e(i,o.date)&&Sa(o,n)),"تعارض مع موعد آخر للطالب");for(let i of this.all("pass","s",t)){let o=this.get("lesson",i.booked);o&&!o.cancel&&i.id!==a&&p(!Sa(n,o),"تعارض مع تعويض محجوز")}}inScope(t){var n;if(this.user.role==="مالك")return!0;if(t.g){let a=this.get("group",t.g);if(!a||!mt(this.user,"read",a,t.s))return!1}else if((n=this.user.groups)!=null&&n.length&&["entry","installment"].includes(t.t)||this.user.branch&&["entry","installment"].includes(t.t)&&t.branch!==this.user.branch)return!1;return!t.s||this.visible(t.s)}validateBatch(t,n){var o,l,d,u;this.checkMemberships(t);let a=new Set,r=new Map,s=new Set;for(let c of t)a.add(c.t+"/"+c.id);let i=(c,h)=>!!this.get(c,h)||a.has(c+"/"+h);for(let c of t){if(this.user.role!=="مالك"){if(p((o={read:["follow","user"],roster:["group","student","member","booking","settings","entry","lesson"],attend:["lesson","attendance","layout","note","pass","participation","entry"],teach:["quick","unit","hw","task","lesson","reward","pass"],finance:["student","entry","receipt","order","product","movement","sub","agreement","installment"],grade:["pdf","question","exam","result"],pay:["entry","receipt","order"],book:["booking","entry","receipt"],refund:["entry","receipt"]}[n])==null?void 0:o.includes(c.t),"غير مصرح بتعديل هذا السجل"),c.t==="user"){let w=this.get("user",c.id);p((w==null?void 0:w.invite)&&!w.disabled&&w.expires>Date.now()&&c.invite===null&&c.pin&&Object.keys(w).every(j=>["invite","pin"].includes(j)||c[j]===w[j]),"دعوة غير صالحة")}c.t==="follow"&&p(!this.user.children,"غير مصرح"),c.t==="student"&&this.get("student",c.id)&&p(this.visible(c.id),"طالب خارج النطاق"),c.s&&c.t!=="user"&&!a.has("student/"+c.s)&&p(this.visible(c.s),"طالب خارج النطاق"),n==="pay"&&c.t==="order"&&(this.require("finance",c.g,c.s),p(t.some(w=>w.t==="entry"&&w.item===c.id&&w.paid===c.price&&w.s===c.s),"تسوية غير صحيحة")),c.t==="product"&&this.user.branch&&p(c.branch===this.user.branch,"صنف خارج الفرع"),["order","movement"].includes(c.t)&&this.user.branch&&p(((l=this.get("product",c.product))==null?void 0:l.branch)===this.user.branch,"صنف خارج الفرع"),["entry","installment"].includes(c.t)&&(p(!((d=this.user.groups)!=null&&d.length)||c.g,"اختر مجموعة ضمن نطاق حسابك"),this.user.branch&&!c.g&&(p(!c.branch||c.branch===this.user.branch,"خارج الفرع"),c.branch=this.user.branch));let m=this.get(c.t,c.id);m!=null&&m.g&&this.require(n,m.g,m.s)}for(let[h,m]of[["s","student"],["g","group"],["l","lesson"]])c[h]&&p(i(m,c[h]),"مرجع غير موجود • "+h);if(c.t==="layout"){let h=Object.values(c.map).filter(m=>m&&m!=="X");p(h.length===new Set(h).size,"الطالب مكرر في المقاعد"),p(!Object.keys(c.map).some(m=>c.map[m]&&+m>=c.cols*c.rows),"أفرغ المقاعد خارج الأبعاد الجديدة أولًا")}if(c.t==="pass"&&c.booked){let h=this.get("lesson",c.booked);p(h&&!h.closed&&!h.cancel&&c.until>=h.date&&c.uses.length<c.max,"التعويض غير متاح"),this.require("attend",h.g,c.s),this.checkGuest(c.s,h,c.id)}c.t==="lesson"&&n==="roster"&&this.require("teach",c.g),c.t==="lesson"&&c.cancel&&this.require("teach",c.g),c.t==="attendance"&&p(c.id===c.l+"_"+c.s&&Number.isInteger(c.state)&&c.state>=0&&c.state<=4,"بيانات الحضور غير صالحة"),c.t==="receipt"&&(p(c.number>0&&!s.has(c.number)&&!this.all("receipt").some(h=>h.number===c.number),"رقم إيصال مكرر"),s.add(c.number),this.require("pay")),c.t==="entry"&&(c.source&&n==="attend"?p(a.has("attendance/"+c.source)&&c.l&&c.s&&!c.paid&&!c.cash&&!c.wallet,"تسوية غير مرتبطة بحضور"):c.booking&&n==="roster"?p(a.has("booking/"+c.booking)&&c.wallet===((u=this.get("booking",c.booking))==null?void 0:u.deposit)&&!c.cash,"عربون غير مطابق"):n==="pay"||n==="book"?this.require("pay",c.g,c.s):this.require("finance",c.g,c.s),c.s&&(r.has(c.s)||r.set(c.s,[]),r.get(c.s).push(c)))}for(let[c,h]of r){let m=this.get("student",c),w=Ze(h);(m==null?void 0:m.limit)!=null&&w.debt>0&&h.some(j=>j.fee>0)&&p(this.balance(c).debt+w.debt<=m.limit,Ee.limit),w.wallet<0&&p(this.balance(c).wallet+w.wallet>=0,"رصيد المحفظة لا يكفي")}}commit(t,n,a,r=P()){var d;if(this.require(t),this.get("log",r))return!1;this.validateBatch(n,t);let s=new Date().toISOString(),i=this.user.id,o=new Set;for(let u of n){if(this.require(t,u.g,u.s),this.user.role!=="مالك"&&(u.t==="group"&&(p(!this.user.branch||this.user.branch===u.branch,"خارج الفرع"),this.require(t,u.id)),u.t==="user"&&p(u.id===this.user.id||((d=this.get("user",u.id))==null?void 0:d.invite)&&u.invite===null,"غير مصرح"),u.t==="settings"&&p(t==="roster"&&Object.keys(u).every(c=>c==="serial"||u[c]===this.cfg[c]),"إعدادات المالك فقط")),p(!o.has(u.t+u.id),"عملية مكررة"),o.add(u.t+u.id),["entry","receipt","log","movement"].includes(u.t)&&p(!this.get(u.t,u.id),"تم التسجيل من قبل"),u.t==="entry")for(let c of["cash","wallet","fee","cost","due","settled","expense","paid","units"])p(u[c]==null||Number.isSafeInteger(u[c]),"قيمة غير صالحة");u.t==="entry"&&Object.assign(u,{date:u.date||this.day(),currency:this.cfg.currency,box:u.box||this.user.box||"الرئيسية"}),Object.assign(u,{at:s,by:i,op:r})}let l=[...n,{t:"log",id:r,label:a,at:s,by:i,refs:n.map(u=>[u.t,u.id,u.s||"",u.g||""])}];return this.save(l),l.forEach(u=>this.apply(u)),!0}members(t,n=this.day()){return this.all("member","g",t).filter(a=>$e(a,n))}capacity(t,n,a=""){let r=this.get("group",t),s=this.all("booking","g",t).filter(i=>i.id!==a&&i.status==="مؤقت"&&i.until>=n).length;p(this.members(t,n).length+s<r.capacity,"اكتمل العدد • راجع الانتظار")}student(t,n,a={},r=this.day(),s){this.require("roster",n),this.capacity(n,r,s==null?void 0:s.id),p(t.trim(),"اكتب الاسم");let i=P(),o=String(1001+(this.cfg.serial||0)),l=[{...this.cfg,t:"settings",id:"config",serial:+o-1e3},{...a,t:"student",id:i,name:t.trim(),code:o,start:r,token:P()},{t:"member",id:P(),g:n,s:i,start:r}];return s&&(p(s.status==="مؤقت"&&s.until>=r,"راجع صلاحية الحجز"),l.push({...s,status:"مؤكد",s:i}),s.deposit&&l.push({t:"entry",id:s.id+"-link",s:i,g:n,wallet:s.deposit,booking:s.id,label:"تحويل العربون للمحفظة"})),this.commit("roster",l,"تسجيل "+o),i}visible(t){return this.user.role==="مالك"?!0:mt(this.user,"read",null,t)&&this.all("member","s",t).some(n=>mt(this.user,"read",this.get("group",n.g),t))}search(t,n){let a=Q(t),r;for(let i of xa(a)){let o=this.searchIndex.get(i);if(!o)return[];(!r||o.size<r.size)&&(r=o)}return(n||(r?Array.from(r,i=>this.get("student",i)):this.all("student"))).filter(i=>{var o;return i&&!i.trash&&(!r||r.has(i.id))&&this.visible(i.id)&&((o=this.studentTerms.get(i.id))==null?void 0:o.includes(a))})}schedule(t,n=[],a=[]){var s;let r=new Set(this.members(t.g,t.date).map(i=>i.s));for(let i of[...this.all("lesson"),...n]){if(i.id===t.id||i.cancel||a.includes(i.id))continue;let o=(Date.parse(i.date)-Date.parse(t.date))/864e5*1440+it(i.time)-it(t.time),l=o>=0?o-t.duration:-o-i.duration,d=t.branch!==i.branch?Math.max(t.travel||0,i.travel||0):0;if(l>=d)continue;let u="«"+(((s=this.get("group",i.g))==null?void 0:s.name)||"")+"» "+i.date+" "+i.time;p(!(l<0&&t.branch===i.branch&&t.room&&t.room===i.room),"القاعة محجوزة لمجموعة "+u),p(t.teacher!==i.teacher&&t.g!==i.g,"الميعاد متعارض مع حصة "+u),p(!this.members(i.g,i.date).some(c=>r.has(c.s)),"فيه طالب مشترك مع حصة "+u)}return t}lesson(t,n=this.day(),a=En(this.cfg.tz),r={}){let s=this.get("group",t);return{t:"lesson",id:P(),g:t,date:n,time:a,tz:this.cfg.tz,teacher:s.teacher||this.cfg.name,branch:s.branch,room:s.room,travel:s.travel,duration:s.duration,terms:{...s},...r}}continueWeekly(t=14,n=28){if(this.user.role!=="مالك")return[];let a=this.day(),r=new Map,s=[];for(let i of this.all("lesson")){if(!i.series||!i.slot)continue;let o=r.get(i.series);(!o||i.slot.date>o.slot.date)&&r.set(i.series,i)}for(let i of r.values()){let o=this.get("group",i.g);if(!i.repeat||!o||o.archived||i.slot.date>=V(a,t))continue;let l=[],d=i.slot.time;for(let u=V(i.slot.date,7);u<=V(a,n);u=V(u,7)){if(u<a)continue;let c=this.lesson(i.g,u,d,{series:i.series,repeat:!0,slot:{date:u,time:d}});try{l.push(this.schedule(c,l))}catch(h){l.push({...c,cancel:!0,cancelReason:h.message,clash:!0})}}if(l.length){let u="weekly-"+i.series+"-"+i.slot.date;this.commit("teach",l,"استكمال الجدول الأسبوعي",u)&&s.push(...l)}}return s}balance(t,n){return p(this.visible(t),"طالب خارج النطاق"),Ze(this.all("entry","s",t).filter(a=>this.inScope(a)&&(!n||a.g===n)))}subscribe(t,n,a,r,s={}){this.require("finance",n,t);let i=this.get("group",n),o=this.get("student",t);p(a<=r,"تاريخ النهاية قبل البداية");let l=i.plan==="عائلي",d=l?[...new Set([t,...s.siblings||[]])]:[t];l&&p(d.length>1&&o.family,"اختر فردين على الأقل بنفس رمز الأسرة"),p(!s.auto||this.user.role==="مالك","التجديد التلقائي للمالك");let u=rt(i,o,a),c=Pn(u,d.length),h=[],m=l?P():null;d.forEach((w,j)=>{let g=this.get("student",w);p(g&&(!l||g.family===o.family),"رمز الأسرة غير مطابق"),p(this.all("member","s",w).some(D=>D.g===n&&$e(D,a)),"راجع تاريخ العضوية • "+g.name),p(!this.all("sub","s",w).some(D=>D.g===n&&D.start<=r&&D.end>=a),"يوجد اشتراك متداخل • "+g.name);let v=P(),S=i.plan==="باقة"?i.count:0,y={s:w,g:n};h.push({...s,t:"sub",id:v,...y,start:a,end:r,familyId:m,share:c[j],plan:{...i}},{t:"entry",id:v,...y,fee:c[j],units:S,sub:v,label:"اشتراك "+i.plan,terms:i})}),this.commit("finance",h,"اشتراك")}installments(t,n,a,r,s,i,o){this.require("finance",n,t),p(a>=s,"قيمة القسط أقل من أصغر وحدة");let l=P(),d=La(a,r,s,i).map(({date:u,amount:c},h)=>({t:"installment",id:P(),g:n,s:t,amount:c,date:u,series:l,label:o+" • "+(h+1)+" / "+s}));this.commit("finance",d,"جدولة أقساط",l)}postDue(t=this.day()){this.require("finance");let n=this.all("installment").filter(a=>!a.cancel&&a.date<=t&&!this.get("entry",a.id)&&mt(this.user,"finance",this.get("group",a.g),a.s)&&this.inScope(a));for(let a of n)try{this.commit("finance",[{t:"entry",id:a.id,series:a.series,fee:a.amount,s:a.s,g:a.g,label:a.label,date:a.date}],"استحقاق قسط","due-"+a.id)}catch(r){if(r.message!==Ee.limit)throw r}}usedUp(t){return(t==null?void 0:t.plan.plan)==="باقة"&&!t.transferredTo&&!this.get("log","renew-"+t.id)&&this.remaining(t)<=0}renewalStart(t){let n=this.day(),a=V(t.end,1);if(n<=t.end&&!this.usedUp(t))return a;let r=this.all("attendance","s",t.s).filter(s=>s.g===t.g&&(s.units||s.fee)&&s.date>=t.start).reduce((s,i)=>i.date>s?i.date:s,"");return n<=t.end?r<n?n:V(r,1):n<=V(t.end,7)?a:n}renew(t,n=!1,a="",r){let s=this.get("sub",t);if(this.require("finance",s.g,s.s),p(!s.transferredTo,"نُقلت حقوق الباقة إلى مجموعة أخرى"),this.get("log","renew-"+t)||s.familyId&&this.get("log","family-"+s.familyId))return!1;if(s.familyId){let S=this.all("sub").filter(A=>A.familyId===s.familyId&&A.start===s.start),y=V(s.end,1),D=V(y,(Date.parse(s.end)-Date.parse(s.start))/864e5);p(!n||y<=this.day()&&S.every(A=>A.auto&&(!A.freeze||A.freeze<this.day())),"راجع تجميد الأسرة");let O=P(),N=[];for(let A of S){let ae=A.s,I=A.g,z=P();p(this.members(I,y).some(ie=>ie.s===ae)&&!this.all("sub","s",ae).some(ie=>ie.g===I&&ie.start>=y),"راجع عضويات واشتراكات الأسرة"),N.push({...A,id:z,familyId:O,start:y,end:D,due:y,previous:A.id,freeze:null},{t:"entry",id:z,s:ae,g:I,sub:z,fee:A.share,terms:A.plan,label:"تجديد عائلي"})}return this.commit("finance",N,"تجديد الأسرة","family-"+s.familyId)}let i=r?{...r}:s.plan;p(i.plan===s.plan.plan,"نظام المجموعة اتغيّر، سجّل اشتراك جديد");let o=V(s.end,1),l=a||this.day(),d=!n&&l<=s.end&&this.usedUp(s);if(d){let S=this.all("attendance","s",s.s).filter(y=>y.subscription===t&&y.units).reduce((y,D)=>D.date>y?D.date:y,s.start);o=S<l?l:V(S,1)}else!n&&a>o&&(o=a);p(!n||s.auto&&o<=this.day(),"لم يحن الموعد"),p(this.members(s.g,o).some(S=>S.s===s.s),"انتهت العضوية"),p(!this.all("sub","s",s.s).some(S=>S.g===s.g&&S.start>=o),"يوجد اشتراك أحدث");let u=(Date.parse(s.end)-Date.parse(s.start))/864e5,c=s.plan.plan==="شهري"?new Date(Date.UTC(+o.slice(0,4),+o.slice(5,7),0)).toISOString().slice(0,10):V(o,u),h=rt(i,this.get("student",s.s),o),m=P(),w=s.carry?Math.max(0,this.remaining(s)):0,j=i.plan==="باقة"?i.count:0,g={s:s.s,g:s.g},v=[{...s,id:m,previous:t,start:o,end:c,due:o,freeze:null,plannedEnd:void 0,plan:i,share:h},{...g,t:"entry",id:m,sub:m,fee:h,units:j+w,label:"تجديد "+i.plan,terms:i}];return w&&v.push({...g,t:"entry",id:P(),sub:t,units:-w,label:"ترحيل المتبقي",target:m}),d&&v.push({...s,end:V(o,-1),plannedEnd:s.end}),this.commit("finance",v,"تجديد","renew-"+t)}remaining(t){return U(this.all("entry","s",t.s).filter(n=>n.sub===t.id),"units")}unitAccount(t){if((t==null?void 0:t.plan.plan)!=="باقة")return t;let n=new Set;for(;t.transferredTo||t.carry&&this.get("log","renew-"+t.id);){p(!n.has(t.id),"ترحيل دائري"),n.add(t.id);let a=t.transferredTo?this.get("sub",t.transferredTo):this.all("sub","s",t.s).find(r=>r.previous===t.id);p(a&&a.s===t.s&&a.plan.plan==="باقة","تحقق من الاشتراك المرحّل"),t=a}return t}transferable(t,n,a){return this.require("owner"),this.all("sub","s",t).filter(r=>r.g===n&&r.plan.plan==="باقة"&&!r.transferredTo&&r.start<=a&&r.end>=a&&!this.get("log","renew-"+r.id)&&this.remaining(r)>0)}transferPackage(t,n,a,r){this.require("owner");let{s,g:i}=t,o=this.get("group",n);p(n!==i&&(o==null?void 0:o.plan)==="باقة","اختر مجموعة جديدة بخطة باقة لترحيل الحصص"),p(this.transferable(s,i,a).includes(t),"الباقة غير متاحة للترحيل"),p(!this.all("sub","s",s).some(c=>c.g===n&&c.start<=t.end&&c.end>=a),"يوجد اشتراك متداخل بالمجموعة الجديدة"),p(!this.all("attendance","s",s).some(c=>c.g===i&&c.date>=a&&c.state&&!this.get("lesson",c.l).cancel),"يوجد حضور بعد تاريخ الترحيل، راجع التاريخ");let l=P(),d=this.remaining(t),u={t:"entry",year:r,s,label:"نقل حصص العام السابق"};return[{...t,transferredTo:l,transferredOn:a,auto:!1},{t:"sub",id:l,s,g:n,start:a,end:t.end,due:a,plan:{...o},share:0,auto:!1,carry:t.carry,freeze:t.freeze,previous:t.id,year:r},{...u,id:P(),g:i,sub:t.id,units:-d,target:l},{...u,id:P(),g:n,sub:l,units:d,sourceSub:t.id}]}compareYears(t){this.require("owner");let n=t.date,a=i=>{let l=Number(n.slice(0,4))+i+n.slice(4,8)+"01";return l.slice(0,8)+(n.slice(8)<ot(l).slice(8)?n.slice(8):ot(l).slice(8))},r=new Set(t.selected),s=(i,o,l)=>{let d=h=>r.has(h.s)&&h.date>=o&&h.date<l,u=this.all("attendance","g",i).filter(h=>d(h)&&h.state&&!this.get("lesson",h.l).cancel),c=this.all("result","g",i).filter(h=>{var m;return d(h)&&h.status==="مرصود"&&h.max>0&&((m=this.get("exam",h.exam))==null?void 0:m.published)});return{start:o,end:V(l,-1),count:u.length,present:u.filter(h=>Ae(h.state)).length,exams:c.length,avg:c.length?Math.round(c.reduce((h,m)=>h+m.total/m.max,0)*100/c.length):null,amounts:Ze(this.all("entry","g",i).filter(d))}};return[s(t.g,a(-1),n),s(t.dest,n,a(1))]}subscription(t,n,a=this.day()){let r=this.all("sub","s",t).filter(s=>s.g===n);return r.find(s=>s.start<=a&&s.end>=a)||r.find(s=>s.end<a&&s.grace&&V(s.end,s.grace)>=a&&!this.get("log","renew-"+s.id))}marking(t,n,a=!1,r=""){var c,h,m,w,j;let s=this.get("lesson",t),{g:i,date:o,terms:l}=s;this.require("attend",i),p(!s.closed&&!s.cancel,"الحصة مغلقة"),a&&(this.require("teach",i),n=this.all("attendance","l",t)),p(new Set(n.map(g=>g.s)).size===n.length,"الطالب مكرر في الحصة");let d=new Set(this.members(i,o).map(g=>g.s)),u=[];for(let{s:g,state:v,out:S,makeup:y,trial:D,free:O}of n){let N=t+"_"+g,A=this.get("attendance",N),ae=this.get("student",g);if(y=y||(A==null?void 0:A.makeup),D=D||(A==null?void 0:A.trial),O=!!(O!=null?O:A!=null&&A.free),p(ae&&(d.has(g)||y||D||A),"الطالب خارج المجموعة"),(A==null?void 0:A.state)===v&&O===!!(A!=null&&A.free)&&!S&&!a)continue;!a&&(D||y)&&Ae(v)&&!Ae(A==null?void 0:A.state)&&this.checkGuest(g,s,y);let I=o===this.day(),z=I?new Date().toISOString():null,ie=Ae(v),De=Ae(A==null?void 0:A.state),le=A!=null&&A.subscription?this.get("sub",A.subscription):null,Je=(le==null?void 0:le.plannedEnd)&&le.end<o&&!A.units&&!A.fee,fe=le&&!Je?le:this.subscription(g,i,o),ge=(Je?null:A==null?void 0:A.policy)||(fe==null?void 0:fe.plan)||l,Te=this.unitAccount(fe);Te&&Te.g!==i&&(this.require("attend",Te.g,g),p(!fe.transferredOn||o<fe.transferredOn||a,"الحصص نُقلت للمجموعة الجديدة"));let st=(c=Je?null:A==null?void 0:A.rate)!=null?c:rt(ge,ae,o,s.duration),gt=!(ge.plan==="شهري"&&!fe)&&!a&&!D&&!O&&!!((h=ge.bill)!=null&&h.includes(v));if(y){let Oe=this.get("pass",y);p((Oe==null?void 0:Oe.s)===g&&(a||!Oe.booked||Oe.booked===t),"تعويض غير صالح");let Et=(Oe.uses||[]).filter(Mt=>Mt!==t);ie&&!a&&(p(Oe.until>=o&&Et.length<Oe.max,"انتهى حق التعويض"),Et.push(t)),u.push({...Oe,uses:Et,booked:Oe.booked===t?"":Oe.booked}),Oe.paid||(gt=!1)}let Tt=0,Ct=0;if(gt)if(fe){if(p(!fe.freeze||o>fe.freeze,Ee.frozen),ge.plan==="باقة"){if(Te.id!==fe.id&&!(A!=null&&A.units)){let Oe=(j=(m=this.get("entry",fe.id))==null?void 0:m.units)!=null?j:(w=this.all("entry","s",g).find(Mt=>Mt.sub===fe.id&&Mt.sourceSub))==null?void 0:w.units,Et=this.all("attendance","s",g).filter(Mt=>Mt.subscription===fe.id);p(Oe+U(Et,"units")>0,Ee.cycle)}p(this.remaining(Te)-((A==null?void 0:A.units)||0)>0,Ee.used),Ct=-1}}else p(!Ba.slice(2,7).concat(["كورس مكثف","عائلي"]).includes(ge.plan),Ee.none),Tt=st;a&&ge.retainOnCancel&&!y&&(Tt=A.fee||0,Ct=A.units||0);let pt=Tt-((A==null?void 0:A.fee)||0),$t=Ct-((A==null?void 0:A.units)||0);pt>0&&ae.limit!=null&&p(this.balance(g).debt+pt<=ae.limit,Ee.limit),(pt||$t)&&u.push({t:"entry",id:P(),s:g,l:t,g:(Te==null?void 0:Te.g)||i,sub:Te==null?void 0:Te.id,reason:a?r:void 0,fee:pt,units:$t,label:a?"إلغاء حصة":A?"تسوية حضور":"حصة",terms:ge,source:N}),u.push({t:"attendance",id:N,s:g,g:i,l:t,date:o,state:v,policy:ge,rate:st,subscription:fe==null?void 0:fe.id,units:Ct,fee:Tt,trial:D,free:O||void 0,makeup:y,enter:ie?De?A.enter:z:null,exit:ie?S?A.exit||z:A==null?void 0:A.exit:null,late:v===2?(A==null?void 0:A.state)===2?A.late:I?Math.max(0,it(En(s.tz))-it(s.time)):0:0})}if(a){for(let g of this.all("pass").filter(v=>v.booked===t&&!u.some(S=>S.t==="pass"&&v.id===S.id)))u.push({...g,booked:""});u.push({...s,cancel:!0,cancelReason:r})}return u}mark(t,n,a=!1,r=""){let s=this.marking(t,n,a,r);s.length&&this.commit("attend",s,a?"إلغاء وتسوية":"الحضور")}openCharges(t){this.require("pay",null,t),p(this.visible(t),"طالب خارج النطاق");let n=this.all("entry","s",t).filter(l=>this.inScope(l)),a=new Map,r=new Map,s=new Map,i=0;for(let l of n){if(l.item){let h=this.get("order",l.item);l.fee>0&&h&&!h.returned&&h.price>h.paid&&a.set(l.id,{...l,left:h.price-h.paid});continue}l.fee>0&&a.set(l.id,{...l,left:l.fee});let d=this.get("entry",l.reverse)||l,u=d.appliedTo||(d.fee>0&&d!==l?d.id:""),c=(l.paid||0)-Math.min(0,l.fee||0);if(c)if(u)r.set(u,(r.get(u)||0)+c);else if(d.billMonth){let h=d.billMonth+d.g;s.set(h,(s.get(h)||0)+c)}else i+=c}let o=(l,d)=>{let u=Math.max(0,Math.min(l.left,d));return l.left-=u,d-u};for(let l of a.values()){if(l.item)continue;l.left-=r.get(l.id)||0,l.left<0&&(i-=l.left,l.left=0);let d=this.billedMonth(l)+l.g;s.get(d)>0&&s.set(d,o(l,s.get(d)))}for(let l of s.values())i+=l;for(let l of a.values())l.item||(i=o(l,i));return[...a.values()].filter(l=>l.left>0)}billedOn(t){var r,s;let n=this.get("entry",t.reverse)||t,a=this.get("entry",n.appliedTo)||n;return a.billMonth?a.billMonth+"-01":((r=this.get("sub",a.sub))==null?void 0:r.start)||((s=this.get("lesson",a.l))==null?void 0:s.date)||a.date||""}billedMonth(t){return this.billedOn(t).slice(0,7)}unbilled(t,n=this.day(),a=6){let r=this.get("group",t),s=new Map;if((r==null?void 0:r.plan)!=="شهري"||r.archived)return s;let i=new Set,o=new Set,l=new Map;for(let c of this.all("lesson","g",t))c.cancel||(i.add(c.date.slice(0,7)),(c.started||c.closed||this.all("attendance","l",c.id).some(h=>h.state))&&o.add(c.date.slice(0,7)));for(let c of this.all("entry","g",t)){if(!c.s||!c.fee||c.item||c.booking)continue;let h=this.billedMonth(c)+c.s;l.set(h,(l.get(h)||0)+c.fee)}let d=this.all("member","g",t).filter(c=>c.start!==c.end),u=n.slice(0,8)+"01";for(let c=0;c<=a;c++){let h=u.slice(0,7),m=ot(u);if(c?o.has(h):!i.size||i.has(h))for(let w of d){if(w.start>m||w.end&&w.end<=u||l.get(h+w.s))continue;let j=this.get("student",w.s);if(!j||j.trash||this.all("sub","s",w.s).some(y=>y.g===t&&y.start<=m&&y.end>=u))continue;let g=w.start>u?w.start:u,v=rt(r,j,g),S=s.get(w.s)||[];!v||S.some(y=>y.month===h)||(S.unshift({g:t,month:h,from:g,end:m,date:g,fee:v}),s.set(w.s,S))}u=V(u,-1).slice(0,8)+"01"}return s}owed(t,n=this.day()){let a=this.openCharges(t).map(s=>{var i;return{charge:s.id,g:s.g,item:s.item,label:s.label,month:s.sub&&((i=this.get("sub",s.sub))==null?void 0:i.plan.plan)==="شهري"?this.billedMonth(s):"",date:this.billedOn(s),left:s.left}}),r=Math.max(0,-this.balance(t).debt);for(let s of new Set(this.all("member","s",t).map(i=>i.g)))if(mt(this.user,"read",this.get("group",s),t))for(let i of this.unbilled(s,n).get(t)||[]){let o=Math.min(r,i.fee);r-=o,i.fee>o&&a.push({...i,label:"اشتراك شهري",left:i.fee-o,unbilled:!0})}return a.sort((s,i)=>s.date.localeCompare(i.date))}draft(t,n,a){let r=["settings","group","receipt"].flatMap(l=>this.all(l)),s=["member","sub","entry","order","attendance"].flatMap(l=>this.all(l,"s",t)),i=new Set([n,...s.map(l=>l.l)]);for(let l of i)this.get("lesson",l)&&r.push(this.get("lesson",l));r.push({...this.get("student",t),limit:null},...s);let o=new e(r,l=>a.push(...l.filter(d=>d.t!=="log")));return o.user=this.user,o}settlingOne({s:t,value:n=0,discount:a=0,bill:r},s,i){var A,ae;let{method:o="نقد",ref:l="",date:d,box:u,l:c,g:h,month:m="",type:w="سداد"}=s;this.require("pay",null,t),p(Number.isSafeInteger(n)&&n>=0&&Number.isSafeInteger(a)&&a>=0,"أدخل مبلغًا موجبًا"),p(n||a||r,"اكتب المبلغ"),p(["سداد","محفظة"].includes(w),"بند غير معروف");let j=[],g=this.draft(t,c,j),v=[],S=[],y=I=>{g.subscribe(t,I.g,I.from,I.end,{due:I.from}),v.push(I)};if(r)y(r);else if(!m){let I=n+a;for(let z of this.owed(t)){if(I<=0)break;if(z.unbilled){if(!mt(this.user,"finance",this.get("group",z.g),t))continue;y(z)}I-=z.left}}let D=()=>g.openCharges(t).filter(I=>!m||I.g===h&&!I.item&&g.billedMonth(I)===m).sort((I,z)=>g.billedOn(I).localeCompare(g.billedOn(z))),O=m?{billMonth:m}:{};if(a){let I=[],z=a,ie=(De,le)=>{I.push({t:"entry",id:P(),s:t,g:(le==null?void 0:le.g)||h,fee:-De,appliedTo:le==null?void 0:le.id,label:"خصم",...O}),z-=De};for(let De of D())z>0&&!De.item&&ie(Math.min(z,De.left),De);z>0&&ie(z),g.commit("finance",I,"خصم")}let N=n;for(let I of D()){let z=Math.min(N,I.left);if(z<=0)break;I.item&&(z<I.left||!mt(this.user,"finance",this.get("group",I.g),t))||(S.push({s:t,g:I.g,value:z,type:w,appliedTo:I.id,box:u,date:d,l:c}),N-=z)}if(N>0){p(w==="سداد","راجع الرصيد والمستحق");let I=(A=this.all("member","s",t).filter(z=>$e(z,this.day()))[0])==null?void 0:A.g;S.push({s:t,g:h||I,value:N,type:w,box:u,date:d,l:c})}S.length&&g.payment(S,o,l,i);for(let I of j){if(I.t!=="entry"||!I.receipt)continue;Object.assign(I,O);let z=g.get("sub",(ae=g.get("entry",I.appliedTo))==null?void 0:ae.sub);(z==null?void 0:z.plan.plan)==="شهري"&&(I.detail="اشتراك شهر "+ +z.start.slice(5,7)+"/"+z.start.slice(0,4))}return{rows:j,months:v,credit:Math.max(0,N),debt:g.balance(t).debt,right:v.length||a||j.some(I=>I.t==="order")?"finance":"pay"}}settling(t,n={},a=P()){p(t.length&&new Set(t.map(d=>d.s)).size===t.length,"أدخل التوزيع");let r=t.map(d=>this.settlingOne(d,n,a)),s=r.flatMap(d=>d.rows),i=s.filter(d=>d.t==="entry"&&d.receipt),o=s.find(d=>d.t==="receipt"),l=s.filter(d=>d.t!=="receipt");return o&&l.push({...o,items:i}),{rows:l,items:i,months:r.flatMap(d=>d.months),credit:U(r,"credit"),debt:U(r,"debt"),right:r.some(d=>d.right==="finance")?"finance":"pay"}}settle(t,n={},a=P()){if(this.get("log",a))return;let{rows:r,right:s}=this.settling(t,n,a);return this.commit(s,r,"تحصيل",a),a}refundable(t){if(t!=null&&t.item||!(t!=null&&t.receipt)||t.label!=="سداد"||!(t.cash>0))return 0;let n=this.all("entry","s",t.s).filter(a=>a.reverse===t.id);return t.cash+U(n,"cash")}payment(t,n,a="",r=P(),s=[],i="تحصيل",o="pay"){var h;if(this.get("log",r))return;p(t.every(m=>this.get("student",m.s)),"طالب غير صالح");let l=[],d=[],u=new Set,c=new Map;for(let m of t){p(this.visible(m.s),"غير مصرح بالتحصيل للطالب");let{s:w,g:j,l:g,value:v,type:S="سداد"}=m,y=c.get(w)||this.balance(w);p(Number.isSafeInteger(v)&&v>0,"أدخل مبلغًا موجبًا");let D={t:"entry",id:P(),receipt:r,label:S,s:w,g:j,l:g,method:n,ref:a,item:m.item,box:m.box};if(m.date&&(p(/^\d{4}-\d\d-\d\d$/.test(m.date)&&m.date<=this.day(),"راجع تاريخ الدفع"),D.date=m.date),m.appliedTo){p(["سداد","محفظة"].includes(S)&&!u.has(m.appliedTo),"توزيع غير صحيح");let N=this.openCharges(w).find(A=>A.id===m.appliedTo);if(p(N&&N.left>=v&&N.g===j,"راجع قيمة البند والمبلغ المتبقي"),u.add(N.id),D.appliedTo=N.id,D.detail=N.label,N.item){let A=this.get("order",N.item);this.require("finance",j,w),p(v===N.left,"سدّد المتبقي على النسخة بالكامل"),D.item=N.item,d.push({...A,paid:A.price,status:"مكتمل",walletPaid:S==="محفظة"})}}if(S==="إيداع")D.cash=v,D.wallet=v;else if(S==="استرداد محفظة")this.require("refund",j,w),p(y.wallet>=v,"الرصيد غير كافٍ"),D.wallet=-v,D.cash=-v;else if(S==="رد سداد"){this.require("refund",j,w);let N=this.get("entry",m.reverse);p(N&&N.s===w&&N.g===j&&((h=m.reason)==null?void 0:h.trim()),"حدد إيصال السداد والسبب"),this.require("refund",N.g,w),p(this.refundable(N)+U(l.filter(A=>A.reverse===N.id),"cash")>=v&&y.paid>=v,"أكبر من المدفوع المتاح"),D.reverse=N.id,D.reason=m.reason,D.paid=-v,D.cash=-v}else S==="محفظة"?(p(y.wallet>=v&&y.debt>=v,"راجع الرصيد والمستحق"),D.paid=v,D.wallet=-v):S==="إعفاء"?(this.require("finance",j,w),p(y.debt>=v,"أكبر من الدين"),D.fee=-v):(p(S==="سداد","بند غير معروف"),D.cash=v,D.paid=v);let O=Ze([y,D]);c.set(w,O),l.push({...D,after:O.debt})}return p(l.length,"أدخل التوزيع"),l.every(m=>m.label==="محفظة")&&(n="من رصيد الدفتر"),l.every(m=>m.label==="إعفاء")&&(n="دون تحصيل"),this.commit(o,[...s,...d,...l,{t:"receipt",id:r,number:this.all("receipt").length+1,method:n,ref:a,label:i,items:l,date:l[0].date}],i,r),r}};function In(e,t){let n=e.get("product",t),a=e.all("movement").filter(r=>r.product===t);return n.initial+U(a,"qty")}function Aa(e,t,n){var j;let{id:a,s:r,g:s,l:i,product:o}=t,l=e.get("product",o);p(l,"اختر صنفًا");let d=e.get("order",a);p(!d||d===t||d.op===t.op&&d.product===o&&d.s===r,"راجع حالة النسخة الحالية");let u=[],c={...t,t:"order"},h=(g,v)=>u.push({t:"entry",id:P(),s:r,g:s,l:i,item:a,label:g,...v}),m=g=>{p(In(e,o)+g>=0,"المخزون لا يكفي"),u.push({t:"movement",id:P(),product:o,qty:g,order:a,label:n})};if(p(!t.returned,"تم الرد"),n==="رد")e.require("refund",s,r),p(t.sold,"لم يتم البيع"),t.delivered&&m(1),h("مرتجع "+l.name,{cost:t.delivered?-l.cost:0,fee:-t.price,cash:t.walletPaid?0:-t.paid,wallet:t.walletPaid?t.paid:0,paid:-t.paid}),c.returned=!0;else{let g=["تسليم آجل","تسليم ودفع","مجاني","تسليم","تسليم من المحفظة"].includes(n),v=["تسليم من المحفظة","من المحفظة"].includes(n),S=v||["تسليم ودفع","دفع"].includes(n);g&&(p(!t.delivered,"سبق التسليم"),m(-1),c.delivered=!0),S&&p(!t.paid,"سبق السداد"),(g||S)&&(c.price=(j=t.price)!=null?j:n==="مجاني"?0:l.price,v&&(p(e.balance(r).wallet>=c.price,"الرصيد غير كافٍ"),c.walletPaid=!0),c.sold=!0,c.paid=S?c.price:t.paid||0,h(l.name+" • "+n,{fee:t.sold?0:c.price,cost:g?l.cost:0,cash:S&&!v?c.price:0,wallet:v?-c.price:0,paid:S?c.price:0}))}c.status=c.returned?"مرتجع":c.sold?c.delivered?c.price?c.paid?"مكتمل":"استلم ولم يدفع":"مجاني":"مدفوع بانتظار التسليم":"حجز";let w=u.find(g=>g.t==="entry");if(w&&c.returned){let g=e.all("entry","s",r).find(v=>v.item===a&&v.paid>0);g&&(w.reverse=g.id)}if(w&&(w.paid||w.cash)){let g=P();w.receipt=g,w.after=e.balance(r).debt+(w.fee||0)-(w.paid||0),u.push({t:"receipt",id:g,number:e.all("receipt").length+1,items:[w],method:c.walletPaid?"من رصيد الدفتر":"نقد",ref:l.name,label:n})}e.commit("finance",[c,...u],n,a+"-"+n)}function Ps(e,t,n,a){let r=e.all("entry").filter(o=>o.g===t.g&&o.date>=n&&o.date<=a&&!o.partner&&!o.internal&&(!o.item||t.items)),s=e.all("lesson","g",t.g).filter(o=>o.closed&&!o.cancel&&o.date>=n&&o.date<=a),i={التحصيل:U(r,"cash")/100,الاستحقاق:U(r,"fee")/100,الحضور:s.reduce((o,l)=>o+e.all("attendance","l",l.id).filter(d=>Ae(d.state)&&!d.trial).length,0),الحصة:s.length,الساعة:U(s,"duration")/60,ثابت:1,تسجيل:e.all("member","g",t.g).filter(o=>o.start>=n&&o.start<=a).length}[t.base];return Math.round(i*t.rate)}function Is(e){return Object.fromEntries(["A","B","C","D"].map(t=>[t,(t==="A"?e:Pt(e)).map(n=>{let a=n.options.map((s,i)=>i),r=t==="A"||!n.mix?a:Pt(a);return{...n,options:r.map(s=>n.options[s]),key:n.options.length?String(r.indexOf(+n.key-1)+1):n.key}})]))}function Os(e,t){let n=e.map((a,r)=>{let s=t[r];return a.options.length?(p(String(s)==="0"||a.options[+s-1]!=null,"راجع الاختيارات"),a.key===String(s)?a.points:0):(p(s!==""&&s!=null&&+s>=0&&+s<=a.points,"راجع درجة السؤال "+(r+1)),+s)});return{scores:n,total:n.reduce((a,r)=>a+r,0),max:U(e,"points")}}function zs(e){let t=e.filter(n=>n.total!=null&&n.status==="مرصود").sort((n,a)=>a.total-n.total);return t.map((n,a)=>({...n,rank:t.findIndex(r=>r.total===n.total)+1}))}function Ns(e,t,n){let a=2166136261;for(let r of e+":"+t+":"+n)a=Math.imul(a^r.charCodeAt(0),16777619);return(a>>>0).toString(2).padStart(32,"0")}var Rs=[[50,50],[950,50],[950,1350],[50,1350]],On=(e,t)=>[260+155*t,230+45*e];function qa(e,t){let n=e.models[t],a=n.length;p(a>0&&a<=24&&n.every(i=>i.options.length>=2&&i.options.length<=5),"القالب يدعم من ١ إلى ٢٤ سؤال اختيار، من ٢ إلى ٥ بدائل");let r=document.createElement("canvas");r.width=1e3,r.height=1400;let s=r.getContext("2d");s.fillStyle="#fff",s.fillRect(0,0,1e3,1400),s.fillStyle="#000";for(let[i,o]of Rs)s.fillRect(i-22,o-22,44,44);return s.textAlign="center",s.font="bold 27px Cairo",s.fillText("نموذج "+t+"   •   "+e.id.slice(0,8)+"   •   "+a+" أسئلة",500,74),[...Ns(e.id,t,a)].forEach((i,o)=>{+i&&s.fillRect(110+o*25,110,16,16)}),s.font="22px Cairo",s.fillText("الاسم .....................................     ظلّل دائرة واحدة بالكامل لكل سؤال",500,170),n.forEach((i,o)=>{s.fillText(o+1,120,On(o,0)[1]+7),i.options.forEach((l,d)=>{let[u,c]=On(o,d);s.beginPath(),s.arc(u,c,14,0,Math.PI*2),s.lineWidth=2,s.stroke(),s.fillText(d+1,u-37,c+7)})}),r}function wr([e,t,n,a]){let r=t[0]-n[0],s=t[1]-n[1],i=a[0]-n[0],o=a[1]-n[1],l=e[0]-t[0]+n[0]-a[0],d=e[1]-t[1]+n[1]-a[1],u=r*o-i*s;p(Math.abs(u)>1e3,"علامات غير واضحة");let c=(l*o-i*d)/u,h=(r*d-l*s)/u;return(m,w)=>{let j=(m-50)/900,g=(w-50)/1300,v=1+c*j+h*g;return[0,1].map(S=>Math.round((e[S]*(1-j-g)+t[S]*(1+c)*j+a[S]*(1+h)*g)/v))}}function Fs(e,t,n){let a=e.width,r=e.height,s=e.getContext("2d",{willReadFrequently:!0}),i=t.models[n];p(a>=500&&r>=680&&a<r&&a*r<=5e6,"صورة رأسية واضحة مطلوبة");let o=s.getImageData(0,0,a,r).data,l=new Uint8Array(a*r);for(let m=0;m<l.length;m++)l[m]=(o[4*m]+o[4*m+1]*2+o[4*m+2])/4;let d=Rs.map(([m,w])=>{let j=m<500?0:Math.floor(a*.75),g=w<700?0:Math.floor(r*.77),v=j+Math.floor(a*.25),S=g+Math.floor(r*.23),y=Math.max(6,Math.round(a*.013)),D=0,O;for(let I=g+y*2;I<S-y*2;I+=2)for(let z=j+y*2;z<v-y*2;z+=2){let ie=0,De=0;for(let Je=-1;Je<=1;Je++)for(let fe=-1;fe<=1;fe++)ie+=l[(I+Je*y)*a+z+fe*y],(Je||fe)&&(De+=l[(I+Je*y*2)*a+z+fe*y*2]);let le=De/8-ie/9;le>D&&(D=le,O=[z,I])}p(D>105,"تعذر تحديد المربعات الأربعة");let N=0,A=0,ae=0;for(let I=O[1]-y*2;I<=O[1]+y*2;I++)for(let z=O[0]-y*2;z<=O[0]+y*2;z++)l[I*a+z]<125&&(N+=z,A+=I,ae++);return p(ae>6*y*y,"تعذر قراءة علامة المحاذاة"),[N/ae,A/ae]}),u=wr(d);function c(m,w,j){let g=0,v=0;for(let S=-j;S<=j;S+=2)for(let y=-j;y<=j;y+=2){let[D,O]=u(m+S,w+y);v+=l[O*a+D],g++}return v/g}let h=Array.from({length:32},(m,w)=>c(118+w*25,118,4)<130?"1":"0").join("");return p(h===Ns(t.id,n,i.length),"الورقة غير مقروءة أو النموذج غير مطابق"),i.map((m,w)=>{let j=m.options.map((O,N)=>{let[A,ae]=On(w,N);return c(A,ae,7)/Math.max(1,c(A+25,ae,4))}),g=j.map((O,N)=>O<.46?N+1:0).filter(Boolean),v=j.some(O=>O>=.46&&O<.79)?"ثقة منخفضة":g.length>1?"متعددة":g.length?"":"فارغة",S=document.createElement("canvas");S.width=780,S.height=42;let y=S.getContext("2d"),D=y.createImageData(780,42);for(let O=0;O<780*42;O++){let[N,A]=u(117+O%780,On(w,0)[1]-21+Math.floor(O/780));D.data.fill(l[A*a+N],4*O,4*O+3),D.data[4*O+3]=255}return y.putImageData(D,0,0),{reason:v,answer:v?"":g[0],crop:S.toDataURL()}})}var xt=new TextEncoder,zn=new TextDecoder;function St(e){let t="";for(let n=0;n<e.length;n+=16384)t+=String.fromCharCode(...e.slice(n,n+16384));return btoa(t)}var Kt=e=>Uint8Array.from(atob(e),t=>t.charCodeAt(0));async function Nn(e,t,n=31e4){let a=await crypto.subtle.importKey("raw",xt.encode(e),"PBKDF2",!1,["deriveBits"]);return new Uint8Array(await crypto.subtle.deriveBits({name:"PBKDF2",salt:t,iterations:n,hash:"SHA-256"},a,256))}async function Hs(e,t){let n=crypto.getRandomValues(new Uint8Array(16)),a=crypto.getRandomValues(new Uint8Array(12)),r=await crypto.subtle.importKey("raw",await Nn(t,n),"AES-GCM",!1,["encrypt"]),s=await crypto.subtle.encrypt({name:"AES-GCM",iv:a},r,xt.encode(JSON.stringify({schema:2,rows:e})));return xt.encode(JSON.stringify({salt:St(n),iv:St(a),body:St(new Uint8Array(s))}))}async function Gs(e,t){var h;let n=JSON.parse(zn.decode(e)),a=Kt(n.iv),r=await crypto.subtle.importKey("raw",await Nn(t,Kt(n.salt)),"AES-GCM",!1,["decrypt"]),{schema:s,rows:i}=JSON.parse(zn.decode(await crypto.subtle.decrypt({name:"AES-GCM",iv:a},r,Kt(n.body))));p([1,2].includes(s)&&Array.isArray(i)&&i.some(m=>m.t==="settings"&&m.id==="config"&&m.name),"نسخة غير متوافقة");let o=new Set;for(let m of i)p(/^[a-zA-Z]+$/.test(m.t)&&typeof m.id=="string"&&!o.has(m.t+"/"+m.id),"سجل غير صالح"),o.add(m.t+"/"+m.id);let l=new Set,d=new Set,u=new Set,c=i.find(m=>m.t==="settings"&&m.id==="config");p(c&&/^[A-Z]{3}$/.test(c.currency)&&c.tz,"إعدادات العملة أو التوقيت غير صالحة"),new Intl.DateTimeFormat("ar",{timeZone:c.tz}).format(new Date);for(let m of i){if(p(!m.deleted,"سجل محذوف غير متوقع"),m.t==="student"&&(p(/^\d+$/.test(m.code)&&!l.has(m.code)&&m.name,"كود طالب مكرر أو غير صالح"),l.add(m.code)),m.t==="entry"){p(m.currency===c.currency,"عملة مختلفة");for(let w of["fee","cash","wallet","units","due","cost","paid","expense","settled"])p(m[w]==null||Number.isSafeInteger(m[w]),"قيمة مالية غير سليمة");m.receipt&&p(o.has("receipt/"+m.receipt),"إيصال غير موجود")}if(m.t==="receipt"){p(Number.isInteger(m.number)&&m.number>0&&!d.has(m.number)&&((h=m.items)==null?void 0:h.length),"رقم إيصال مكرر أو غير صالح"),d.add(m.number);for(let w of m.items)p(o.has("entry/"+w.id)&&w.receipt===m.id,"عدم اتساق الإيصال مع الدفتر")}m.t==="attendance"&&(p(m.id===m.l+"_"+m.s&&!u.has(m.id)&&[0,1,2,3,4].includes(m.state),"بيانات حضور غير صالحة"),u.add(m.id)),m.l&&p(o.has("lesson/"+m.l),"حصة مفقودة"),m.s&&p(o.has("student/"+m.s),"طالب مفقود"),m.g&&p(o.has("group/"+m.g),"مجموعة مفقودة")}return i}function dn(e,t,n){if(window.Device)return Device.exportFile(e,t,St(n));let a=document.createElement("a");a.download=e,a.href=URL.createObjectURL(new Blob([n],{type:t})),a.click(),setTimeout(()=>URL.revokeObjectURL(a.href),3e4)}function Vs(e){return xt.encode("\uFEFF"+e.map(t=>t.map(n=>'"'+String(n!=null?n:"").replace(/^([\s]*[=+@-])/,"'$1").split('"').join('""')+'"').join(",")).join(`\r
`))}function yr(e){let t=[],n=[],a="",r=!1,s=e.split(`
`)[0].includes(";")?";":",";e=e.replace(/^\uFEFF/,"")+`
`;for(let i=0;i<e.length;i++){let o=e[i];o==='"'?r&&e[i+1]==='"'?(a+='"',i++):r=!r:!r&&(o===s||o===`
`)?(n.push(a.trim()),a="",o===`
`&&(n.some(Boolean)&&t.push(n),n=[])):o!=="\r"&&(a+=o)}return p(!r,"علامات تنصيص غير مكتملة"),t}function Us(e){let t=o=>String(o!=null?o:"").split("&").join("&amp;").split("<").join("&lt;").split(">").join("&gt;"),n="http://schemas.openxmlformats.org/",a=n+"spreadsheetml/2006/main",r=n+"officeDocument/2006/relationships",s=o=>(o>25?s(Math.floor(o/26)-1):"")+String.fromCharCode(65+o%26),i=(o,l)=>xt.encode('<Relationships xmlns="'+n+'package/2006/relationships"><Relationship Id="rId1" Type="'+r+"/"+o+'" Target="'+l+'"/></Relationships>');return fflate.zipSync({"[Content_Types].xml":xt.encode('<Types xmlns="'+n+'package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/></Types>'),"_rels/.rels":i("officeDocument","xl/workbook.xml"),"xl/workbook.xml":xt.encode('<workbook xmlns="'+a+'" xmlns:r="'+r+'"><sheets><sheet name="كشف" sheetId="1" r:id="rId1"/></sheets></workbook>'),"xl/_rels/workbook.xml.rels":i("worksheet","worksheets/sheet1.xml"),"xl/worksheets/sheet1.xml":xt.encode('<worksheet xmlns="'+a+'"><sheetViews><sheetView workbookViewId="0" rightToLeft="1"/></sheetViews><sheetData>'+e.map((o,l)=>'<row r="'+(l+1)+'">'+o.map((d,u)=>'<c r="'+s(u)+(l+1)+'" t="inlineStr"><is><t>'+t(d)+"</t></is></c>").join("")+"</row>").join("")+"</sheetData></worksheet>")})}function Ys(e){if(e[0]!==80||e[1]!==75)return yr(zn.decode(e));let t=0,n=fflate.unzipSync(e,{filter:s=>(t+=s.originalSize,p(t<25e6,"الملف كبير"),/xl\/(sharedStrings|worksheets\/sheet1)\.xml$/.test(s.name))}),a=(s,i)=>[...new DOMParser().parseFromString(zn.decode(n["xl/"+s+".xml"]||new Uint8Array),"application/xml").getElementsByTagName(i)],r=a("sharedStrings","si").map(s=>s.textContent);return a("worksheets/sheet1","row").map(s=>{let i=[];for(let o of s.children){let l=[...(o.getAttribute("r")||"").replace(/\d/g,"")].reduce((d,u)=>d*26+u.charCodeAt(0)-64,0)-1;p(l>=0&&l<200,"راجع عدد الأعمدة"),i[l]=o.getAttribute("t")==="s"?r[+o.textContent]:o.textContent}return i})}function Ta(e,t,n){let a=new Set(n.map(l=>Q(l.name))),r=new Set(n.map(l=>l.phone).filter(Boolean)),s=[],i=[],o=new Set(n.map(l=>l.importKey).filter(Boolean));return e.forEach((l,d)=>{var g;let u=(g=l[t.name])==null?void 0:g.trim(),c=se(l[t.phone]||"").replace(/[\s-]/g,""),h=c.replace(/^(1[0125]\d{8})$/,"0$1"),m=l[t.grade]||"",w=JSON.stringify([u,c,m,l[t.code]||""]),j=u?h&&!/^\+?\d{7,15}$/.test(h)?"رقم غير صحيح":o.has(w)?"صف مستورد من قبل":"":"الاسم مطلوب";j?i.push([d+2,u,h,j]):(o.add(w),s.push({name:u,phone:h,grade:m,importKey:w,similar:a.has(Q(u))||r.has(h)}),a.add(Q(u)),h&&r.add(h))}),{accepted:s,errors:i}}var $s={house:`<svg
  class="lucide lucide-house"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8" />
  <path d="M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
</svg>
`,users:`<svg
  class="lucide lucide-users"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
  <circle cx="9" cy="7" r="4" />
  <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
  <path d="M16 3.13a4 4 0 0 1 0 7.75" />
</svg>
`,"graduation-cap":`<svg
  class="lucide lucide-graduation-cap"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z" />
  <path d="M22 10v6" />
  <path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5" />
</svg>
`,wallet:`<svg
  class="lucide lucide-wallet"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1" />
  <path d="M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4" />
</svg>
`,menu:`<svg
  class="lucide lucide-menu"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <line x1="4" x2="20" y1="12" y2="12" />
  <line x1="4" x2="20" y1="6" y2="6" />
  <line x1="4" x2="20" y1="18" y2="18" />
</svg>
`,search:`<svg
  class="lucide lucide-search"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <circle cx="11" cy="11" r="8" />
  <path d="m21 21-4.3-4.3" />
</svg>
`,plus:`<svg
  class="lucide lucide-plus"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M5 12h14" />
  <path d="M12 5v14" />
</svg>
`,"user-plus":`<svg
  class="lucide lucide-user-plus"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
  <circle cx="9" cy="7" r="4" />
  <line x1="19" x2="19" y1="8" y2="14" />
  <line x1="22" x2="16" y1="11" y2="11" />
</svg>
`,"calendar-days":`<svg
  class="lucide lucide-calendar-days"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M8 2v4" />
  <path d="M16 2v4" />
  <rect width="18" height="18" x="3" y="4" rx="2" />
  <path d="M3 10h18" />
  <path d="M8 14h.01" />
  <path d="M12 14h.01" />
  <path d="M16 14h.01" />
  <path d="M8 18h.01" />
  <path d="M12 18h.01" />
  <path d="M16 18h.01" />
</svg>
`,"circle-check":`<svg
  class="lucide lucide-circle-check"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <circle cx="12" cy="12" r="10" />
  <path d="m9 12 2 2 4-4" />
</svg>
`,"clock-3":`<svg
  class="lucide lucide-clock-3"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <circle cx="12" cy="12" r="10" />
  <polyline points="12 6 12 12 16.5 12" />
</svg>
`,"chevron-left":`<svg
  class="lucide lucide-chevron-left"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="m15 18-6-6 6-6" />
</svg>
`,"chevron-right":`<svg
  class="lucide lucide-chevron-right"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="m9 18 6-6-6-6" />
</svg>
`,"arrow-right":`<svg
  class="lucide lucide-arrow-right"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M5 12h14" />
  <path d="m12 5 7 7-7 7" />
</svg>
`,eye:`<svg
  class="lucide lucide-eye"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0" />
  <circle cx="12" cy="12" r="3" />
</svg>
`,"eye-off":`<svg
  class="lucide lucide-eye-off"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49" />
  <path d="M14.084 14.158a3 3 0 0 1-4.242-4.242" />
  <path d="M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143" />
  <path d="m2 2 20 20" />
</svg>
`,sun:`<svg
  class="lucide lucide-sun"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <circle cx="12" cy="12" r="4" />
  <path d="M12 2v2" />
  <path d="M12 20v2" />
  <path d="m4.93 4.93 1.41 1.41" />
  <path d="m17.66 17.66 1.41 1.41" />
  <path d="M2 12h2" />
  <path d="M20 12h2" />
  <path d="m6.34 17.66-1.41 1.41" />
  <path d="m19.07 4.93-1.41 1.41" />
</svg>
`,moon:`<svg
  class="lucide lucide-moon"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
</svg>
`,settings:`<svg
  class="lucide lucide-settings"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z" />
  <circle cx="12" cy="12" r="3" />
</svg>
`,"book-open":`<svg
  class="lucide lucide-book-open"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M12 7v14" />
  <path d="M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z" />
</svg>
`,calculator:`<svg
  class="lucide lucide-calculator"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <rect width="16" height="20" x="4" y="2" rx="2" />
  <line x1="8" x2="16" y1="6" y2="6" />
  <line x1="16" x2="16" y1="14" y2="18" />
  <path d="M16 10h.01" />
  <path d="M12 10h.01" />
  <path d="M8 10h.01" />
  <path d="M12 14h.01" />
  <path d="M8 14h.01" />
  <path d="M12 18h.01" />
  <path d="M8 18h.01" />
</svg>
`,bell:`<svg
  class="lucide lucide-bell"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M10.268 21a2 2 0 0 0 3.464 0" />
  <path d="M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326" />
</svg>
`,"file-text":`<svg
  class="lucide lucide-file-text"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" />
  <path d="M14 2v4a2 2 0 0 0 2 2h4" />
  <path d="M10 9H8" />
  <path d="M16 13H8" />
  <path d="M16 17H8" />
</svg>
`,printer:`<svg
  class="lucide lucide-printer"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" />
  <path d="M6 9V3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v6" />
  <rect x="6" y="14" width="12" height="8" rx="1" />
</svg>
`,"user-round":`<svg
  class="lucide lucide-user-round"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <circle cx="12" cy="8" r="5" />
  <path d="M20 21a8 8 0 0 0-16 0" />
</svg>
`,receipt:`<svg
  class="lucide lucide-receipt"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1Z" />
  <path d="M16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8" />
  <path d="M12 17.5v-11" />
</svg>
`,banknote:`<svg
  class="lucide lucide-banknote"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <rect width="20" height="12" x="2" y="6" rx="2" />
  <circle cx="12" cy="12" r="2" />
  <path d="M6 12h.01M18 12h.01" />
</svg>
`,"list-checks":`<svg
  class="lucide lucide-list-checks"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="m3 17 2 2 4-4" />
  <path d="m3 7 2 2 4-4" />
  <path d="M13 6h8" />
  <path d="M13 12h8" />
  <path d="M13 18h8" />
</svg>
`,"layout-grid":`<svg
  class="lucide lucide-layout-grid"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <rect width="7" height="7" x="3" y="3" rx="1" />
  <rect width="7" height="7" x="14" y="3" rx="1" />
  <rect width="7" height="7" x="14" y="14" rx="1" />
  <rect width="7" height="7" x="3" y="14" rx="1" />
</svg>
`,"clipboard-list":`<svg
  class="lucide lucide-clipboard-list"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <rect width="8" height="4" x="8" y="2" rx="1" ry="1" />
  <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" />
  <path d="M12 11h4" />
  <path d="M12 16h4" />
  <path d="M8 11h.01" />
  <path d="M8 16h.01" />
</svg>
`,school:`<svg
  class="lucide lucide-school"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M14 22v-4a2 2 0 1 0-4 0v4" />
  <path d="m18 10 3.447 1.724a1 1 0 0 1 .553.894V20a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-7.382a1 1 0 0 1 .553-.894L6 10" />
  <path d="M18 5v17" />
  <path d="m4 6 7.106-3.553a2 2 0 0 1 1.788 0L20 6" />
  <path d="M6 5v17" />
  <circle cx="12" cy="9" r="2" />
</svg>
`,"library-big":`<svg
  class="lucide lucide-library-big"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <rect width="8" height="18" x="3" y="3" rx="1" />
  <path d="M7 3v18" />
  <path d="M20.4 18.9c.2.5-.1 1.1-.6 1.3l-1.9.7c-.5.2-1.1-.1-1.3-.6L11.1 5.1c-.2-.5.1-1.1.6-1.3l1.9-.7c.5-.2 1.1.1 1.3.6Z" />
</svg>
`,trophy:`<svg
  class="lucide lucide-trophy"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6" />
  <path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18" />
  <path d="M4 22h16" />
  <path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22" />
  <path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22" />
  <path d="M18 2H6v7a6 6 0 0 0 12 0V2Z" />
</svg>
`,"chart-no-axes-combined":`<svg
  class="lucide lucide-chart-no-axes-combined"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M12 16v5" />
  <path d="M16 14v7" />
  <path d="M20 10v11" />
  <path d="m22 3-8.646 8.646a.5.5 0 0 1-.708 0L9.354 8.354a.5.5 0 0 0-.707 0L2 15" />
  <path d="M4 18v3" />
  <path d="M8 14v7" />
</svg>
`,"contact-round":`<svg
  class="lucide lucide-contact-round"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M16 2v2" />
  <path d="M17.915 22a6 6 0 0 0-12 0" />
  <path d="M8 2v2" />
  <circle cx="12" cy="12" r="4" />
  <rect x="3" y="4" width="18" height="18" rx="2" />
</svg>
`,"notebook-pen":`<svg
  class="lucide lucide-notebook-pen"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M13.4 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-7.4" />
  <path d="M2 6h4" />
  <path d="M2 10h4" />
  <path d="M2 14h4" />
  <path d="M2 18h4" />
  <path d="M21.378 5.626a1 1 0 1 0-3.004-3.004l-5.01 5.012a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506z" />
</svg>
`,"shield-check":`<svg
  class="lucide lucide-shield-check"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
  <path d="m9 12 2 2 4-4" />
</svg>
`,database:`<svg
  class="lucide lucide-database"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <ellipse cx="12" cy="5" rx="9" ry="3" />
  <path d="M3 5V19A9 3 0 0 0 21 19V5" />
  <path d="M3 12A9 3 0 0 0 21 12" />
</svg>
`,zap:`<svg
  class="lucide lucide-zap"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z" />
</svg>
`,"map-pin":`<svg
  class="lucide lucide-map-pin"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" />
  <circle cx="12" cy="10" r="3" />
</svg>
`,pencil:`<svg
  class="lucide lucide-pencil"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z" />
  <path d="m15 5 4 4" />
</svg>
`,"message-circle":`<svg
  class="lucide lucide-message-circle"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z" />
</svg>
`,lock:`<svg
  class="lucide lucide-lock"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <rect width="18" height="11" x="3" y="11" rx="2" ry="2" />
  <path d="M7 11V7a5 5 0 0 1 10 0v4" />
</svg>
`,package:`<svg
  class="lucide lucide-package"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z" />
  <path d="M12 22V12" />
  <path d="m3.3 7 7.703 4.734a2 2 0 0 0 1.994 0L20.7 7" />
  <path d="m7.5 4.27 9 5.15" />
</svg>
`,check:`<svg
  class="lucide lucide-check"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M20 6 9 17l-5-5" />
</svg>
`,x:`<svg
  class="lucide lucide-x"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M18 6 6 18" />
  <path d="m6 6 12 12" />
</svg>
`,"circle-play":`<svg
  class="lucide lucide-circle-play"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <circle cx="12" cy="12" r="10" />
  <polygon points="10 8 16 12 10 16 10 8" />
</svg>
`,download:`<svg
  class="lucide lucide-download"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
  <polyline points="7 10 12 15 17 10" />
  <line x1="12" x2="12" y1="15" y2="3" />
</svg>
`,upload:`<svg
  class="lucide lucide-upload"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
  <polyline points="17 8 12 3 7 8" />
  <line x1="12" x2="12" y1="3" y2="15" />
</svg>
`,"calendar-clock":`<svg
  class="lucide lucide-calendar-clock"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M21 7.5V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h3.5" />
  <path d="M16 2v4" />
  <path d="M8 2v4" />
  <path d="M3 10h5" />
  <path d="M17.5 17.5 16 16.3V14" />
  <circle cx="16" cy="16" r="6" />
</svg>
`,"id-card":`<svg
  class="lucide lucide-id-card"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M16 10h2" />
  <path d="M16 14h2" />
  <path d="M6.17 15a3 3 0 0 1 5.66 0" />
  <circle cx="9" cy="11" r="2" />
  <rect x="2" y="5" width="20" height="14" rx="2" />
</svg>
`,"scan-line":`<svg
  class="lucide lucide-scan-line"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M3 7V5a2 2 0 0 1 2-2h2" />
  <path d="M17 3h2a2 2 0 0 1 2 2v2" />
  <path d="M21 17v2a2 2 0 0 1-2 2h-2" />
  <path d="M7 21H5a2 2 0 0 1-2-2v-2" />
  <path d="M7 12h10" />
</svg>
`,"refresh-cw":`<svg
  class="lucide lucide-refresh-cw"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8" />
  <path d="M21 3v5h-5" />
  <path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16" />
  <path d="M8 16H3v5" />
</svg>
`,"share-2":`<svg
  class="lucide lucide-share-2"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <circle cx="18" cy="5" r="3" />
  <circle cx="6" cy="12" r="3" />
  <circle cx="18" cy="19" r="3" />
  <line x1="8.59" x2="15.42" y1="13.51" y2="17.49" />
  <line x1="15.41" x2="8.59" y1="6.51" y2="10.49" />
</svg>
`,"rotate-ccw":`<svg
  class="lucide lucide-rotate-ccw"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
  <path d="M3 3v5h5" />
</svg>
`,"arrow-down-left":`<svg
  class="lucide lucide-arrow-down-left"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M17 7 7 17" />
  <path d="M17 17H7V7" />
</svg>
`,"arrow-up-right":`<svg
  class="lucide lucide-arrow-up-right"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M7 7h10v10" />
  <path d="M7 17 17 7" />
</svg>
`,mic:`<svg
  class="lucide lucide-mic"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z" />
  <path d="M19 10v2a7 7 0 0 1-14 0v-2" />
  <line x1="12" x2="12" y1="19" y2="22" />
</svg>
`,star:`<svg
  class="lucide lucide-star"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" />
</svg>
`,timer:`<svg
  class="lucide lucide-timer"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <line x1="10" x2="14" y1="2" y2="2" />
  <line x1="12" x2="15" y1="14" y2="11" />
  <circle cx="12" cy="14" r="8" />
</svg>
`,phone:`<svg
  class="lucide lucide-phone"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
</svg>
`,"triangle-alert":`<svg
  class="lucide lucide-triangle-alert"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3" />
  <path d="M12 9v4" />
  <path d="M12 17h.01" />
</svg>
`,"ellipsis-vertical":`<svg
  class="lucide lucide-ellipsis-vertical"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <circle cx="12" cy="12" r="1" />
  <circle cx="12" cy="5" r="1" />
  <circle cx="12" cy="19" r="1" />
</svg>
`,"clipboard-paste":`<svg
  class="lucide lucide-clipboard-paste"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M15 2H9a1 1 0 0 0-1 1v2c0 .6.4 1 1 1h6c.6 0 1-.4 1-1V3c0-.6-.4-1-1-1Z" />
  <path d="M8 4H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2M16 4h2a2 2 0 0 1 2 2v2M11 14h10" />
  <path d="m17 10 4 4-4 4" />
</svg>
`,"calendar-plus":`<svg
  class="lucide lucide-calendar-plus"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M8 2v4" />
  <path d="M16 2v4" />
  <path d="M21 13V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h8" />
  <path d="M3 10h18" />
  <path d="M16 19h6" />
  <path d="M19 16v6" />
</svg>
`,"calendar-off":`<svg
  class="lucide lucide-calendar-off"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M4.2 4.2A2 2 0 0 0 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 1.82-1.18" />
  <path d="M21 15.5V6a2 2 0 0 0-2-2H9.5" />
  <path d="M16 2v4" />
  <path d="M3 10h7" />
  <path d="M21 10h-5.5" />
  <path d="m2 2 20 20" />
</svg>
`,"hand-coins":`<svg
  class="lucide lucide-hand-coins"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M11 15h2a2 2 0 1 0 0-4h-3c-.6 0-1.1.2-1.4.6L3 17" />
  <path d="m7 21 1.6-1.4c.3-.4.8-.6 1.4-.6h4c1.1 0 2.1-.4 2.8-1.2l4.6-4.4a2 2 0 0 0-2.75-2.91l-4.2 3.9" />
  <path d="m2 16 6 6" />
  <circle cx="16" cy="9" r="2.9" />
  <circle cx="6" cy="5" r="3" />
</svg>
`,"table-2":`<svg
  class="lucide lucide-table-2"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M9 3H5a2 2 0 0 0-2 2v4m6-6h10a2 2 0 0 1 2 2v4M9 3v18m0 0h10a2 2 0 0 0 2-2V9M9 21H5a2 2 0 0 1-2-2V9m0 0h18" />
</svg>
`,send:`<svg
  class="lucide lucide-send"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z" />
  <path d="m21.854 2.147-10.94 10.939" />
</svg>
`,"user-check":`<svg
  class="lucide lucide-user-check"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
  <circle cx="9" cy="7" r="4" />
  <polyline points="16 11 18 13 22 9" />
</svg>
`,"calendar-check":`<svg
  class="lucide lucide-calendar-check"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M8 2v4" />
  <path d="M16 2v4" />
  <rect width="18" height="18" x="3" y="4" rx="2" />
  <path d="M3 10h18" />
  <path d="m9 16 2 2 4-4" />
</svg>
`};document.title=Re.name;for(let[e,t]of Object.entries({primary:Re.primary,night:Re.night,accent:Re.accent,bg:Re.background}))document.documentElement.style.setProperty("--brand-"+e,t);var re=e=>document.querySelector(e),an=re("#app"),R=re("dialog"),G=window.Device,k=e=>String(e!=null?e:"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),nt=e=>$s[e]||"",X=e=>'<div class="empty">'+k(e)+"</div>",Ce=e=>'<span class="chip">'+k(e)+"</span>",$a=e=>JSON.parse(G?G.read(e):localStorage.getItem(e)||"[]");function Vn(e,t,n=!1){if(G)p(G.save(e,JSON.stringify(t),n),"لم يتم الحفظ • تحقق من مساحة الجهاز");else{let a=new Wt(n?[]:$a(e));t.forEach(r=>a.apply(r)),localStorage.setItem(e,JSON.stringify(a.rows()))}}var f,be="main",Ie=[],ze=!1,He=!1,sn=new Map,Zs=0,It=0,ci,Ws,Mn=Date.now(),Rn,B=(...e)=>{let t=f.all(...e);return["exam","unit","hw","question","pdf","booking","product","schoolgrade"].includes(e[0])?t.filter(n=>!n.archived):t},L=(...e)=>f.get(...e),E=()=>f.cfg,x=()=>f.day(),Qn=()=>En(E().tz),b=(e,t,n)=>mt(f.user,e,L("group",t),n),$=()=>f.user.role==="مالك",Le=()=>!!f.user.children,H=()=>B("group").filter(e=>b("read",e.id)&&!e.archived&&(!Le()||B("member","g",e.id).some(t=>b("read",e.id,t.s)))),Me=(e,t=x())=>f.members(e,t).map(n=>L("student",n.s)).filter(n=>n&&!n.trash&&b("read",e,n.id)).sort(ft),Ue=()=>{let e=new Set(H().flatMap(t=>B("member","g",t.id).map(n=>n.s)));return B("student").filter(t=>!t.trash&&b("read",null,t.id)&&($()||e.has(t.id))).sort(ft)},Pe=(e,t)=>(f.require("read",null,t),p($()||B("member","s",t).some(n=>b("read",n.g,t)),"خارج نطاق الحساب"),B(e,"s",t).filter(n=>f.inScope(n))),F=e=>L("group",e)?Ke(L("group",e)):"عام",ne=e=>{var t;return((t=L("student",e))==null?void 0:t.name)||"عام"},Ia=0,_s=new Map;function xn(e,t){let n=[be,Ia,x(),f.user.id,ze].join("|"),a=_s.get(e);if((a==null?void 0:a.stamp)===n)return a.value;let r=t();return _s.set(e,{stamp:n,value:r}),r}var Un=new Intl.Collator("ar",{numeric:!0,sensitivity:"base"}),ft=(e,t)=>Un.compare(e.name,t.name)||Un.compare(e.code||"",t.code||""),Qe=e=>+e.slice(8,10)+"/"+ +e.slice(5,7);function _(e){if(!e)return"";let t=Math.round((Date.parse(e)-Date.parse(x()))/864e5),n=te()?["Yesterday","Today","Tomorrow"]:["امبارح","اليوم","بكرة"];if(Math.abs(t)<2)return n[t+1];let a=Dn()[tn(e)];return t>0&&t<7?a:a+" "+Qe(e)+(e.slice(0,4)===x().slice(0,4)?"":"/"+e.slice(0,4))}var Yn=e=>Es(e,E().currency),Xe=e=>(e/10**_t(E().currency)).toFixed(_t(E().currency)),di=()=>E().currency==="EGP"?"ج.م":E().currency,q=e=>ze?"••••":Xe(e||0).replace(/\.0+$/,"")+" "+di(),br={طالب:["طالب واحد","طالبين","طلاب","student"],حصة:["حصة واحدة","حصتين","حصص","lesson"],مجموعة:["مجموعة واحدة","مجموعتين","مجموعات","group"],دقيقة:["دقيقة","دقيقتين","دقايق","minute"],درجة:["درجة واحدة","درجتين","درجات","mark"],سؤال:["سؤال واحد","سؤالين","أسئلة","question"],حركة:["حركة واحدة","حركتين","حركات","record"]};function K(e,t){let[n,a,r,s]=br[t],i=e%100;return te()?e+" "+s+(e===1?"":"s"):e===1?n:e===2?a:e+" "+(i>2&&i<11?r:t)}var At=e=>(sn.set(++Zs,e),Zs);function C(e,t,n="",a="soft"){return'<button type="button" class="'+a+'" data-a="'+At(t)+'">'+nt(n)+k(e)+"</button>"}var Be=(e,t,n="plus")=>C(e,t,n,"primary full"),ye=(e,t,n)=>'<button type="button" class="icon" aria-label="'+k(t)+'" data-a="'+At(n)+'">'+nt(e)+"</button>",Y=(e,t,n,a="book-open",r="",s="")=>'<button type="button" class="tile" data-a="'+At(n)+'">'+(a[0]==="<"?a:'<span class="ic '+s+'">'+nt(a)+"</span>")+'<span class="grow"><strong>'+k(e)+"</strong><small>"+k(t)+"</small></span>"+r+nt("chevron-left")+"</button>",lt=new Set;function ui(){document.querySelectorAll("#pickBar [data-a]").forEach(e=>sn.delete(+e.dataset.a))}var pn,Jt,en=0;function Bt(e){return'data-kind="'+k(e.t)+'" data-record="'+k(e.id)+'"'}function xe(e,...t){return Y(...t).replace("<button ",()=>"<button "+Bt(e)+" ")}function ea(e){return He||R.open||!an.contains(e)?null:e.closest("[data-record]")||e.closest("main .tile")}function Xt(){var e;clearTimeout(pn),Jt=null;for(let t of lt)t.classList.remove("picked");lt.clear(),ui(),(e=re("#pickBar"))==null||e.remove(),document.body.classList.remove("picking")}function hi(e){let t=[...lt][0];if(t&&t.dataset.kind!==e.dataset.kind)return he("حدّد عناصر من نفس النوع");lt.has(e)?(lt.delete(e),e.classList.remove("picked")):(lt.add(e),e.classList.add("picked")),pi()}document.addEventListener("pointerdown",e=>{clearTimeout(pn),en=0;let t=ea(e.target);!t||e.button!==0||!e.isPrimary||(Jt=[e.clientX,e.clientY],pn=setTimeout(()=>{!t.isConnected||He||R.open||(en=1/0,hi(t))},510))});document.addEventListener("pointermove",e=>{Jt&&Math.hypot(e.clientX-Jt[0],e.clientY-Jt[1])>10&&clearTimeout(pn)});for(let e of["pointerup","pointercancel","scroll"])document.addEventListener(e,()=>{clearTimeout(pn),Jt=null,en===1/0&&(en=Date.now()+650)},!0);document.addEventListener("contextmenu",e=>{ea(e.target)&&e.preventDefault()});document.addEventListener("click",e=>{let t=ea(e.target);!t||!lt.size&&Date.now()>en||(e.preventDefault(),e.stopImmediatePropagation(),Date.now()>en&&hi(t))},!0);function pi(){var c;if(!lt.size)return Xt();let e=[...lt],t=e[0],n=t.dataset.kind,a=[...new Set(e.map(h=>L(n,h.dataset.record)).filter(Boolean))],r=e.length===1,s=a[0],i=re("#pickBar")||document.createElement("aside");i.id="pickBar",i.setAttribute("aria-label","إجراءات التحديد"),document.body.classList.add("picking"),ui();let o=[];function l(h,m,w="soft"){o.push(C(h,()=>(Xt(),m()),"",w))}let d=t.matches("[data-a]")?t:t.querySelector(".tile,[data-a]"),u=$()&&((c=Ie[Ie.length-1])==null?void 0:c.page)===cr&&a.length;u?l("استرجاع",()=>Wa(a),"primary"):r&&n==="student"?l("الملف",()=>M(qe,s.id)):r&&d&&n!=="schoolgrade"&&l("فتح",()=>d.click()),$()&&a.length&&!u&&(n==="group"&&(r&&l("تعديل",()=>et(s)),l("نقل لسنة أو ترم",()=>ei(a,!1)),l("نسخ بدون طلاب",()=>ei(a,!0))),n==="schoolgrade"&&r&&l("تعديل الاسم",()=>T("تعديل الصف",[["name","اسم الصف","text",s.name,!0]],h=>{p(!gn().some(m=>m!==s.name&&Q(m)===Q(h.name)),"الصف موجود"),f.commit("owner",[{...s,name:h.name},...B("group").filter(m=>Fe(m)===s.name).map(m=>({...m,grade:h.name}))],"تعديل الصف")})),n==="student"&&(r&&l("تعديل",()=>kt(null,s)),l("تصدير كشف",()=>bt("طلاب محددون",[Kn,...a.map(h=>[h.name,h.phone||"",h.grade||"",h.code])]))),n==="lesson"&&r&&!s.started&&!s.closed&&l("تعديل الموعد",()=>ln(s.g,s,s.date)),Object.hasOwnProperty.call($n,n)&&l("حذف",()=>kr(a),"warn")),n==="user"&&$()&&l("إيقاف الوصول",()=>J("إيقاف الوصول","سيتم إيقاف الحسابات المحددة وإلغاء الدعوات المعلقة.",()=>f.commit("owner",a.map(h=>({...h,disabled:!0,expires:0})),"إيقاف حسابات"))),n==="receipt"&&$()&&l("تصدير",()=>bt("إيصالات محددة",[["رقم الإيصال","الطريقة","المبلغ"],...a.map(h=>[h.number,h.method,q(U(h.items,"cash"))])])),n==="entry"&&$()&&l("تصدير",()=>bt("عمليات محددة",[["التاريخ","البيان","القيمة"],...a.map(h=>[h.date,h.label,q(h.cash||h.fee||h.paid)])])),b("export")&&l("مشاركة العناوين",()=>Yt(e.map(h=>{var m;return((m=h.querySelector("strong,h3"))==null?void 0:m.textContent)||h.innerText.split(`
`)[0]}).join(`
`))),i.innerHTML=oe("تم تحديد "+e.length,ee(C("تحديد الكل",()=>{n==="student"&&(je!=null&&je.showAll)&&je.showAll();for(let h of an.querySelectorAll("main [data-record],main .tile")){let m=ea(h);m&&m.dataset.kind===n&&m.getClientRects().length&&(lt.add(m),m.classList.add("picked"))}pi()},"","link"),C("إلغاء",Xt,"","link")))+ee(...o),i.isConnected||document.body.append(i)}var $n={booking:"حجز",product:"مذكرة",schoolgrade:"صف",group:"مجموعة",lesson:"حصة",question:"سؤال",hw:"واجب",exam:"امتحان",pdf:"ملف",unit:"درس",student:"طالب"},Za=e=>e.t==="lesson"?F(e.g)+" • "+e.date+" "+e.time:e.t==="group"?Ke(e):e.name;function kr(e){f.require("owner");let t=e[0].t,n={student:"سيتم إيقاف عضويات الطالب في كل المجموعات من الغد، مع حفظ الحساب والحضور. يمكن استرجاع الملف وعضوياته من السلة.",group:"ستختفي المجموعات وتتوقف مواعيدها المقبلة. ستبقى ملفات الطلاب والحسابات والسجلات محفوظة.",lesson:"سيتم إلغاء المواعيد غير المبدوءة فقط.",exam:"لن يتم حذف امتحان معتمد أو له نتائج."};J("نقل إلى السلة",e.length+" • "+e.slice(0,4).map(Za).join("، ")+(e.length>4?"…":"")+" — "+(n[t]||"يمكنك الاسترجاع من الأرشيف والسلة."),()=>{f.require("owner");let a=[];function r(s,i){p(!s.started&&!s.closed&&!B("attendance","l",s.id).length,"لا يمكن حذف حصة بدأت أو لها حضور"),p(!B("pass").some(o=>o.booked===s.id),"ألغِ حجز التعويض المرتبط بالحصة أولًا"),a.push({...s,cancel:!0,pausedBy:i,archived:x()})}for(let s of e){let i=L(s.t,s.id);if(p(i&&!i.archived&&!i.trash,"تغيّرت القائمة، أعد التحديد"),t==="student")a.push(...mi(i));else if(t==="lesson")r(i,"single");else{if(t==="booking"&&p(!i.deposit&&!i.s&&!["مؤقت","مؤكد"].includes(i.status),"سوّ الوديعة وأغلق الحجز أولًا"),t==="product"&&p(!In(f,i.id)&&!B("order").some(o=>o.product===i.id&&!o.returned),"لا يمكن حذف صنف له مخزون أو طلبات"),t==="schoolgrade"&&p(!H().some(o=>Fe(o)===i.name),"انقل مجموعات الصف أولًا"),t==="group"){p(!B("booking","g",i.id).some(o=>o.status==="مؤقت"&&(o.deposit||o.until>=x())),"راجع الحجوزات المؤقتة للمجموعة أولًا");for(let o of B("lesson","g",i.id).filter(l=>!l.closed&&!l.cancel))p(!o.started,"أنه الحصة الجارية أولًا"),o.date>=x()&&r(o,"group")}t==="exam"&&p(!i.published&&!B("result").some(o=>o.exam===i.id),"لا يمكن حذف امتحان معتمد أو له نتائج"),a.push({...i,archived:x()})}}f.commit("owner",a,"نقل إلى السلة • "+$n[t]),he("تم النقل إلى الأرشيف والسلة")},"تأكيد الحذف")}function mi(e){let t=V(x(),1),n=B("member","s",e.id).filter(a=>!a.end||a.end>t);return[{...e,trash:x(),previousMemberships:n.map(a=>({id:a.id,start:a.start,g:a.g,end:a.end||null}))},...n.map(a=>({...a,end:a.start>t?a.start:t}))]}function Wa(e){f.require("owner");let t=e.some(n=>{var a;return(a=n.previousMemberships)==null?void 0:a.length});T("استرجاع",[t&&["members","استرجاع عضويات المجموعات السابقة","check",!0]],n=>{var r;f.require("owner");let a=[];for(let s of e){let i=L(s.t,s.id);if(p(i&&(i.archived||i.trash),"تغيّرت القائمة، أعد التحديد"),i.t==="student"){if(n.members)for(let l of i.previousMemberships||[]){let d=L("member",l.id),u=V(i.trash,1);p(d&&d.s===i.id&&d.g===l.g&&d.start===l.start&&d.end===(d.start>u?d.start:u),"تغيرت العضوية، استرجع الملف فقط"),p(!((r=L("group",d.g))!=null&&r.archived),"استرجع المجموعة أولًا أو استرجع الملف فقط"),a.push({...d,end:l.end})}let o={...i,trash:null};delete o.previousMemberships,a.push(o);continue}if(i.t==="group"||i.t==="lesson"){let o=i.t==="group"?B("lesson","g",i.id).filter(l=>l.pausedBy==="group"):[i];i.t==="lesson"&&p(!L("group",i.g).archived,"استرجع المجموعة أولًا");for(let l of o){let d={...l,pausedBy:null,archived:null,cancel:!1};f.schedule(d,a.filter(u=>u.t==="lesson")),a.push(d)}}i.t==="schoolgrade"&&p(![...B("schoolgrade"),...a].some(o=>o.t==="schoolgrade"&&Q(o.name)===Q(i.name)),"يوجد صف بهذا الاسم"),i.t!=="lesson"&&a.push({...i,archived:null})}f.commit("owner",a,"استرجاع من السلة")},"استرجاع","<p>"+k(e.length+" • "+e.slice(0,4).map(Za).join("، "))+"</p>")}function vr(){return Object.keys($n).flatMap(e=>f.all(e)).filter(e=>e.archived&&e.pausedBy!=="group").map(e=>xe(e,Za(e),$n[e.t]+" • "+e.archived,()=>Wa([e]),"rotate-ccw")).join("")}var oe=(e,t="")=>'<div class="bar"><h3>'+k(e)+"</h3>"+t+"</div>",_a=(...e)=>'<div class="grid">'+e.join("")+"</div>",ee=(...e)=>'<div class="wrap">'+e.join("")+"</div>",ta=e=>'<div class="tools">'+e.filter(Boolean).map(([t,n,a])=>C(n,a,t,"tool")).join("")+"</div>",dt=(e,t,n)=>'<button data-a="'+At(n)+'"><small>'+k(e)+"</small><b>"+k(t)+"</b></button>",ue=(e,t)=>'<div style="overflow:auto"><table><thead><tr>'+e.map(n=>"<th>"+k(n)+"</th>").join("")+"</tr></thead><tbody>"+t.map(n=>"<tr>"+n.map(a=>"<td>"+k(a)+"</td>").join("")+"</tr>").join("")+"</tbody></table></div>",Gt=(e,t,n)=>'<div class="tabs">'+e.map((a,r)=>C(a,()=>n(r),"",r===t?"active":"")).join("")+"</div>",ce=(...e)=>{let t=e.flat().filter(Boolean).join("");return t?'<div class="menuList">'+t+"</div>":""},Cr=e=>'<span class="count">'+k(e)+"</span>",Z=e=>e?'<p class="hint">'+k(e)+"</p>":"",Sn=e=>{let t=e.filter(Boolean);return t.length?'<div class="quick">'+t.map(([n,a,r])=>C(a,r,n,"")).join("")+"</div>":""},M=(e,...t)=>{var n;Ie.push({page:e,args:t,y:scrollY,query:(n=re("#q"))==null?void 0:n.value,limit:je==null?void 0:je.limit}),rn()},we=(e,...t)=>{Ie.pop(),M(e,...t)},Vt=(e=0)=>{Ie=[],It=e,rn()};function jn(){if(!R.open&&lt.size){Xt();return}if(R.open){R.close();return}if(!He)if(Ie.length){let e=Ie.pop();rn(e.y,e.query,e.limit)}else It?Vt():be==="demo"?zt("main"):G==null||G.exit()}window.backApp=jn;var Ka=e=>e.replace(/(\d{4}-\d\d-\d\d)(?:(?: •)? (\d\d:\d\d))?/g,(t,n,a)=>_(n)+(a?" الساعة "+de(a):""));function he(e){clearTimeout(Ws),re("#toast").textContent=Ka(e),Ws=setTimeout(()=>re("#toast").textContent="",3500)}function mn(e){let t=re("dialog .error");R.open&&t?(t.textContent=Ka(e.message),t.scrollIntoView({block:"center"})):he(e.message)}document.addEventListener("click",async e=>{var n;let t=e.target.closest("[data-a]");if(t)try{await((n=sn.get(+t.dataset.a))==null?void 0:n(t))}catch(a){mn(a)}});var Ln=(e,t)=>e.map(n=>{let[a,r]=Array.isArray(n)?n:[n,n];return'<option value="'+k(a)+'" '+(String(t)===String(a)?"selected":"")+">"+k(r)+"</option>"}).join(""),pe=e=>e.map(t=>[t.id,(t.t==="group"?Ke(t):t.name)+(t.code?" • "+t.code:"")]),Bn=(e,t=Ue(),n="الطالب")=>["s",n,e||t.length===1?pe(t):[["","اختر الطالب"],...pe(t)],e,!0],ke=e=>R.querySelector("[name="+e+"]");function Mr(e){if(e.options.length<13||e.name==="s"&&e.value)return;let t=document.createElement("input"),n=document.createElement("div");t.type="search",t.className="pickSearch",t.placeholder=W("اكتب جزء من الاسم أو الكود","Type part of the name or code"),t.setAttribute("aria-label",t.placeholder),n.className="pickList",e.before(t,n),t.oninput=()=>{let a=Q(t.value).split(" ").filter(Boolean);n.innerHTML=a.length?[...e.options].filter(r=>r.value&&a.every(s=>Q(r.text).includes(s))).slice(0,6).map(r=>'<button type="button" data-pick="'+k(r.value)+'">'+k(r.text)+"</button>").join("")||"<small>لا توجد نتائج</small>":""},t.onkeydown=a=>{if(a.key!=="Enter")return;a.preventDefault();let r=n.querySelectorAll("[data-pick]");r.length===1&&r[0].click()},n.onclick=a=>{let r=a.target.closest("[data-pick]");r&&(e.value=r.dataset.pick,t.value=n.textContent="",e.dispatchEvent(new Event("change",{bubbles:!0})))}}var Ja=(e,t,n,a)=>'<select class="chooser" aria-label="'+k(e)+'" data-change="'+At(a)+'">'+Ln(t,n)+"</select>";document.addEventListener("change",e=>{var n,a;let t=(n=e.target.dataset)==null?void 0:n.change;if(t)try{(a=sn.get(+t))==null||a(e.target.value)}catch(r){mn(r)}});var fn=e=>Xe(e).replace(/\.0+$/,""),ut=e=>new Intl.DateTimeFormat(te()?"en-GB":"ar-EG-u-nu-latn",{month:"long",year:e.slice(0,4)===x().slice(0,4)?void 0:"numeric",timeZone:"UTC"}).format(new Date(e+"-15T12:00:00Z")),Ks=(e,t)=>{let n=+e.slice(0,4)*12+ +e.slice(5,7)-1+t;return String(Math.floor(n/12)).padStart(4,"0")+"-"+String(n%12+1).padStart(2,"0")},na=(e,t)=>'<div class="stepper">'+ye("chevron-right","الشهر السابق",()=>t(Ks(e,-1)))+C(ut(e),()=>T("اختيار الشهر",[["m","الشهر","month",e,!0]],n=>t(n.m),"عرض"),"calendar-days","link")+ye("chevron-left","الشهر التالي",()=>t(Ks(e,1)))+"</div>";function un([e,t,n="text",a="",r=!1]){let s=' name="'+e+'" '+(r?"required":"");if(n==="html")return t;if(n==="check")return'<label class="field check"><input type="checkbox" '+s+(a?" checked":"")+">"+k(t)+"</label>";let i=Array.isArray(n)?"<select "+s+">"+Ln(n,a)+"</select>":n==="area"?"<textarea "+s+">"+k(a)+"</textarea>":"<input "+s+' type="'+(["cash","int"].includes(n)?"text":n)+'" '+(n==="cash"?'inputmode="decimal" dir="ltr"':n==="int"?'inputmode="numeric" dir="ltr"':n==="tel"?'dir="ltr"':"")+' value="'+k(a)+'">';return'<label class="field">'+k(t)+i+"</label>"}function T(e,t,n,a="حفظ",r=""){let s=t.filter(Boolean),i=s.findIndex(c=>c[2]==="more"),o=i<0?s:s.slice(0,i),l=i<0?[]:s.slice(i+1);R.open&&R.close(),R.innerHTML='<div class="bar"><h2>'+k(e)+"</h2>"+ye("x","إغلاق",()=>R.close())+"</div>"+r+"<form>"+o.map(un).join("")+(l.length?'<details class="more"><summary>'+k(s[i][1])+"</summary>"+l.map(un).join("")+"</details>":"")+'<p class="error" role="alert"></p><button class="primary full">'+k(a)+"</button></form>";let d=R.querySelector("form");d.querySelectorAll("input[type=file][name=photo],input[type=file][name=logo]").forEach(c=>{c.accept="image/jpeg,image/png,image/webp",c.onchange=async()=>{var m;(m=c.parentNode.querySelector("img"))==null||m.remove();let h=c.files[0];if(h)try{let w=await ba(h);if(c.files[0]!==h)return;let j=document.createElement("img");j.className="previewPic",j.src=w,c.after(j)}catch(w){c.value="",mn(w)}}});let u=d.querySelector("input[name=grade]");if(u){let c=document.createElement("datalist");c.id="grades",c.innerHTML=Ln(gn().filter(h=>h!=="بدون صف")),u.setAttribute("list","grades"),d.appendChild(c)}for(let c of d.querySelectorAll("select"))["s","g","dest"].includes(c.name)&&Mr(c);d.addEventListener("invalid",c=>{let h=c.target.closest("details");h&&(h.open=!0)},!0),d.onsubmit=async c=>{c.preventDefault();let h=d.querySelector("button.primary");h.disabled=!0;try{let m={};for(let[j,g,v]of s){if(v==="html"||v==="more")continue;let S=d.elements.namedItem(j),y=S.value.trim();v==="int"&&y&&p(/^\d+$/.test(se(y))&&Number.isSafeInteger(+se(y)),"راجع "+g),m[j]=v==="check"?S.checked:v==="file"?S.files[0]:v==="int"?+se(y):v==="cash"?Yn(y):v==="tel"?se(y):y}let w=await n(m);d.isConnected&&w!==!1&&(R.close(),me())}catch(m){mn(m)}finally{h.disabled=!1}},R.showModal(),R.scrollTop=0}var J=(e,t,n,a="تأكيد")=>T(e,[],n,a,"<p>"+k(t)+"</p>");function Ye(e,t,n){R.open&&R.close(),R.innerHTML='<div class="bar"><h2>'+k(e)+"</h2>"+ye("x","إغلاق",()=>R.close())+"</div>"+Z(t)+'<div class="sheetActions">'+n.filter(Boolean).map(([a,r,s,i])=>C(a,()=>(R.close(),r()),s,i||"toolAction")).join("")+"</div>",R.showModal(),R.scrollTop=0}function me(){var e;R.open&&R.close(),rn(scrollY,(e=re("#q"))==null?void 0:e.value,je==null?void 0:je.limit)}var xr=matchMedia("(prefers-color-scheme:dark)"),fi="";function Xa(){let e=fi||E().mode;return e==="dark"||e!=="light"&&xr.matches}function Sr(){let e=Xa()?"light":"dark";$()?f.commit("owner",[{...E(),mode:e}],"تغيير المظهر"):fi=e,me()}function rn(e=0,t,n){Xt(),clearInterval(ci),sn.clear(),R.open&&R.close(),R.textContent="";let a=Xa();if(document.documentElement.classList.toggle("dark",a),As(E(),a),He){re("#toast").textContent="",je=null,wt=null,Do();return}if(!E().name){jr();return}if(b("finance"))try{f.postDue()}catch(u){he(u.message)}let r=["اليوم","المجموعات","الطلاب","الحسابات","المزيد"],s=["house","users","graduation-cap","wallet","menu"],i=Ie.slice(-1)[0],o;try{o=i?i.page(...i.args):[zr,Nr,_n,Fa,Ko][It]()}catch(u){o=X(u.message)}let l=r[It];i&&o.slice(0,4)==="<h2>"&&(l=o.slice(4,o.indexOf("</h2>")),o=o.slice(o.indexOf("</h2>")+5));let d=r.map((u,c)=>c===3&&!b("finance")&&!b("pay")?"":C(u,()=>Vt(c),s[c],It===c?"active":"")).join("");an.innerHTML='<header><div class="row">'+(!i&&It===0?Zn(!0):(i?ye("arrow-right","رجوع",jn):Zn())+'<strong role="heading" aria-level="1">'+l+"</strong>")+(be==="demo"?'<span class="chip">تجربة</span>':"")+'</div><div class="row">'+(b("pay")?ye(ze?"eye-off":"eye","إخفاء المبالغ",()=>{ze=!ze,me()}):"")+ye("search","بحث شامل",()=>M(_n))+(!i&&It===0&&$()?ye("settings","الإعدادات",()=>M(Yi)):"")+"</div></header><main>"+o+"</main><nav>"+d+"</nav>",re("#schoolYear")&&(re("#schoolYear").onchange=u=>{Ne=u.target.value,Ne==="none"&&(at=""),me()}),re("#toolSearch")&&(re("#toolSearch").oninput=u=>{let c=Q(u.target.value.trim()),h=0;for(let w of document.querySelectorAll(".toolGroup")){let j=Q(w.querySelector("h3").textContent).includes(c),g=!1;for(let v of w.querySelectorAll("button"))v.hidden=!j&&!Q(v.textContent).includes(c),v.hidden||(g=!0);w.hidden=!g,g&&h++}let m=0;for(let w of document.querySelectorAll("#quickSettings [data-hint]"))w.hidden=!Q(w.textContent+" "+w.dataset.hint).includes(c),w.hidden||m++;re("#quickSettings").hidden=!c||!m,re("#noTools").hidden=!!(h+m)||!c}),Rr(t,n),window.scrollTo(0,e)}function Oa(e=!1){var n,a;if(be!=="main"||!G)return;let t=E().notify&&E().visits!==!1?B("lesson").filter(r=>r.address&&!r.closed&&!r.cancel&&!r.started&&r.date>=x()).map(({date:r,time:s,tz:i,travel:o})=>({date:r,time:s,tz:i,travel:o||0})):[];if(E().alerts)for(let r of[...B("lesson"),...B("exam")])!((n=L("group",r.g))!=null&&n.archived)&&!r.closed&&!r.cancel&&!r.started&&r.time&&r.date>=x()&&t.push({date:r.date,time:r.time,tz:r.tz||E().tz,travel:(a=E().lead)!=null?a:60});G.visits(JSON.stringify(t),!!e)}function zt(e="main"){nn={},Ne=at="",wt=null,je=null,Mn=Date.now(),be=e,Ia++;let t=$a(e);if(!t){an.textContent="تعذر فتح البيانات المشفرة. لم يتم استبدالها.";return}f=new Wt(t,n=>{Vn(e,n),Ia++,n.some(a=>["lesson","exam","group"].includes(a.t))&&queueMicrotask(()=>Oa())}),Oa(),He=!!E().pin,ze=!1,Vt()}function Qa(e){f.commit("owner",[{...E(),name:e,t:"settings",id:"config"}],"تأسيس الدفتر")}function Zn(e=!1){let t=te(),n=e?t?"248 108":"1480 560":"1024 1024",a=e?t?"translate(7 21) scale(.06445)":"translate(1052 80) scale(.390625)":"",s=e?`<path fill="currentColor" transform="${t?"translate(-493 -275) scale(.95)":"scale(6.62 6.62) translate(-546 -203.35)"}" d="${t?Re.en:Re.ar}"/>`:"";return`<svg class="daftarino${e?" logo wordmark":""}" role="img" aria-label="${t?"Daftarino":Re.name}" viewBox="0 0 ${n}">
    ${s}<g transform="${a}"><path class="cover" d="${Re.symbol}"/>
    <path fill="${Re.accent}" d="${Re.rings}"/>
    <path class="tick" fill="none" stroke-width="${Re.stroke}" stroke-linecap="round" stroke-linejoin="round" d="${Re.mark}"/></g></svg>`}function jr(){an.innerHTML='<div class="welcome"><h1>'+Zn(!0)+'</h1><p class="muted">'+(te()?"Everything a teacher needs, in one pocket.<br>Your data stays on your device.":"كل شغل المدرّس في جيبه.<br>بياناتك محفوظة على جهازك")+"</p>"+Be("ابدأ على الجهاز",()=>T("أهلًا بك",[["name","اسم المدرّس","text","",!0]],e=>{Qa(e.name),et()},"أنشئ أول مجموعة"),"arrow-right")+C("استعادة نسخة",()=>Vi(),"upload","soft full")+(G?C("تسجيل الدخول بجوجل",()=>G.googleLogin(!1),"user-round","soft full"):"")+C("جرّب ببيانات تدريبية",gi,"circle-play","link full")+ee(C("سياسة الخصوصية",Ls,"shield-check","link"),C("عن المطوّر",Bs,"user-round","link"))+"</div>"}function gi(){if(zt("demo"),!E().name){Qa("أ. مريم");let e=P(),t={t:"group",id:e,name:"تالتة إعدادي • السبت والثلاثاء",subject:"الرياضيات",grade:"الثالث الإعدادي",branch:"السنتر",room:"١",teacher:"مريم",duration:90,capacity:24,plan:"باقة",price:35e3,count:8,bill:[1,2]};f.commit("owner",[t],"مجموعة"),["نور أحمد علي","عمر أحمد علي","يوسف محمود","ملك خالد","هنا محمد","مالك كريم"].forEach((n,a)=>{let r=f.student(n,e,{phone:a<2?"01000000001":"0100000000"+a});f.subscribe(r,e,x(),V(x(),30)),a<3&&f.payment([{s:r,g:e,value:35e3}],"نقد")}),f.commit("owner",[f.lesson(e,x(),Qn(),{topic:"نظرية فيثاغورس"})],"موعد")}Vt()}var Dn=()=>te()?["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"]:["الأحد","الاثنين","الثلاثاء","الأربعاء","الخميس","الجمعة","السبت"],tn=e=>new Date(e+"T12:00:00Z").getUTCDay();function de(e){if(!e)return"";let t=+e.slice(0,2);return(t%12||12)+e.slice(2)+" "+(te()?t<12?"AM":"PM":t<12?"ص":"م")}function wi(e,t=[],n=x()){let a=[6,0,1,2,3,4,5],r=Dn(),s=new Map(t.map(S=>[S.i,S.time])),i=[["weekly",'<div class="weekly"><strong>المواعيد الأسبوعية</strong><small>اختار أيام الحصة وبعدها الساعة.</small><div class="days">'+a.map(S=>'<button type="button" aria-pressed="'+s.has(S)+'" data-weekday="'+S+'">'+r[S]+"</button>").join("")+'</div><div class="weekConfig" hidden><div class="weekRows"></div>'+un(["repeat","كمّل نفس المواعيد كل أسبوع تلقائيًا","check",!0])+'<div class="twin">'+un(["first","بداية الجدول","date",n])+"<div data-weeks hidden>"+un(["weeks","عدد الأسابيع","int",4])+'</div></div><strong class="weekTotal" aria-live="polite"></strong></div></div>',"html"]],o,l,d=null,u=S=>{var y;return(y=l.elements.namedItem(S))==null?void 0:y.value.trim()},c=()=>l.elements.namedItem("repeat").checked;function h(){var A,ae,I;let S=u("first"),y=c()?4:+se(u("weeks")),D={teacher:u("teacher")||(e==null?void 0:e.teacher)||E().name,branch:(A=u("branch"))!=null?A:e==null?void 0:e.branch,room:(ae=u("room"))!=null?ae:e==null?void 0:e.room,duration:(e==null?void 0:e.duration)||+se(u("duration")),travel:(e==null?void 0:e.travel)||+se(u("travel")||0)};if(!S||!Number.isInteger(y)||y<1||y>104||!D.duration)return;let O=B("lesson").filter(z=>!z.cancel);for(let z of B("exam"))if(!((I=L("group",z.g))!=null&&I.archived)&&z.date&&z.time&&!z.cancel){let ie=L("group",z.g);ie&&O.push({...z,teacher:ie.teacher||E().name,branch:ie.branch,room:ie.room,duration:z.duration||ie.duration,travel:ie.travel})}let N=[];for(let[z,ie]of s){let De=(z-tn(S)+7)%7,le=Array.from({length:y},(ge,Te)=>V(S,De+Te*7)),Je=[];for(let ge of O){let Te=(Date.parse(ge.date)-Date.parse(le[0]))/864e5,st=ge.branch===D.branch?0:Math.max(ge.travel||0,D.travel),gt=(e==null?void 0:e.id)===ge.g||Q(D.teacher)===Q(ge.teacher||E().name),Tt=D.room&&D.room===ge.room&&D.branch===ge.branch;if(!gt&&!e&&!Tt)continue;let Ct=Te*1440+it(ge.time);for(let pt=Math.max(0,Math.floor((Ct-D.duration-st)/10080));pt<y&&pt*10080<Ct+ge.duration+st;pt++){let $t=Ct-pt*10080;if($t>=1440+D.duration+st)continue;let Oe=e&&!gt&&f.members(e.id,le[pt]).some(Et=>f.members(ge.g,ge.date).some(Mt=>Mt.s===Et.s));(gt||Tt||Oe)&&Je.push({from:$t-D.duration-st,to:$t+ge.duration+st,x:ge})}}let fe=ge=>{var st;let Te=it(ge);return(st=Je.find(gt=>Te>gt.from&&Te<gt.to))==null?void 0:st.x};N.push({i:z,time:ie,dates:le,blocked:fe})}return{meta:D,calendar:N}}function m(){let S=h(),y=0,D="",O=!!S;o.querySelector("[data-weeks]").hidden=c();for(let[N,A]of s){let ae=o.querySelector('[data-row="'+N+'"]'),I=S==null?void 0:S.calendar.find(le=>le.i===N),z=A&&(I==null?void 0:I.blocked(A)),ie=ae.querySelector("small"),De=ae.querySelector("input");De.value!==A&&(De.value=A),ie.classList.toggle("busyTime",!!z),ie.textContent=I?z?"محجوز • "+_(z.date)+" • "+de(z.time):A?de(A)+" • أول حصة "+_(I.dates[0])+" "+Qe(I.dates[0]):"حدّد وقت الحصة":"راجع البداية والمدة والأسابيع",(!A||z)&&(O=!1),I&&(y+=I.dates.length,D=[D,I.dates[I.dates.length-1]].sort()[1]),ae.querySelector(".slots").hidden=!!A&&!z&&d!==N,ae.querySelector("[data-times]").hidden=!A||!!z;for(let le of ae.querySelectorAll("[data-slot]"))le.disabled=!I||!!I.blocked(le.dataset.slot),le.setAttribute("aria-pressed",String(le.dataset.slot===A))}o.querySelector(".weekTotal").textContent=O&&y?K(y,"حصة")+" • حتى "+Qe(D)+(c()?" • والجدول بيكمّل لوحده كل أسبوع":""):""}function w(S,y){s.set(S,y);for(let[D,O]of s)O||s.set(D,y);d=null,m()}function j(){o.querySelector(".weekConfig").hidden=!s.size,o.querySelector(".weekRows").innerHTML=a.filter(S=>s.has(S)).map(S=>'<div class="weekRow" data-row="'+S+'"><label>'+r[S]+'<input type="time" dir="ltr" value="'+s.get(S)+'"></label><small></small><button type="button" class="link" data-times>غيّر من الأوقات الفاضية</button><div class="slots">'+Array.from({length:48},(y,D)=>{let O=(D+16)%48,N=String(Math.floor(O/2)).padStart(2,"0")+(O%2?":30":":00");return'<button type="button" data-slot="'+N+'">'+de(N)+"</button>"}).join("")+"</div></div>").join(""),m()}function g(){o=R.querySelector(".weekly"),l=o.closest("form"),o.onclick=S=>{let y=S.target.closest("button");if(y)if(y.hasAttribute("data-weekday")){let D=+y.dataset.weekday;s.has(D)?s.delete(D):s.set(D,[...s.values()].find(Boolean)||""),y.setAttribute("aria-pressed",String(s.has(D))),j()}else if(y.hasAttribute("data-times")){let D=+y.closest("[data-row]").dataset.row;d=d===D?null:D,m()}else y.dataset.slot&&w(+y.closest("[data-row]").dataset.row,y.dataset.slot)},o.onchange=S=>{let y=S.target.closest("[data-row]");y&&S.target.value&&w(+y.dataset.row,S.target.value)},l.addEventListener("input",S=>{let y=S.target.closest("[data-row]");y&&s.set(+y.dataset.row,S.target.value),(y||["teacher","duration","first","weeks","repeat","travel","branch","room"].includes(S.target.name))&&m()}),s.size&&j()}function v(S){if(!s.size)return[];f.require("teach",e==null?void 0:e.id);let y=h(),D=c();p(y,"راجع تاريخ البداية والمدة وعدد الأسابيع من ١ إلى ١٠٤");let O=[];for(let{i:N,time:A,dates:ae,blocked:I}of y.calendar){p(A,"اختر توقيت "+r[N]);let z=I(A);p(!z,"الموعد محجوز • "+r[N]+" "+((z==null?void 0:z.date)||""));let ie=P();for(let De of ae)O.push(f.schedule({...y.meta,t:"lesson",id:P(),g:S.id,date:De,time:A,series:ie,repeat:D,slot:{date:De,time:A},tz:E().tz,terms:{...S}},O))}return O}return{fields:i,attach:g,build:v}}function aa(e){let t=B("lesson","g",e.id).filter(s=>s.series&&!s.cancel),n=t.reduce((s,i)=>i.date>s?i.date:s,""),a=rs().includes(e),r=wi(e,a?as(e.id):[],a&&n>=x()?V(n,1):x());T(a?"كمّل المواعيد الأسبوعية":"إضافة مواعيد أسبوعية",r.fields,()=>{let s=r.build(e);p(s.length,"اختر يومًا واحدًا على الأقل"),f.commit("teach",s,"إضافة مواعيد أسبوعية"),he("اتحط في الجدول "+K(s.length,"حصة"))},"إضافة للجدول",Z([e.name,K(e.duration,"دقيقة"),"المواعيد الحالية هتفضل زي ما هي"].join(" • "))),r.attach()}var Ne="",at="",hn={first:"الترم الأول",second:"الترم الثاني",both:"العام كامل"},es=()=>String(+x().slice(0,4)-(+x().slice(5,7)<8?1:0)),ts=e=>e?e+"/"+(+e+1):"غير مصنّفة",yi=e=>e.academicYear?ts(e.academicYear)+" • "+hn[e.semester||"both"]:"غير مصنّفة",Ke=e=>{var n;if(!e.academicYear)return e.name;let t=xn("periods",()=>{let a=new Map;for(let r of B("group"))r.archived||a.set(r.name,(a.get(r.name)||new Set).add((r.academicYear||"")+(r.semester||"")));return a});return e.name+(e.archived||((n=t.get(e.name))==null?void 0:n.size)>1?" • "+yi(e):"")};function ns(){let e=+es();return[...new Set([...H().map(t=>t.academicYear),...E().schoolYears||[],Ne,...[-2,-1,0,1,2].map(t=>String(e+t))])].filter(t=>/^\d{4}$/.test(t)).sort().reverse().map(t=>[t,ts(t)])}function bi(e={},t=!1){let n=e.id?e.academicYear||"":Ne&&Ne!=="none"?Ne:es();return[["academicYear","السنة الدراسية",[...t?[]:[["","غير مصنّفة"]],...ns()],n,t],["semester","الفصل الدراسي",[["both",hn.both],["first",hn.first],["second",hn.second]],e.semester||!e.id&&at||"both",!0]]}function sa(e){return(!Ne||(e.academicYear||"none")===Ne)&&(!at||e.semester===at||e.semester==="both")}var za=()=>Ne||at||new Set(H().map(e=>(e.academicYear||"")+(e.semester||"both"))).size>1,ki=()=>T("سنة دراسية جديدة",[["startYear","سنة البداية مثل 2026","int",+es()+1,!0]],e=>{p(e.startYear>=1900&&e.startYear<=2199,"أدخل سنة البداية من ١٩٠٠ إلى ٢١٩٩");let t=String(e.startYear);(E().schoolYears||[]).includes(t)||f.commit("owner",[{...E(),schoolYears:[...E().schoolYears||[],t]}],"إضافة سنة دراسية"),Ne=t,at=""},"فتح السنة");function Lr(){return'<div class="period"><div class="row"><select id="schoolYear" aria-label="السنة الدراسية">'+Ln([["","كل السنوات"],...ns(),["none","غير مصنّفة"]],Ne)+"</select>"+($()?C("سنة جديدة",ki,"plus","link"):"")+"</div>"+(Ne==="none"?"":Gt(["الكل","الترم الأول","الترم الثاني"],["","first","second"].indexOf(at),e=>{at=["","first","second"][e],me()}))+"</div>"}var Js=e=>(e+1)%7;function as(e){let t=B("lesson","g",e).filter(i=>i.series&&!i.cancel),n=x(),a=V(n,13),r=t.filter(i=>i.date>=n&&i.date<=a);!r.length&&t.length&&(a=t.reduce((i,o)=>o.date>i?o.date:i,""),r=t.filter(i=>i.date>V(a,-7)));let s=new Map;for(let i of r){let{date:o,time:l}=i.slot||i;s.set(tn(o)+l,{i:tn(o),time:l})}return[...s.values()].sort((i,o)=>Js(i.i)-Js(o.i)||i.time.localeCompare(o.time))}function ia(e){let t=as(e),n=Dn();return t.length?new Set(t.map(a=>a.time)).size===1?t.map(a=>n[a.i]).join(W(" و"," & "))+" "+de(t[0].time):t.map(a=>n[a.i]+" "+de(a.time)).join("، "):""}var Xs=["ابتدا","عداد","ثانو","جامع"],Br=[/اول/,/ثان|تان/,/ثالث|تالت/,/رابع/,/خامس/,/سادس/];function Qs(e){if(e==="بدون صف")return 999;let t=Q(e).replace(/[أإآ]/g,"ا"),n=Xs.findIndex(s=>t.includes(s)),a=n<0?t:t.split(Xs[n])[0],r=Br.findIndex(s=>s.test(a));return(n<0?50:n*10)+(r<0?9:r)}function ei(e,t){f.require("owner"),T(t?"نسخ مجموعات فارغة":"تصنيف المجموعات",bi({},!0),n=>{let a=e.map(i=>({...i,...n,id:t?P():i.id})),r=new Set(e.map(i=>i.id)),s=H().filter(i=>t||!r.has(i.id));for(let i of a)p(![...s,...a].some(o=>o.id!==i.id&&Q(o.name)===Q(i.name)&&o.academicYear===i.academicYear&&o.semester===i.semester&&Fe(o)===Fe(i)&&o.subject===i.subject&&o.branch===i.branch),"توجد مجموعة مطابقة في نفس السنة والترم");f.commit("owner",a,t?"نسخ إعدادات المجموعات":"تصنيف المجموعات"),Ne=n.academicYear,at=n.semester==="both"?"":n.semester,Vt(1)},t?"إنشاء نسخ فارغة":"نقل مع السجلات","<p>"+K(e.length,"مجموعة")+" • "+(t?"هننسخ الاسم والتسعير والإعدادات فقط، بدون طلاب أو حصص أو مدفوعات.":"ستتغير السنة والترم مع الاحتفاظ بالطلاب وكل السجلات.")+"</p>")}function et(e={}){var s;let t=!e.id&&b("teach")?wi():null,n=["شهري","بالحصة","باقة",...Ba.filter(i=>!["شهري","بالحصة","باقة"].includes(i))];T(e.id?"تعديل المجموعة":"مجموعة جديدة",[["name","اسم المجموعة","text",e.name,!0],["grade","المرحلة والصف","text",e.grade],["plan","التسعير",n,e.plan||"شهري"],["planHint",'<small id="planHint"></small>',"html"],["price","السعر","cash",e.price?Xe(e.price):"",!e.id],["count","عدد حصص الباقة","int",e.count||8,!0],["duration","مدة الحصة بالدقائق","int",e.duration||60,!0],...(t==null?void 0:t.fields)||[],["more","إعدادات إضافية","more"],["subject","المادة","text",(s=e.subject)!=null?s:E().specialty],...bi(e),["capacity","أقصى عدد للطلاب • ١ للدرس الخاص","int",e.capacity||30,!0],["branch","الفرع","text",e.branch||f.user.branch||"الرئيسي"],["room","القاعة","text",e.room],["teacher","المدرس","text",e.teacher||E().name],["travel","مدة الانتقال بالدقائق","int",e.travel||0],["retainOnCancel","لو حصة بدأت واتلغت تفضل محسوبة على الطالب • ما عدا التعويض","check",e.retainOnCancel],["prorate","أول شهر يتحسب بالأيام لو الطالب بدأ متأخر","check",e.prorate],["",Z("الحصة تتحسب على مين؟"),"html"],...We.slice(1).map((i,o)=>["b"+o,i,"check",(e.bill||[1,2]).includes(o+1)])],i=>{p(i.capacity&&i.duration&&i.count,"راجع السعة والمدة والعدد");let o=e.id||P();p(i.capacity>=f.members(o).length,"السعة أقل من المسجلين");let l={...e,...i,t:"group",id:o,bill:[1,2,3,4].filter(u=>i["b"+(u-1)])};l.academicYear?p(!H().some(u=>u.id!==o&&u.academicYear===l.academicYear&&u.semester===l.semester&&Q(u.name)===Q(l.name)&&Fe(u)===Fe(l)&&u.subject===l.subject&&u.branch===l.branch),"توجد مجموعة مطابقة في نفس السنة والترم"):(p(l.semester==="both","اختر سنة دراسية لتحديد الترم"),l.semester="");let d=(t==null?void 0:t.build(l))||[];f.commit("roster",[l,...d],"حفظ مجموعة"),sa(l)||(Ne=l.academicYear||"none",at=l.semester==="both"?"":l.semester),e.id||M(on,o)}),t==null||t.attach();let a=i=>R.querySelector("[name="+i+"]"),r=()=>{let i=a("plan").value,o={شهري:["الشهر","month"],باقة:["الباقة كلها","package"],بالحصة:["الحصة","lesson"],بالساعة:["الساعة","hour"]}[i]||["الاشتراك","plan"];a("count").closest("label").hidden=i!=="باقة",a("price").closest("label").firstChild.data=W("سعر ","Price per ")+W(o[0],o[1])+" • "+di(),re("#planHint").textContent={شهري:"مبلغ ثابت كل شهر مهما كان عدد الحصص.",بالحصة:"كل حضور بيتسجل على الطالب بتمن الحصة.",باقة:"الطالب بيدفع عدد حصص، وكل حضور بيخصم حصة لحد ما تخلص.",بالساعة:"التمن بيتحسب من مدة الحصة.",عائلي:"اشتراك واحد بيتقسم على الإخوة."}[i]||"اشتراك له بداية ونهاية بتحددهم للطالب."};a("plan").onchange=r,r()}var Ve=()=>{let e=new Set(H().map(t=>t.id));return B("lesson").filter(t=>e.has(t.g)&&!t.cancel&&(!Le()||Me(t.g,t.date).length)).sort((t,n)=>(t.date+t.time).localeCompare(n.date+n.time))},ra=(e,t="")=>xe(e,t==="group"?_(e.date):F(e.g),[t||e.date===x()?"":_(e.date),e.kind==="درس"?"":e.kind,e.topic,e.room&&"قاعة "+e.room,e.date===x()&&K(e.duration,"دقيقة")].filter(Boolean).join(" • "),()=>ji(e),ss(e.time),e.closed?Ce("انتهت"):e.started?'<span class="chip live">جارية</span>':""),ss=e=>'<span class="when">'+k(de(e))+"</span>";function Dr(){var t,n;let e=x();for(let a of B("sub"))if(!((t=L("group",a.g))!=null&&t.archived)&&!((n=L("student",a.s))!=null&&n.trash)&&a.auto&&a.end<e&&!L("log","family-"+a.familyId)&&!L("log","renew-"+a.id)&&(!a.freeze||a.freeze<e))try{f.renew(a.id,!0)}catch(r){he("راجع التجديد • "+r.message)}try{f.continueWeekly()}catch(a){he("راجع الجدول • "+a.message)}}function Ar(e){let t=e.date===x(),n=b("attend")&&!Le();return'<section class="hero"><div class="row">'+Ce(e.started?"الحصة الجارية":"الحصة القادمة")+"<small>"+k(_(e.date))+"</small></div><h1>"+k(F(e.g))+'</h1><div class="row">'+nt("clock-3")+k([de(e.time),K(e.duration,"دقيقة"),e.room&&"قاعة "+e.room,!Le()&&K(Me(e.g,e.date).length,"طالب")].filter(Boolean).join(" • "))+"</div>"+C(n&&e.started?"كمّل الحصة":n&&t?"ابدأ الحصة":"تفاصيل الحصة",()=>n&&t&&!e.started?is(e):ji(e),n&&(t||e.started)?"circle-play":"calendar-days")+"</section>"}function is(e){let t=()=>{f.commit("attend",[{...e,started:Date.now()}],"بدء حصة"),M(tt,e.id)};if(e.date===x())return t();J("بدء حصة "+_(e.date),F(e.g)+" • "+de(e.time)+" — الحضور هيتسجل بتاريخ "+Qe(e.date)+".",t,"ابدأ الحصة")}function qr(e){let t=_(e.date)+" "+W("الساعة","at")+" "+de(e.time);Ye(F(e.g),[t,K(e.duration,"دقيقة"),e.room&&"قاعة "+e.room,e.topic].filter(Boolean).join(" • "),[b("attend")&&e.date<=x()&&["ابدأ الحصة",()=>is(e),"circle-play","primary full"],b("teach")&&["تغيير الميعاد",()=>ln(e.g,e),"calendar-clock"],b("teach")&&["إلغاء الحصة",()=>ms(e),"calendar-off"],b("report")&&["رسالة لجروب الأهالي",()=>Ut(e.g,"تذكير بحصة "+F(e.g)+" "+Ge(e.date)+" الساعة "+de(e.time)+`.
`+E().name),"message-circle"],["صفحة المجموعة",()=>M(on,e.g),"users"]])}function Ut(e,t,n=""){f.require("report",e),T("رسالة لجروب الأهالي",[["text","نص الرسالة","area",t,!0]],a=>Yt(a.text),"اختار الجروب وابعت",Z(n||"هتفتح قايمة المشاركة علشان تختار الجروب بنفسك. مفيش رسالة بتتبعت لوحدها.")),ke("text").rows=6}function vi(){if(!b("attend")||Le())return[];let e=V(x(),-21);return Ve().filter(t=>t.date<x()&&!t.closed&&(t.started||t.date>=e))}function Tr(){f.require("attend");let e=vi(),t=e.filter(n=>!n.started&&b("teach",n.g));return"<h2>حصص محتاجة تسجيل</h2>"+Z("سجّل حضورها، أو عرّفنا إنها ماحصلتش، علشان الحساب والتقارير يفضلوا مظبوطين.")+e.map(n=>'<section class="groupcard">'+ra(n)+ee(C(n.started?"كمّل الحصة":"سجّل الحضور",()=>n.started?M(tt,n.id):is(n),"circle-play","primary"),!n.started&&b("teach",n.g)?C("ماحصلتش",()=>ms(n),"calendar-off"):"",!n.started&&b("teach",n.g)?C("اتنقلت",()=>ln(n.g,n),"calendar-clock"):"")+"</section>").join("")+(t.length>1?C("كلها ماحصلتش",()=>J("إلغاء الحصص اللي فاتت",K(t.length,"حصة")+" من غير حضور هتتلغي. مفيش أي خصم على الطلاب.",()=>Wn(t,"لم تُعقد"),"إلغاء الحصص"),"calendar-off","soft full"):"")+(e.length?"":X("كل الحصص اتسجلت"))}function Wn(e,t){let n=new Set(e.map(a=>a.id));f.commit("teach",[...e.map(a=>({...a,cancel:!0,cancelReason:t})),...B("pass").filter(a=>n.has(a.booked)).map(a=>({...a,booked:""}))],"إلغاء حصص • "+t)}function rs(){if(!b("teach")||Le())return[];let e=V(x(),7),t=V(x(),-21);return H().filter(n=>{if(!b("teach",n.id)||!Me(n.id).length)return!1;let a=B("lesson","g",n.id).filter(s=>s.series&&!s.cancel);if(a.length<2||a.some(s=>s.repeat&&s.date>=x()))return!1;let r=a.reduce((s,i)=>i.date>s?i.date:s,"");return r<=e&&r>=t})}var Ci=()=>b("teach")?B("lesson").filter(e=>e.clash&&e.cancel&&e.date>=x()&&b("teach",e.g)):[];function Er(){return"<h2>مواعيد متعارضة</h2>"+Z("مواعيد متكررة ماتحطتش في الجدول لأن فيه ميعاد تاني في نفس الوقت. غيّر وقتها أو سيبها ملغية.")+Ci().map(e=>"<section><strong>"+k(F(e.g))+"</strong><small>"+k(_(e.date)+" • "+de(e.time)+" • "+e.cancelReason)+"</small>"+ee(C("تغيير الميعاد",()=>ln(e.g,e),"calendar-clock","primary"),C("سيبها ملغية",()=>{f.commit("teach",[{...e,clash:!1}],"تأكيد إلغاء ميعاد"),me()}))+"</section>").join("")}function Pr(){var s;if(Le())return"";let e=[],t=(i,o,l,d,u)=>{i&&e.push(Y(l,d,u,o,Cr(i),"gold"))},n=vi();if(t(n.length,"calendar-clock","حصص محتاجة تسجيل","فاتت ومتقفلتش أو متسجلش حضورها",()=>M(Tr)),b("finance")){let i=qn();t(i.length,"hand-coins","عليهم فلوس","الإجمالي "+q(U(i,"total")),()=>M(ca)),t(Pi().length,"refresh-cw","اشتراكات محتاجة تجديد","خلصت أو قربت تخلص",()=>M(Si))}let a=rs();t(a.length,"calendar-days","مواعيد هتخلص",a.map(i=>i.name).join("، "),()=>a.length===1?aa(a[0]):M(Ir));let r=Ci();if(t(r.length,"triangle-alert","مواعيد متعارضة","ميعاد متكرر وقته محجوز",()=>M(Er)),t(er().length,"list-checks","طلاب محتاجين متابعة","غياب أو تأخير أو واجبات",()=>M(Qi)),b("finance")){let i=ps();t(i.length,"receipt","مصروفات شهرية","لسه متسجلتش الشهر ده",()=>M(Ii))}return $()&&be==="main"&&B("student").length&&(E().backupAttempt?V(E().backupAttempt,E().remind||7)<=x():((s=B("log")[0])==null?void 0:s.at.slice(0,10))<V(x(),-1))&&e.push(Y("خد نسخة أمان",E().backupAttempt?"آخر نسخة "+_(E().backupAttempt):"لسه مفيش نسخة محفوظة برّه التطبيق",Ga,"database","","gold")),e.length?oe("محتاج انتباهك")+ce(e):""}var Ir=()=>"<h2>مواعيد هتخلص</h2>"+Z("آخر حصص متسجلة للمجموعات دي قربت. كمّل المواعيد علشان الجدول والتنبيهات يفضلوا شغالين.")+ce(rs().map(e=>Y(Ke(e),ia(e.id),()=>aa(e),"calendar-plus")));function Or(){if(!$()||be!=="main"||E().guided)return"";let e=H()[0],t=[["ضيف أول مجموعة",!!B("group").length,()=>et()],["ضيف أسماء طلابك",!!B("student").length,()=>ua(e==null?void 0:e.id)],["حدد مواعيد الحصص",B("lesson").length>0,()=>aa(e)],["خد حضور أول حصة",!!B("attendance").length,()=>wn(e==null?void 0:e.id)]],n=t.findIndex(a=>!a[1]);return n<0?"":'<section class="steps"><div class="bar"><h3>خطوات البداية</h3>'+C("إخفاء",()=>{f.commit("owner",[{...E(),guided:!0}],"إخفاء خطوات البداية"),me()},"","link")+"</div>"+t.map(([a,r,s],i)=>r?'<div class="step done">'+nt("circle-check")+"<span>"+a+"</span></div>":i===n?C(a,s,"arrow-right","primary full"):'<div class="step"><i>'+(i+1)+"</i><span>"+a+"</span></div>").join("")+"</section>"}function zr(){$()&&Dr();let e=Ve(),t=e.filter(l=>l.date===x()),n=it(Qn()),a=t.find(l=>l.started&&!l.closed)||e.find(l=>!l.closed&&(l.date>x()||l.date===x()&&it(l.time)+l.duration>n)),r=Ya(x(),x(),""),s=[...t.map(l=>({time:l.time,html:ra(l)})),...r.map(l=>({time:l.time||"",html:pr(l)}))].sort((l,d)=>l.time.localeCompare(d.time)),i=Or(),o='<div class="hello"><h2>'+k(W("أهلًا، ","Welcome, ")+($()?E().name:f.user.name))+"</h2><small>"+k(new Intl.DateTimeFormat(te()?"en-GB":"ar-EG",{timeZone:E().tz,weekday:"long",day:"numeric",month:"long"}).format(new Date))+"</small></div>"+i;if(a?o+=Ar(a):i||(o+='<section class="hero"><small>جدولك</small><h1>لا توجد حصة قادمة</h1>'+(b("attend")?C(H().length?"ابدأ حصة":"أنشئ مجموعة",()=>H().length?wn():et(),"plus"):"")+"</section>"),Le()||(o+=Sn([b("attend")&&H().length&&["circle-play","حصة جديدة",()=>wn()],b("roster")&&["user-plus","طالب جديد",()=>kt()],b("pay")&&["wallet","تحصيل",()=>ht()],["calendar-days","الجدول",()=>M(yt)]])),o+=Pr(),s.length&&!(s.length===1&&t[0]===a)&&(o+=oe("جدول اليوم")+'<div class="menuList"><div class="todaySummary">'+[W("الحصص","Lessons")+" "+t.length,r.length&&W("الامتحانات","Exams")+" "+r.length,W("حصص انتهت","Completed")+" "+t.filter(l=>l.closed).length].filter(Boolean).join(" • ")+"</div>"+s.map(l=>l.html).join("")+"</div>"),b("finance")){let l=Dt({from:x(),to:x()}),d=l.filter(c=>c.cash>0&&!c.internal),u=l.filter(c=>c.expense);o+=_a(dt("تحصيل اليوم",q(U(d,"cash")),()=>M(ve,d,"تحصيل اليوم")),dt("مصروفات اليوم",q(U(u,"expense")),()=>M(ve,u,"مصروفات اليوم")))}return Le()&&(o+=Ue().map(Mi).join("")),be==="demo"&&$()&&(o+=C("الخروج من التجربة",()=>zt("main"),"arrow-right","soft full")),o}var Fe=e=>{var t;return((t=e.grade)==null?void 0:t.trim())||"بدون صف"};function gn(){return[...new Set([...$()?B("schoolgrade").map(e=>e.name):[],...H().map(Fe)])]}function Nr(){let e=H().filter(sa).sort(ft),t=new Map;for(let i of Ve())!i.closed&&i.date>=x()&&!t.has(i.g)&&t.set(i.g,i);let n=gn().filter(i=>!Ne&&!at||e.some(o=>Fe(o)===i)).sort((i,o)=>Qs(i)-Qs(o)||Un.compare(i,o)),a=()=>T("صف جديد",[["name","اسم الصف مثل أولى إعدادي","text","",!0]],i=>{p(!gn().some(o=>Q(o)===Q(i.name)),"الصف موجود"),f.commit("owner",[{t:"schoolgrade",id:P(),name:i.name}],"صف جديد"),et({grade:i.name})},"حفظ وإضافة مجموعة"),r=i=>{let o=$()&&B("schoolgrade").find(l=>l.name===i);return"<div "+(o?Bt(o):"")+">"+oe(i,b("roster")?ye("plus","مجموعة جديدة في "+i,()=>et({grade:i==="بدون صف"?"":i})):"")+"</div>"},s=i=>{let o=t.get(i.id),l=ia(i.id);return'<section class="groupcard" '+Bt(i)+">"+Y(Ke(i),[K(Me(i.id).length,"طالب"),b("finance")?i.plan+" "+q(i.price):""].filter(Boolean).join(" • "),()=>M(on,i.id),"users")+(l||o?'<small class="when2">'+nt("clock-3")+"<span>"+k(l||_(o.date)+" • "+de(o.time))+"</span></small>":"")+(b("attend")?ee(C("حصة جديدة",()=>wn(i.id),"circle-play","primary"),b("finance")?C("دفع الشهر",()=>M(Qt,i.id),"wallet"):""):"")+"</section>"};return(za()?Lr():"")+(b("roster")?Be("مجموعة جديدة",()=>et(),"plus"):"")+(e.length?"":X("لا توجد مجموعات هنا بعد"))+n.map(i=>(n.length>1||i!=="بدون صف"?r(i):"")+e.filter(o=>Fe(o)===i).map(s).join("")).join("")+ee(b("teach")&&e.length?C("لائحة الشرف",()=>M(Xn),"trophy"):"",$()?C("صف جديد",a,"plus"):"",$()&&H().length&&!za()?C("سنة جديدة",ki,"plus"):"")+(e.length&&$()?Z("اضغط مطوّلًا على أي مجموعة علشان تنقلها أو تنسخها أو تحذفها."):"")}function on(e){f.require("read",e);let t=L("group",e),n=Me(e);if(t.archived)return X("المجموعة في السلة");let a=Ve().filter(o=>o.g===e&&o.date>=x()&&!o.closed),r=Ve().filter(o=>o.g===e&&o.date===x()&&o.closed),s=x().slice(0,7),i=o=>{let l=B("attendance","s",o.id).filter(d=>{var u;return d.g===e&&d.state&&d.date.slice(0,7)===s&&!((u=L("lesson",d.l))!=null&&u.cancel)});return'<div class="person">'+xe(o,o.name,o.code+(l.length?" • حضر "+l.filter(d=>Ae(d.state)).length+" من "+l.length+" الشهر ده":""),()=>M(qe,o.id),"user-round")+dr(o,e)+"</div>"};return"<h2>"+k(Ke(t))+'</h2><div class="meta"><span>'+k([ia(e),t.grade,t.subject,Q(t.teacher)!==Q(E().name)&&t.teacher,t.branch!=="الرئيسي"&&t.branch,t.room&&"قاعة "+t.room,b("finance")?t.plan+" "+q(t.price):"",za()&&t.academicYear&&yi(t)].filter(Boolean).join(" • "))+"</span>"+(b("roster",e)?C("تعديل",()=>et(t),"pencil","link"):"")+"</div>"+(b("attend")?Be("ابدأ الحصة",()=>wn(e),"circle-play"):"")+Sn([b("finance")&&["wallet","دفع الشهر",()=>M(Qt,e)],b("roster")&&["user-plus","طالب جديد",()=>kt(e)],b("attend")&&!Le()&&["table-2","كشف الحضور",()=>M(fa,e)],b("teach")&&["calendar-days","مواعيد أسبوعية",()=>aa(t)],b("teach")&&["notebook-pen","واجب",()=>M(ma,e)],b("grade")&&["timer","امتحان",()=>M(_i,e)],b("report")&&["message-circle","رسائل",()=>xs(e)],b("report")&&["file-text","تقارير",()=>M(ir,e)]])+oe("الحصص",(b("teach")?C("موعد",()=>ln(e),"plus","link"):"")+C("التقويم",()=>M(yt,x(),"شهر",e),"","link"))+(ce([...r,...a.slice(0,2)].map(o=>ra(o,"group")))||'<section class="hint">مفيش مواعيد جاية. حدد المواعيد الأسبوعية علشان الجدول والتنبيهات يشتغلوا.</section>')+oe("الطلاب"+(n.length?" • "+n.length:""))+(n.length>6?Nt(n,i):Nt(n,i).replace('class="search"','class="search" hidden'))+(!n.length&&b("roster")?ee(C("لصق قايمة أسماء",()=>ua(e),"clipboard-paste"),C("استيراد من إكسل",()=>Hi(e),"upload")):"")}var Mi=e=>xe(e,e.name,e.code+" • "+(e.grade||"طالب"),()=>M(qe,e.id),"user-round"),je;function Nt(e,t=Mi,n=!1,a=""){return je={arr:e,fn:t,extra:n},'<label class="search">'+nt("search")+'<input id="q" type="search" aria-label="البحث" placeholder="الاسم أو الكود أو الهاتف"></label>'+a+'<div id="results"></div>'}function Rr(e,t){var l;let n=re("#q");if(!n){je=null;return}let{arr:a,fn:r,extra:s}=je,i=t||(((l=Ie.slice(-1)[0])==null?void 0:l.page)===tt?a.length:40);e&&(n.value=e),je.showAll=()=>{i<a.length&&(i=a.length,o())};function o(){Xt(),je.limit=i,re("#results").querySelectorAll("[data-a]").forEach(h=>sn.delete(+h.dataset.a));let u=f.search(n.value,a),c=s&&n.value?(Array.isArray(s)?s:H()).filter(h=>Q(Ke(h)+" "+h.subject).includes(Q(n.value))).map(h=>xe(h,Ke(h),h.subject,()=>M(on,h.id),"users")).join(""):"";re("#results").innerHTML=c+(u.slice(0,i).map(h=>r(h)).join("")||(c?"":X(a.length||n.value?"لا توجد نتائج":"لسه مفيش طلاب هنا")))+(u.length>i?C("عرض المزيد",()=>{i+=40,o()},"plus","soft full"):"")}n.oninput=o,n.onkeydown=d=>{if(d.key!=="Enter")return;let u=a.filter(h=>h.code===se(n.value.trim())||h.token===n.value.trim()||h.token.split("-").join("").slice(0,20)===n.value.trim()),c=Ie.slice(-1)[0];if((c==null?void 0:c.page)===tt&&u.length===1){let h=c.args[0],m=u[0];J("تأكيد الحضور",m.name+" • "+m.code,()=>Lt(h,m.id,1))}else(c==null?void 0:c.page)===tt&&u.length===0&&J("راجع الكود","لا يوجد كود مطابق هنا. راجع المجموعة أو احجز تعويضًا من ملف الطالب.",()=>M(_n),"بحث بالطلاب")},o()}var nn={year:"",term:"",group:""};function xi(e,t){return H().filter(n=>(!e||(n.academicYear||"none")===e)&&(!t||n.semester===t||n.semester==="both"))}function Fr(){let{year:e,term:t,group:n}=nn;T("تصفية الطلاب",[["year","السنة الدراسية",[["","كل السنوات"],...ns(),["none","غير مصنّفة"]],e],["term","الفصل الدراسي",[["","الترمان"],["first","الترم الأول"],["second","الترم الثاني"]],t],["group","المجموعة",[["","كل المجموعات"],...pe(H())],n]],o=>{nn=o},"عرض الطلاب");let a=R.querySelector("[name=year]"),r=R.querySelector("[name=term]"),s=R.querySelector("[name=group]");function i(){a.value==="none"&&(r.value=""),r.disabled=a.value==="none";let o=xi(a.value,r.value);s.innerHTML=Ln([["","كل المجموعات"],...o.map(l=>[l.id,[Fe(l),Ke(l)].join(" • ")])],s.value)}a.onchange=r.onchange=i,i()}function _n(){var c,h;let e=((c=Ie[Ie.length-1])==null?void 0:c.page)===_n,{year:t,term:n,group:a}=e?{}:nn,r=!!(t||n||a),s=xi(t,n).filter(m=>!a||m.id===a),i=new Map;for(let m of s)for(let w of B("member","g",m.id))!b("read",m.id,w.s)||w.start===w.end||(i.has(w.s)||i.set(w.s,new Set),i.get(w.s).add(Ke(m)));let o=Ue().filter(m=>!r||i.has(m.id)),l=m=>xe(m,m.name,[m.code,...i.get(m.id)||[]].join(" • "),()=>M(qe,m.id),"user-round");if(e)return"<h2>بحث</h2>"+Nt(o,l,!0);let d=a?F(a):[t==="none"?"غير مصنّفة":t?ts(t):"",hn[n]].filter(Boolean).join(" • "),u=a||(r?(h=s[0])==null?void 0:h.id:void 0);return Nt(o,l,r?s:!0,(b("roster")?Sn([["user-plus","إضافة طالب",()=>kt(u)],["clipboard-paste","لصق أسماء",()=>ua(u)],["upload","استيراد",()=>Hi(u)],b("export")&&["download","تصدير",()=>Lo(f.search(re("#q").value,o))]]):"")+oe("الطلاب • "+o.length,C("تصفية الطلاب",Fr,"users","link"))+(r?'<div class="undoBar"><span>'+k(d)+"</span>"+C("مسح التصفية",()=>{nn={},me()},"x","link")+"</div>":""))}function kt(e,t,n=!1){var r,s,i;if(!t&&!H().length)return et();let a=t||{};T(t?"بيانات الطالب":"طالب جديد",[["name","اسم الطالب","text",a.name,!0],!t&&["g","المجموعة",pe(H()),e||((r=H().find(sa))==null?void 0:r.id),!0],["phone","هاتف ولي الأمر","tel",a.phone],["studentPhone","هاتف الطالب","tel",a.studentPhone],!t&&["again","احفظ وضيف طالب تاني بعده","check",n],["more",t?"بيانات أكتر":"صورة وبيانات إضافية","more"],["photo","صورة الطالب من الملفات • اختياري","file"],a.photo&&["clearPortrait","إزالة الصورة من الملف والكارنيه","check"],t&&["grade","الصف","text",a.grade],["school","المدرسة","text",a.school],["address","العنوان","text",a.address],["family","رمز الأسرة • نفس الرمز للإخوة","text",a.family],["note","ملاحظات داخلية","area",a.note],["mainReports","ولي الأمر يستلم النتايج والتقارير","check",(s=a.mainReports)!=null?s:!0],["mainFinance","ولي الأمر يستلم الحساب والإيصالات","check",(i=a.mainFinance)!=null?i:!0]],async o=>{o.photo?o.photo=await ba(o.photo):o.photo=o.clearPortrait?null:a.photo,delete o.clearPortrait;let{again:l,g:d,...u}=o;if(t)return f.commit("roster",[{...t,...u}],"تعديل طالب")&&void 0;let c=f.student(u.name,d,{...u,grade:L("group",d).grade});return l?(me(),kt(d,null,!0),he("اتضاف "+u.name.trim()),!1):M(qe,c)},t?"حفظ":"إضافة")}function qe(e,t=0){let n=L("student",e),a=Pe("member",e).filter(c=>{var h;return c.start!==c.end&&!((h=L("group",c.g))!=null&&h.archived)}),r=a.filter(c=>$e(c,x())),s=b("finance"),i=!Le(),o=i&&b("roster"),l=["نظرة عامة","الحضور","الواجبات","الامتحانات","الأداء"];s&&l.push("الحساب"),i&&(Pe("order",e).length&&l.push("المذكرات"),Pe("pass",e).length&&l.push("التعويضات"),l.push("الملاحظات"),$()&&l.push("التغييرات"));let d=l[t],u="";return t||(u=Hr(n,a,r)),d==="الحضور"&&(u=Gr(e)),d==="الحساب"&&(u=Vr(n,r)),d==="الملاحظات"&&(u=Be("ملاحظة",()=>fs(e),"pencil")+(n.note?"<section><small>ملاحظات داخلية</small>"+k(n.note)+"</section>":"")+Pe("note",e).slice().reverse().map(c=>"<section><small>"+k(_(c.date))+"</small>"+k(c.text)+(c.file?'<audio controls style="max-width:100%" src="data:'+k(c.file.type)+";base64,"+k(c.file.data)+'"></audio>':"")+"</section>").join("")),d==="التغييرات"&&(u=ue(["الحدث","التاريخ"],B("log").filter(c=>c.refs.some(h=>h.includes(e))).reverse().map(c=>[c.label,c.at.slice(0,10)]))),d==="التعويضات"&&(u=ko(e)),d==="المذكرات"&&(u=ue(["الصنف","الحالة"],Pe("order",e).map(c=>[L("product",c.product).name,c.status]))),["الواجبات","الامتحانات","الأداء"].includes(d)&&(u=Xi(e,d)),d==="الأداء"&&(u+=tl(e)),"<h2>"+k(n.name)+'</h2><section class="pupil"><div class="row">'+(n.photo?'<img alt="صورة الطالب" class="portrait" src="'+k(n.photo)+'">':'<span class="ic">'+nt("user-round")+"</span>")+'<div class="grow"><strong>'+k([n.grade,n.school].filter(Boolean).join(" • ")||n.name)+"</strong><small>"+k("كود "+n.code)+"</small></div>"+(o?C("تعديل",()=>kt(null,n),"pencil","link"):"")+"</div></section>"+Gt(l,t,c=>we(qe,e,c))+u}function Hr(e,t,n){let a=e.id,r=b("finance"),s=!Le(),i=s&&b("roster"),o=x().slice(0,7),l=Pe("attendance",a).filter(g=>{var v;return g.state&&g.date.slice(0,7)===o&&!((v=L("lesson",g.l))!=null&&v.cancel)}),d=r?Se(a):0,u=r?f.balance(a):null,c=s&&b("roster")?yn(e):[],h=r?Pe("sub",a).slice().sort((g,v)=>v.start.localeCompare(g.start)):[],m=h.filter(g=>g.end>=x()&&!g.transferredTo),w=h.filter(g=>!m.includes(g)),j=i?[e.phone&&!(e.parents||[]).some(g=>g.phone===e.phone)&&["ولي الأمر",e.phone,()=>kt(null,e)],...(e.parents||[]).map((g,v)=>[g.name+(g.relation?" • "+g.relation:""),g.phone,()=>si(e,v)]),e.studentPhone&&["الطالب",e.studentPhone,()=>kt(null,e)]].filter(Boolean):[];return(s?Sn([vs(e)&&["phone","اتصال",()=>Cs(e)],b("report")&&["message-circle","رسالة",()=>$o(e)],b("pay")&&["wallet","تحصيل",()=>{var g;return ht(a,(g=n[0])==null?void 0:g.g)}],b("report")&&["file-text","تقرير",()=>sr(a)]]):"")+(r?'<section class="owed"><div class="row"><span class="grow">'+(d?"المستحق عليه":"مفيش عليه فلوس")+"</span>"+(d?"<b>"+k(q(d))+"</b>":"")+"</div>"+(d?"<small>"+k(la(f.owed(a)).join(" • "))+"</small>":"")+(u.debt<0?"<small>له رصيد زيادة "+k(q(-u.debt))+"</small>":"")+(u.wallet>0?"<small>في المحفظة "+k(q(u.wallet))+"</small>":"")+"</section>":"")+(l.length?'<section><div class="row"><span class="grow">حضور الشهر ده</span><b>'+k(l.filter(g=>Ae(g.state)).length+" من "+l.length)+"</b></div>"+vn(100*l.filter(g=>Ae(g.state)).length/l.length)+"</section>":"")+oe("المجموعات")+(ce(t.slice().sort((g,v)=>v.start.localeCompare(g.start)).map(g=>Y(F(g.g),g.end?(g.end>x()?"لحد ":"انتهت ")+_(g.end):g.start>x()?"هيبدأ "+_(g.start):ia(g.g)||"من "+_(g.start),()=>M(on,g.g),"users")))||X("مش في أي مجموعة"))+(m.length?oe("الاشتراك")+ce(m.map(ti)):"")+(j.length||i?oe("التواصل",i?C("ولي أمر",()=>si(e),"plus","link"):"")+j.map(([g,v,S])=>'<div class="person">'+Y(g,v,S,"user-round")+ye("phone","اتصال "+g,()=>Jn(v))+ye("message-circle","واتساب "+g,()=>ks(v,"السلام عليكم، بخصوص "+e.name+`
`+E().name))+"</div>").join("")+(j.length?"":X("ضيف رقم ولي الأمر علشان تقدر تتواصل معاه")):"")+(c.length?oe("إخوة أو نفس الرقم")+ce(c.map(g=>Y(g.name,[g.code,g.grade].filter(Boolean).join(" • "),()=>M(qe,g.id),"users",i&&!(e.family&&g.family===e.family)?Ce("مش مربوطين"):"")))+(i&&c.some(g=>!(e.family&&g.family===e.family))?C("اربطهم كأسرة واحدة",()=>Ur(e,c),"users","soft full"):""):"")+(s?oe("إجراءات تانية")+ta([r&&["calendar-plus","اشتراك",()=>os(a,n)],r&&["banknote","السعر والخصم",()=>go(e)],r&&["receipt","رسوم",()=>gs(a)],b("finance")&&E().stock!==!1&&["package","مذكرة",()=>ws(a)],i&&["refresh-cw","نقل أو إيقاف",()=>fo(e,n)],i&&["id-card","كارنيه",()=>rr([e])],b("attend")&&["pencil","ملاحظة",()=>fs(a)],$()&&["database","أرشفة",()=>Jo(e)]]):"")+(w.length?'<details class="more"><summary>اشتراكات سابقة • '+w.length+"</summary>"+ce(w.map(ti))+"</details>":"")}function Gr(e){let t=Pe("attendance",e).filter(i=>{var o;return i.state&&!((o=L("lesson",i.l))!=null&&o.cancel)}).sort((i,o)=>o.date.localeCompare(i.date));if(!t.length)return X("لسه مفيش حضور متسجل");let n=i=>t.filter(o=>o.state===i).length,a=t.every(i=>i.g===t[0].g),r=t.map(i=>{var o;return[!a&&F(i.g),(o=L("lesson",i.l))==null?void 0:o.topic].filter(Boolean).join(" • ")}),s=r.some(Boolean);return'<div class="counts">'+[1,2,3,4].filter(i=>n(i)||i===1||i===3).map(i=>'<div class="st'+i+'"><b>'+n(i)+"</b><small>"+We[i]+"</small></div>").join("")+"</div>"+ue(["التاريخ",s&&"الحصة","الحالة"].filter(Boolean),t.map((i,o)=>[Ge(i.date),...s?[r[o]]:[],We[i.state]+(i.state===2&&i.late?" • "+K(i.late,"دقيقة"):"")+(i.free?" • من غير خصم":"")]))}function Vr(e,t){let n=Se(e.id),a=f.owed(e.id);return'<section class="owed"><div class="row"><span class="grow">'+(n?"المستحق عليه":"مفيش عليه فلوس")+"</span>"+(n?"<b>"+k(q(n))+"</b>":"")+"</div>"+a.map(r=>'<div class="row"><small class="grow">'+k(Ti(r))+"</small><small>"+k(q(r.left))+"</small></div>").join("")+"</section>"+ee(b("pay")?C("تحصيل",()=>{var r;return ht(e.id,(r=t[0])==null?void 0:r.g)},"wallet","primary"):"",n&&b("report")?C("تذكير",()=>us(e),"message-circle"):"",C("رسوم",()=>gs(e.id),"receipt"))+ve(Pe("entry",e.id),"كشف الطالب").replace("<h2>","<h3>").replace("</h2>","</h3>")}function Ur(e,t){T("ربط الإخوة",t.map((n,a)=>["s"+a,n.name+" • "+n.code,"check",!0]),n=>{var s;let a=t.filter((i,o)=>n["s"+o]);p(a.length,"اختر أخ واحد على الأقل");let r=e.family||((s=a.find(i=>i.family))==null?void 0:s.family)||"F"+e.code;f.commit("roster",[e,...a].map(i=>({...i,family:r})),"ربط إخوة"),he("اتربطوا كأسرة واحدة")},"ربط",Z("الربط بيسهّل دفع الإخوة مع بعض والاشتراك العائلي، وكل طالب بيفضل له ملفه وحسابه."))}function os(e,t,n,a=x()){p(t.length,"ضيف الطالب لمجموعة الأول");let r=i=>{let o=L("group",i),l=as(i).length;return o.plan==="باقة"&&l?Math.ceil(o.count/l)*7+13:30};T("اشتراك جديد",[["g","المجموعة",t.map(i=>[i.g,F(i.g)]),null,!0],["price",'<p id="subPrice" class="hint"></p>',"html"],["start","البداية","date",a,!0],["end","النهاية","date",V(a,r(t[0].g)),!0],["more","سماح وترحيل وتجديد تلقائي","more"],["due","الاستحقاق","date",a],["grace","السماح بالأيام","int",0],["carry","ترحيل حصص الباقة عند التجديد","check"],$()&&["auto","تجديد تلقائي عند فتح المالك للدفتر بعد انتهاء الدورة","check"]],i=>{let o=L("group",i.g);if(p(!["بالحصة","بالساعة","درس خاص","مراجعة"].includes(o.plan),"اختر خطة اشتراك في إعدادات المجموعة"),o.plan==="شهري"&&(i.end=ot(i.start)),o.plan==="عائلي"){let l=L("student",e),d=Me(i.g,i.start).filter(u=>u.id!==e&&l.family&&u.family===l.family);return p(d.length,"حدّد نفس رمز الأسرة في بيانات الإخوة المسجلين بالمجموعة أولًا"),T("الأبناء المشمولون",d.map((u,c)=>["s"+c,u.name+" • "+u.code,"check",!0]),u=>{let c=[l,...d.filter((w,j)=>u["s"+j])];p(c.length>1,"اختر ابنًا آخر على الأقل");let h=rt(o,l,i.start),m=Pn(h,c.length);i.siblings=c.slice(1).map(w=>w.id),T("اشتراك الأسرة",[],()=>(f.subscribe(e,i.g,i.start,i.end,i),n==null?void 0:n()),"اعتماد الاشتراك","<p>الإجمالي بعد شروط الطالب الأول • "+q(h)+"</p>"+ue(["الاسم","النصيب"],c.map((w,j)=>[w.name,q(m[j])])))},"مراجعة")}J("اعتماد الاشتراك",ne(e)+" • "+o.plan+(o.plan==="باقة"?" • "+K(o.count,"حصة"):"")+" • "+q(rt(o,L("student",e),i.start))+" • "+i.start+" — "+i.end,()=>(f.subscribe(e,i.g,i.start,i.end,i),n==null?void 0:n()))},"مراجعة");let s=()=>{let i=L("group",ke("g").value);re("#subPrice").textContent=i.plan+(i.plan==="باقة"?" • "+K(i.count,"حصة"):"")+" • "+q(rt(i,L("student",e),ke("start").value||x()))};ke("g").onchange=()=>{ke("end").value=V(ke("start").value||x(),r(ke("g").value)),s()},s()}function ti(e){let t=L("log","renew-"+e.id)||L("log","family-"+e.familyId);return Y(e.plan.plan+(e.plan.plan==="شهري"?" "+ut(e.start.slice(0,7)):""),[F(e.g),e.transferredTo?"تم نقل الحصص "+_(e.transferredOn):"من "+Qe(e.start)+" حتى "+Qe(e.end),e.freeze>=x()&&"مجمّد"].filter(Boolean).join(" • "),()=>Ye(ne(e.s)+" • "+e.plan.plan,"من "+_(e.start)+" حتى "+_(e.end),[!e.transferredTo&&!t&&["تجديد",()=>hs(e),"refresh-cw","primary full"],["تجميد أو تفعيل",()=>ro(e),"clock-3"],$()&&e.auto&&["إلغاء التجديد التلقائي",()=>{f.commit("owner",[{...e,auto:!1}],"تعطيل تجديد"),me()},"x"]]),"calendar-clock",Ce(e.plan.plan==="باقة"?"باقي "+K(f.remaining(e),"حصة"):t?"اتجدد":q(e.share)))}function Si(){f.require("finance");let e=Pi(),t=e.filter(n=>n.sub&&!n.sub.familyId&&["used","over"].includes(n.state));return"<h2>اشتراكات محتاجة تجديد</h2>"+(t.length>1?Be("جدّد لـ "+K(t.length,"طالب")+" مرة واحدة",()=>io(t),"refresh-cw"):"")+(ce(e.map(n=>xe(n.student,n.student.name,F(n.g)+(n.sub?" • حتى "+_(n.sub.end):""),()=>n.sub?hs(n.sub):os(n.student.id,[{g:n.g}]),n.sub?"refresh-cw":"plus",Ce(Ei[n.state]+(n.state==="few"?" "+n.left:"")),["used","over","none"].includes(n.state)?"gold":"")))||X("كل الاشتراكات شغالة"))+Z("اضغط على الطالب علشان تجدد له وتحصّل في نفس الوقت.")}function wn(e){let t=r=>{f.commit("attend",[{...r,started:Date.now()}],"بدء حصة"),M(tt,r.id)},n=r=>{let s=Ve().find(l=>l.g===r&&l.started&&!l.closed);if(s)return M(tt,s.id);let i=Ve().find(l=>l.g===r&&l.date===x()&&!l.closed);if(i)return t(i);let o=f.lesson(r,x(),Qn());try{f.schedule(o)}catch(l){return J("فيه ميعاد قريب",Ka(l.message)+". ابدأ الحصة عادي لو الوقتين مش هيتداخلوا.",()=>t(o),"ابدأ برضه")}t(o)},a=H();if(e)return n(e);if(a.length===1)return n(a[0].id);Ye("حصة جديدة","اختار المجموعة وابدأ الحضور على طول.",a.map(r=>[Ke(r),()=>n(r.id),"users"]))}function ji(e){if(Le()||!b("attend"))return Ye(F(e.g),[_(e.date),de(e.time),e.topic,e.branch,e.room&&"قاعة "+e.room].filter(Boolean).join(" • "),[]);if(e.started||e.closed)return M(tt,e.id);qr(e)}var wt,_e=(e,t)=>L("attendance",e+"_"+t);function Rt(e){return[...new Set([...Me(e.g,e.date).map(n=>n.id),...B("attendance","l",e.id).map(n=>n.s),...B("pass").filter(n=>n.booked===e.id).map(n=>n.s)])].map(n=>L("student",n)).filter(Boolean).sort(ft)}function Lt(e,t,n,a=!1,r={}){var d;let s=(d=re("#q"))==null?void 0:d.value,i=scrollY,o=je==null?void 0:je.limit,l=(u={})=>{f.mark(e,[{s:t,state:n,out:a,makeup:oa(e,t),...r,...u}]),R.open&&R.close(),rn(i,s,o)};try{l()}catch(u){if(!An(u.message))throw u;$r(L("lesson",e),t,u.message,l)}}var oa=(e,t)=>{var n;return(n=B("pass","s",t).find(a=>a.booked===e))==null?void 0:n.id},Yr={[Ee.none]:"محتاج اشتراك",[Ee.used]:"خلصت الحصص",[Ee.cycle]:"خلصت الحصص",[Ee.frozen]:"الاشتراك متجمد",[Ee.limit]:"راجع حسابه"},An=e=>Yr[e]||"";function ls(e,t){try{return f.marking(e.id,[{s:t,state:1,makeup:oa(e.id,t)}]),""}catch(n){return n.message}}function $r(e,t,n,a){let r=b("finance",e.g),s=B("sub","s",t).filter(l=>l.g===e.g&&!l.transferredTo).sort((l,d)=>d.start.localeCompare(l.start))[0],i=[Ee.none,Ee.used,Ee.cycle].includes(n),o=()=>{try{a()}catch(l){me(),he(l.message)}};Ye(ne(t),An(n),[r&&i&&s&&s.start<=e.date&&["جدّد وسجّل حضوره",()=>hs(s,o,e.date),"refresh-cw","primary full"],r&&i&&!s&&["اعمل اشتراك وسجّل حضوره",()=>os(t,[{g:e.g}],o,e.date),"plus","primary full"],r&&n===Ee.frozen&&["فك التجميد وسجّله",()=>{f.commit("finance",[{...s,freeze:null}],"تفعيل الاشتراك"),o()},"clock-3","primary full"],n===Ee.limit&&b("pay")&&["تحصيل",()=>ht(t,e.g,e.id,!0),"wallet","primary full"],["سجّله من غير خصم",()=>a({free:!0}),"user-check"],["ملف الطالب",()=>M(qe,t),"user-round"]])}function Zr(e,t){let n=t.filter(s=>An(ls(e,s.id))),a=t.filter(s=>!n.includes(s)),r=()=>we(tt,e.id,0);if(!a.length)return r(),he("الباقيين محتاجين تجديد. اضغط «حاضر» على كل واحد واختار.");J("حضور جماعي","هيتسجل حضور "+K(a.length,"طالب")+"، والحالات اللي اتسجلت هتفضل زي ما هي"+(n.length?". ومحتاج تجديد الأول: "+n.map(s=>s.name).join("، "):""),()=>Li(e,a,1,n.length?r:null),"تسجيل الحضور")}function Li(e,t,n,a){f.mark(e.id,t.map(r=>({s:r.id,state:n,makeup:oa(e.id,r.id)}))),wt={id:e.id,items:t.map(r=>_e(e.id,r.id))},a==null||a()}var ni=e=>{let t=Math.max(0,Math.floor((Date.now()-e.started)/6e4));return t?K(t,"دقيقة"):W("لسه بادئة","Just started")},Bi=(e,t)=>Ve().find(n=>n.g===e&&n.id!==t&&!n.started&&n.date>x()),Ge=e=>Dn()[tn(e)]+" "+Qe(e),Na=!0,Ra=()=>$()?E().scoring!==!1:Na;function Wr(e,t,n){let a=!B("attendance","l",e.id).some(r=>r.state)&&!B("entry","l",e.id).length&&b("teach",e.g);Ye("أدوات الحصة","",[t.length>1&&["تحديد طلاب",()=>_r(e,t),"list-checks"],b("teach",e.g)&&["الدرس والواجب",()=>M(ma,e.g,e.id),"notebook-pen"],b("pay",e.g)&&["تحصيل الحصة",()=>M(Ai,e.id),"wallet"],["المقاعد",()=>M(zi,e.id),"layout-grid"],["اختيار عشوائي",()=>Qr(e,n),"star"],["طالب زائر",()=>eo(e),"user-plus"],b("finance")&&["مصروف",()=>Ri(e),"banknote"],b("teach",e.g)&&[Ra()?"إخفاء أزرار التقييم":"إظهار أزرار التقييم",()=>{$()?f.commit("owner",[{...E(),scoring:!Ra()}],"أزرار التقييم"):Na=!Na,me()},"pencil"],a&&["رجوع عن بدء الحصة",()=>{f.commit("teach",[e.series?{...e,started:null}:{...e,cancel:!0,cancelReason:"بدأت بالخطأ"}],"رجوع عن بدء حصة"),jn()},"rotate-ccw"],b("teach",e.g)&&["إلغاء الحصة",()=>ms(e),"calendar-off"]])}function _r(e,t){T("تسجيل محدد",[["state","الحالة",We.slice(1).map((n,a)=>[a+1,n])],...t.map((n,a)=>["s"+a,n.name+" • "+n.code,"check"])],n=>{let a=t.filter((s,i)=>n["s"+i]);p(a.length,"اختر طالبًا لم يُسجّل بعد");let r=+n.state<3?a.filter(s=>An(ls(e,s.id))):[];p(!r.length,"محتاجين تجديد الأول: "+r.map(s=>s.name).join("، ")),Li(e,a,+n.state)},"تسجيل")}var Di=e=>T("عنوان الدرس",[["topic","الدرس","text",e.topic]],t=>f.commit("teach",[{...L("lesson",e.id),...t}],"درس"));function Kr(e,t){let n=t.map(r=>{var s;return((s=_e(e.id,r.id))==null?void 0:s.state)||0}).filter(Boolean),a=Bi(e.g,e.id);return["حصة "+F(e.g)+" • "+Ge(e.date),e.topic&&"الدرس: "+e.topic,...B("hw","g",e.g).filter(r=>r.l===e.id).map(r=>"الواجب: "+r.name+" • التسليم "+Ge(r.due)),n.length&&"الحضور: "+n.filter(Ae).length+" من "+n.length,a&&"الحصة الجاية: "+Ge(a.date)+" الساعة "+de(a.time),E().name].filter(Boolean).join(`
`)}function Jr(e,t){let n=B("attendance","s",e).filter(s=>{var i;return s.g===t.g&&s.state&&s.date<=t.date&&!((i=L("lesson",s.l))!=null&&i.cancel)}).sort((s,i)=>i.date.localeCompare(s.date)),a=n.findIndex(s=>s.state<3),r=a<0?n.length:a;return r>1?"غاب آخر "+r+" حصص":"أول غياب له من فترة"}function Ai(e){let t=L("lesson",e);f.require("pay",t.g);let n=Rt(t).filter(s=>{var i;return Ae((i=_e(e,s.id))==null?void 0:i.state)}),a=n.filter(s=>Se(s.id)),r=B("entry","l",e).filter(s=>s.cash>0);return"<h2>تحصيل الحصة</h2>"+Z([F(t.g),_(t.date),de(t.time)].join(" • "))+'<div class="grid"><section class="figure"><small>اتحصّل في الحصة</small><b>'+k(q(U(r,"cash")))+'</b></section><section class="figure"><small>باقي على الحاضرين</small><b>'+k(q(a.reduce((s,i)=>s+Se(i.id),0)))+"</b></section></div>"+(ce(a.map(s=>xe(s,s.name,la(f.owed(s.id)).join(" • "),()=>ht(s.id,t.g,e,!0),"user-round",'<b class="amount">'+k(q(Se(s.id)))+"</b>")))||X(n.length?"كل الحاضرين مسددين":"سجّل الحضور الأول"))+C("تحصيل من طالب تاني",()=>ht("",t.g,e,!0),"wallet","soft full")}function tt(e,t=-1){let n=L("lesson",e);f.require("attend",n.g);let a=Rt(n),r=c=>{var h;return((h=_e(e,c.id))==null?void 0:h.state)||0},s=a.filter(c=>!r(c)),i=a.filter(c=>Ae(r(c))),o=n.date===x()&&n.started&&!n.closed,l="<h2>"+k(F(n.g))+'</h2><div class="rosterHead"><div class="row"><small class="grow">'+k([_(n.date),de(n.time),n.topic,n.room&&"قاعة "+n.room,n.closed&&"انتهت"].filter(Boolean).join(" • "))+"</small>"+(o?'<bdi id="timer">'+ni(n)+"</bdi>":"")+'</div><div class="row"><strong>'+i.length+" حاضر من "+a.length+'</strong><div class="grow"><div class="track"><i style="width:'+Math.round(i.length*100/(a.length||1))+'%"></i></div></div></div></div>';if(n.closed)return l+qi(n,a)+($()?C("إعادة فتح",()=>T("إعادة فتح",[["reason","السبب","text","",!0]],c=>f.commit("owner",[{...n,closed:!1}],"إعادة فتح • "+c.reason)),"rotate-ccw","soft full"):"");o&&(ci=setInterval(()=>{let c=re("#timer");c&&(c.textContent=ni(n))},1e4));let d=["الكل",...We].map((c,h)=>({k:h-1,name:c,n:h?a.filter(m=>r(m)===h-1).length:a.length})).filter(c=>c.k<0||c.n||c.k===t),u=(wt==null?void 0:wt.id)===e;return l+'<div class="classbar">'+(s.length?C("حضور الباقي ("+s.length+")",()=>Zr(n,s),"user-check","primary"):"")+C("إنهاء الحصة",()=>M(ai,e),"circle-check",s.length?"soft":"primary")+C("أدوات",()=>Wr(n,s,i),"ellipsis-vertical")+"</div>"+(u?'<div class="undoBar"><span>'+k("اتسجل "+wt.items.length+" مرة واحدة")+"</span>"+C("تراجع",()=>{f.mark(e,wt.items.filter(c=>{var h;return((h=_e(e,c.s))==null?void 0:h.op)===c.op}).map(c=>({s:c.s,state:0}))),wt=null,me()},"rotate-ccw","link")+"</div>":"")+(a.length?(d.length>2?Gt(d.map(c=>c.name+" • "+c.n),d.findIndex(c=>c.k===t),c=>we(tt,e,d[c].k)):"")+Nt(a.filter(c=>t<0||r(c)===t),c=>nl(n,c,_e(e,c.id),r(c)))+(a.length>6?C("إنهاء الحصة",()=>M(ai,e),"circle-check","soft full"):""):X("ضيف طلاب للمجموعة الأول")+(b("roster",n.g)?ee(C("طالب جديد",()=>kt(n.g),"user-plus","primary"),C("لصق قايمة أسماء",()=>ua(n.g),"clipboard-paste")):""))}function Xr(e,t,n){let a=(n==null?void 0:n.state)||0;Ye(t.name,[t.code,We[a],(n==null?void 0:n.free)&&"من غير خصم"].filter(Boolean).join(" • "),[Ae(a)&&!n.exit&&e.date===x()&&["انصراف",()=>Lt(e.id,t.id,a,!0),"clock-3"],a&&["إلغاء التسجيل",()=>Lt(e.id,t.id,0),"rotate-ccw"],((n==null?void 0:n.units)||(n==null?void 0:n.fee))&&["سجّله من غير خصم",()=>Lt(e.id,t.id,a,!1,{free:!0}),"user-check"],(n==null?void 0:n.free)&&["احسب الحصة عليه",()=>Lt(e.id,t.id,a,!1,{free:!1}),"wallet"],["مشاركة +١",()=>{f.commit("attend",[{t:"participation",id:P(),g:e.g,l:e.id,s:t.id,date:e.date}],"مشاركة"),me(),he("اتسجلت مشاركة لـ "+t.name)},"star"],["ملاحظة",()=>fs(t.id,e.id),"pencil"],b("pay")&&["تحصيل",()=>ht(t.id,e.g,e.id,!0),"wallet"],b("finance")&&E().stock!==!1&&["تسليم مذكرة",()=>ws(t.id,e.id),"package"],a>=3&&["منح تعويض",()=>bo(e,t.id),"refresh-cw"],vs(t)&&["اتصال",()=>Cs(t),"phone"],["ملف الطالب",()=>M(qe,t.id),"user-round"]])}function Qr(e,t){p(t.length,"سجّل الحضور أولًا");let n=e.picks||[],a=t.filter(s=>!n.includes(s.id));a.length||(n=[],a=t);let r=Pt(a)[0];f.commit("attend",[{...e,picks:[...n,r.id]}],"اختيار"),me(),J("الاختيار العشوائي",r.name,()=>f.commit("attend",[{t:"participation",id:P(),g:e.g,l:e.id,s:r.id,date:e.date}],"مشاركة"),"تسجيل مشاركة")}function eo(e){let t=Ue().filter(n=>!Rt(e).some(a=>a.id===n.id));p(t.length,"مفيش طلاب من مجموعات تانية"),T("طالب زائر",[Bn("",t)],n=>Lt(e.id,n.s,1,!1,{trial:!0}),"تأكيد الحضور",Z("حصة تجربة من غير أي رسوم، والطالب بيفضل في مجموعته زي ما هو."))}function qi(e,t){let n=d=>{var u;return((u=_e(e.id,d.id))==null?void 0:u.state)||0},a=t.filter(d=>n(d)===3),r=B("entry","l",e.id),s=Ze(r),i=r.filter(d=>d.cash>0),o=B("quick","g",e.g).filter(d=>d.l===e.id&&Cn(d)),l=d=>d?new Date(d).toLocaleTimeString(te()?"en-GB":"ar-EG",{timeZone:e.tz,hour:"2-digit",minute:"2-digit"}):"—";return'<div class="counts">'+[1,2,3,4,0].map(d=>[d,t.filter(u=>n(u)===d).length]).filter(([d,u])=>u||d===1||d===3).map(([d,u])=>'<div class="st'+d+'"><b>'+u+"</b><small>"+We[d]+"</small></div>").join("")+"</div>"+ce(b("teach",e.g)&&Y(e.topic?"الدرس: "+e.topic:"اكتب عنوان الدرس","بيظهر في الجدول وفي رسالة الجروب",()=>Di(e),"book-open"),b("teach",e.g)&&Y("واجب الحصة",B("hw","g",e.g).filter(d=>d.l===e.id).map(d=>d.name).join(" • ")||"لسه مفيش واجب متسجل",()=>M(ma,e.g,e.id),"notebook-pen"),b("report",e.g)&&Y("ملخص لجروب الأهالي","رسالة واحدة من غير أسماء ولا درجات",()=>Ut(e.g,Kr(e,t)),"message-circle"),b("pay",e.g)&&Y("تحصيل الحصة","الحاضرين اللي عليهم فلوس",()=>M(Ai,e.id),"wallet"))+(a.length?oe("الغايبين • "+a.length)+a.map(d=>'<div class="person">'+xe(d,d.name,Jr(d.id,e),()=>M(qe,d.id,1),"user-round")+Ms(d)+(b("report",e.g)&&qt(d).length?ye("message-circle","رسالة غياب "+d.name,()=>Ht(d,ya("غياب",d))):"")+"</div>").join(""):"")+(b("finance")?oe("حساب الحصة")+'<div class="grid three">'+dt("رسوم",q(s.fee),()=>M(ve,r,"الحصة"))+dt("مقبوض",q(U(i,"cash")),()=>M(ve,i,"الحصة"))+dt("مصروفات",q(s.expense),()=>M(ve,r,"الحصة"))+"</div>":"")+'<details class="more"><summary>كشف الأسماء بالتفصيل</summary>'+ue(["الطالب","الحالة","الدخول","الخروج"],t.map(d=>{let u=_e(e.id,d.id);return[d.name,We[(u==null?void 0:u.state)||0]+(u!=null&&u.free?" • من غير خصم":"")+(u!=null&&u.trial?" • تجربة":""),l(u==null?void 0:u.enter),l(u==null?void 0:u.exit)]}))+(o.length?ue(["الطالب","واجب","تركيز","اختبار"],o.map(d=>[ne(d.s),d.hw,d.focus,d.quiz==null?"—":d.quiz+"/"+d.max])):"")+"</details>"}function ai(e){let t=L("lesson",e),n=Rt(t),a=n.filter(r=>{var s;return!((s=_e(e,r.id))!=null&&s.state)});return"<h2>مراجعة الحصة</h2>"+Z([F(t.g),_(t.date),de(t.time)].join(" • "))+(a.length?'<section class="notice"><strong>'+k(a.length===1?"طالب لسه متسجلش":a.length+" طلاب لسه متسجلوش")+"</strong><p>"+k(a.map(r=>r.name).join("، "))+"</p>"+ee(C("ارجع للكشف",()=>{Ie.pop(),we(tt,e,0)}),C("تسجيل غياب",()=>J("تسجيل غياب","هيتسجل غياب: "+a.map(r=>r.name).join("، "),()=>{f.mark(e,a.map(r=>({s:r.id,state:3,makeup:oa(e,r.id)})))},"تسجيل غياب"),"x"))+"</section>":"")+Be("تأكيد الإغلاق",()=>{let r=L("lesson",e);r.closed||f.commit("attend",[{...r,closed:!0,ended:Date.now()}],"إغلاق"),jn(),he("الحصة اتقفلت")},"check")+qi(t,n)}var cs=["نقد","InstaPay","تحويل بنكي","محفظة إلكترونية"];function ht(e,t,n,a=!1){let r=Ue();p(r.length,"أضف طالبًا أولًا");let s=P();T("تحصيل",[Bn(e,r),["owed",'<div id="owed" class="owed" aria-live="polite" hidden></div>',"html"],["value","المبلغ","cash","",!0],["method","وسيلة الدفع",cs],["more","تاريخ سابق أو حركة تانية","more"],["date","تاريخ الدفع","date",x(),!0],["type","نوع الحركة",["سداد","إيداع","محفظة",...b("refund")?["رد سداد","استرداد محفظة","إعفاء"]:[]]],["split","توزيع على أكثر من طالب","check"],b("finance")&&["allocate","أختار البنود بنفسي","check"],["g","المجموعة",[["","عام"],...pe(H())],t],["ref","رقم العملية أو ملاحظة","text"],["box","الخزنة","text",f.user.box||"الرئيسية"]],l=>{p(l.date<=x(),"راجع تاريخ الدفع");let d=l.date===x()?void 0:l.date,u={method:l.method,ref:l.ref,box:l.box,date:d,l:n,g:l.g,type:l.type},c={s:l.s,g:l.g,value:l.value,type:l.type,l:n,box:l.box,date:d},h=g=>{if(g){if(!a)return M(Tn,g);he("اتسجل • إيصال "+L("receipt",g).number)}},m=g=>{let v=f.settling(g,u,s);return T("مراجعة الدفعة",[],()=>h(f.settle(g,u,s)),"تأكيد وإصدار إيصال",no(v,g))},w=g=>{let v=new Map,S=y=>{var N;let O=((N=v.get(y.s))!=null?N:f.balance(y.s).debt)+(["إيداع","استرداد محفظة"].includes(y.type)?0:y.type==="رد سداد"?y.value:-y.value);return v.set(y.s,O),q(O)};T("مراجعة الدفعة",[],()=>h(f.payment(g,l.method,l.ref,s)),"تأكيد وإصدار إيصال",ue(["الطالب","الحركة","المبلغ","الدين بعدها"],g.map(y=>[ne(y.s),y.appliedTo?L("entry",y.appliedTo).label:y.type,q(y.value),S(y)]))+"<p>الإجمالي • "+q(l.value)+"</p>")},j=["سداد","محفظة"].includes(l.type);if(l.allocate){p(!l.split&&j,"حدّد طالبًا واحدًا واختر سداد أو محفظة");let g=f.openCharges(l.s);return p(g.length,"لا توجد رسوم مفتوحة على الطالب"),T("توزيع الدفعة على البنود",g.map((v,S)=>["c"+S,[v.date,F(v.g),v.label,"متبقي "+q(v.left)].join(" • "),"cash"]),v=>{let S=g.map((y,D)=>{let O=v["c"+D];return p(O<=y.left&&(!y.item||!O||O===y.left),"راجع المتبقي على كل بند وسدّد النسخة بالكامل"),{...c,g:y.g,appliedTo:y.id,value:O}}).filter(y=>y.value);p(S.length&&U(S,"value")===l.value,"مجموع التوزيع لا يساوي الدفعة"),w(S)},"مراجعة",Z("ثمن المذكرة بيتسدد كامل. لو سبت الاختيار للتطبيق بيسدد الأقدم الأول."))}if(l.type==="رد سداد"){let g=Pe("entry",l.s).filter(v=>f.refundable(v)>0&&b("refund",v.g));return p(g.length,"لا توجد إيصالات سداد قابلة للرد"),T("الدفعة الأصلية",[["reverse","الإيصال والمتاح",g.map(v=>[v.id,"رقم "+L("receipt",v.receipt).number+" • "+q(f.refundable(v))]),null,!0],["reason","سبب الاسترداد","text","",!0]],v=>{let S=L("entry",v.reverse);p(f.refundable(S)>=l.value,"المبلغ أكبر من المتاح"),w([{...c,...v,g:S.g}])},"معاينة")}if(l.split){p(l.type==="سداد","التوزيع للسداد فقط");let g=L("student",l.s),v=[g,...yn(g)],S=v.length>1?v:[g,...r.filter(D=>D.id!==g.id)],y=U(v.map(D=>({n:Se(D.id)})),"n")===l.value;return T("توزيع "+q(l.value),S.map((D,O)=>["s"+O,D.name+" • "+D.code+(Se(D.id)?" • عليه "+q(Se(D.id)):""),"cash",y&&Se(D.id)?fn(Se(D.id)):""]),D=>{let O=S.map((N,A)=>({s:N.id,value:D["s"+A]})).filter(N=>N.value);p(U(O,"value")===l.value,"التوزيع لا يساوي الدفعة"),m(O)},"معاينة")}return j?m([{s:l.s,value:l.value}]):w([c])},"مراجعة");let i="",o=()=>{let l=re("#owed"),d=L("student",ke("s").value),u=ke("value"),c=d?Se(d.id):0;l.hidden=!d,l.innerHTML=d?to(d,c):"",u.value===i&&(u.value=i=c&&!ze?fn(c):"")};ke("s").onchange=o,o()}function to(e,t){let n=-f.balance(e.id).debt,a=f.balance(e.id).wallet,r=yn(e).filter(s=>Se(s.id));return'<div class="row"><span class="grow">'+(t?"المطلوب":"مفيش عليه فلوس")+"</span>"+(t?"<b>"+k(q(t))+"</b>":"")+"</div>"+(t?"<small>"+k(la(f.owed(e.id)).join(" • "))+"</small>":"")+(n>0?"<small>له رصيد زيادة "+k(q(n))+"</small>":"")+(a>0?"<small>في محفظته "+k(q(a))+"</small>":"")+(r.length?"<small>"+k("الإخوة: "+r.map(s=>s.name+" "+q(Se(s.id))).join("، "))+"</small>"+C("حصّل للإخوة مع بعض",()=>{ke("split").checked=!0,ke("value").value=fn(t+U(r.map(s=>({n:Se(s.id)})),"n")),ke("split").closest("details").open=!0},"users","link"):"")}var Ti=e=>e.month?"اشتراك "+ut(e.month):e.label==="حصة"||e.item?e.label:e.label+" "+_(e.date);function la(e){let t=new Map;for(let n of e){let a=Ti(n),r=t.get(a)||{n:0,left:0};t.set(a,{n:r.n+1,left:r.left+n.left})}return[...t].map(([n,a])=>(a.n>1?a.n+" × ":"")+n+(t.size>1?": "+q(a.left):""))}function no(e,t){let n=t.length>1,a=U(t,"value"),r=U(t.map(s=>({n:Math.max(0,Se(s.s)-s.value)})),"n");return(n?"":"<h3>"+k(ne(t[0].s))+"</h3>")+ue([...n?["الطالب"]:[],"البند","المبلغ"],e.items.map(s=>[...n?[ne(s.s)]:[],s.detail||"رصيد زيادة للطالب",q(s.paid)]))+'<div class="owed"><div class="row"><span class="grow">الإجمالي</span><b>'+k(q(a))+'</b></div><div class="row"><span class="grow">الباقي بعد الدفع</span><b>'+k(q(r))+"</b></div></div>"+(e.months.length?Z("هيتسجل عليه: "+e.months.map(s=>"اشتراك "+ut(s.month)).join("، ")+"."):"")+Z("التسجيل يدوي، تأكد إن الفلوس وصلت.")}var yn=e=>Ue().filter(t=>t.id!==e.id&&(e.family&&t.family===e.family||e.phone&&t.phone===e.phone)),ao=e=>{let t=B("member","s",e).filter(n=>{var a;return $e(n,x())&&!((a=L("group",n.g))!=null&&a.archived)});return t.length===1?t[0].g:""};function qn(){return xn("arrears",()=>{let e=new Map;for(let t of H())for(let[n,a]of f.unbilled(t.id))e.set(n,(e.get(n)||[]).concat(a));return Ue().map(t=>({s:t.id,student:t,total:f.balance(t.id).debt+U(e.get(t.id)||[],"fee")})).filter(t=>t.total>0).sort((t,n)=>n.total-t.total||ft(t.student,n.student))})}var Se=e=>xn("owed",()=>new Map(qn().map(t=>[t.s,t.total]))).get(e)||0,ds=new Set;function ca(e=""){f.require("finance");let t=qn(),n=(s,i)=>B("member","s",s.s).some(o=>o.g===i&&o.start!==o.end),a=H().filter(s=>t.some(i=>n(i,s.id))),r=e?t.filter(s=>n(s,e)):t;return"<h2>عليهم فلوس</h2>"+(a.length>1?Ja("المجموعة",[["","كل المجموعات"],...pe(a)],e,s=>we(ca,s)):"")+'<div class="grid"><section class="figure"><small>الإجمالي</small><b>'+k(q(U(r,"total")))+'</b></section><section class="figure"><small>عدد الطلاب</small><b>'+r.length+"</b></section></div>"+Nt(r.map(s=>s.student),s=>'<section class="bill" '+Bt(s)+">"+oe(s.name,'<b class="amount">'+k(q(Se(s.id)))+"</b>")+"<small>"+k(la(f.owed(s.id)).join(" • "))+"</small>"+ee(C("تحصيل",()=>ht(s.id,e,void 0,!0),"wallet","primary"),b("report")?C(ds.has(x()+s.id)?"اتفتحت الرسالة":"تذكير",()=>us(s),"message-circle"):"",Ms(s),ye("user-round","ملف "+s.name,()=>M(qe,s.id)))+"</section>")}function us(e){p(!ze,"أظهر المبالغ الأول"),Ht(e,ya("سداد",e),"finance",()=>ds.add(x()+e.id))}var Ei={used:"خلصت الحصص",over:"انتهى الاشتراك",none:"مفيش اشتراك",few:"باقي",soon:"قرب ينتهي"};function Pi(){return xn("renewals",()=>{let e=x(),t=V(e,7),n=[],a=new Set;for(let s of H())if(!(!so.includes(s.plan)||!b("finance",s.id)))for(let i of Me(s.id)){let o=B("sub","s",i.id).filter(c=>c.g===s.id&&!c.transferredTo).sort((c,h)=>c.start.localeCompare(h.start)),l=o[o.length-1];if(l!=null&&l.familyId){if(a.has(l.familyId))continue;a.add(l.familyId)}let d=(l==null?void 0:l.plan.plan)==="باقة"?f.remaining(l):1/0,u=l?l.start>e?"":d<=0?"used":l.end<e?"over":d<=1?"few":l.end<=t?"soon":"":"none";u&&n.push({student:i,g:s.id,sub:l,state:u,left:d})}let r=Object.keys(Ei);return n.sort((s,i)=>r.indexOf(s.state)-r.indexOf(i.state)||ft(s.student,i.student))})}var so=["باقة","فترة متجددة","ترم","سنة","كورس مكثف","عائلي"],Fn=(e,t,n)=>[e.plan,e.plan==="باقة"&&K(e.count,"حصة"),q(rt(e,L("student",t),n))].filter(Boolean).join(" • ");function hs(e,t,n=""){f.require("finance",e.g);let a=f.renewalStart(e),r=n&&a>n?n:a,s=L("group",e.g),i=!e.familyId&&s.plan===e.plan.plan&&(s.price!==e.plan.price||s.plan==="باقة"&&s.count!==e.plan.count);T("تجديد • "+ne(e.s),[i?["terms","الشروط",[["new","السعر الحالي • "+Fn(s,e.s,r)],["old","السعر القديم • "+Fn(e.plan,e.s,r)]]]:["line",'<p class="hint">'+k(e.familyId?"كل الأسرة • "+q(U(B("sub").filter(o=>o.familyId===e.familyId),"share")):Fn(e.plan,e.s,r))+"</p>","html"],!e.familyId&&!t&&["start","يبدأ من","date",r,!0],!t&&b("pay")&&["collect","افتح التحصيل بعد التجديد","check",!0]],o=>{if(f.renew(e.id,!1,o.start||r,o.terms==="new"?{...s}:void 0),t)return t();if(he("اتجدد الاشتراك"),o.collect)return me(),ht(e.s,e.g,void 0,!0)},"تجديد")}function io(e){T("تجديد جماعي",e.map((t,n)=>["s"+n,t.student.name+" • "+Fn(t.sub.plan,t.student.id,f.renewalStart(t.sub)),"check",!0]),t=>{let n=0,a=[];if(e.forEach((r,s)=>{if(t["s"+s])try{f.renew(r.sub.id,!1,f.renewalStart(r.sub))&&n++}catch(i){a.push(r.student.name+": "+i.message)}}),p(n||a.length,"اختر طالبًا على الأقل"),me(),a.length)return J("اتجدد لـ "+n,"راجع: "+a.join("، "),()=>{},"تمام");he("اتجدد لـ "+K(n,"طالب"))},"تجديد",Z("التجديد بيضيف الرسوم على حساب كل طالب بنفس شروطه القديمة."))}var ro=e=>T("تجميد الاشتراك",[["freeze","مجمّد حتى • امسح للتفعيل","date",e.freeze]],t=>f.commit("finance",[{...e,...t}],"تجميد"),"حفظ"),oo=e=>xe(e,[...new Set(e.items.map(t=>t.s))].map(ne).join("، "),"إيصال "+e.number+" • "+e.method+" • "+_(e.date||e.at.slice(0,10)),()=>M(Tn,e.id),"receipt",'<b class="amount">'+k(q(U(e.items,"cash")))+"</b>");function lo(e,t){p(!ze,"أظهر المبالغ الأول");let n=r=>{let s=L("student",r),i=t.filter(d=>d===r||yn(s).some(u=>u.id===d)),o=e.items.filter(d=>i.includes(d.s)),l=i.reduce((d,u)=>d+Se(u),0);Ht(s,["إيصال رقم "+e.number+" • "+Qe(e.date||e.at.slice(0,10)),...o.map(d=>ne(d.s)+" • "+(d.detail||d.label)+" • "+q(d.cash||d.paid||d.fee)),"المدفوع: "+q(U(o,"cash"))+" ("+e.method+")",l?"المتبقي: "+q(l):"مفيش أي مبالغ متبقية",E().name].join(`
`),"finance")},a=t.filter((r,s)=>!t.slice(0,s).some(i=>yn(L("student",i)).some(o=>o.id===r)));if(a.length===1)return n(a[0]);Ye("ابعت لمين؟","كل أسرة بتوصلها بيانات ابنها بس.",a.map(r=>[ne(r),()=>n(r),"message-circle"]))}function co(e,t){let n=t.reduce((a,r)=>a+f.refundable(L("entry",r.id)),0);T("تصحيح إيصال "+e.number,[["reason","السبب","text","",!0]],a=>{let r=f.payment(t.map(s=>({s:s.s,g:s.g,value:f.refundable(L("entry",s.id)),type:"رد سداد",reverse:s.id,reason:a.reason,box:s.box})),e.method,"تصحيح إيصال "+e.number,e.id+"-undo",[],"تصحيح إيصال","refund");p(r,"الإيصال ده اتصحح قبل كده"),he("اتلغى المبلغ من حساب الطالب، سجّل الدفعة الصح لو محتاج"),M(Tn,r)},"إلغاء المبلغ","<p>"+k("هيتسجل إيصال عكسي بمبلغ "+q(n)+" مربوط بالإيصال الأصلي، والأصلي هيفضل محفوظ.")+"</p>")}function uo(e){let t=Dt(e),n=Ze(t);return"<h2>نتيجة التقرير</h2>"+Z([e.from&&"من "+e.from,e.to&&"إلى "+e.to,e.g&&F(e.g),e.s&&ne(e.s)].filter(Boolean).join(" • "))+_a(...[["الرسوم","fee"],["صافي النقد","cash"],["ديون بعد السداد","debt"],["المحافظ","wallet"],["المصروفات","expense"],["صافي الربح","profit"]].map(([a,r])=>dt(a,q(n[r]),()=>M(ve,t.filter(s=>r==="debt"?s.fee||s.paid:r==="profit"?s.fee||s.cost||s.expense||s.due:s[r]),a))))+"<small>الربح عند استحقاق الرسوم، بعد التكلفة والمصروفات ونصيب الشركاء. قيمة الباقة عند التفعيل.</small>"+C("كل الحركات",()=>M(ve,t,"نتيجة التقرير"),"list-checks","soft full")}function ps(){let e=x().slice(0,7);return Dt().filter(t=>t.repeat&&t.expense>0&&t.date.slice(0,7)<e&&!L("log",e+t.id)&&!B("entry").some(n=>n.reverse===t.id))}function Ii(){let e=x().slice(0,7);return"<h2>مصروفات شهرية</h2>"+(ce(ps().map(t=>Y(t.label+(t.ref?" • "+t.ref:""),"آخر مرة "+_(t.date),()=>J("تسجيل مصروف هذا الشهر",t.label+" • "+q(t.expense),()=>f.commit("finance",[{...t,id:P(),date:x(),repeat:!1,source:t.id}],"مصروف شهري",e+t.id)),"receipt",'<b class="amount">'+k(q(t.expense))+"</b>")))||X("كل المصروفات الشهرية اتسجلت"))}function vt(e,t,n="",a="<h2>"+k(e)+"</h2>"){return a+ee(C("طباعة أو حفظ PDF",()=>{f.commit("read",[],"طباعة "+e),G?G.print(e):window.print()},"printer","primary"),n)+'<article class="sheet"><div class="row paperhead">'+(E().logo?'<img class="photo" src="'+k(E().logo)+'">':"")+"<div><h2>"+k(E().name)+"</h2>"+js()+"<h3>"+k(e)+"</h3></div></div>"+t+"</article>"}function Tn(e){let t=L("receipt",e);for(let s of t.items)f.require("pay",s.g,s.s),p(f.inScope(s),"خارج النطاق");let n=t.items.filter(s=>f.refundable(L("entry",s.id)||s)>0&&b("refund",s.g)),a=[...new Set(t.items.map(s=>s.s).filter(Boolean))],r=t.items.some(s=>B("entry").some(i=>i.reverse===s.id));return vt("إيصال رقم "+t.number,"<p>"+k((t.date&&t.date!==t.at.slice(0,10)?t.date:new Date(t.at).toLocaleString(te()?"en-GB":"ar-EG",{timeZone:E().tz}))+" • "+t.method+" "+t.ref)+"</p>"+ue(["الطالب","البند","القيمة","الباقي"],t.items.map(s=>[ne(s.s),s.detail||s.label,q(s.cash||s.paid||s.fee),q(s.after)]))+"<h3>صافي المقبوض • "+q(U(t.items,"cash"))+"</h3><small>تم التسجيل يدويًا • "+k(t.id.slice(0,8))+(r?" • اتعمل له رد أو تصحيح":"")+"</small>",(b("report")&&a.length?C("واتساب لولي الأمر",()=>lo(t,a),"message-circle"):"")+(n.length?C("تصحيح أو رد",()=>co(t,n),"rotate-ccw"):"")+(G!=null&&G.bluetooth()?C("طابعة حرارية",()=>Qo(t),"printer"):""))}function Dt(e={}){return f.require("finance"),B("entry").filter(t=>{var n;return b("finance",t.g,t.s)&&f.inScope(t)&&(!e.from||t.date>=e.from)&&(!e.to||t.date<=e.to)&&["s","g","box","method"].every(a=>!e[a]||t[a]===e[a])&&["branch","subject"].every(a=>{var r;return!e[a]||(((r=L("group",t.g))==null?void 0:r[a])||t[a])===e[a]})&&(!e.family||((n=L("student",t.s))==null?void 0:n.family)===e.family)})}function ve(e,t,n=60){f.require("finance"),p(e.every(s=>f.inScope(s)),"خارج النطاق");let a=e.slice().reverse(),r=a.length>0&&a[0].s&&a.every(s=>s.s===a[0].s);return"<h2>"+k(t)+"</h2>"+(a.length?"":X("مفيش حركات"))+ce(a.slice(0,n).map(s=>xe(s,s.s&&!r?ne(s.s):s.detail||s.label,[s.s&&!r&&(s.detail||s.label),_(s.date),s.method,s.box!=="الرئيسية"&&s.box].filter(Boolean).join(" • "),()=>s.receipt?M(Tn,s.receipt):Mo(s),s.cash>0?"wallet":s.expense||s.cash<0?"arrow-up-right":"receipt",'<b class="amount">'+k(q(s.cash||s.fee||s.paid||s.wallet||s.due||s.cost||0))+"</b>")))+(a.length>n?C("عرض المزيد",()=>we(ve,e,t,n+100),"plus","soft full"):"")+(b("export")&&a.length?C("كشف Excel",()=>bt("الحركات",[["التاريخ","البند","الطالب","المجموعة","الرسوم","سداد","نقد","محفظة","الوسيلة","العملة"],...e.map(s=>[s.date,s.detail||s.label,s.s?ne(s.s):"",s.g?F(s.g):"",Xe(s.fee||0),Xe(s.paid||0),Xe(s.cash||0),Xe(s.wallet||0),s.method||"",s.currency])]),"download","soft full"):"")}function Fa(e=x().slice(0,7)){var d;let t=u=>B("receipt").slice(-60).filter(c=>c.items.every(h=>f.inScope(h)&&b("pay",h.g,h.s))).slice(-u).reverse().map(oo);if(!b("finance"))return b("pay")?Be("تحصيل",()=>ht(),"wallet")+oe("آخر الإيصالات")+ce(t(10)):X("غير مصرح");let n=Dt({from:e+"-01",to:ot(e+"-01")}).filter(u=>!u.internal),a=n.filter(u=>u.cash&&!u.expense),r=n.filter(u=>u.expense),s=a.filter(u=>u.date===x()),i=new Map,o=qn(),l=ps();for(let u of s){let c=u.method||((d=L("receipt",u.receipt))==null?void 0:d.method)||"نقد";i.set(c,(i.get(c)||0)+u.cash)}return Sn([["wallet","تحصيل",()=>ht()],["calendar-check","دفع الشهر",()=>M(Qt)],["arrow-up-right","مصروف",()=>Ri()],["receipt","رسوم",()=>gs()]])+na(e,u=>Ie.length?we(Fa,u):M(Fa,u))+'<div class="grid three">'+dt("اتحصّل",q(U(a,"cash")),()=>M(ve,a,"تحصيل "+ut(e)))+dt("المصروفات",q(U(r,"expense")),()=>M(ve,r,"مصروفات "+ut(e)))+dt("الصافي",q(U(n,"cash")),()=>M(ve,n.filter(u=>u.cash),"صافي "+ut(e)))+"</div>"+ce(Y("عليهم فلوس",o.length?K(o.length,"طالب")+" • "+q(U(o,"total")):"كله مسدد",()=>M(ca),"hand-coins","",o.length?"gold":""),Y("تحصيل اليوم",[...i].map(([u,c])=>u+" "+q(c)).join(" • ")||"لسه مفيش تحصيل",()=>M(ve,s,"تحصيل اليوم"),"wallet"),l.length&&Y("مصروفات شهرية",l.length+" لسه متسجلتش الشهر ده",()=>M(Ii),"receipt","","gold"))+oe("آخر الإيصالات")+(ce(t(6))||X("لسه مفيش إيصالات"))+oe("تفاصيل أكتر")+ta([["refresh-cw","الاشتراكات",()=>M(Si)],["calendar-clock","الأقساط",()=>M(Co)],["chart-no-axes-combined","ملخص الشهر",()=>M(Ni,e)],["wallet","الخزائن",()=>M(xo)],["school","الاتفاقات",()=>M(So)],["chart-no-axes-combined","التوقعات",()=>M(jo)],["list-checks","كل الحركات",()=>M(ve,Dt(),"دفتر الحركات")],["search","تقرير بفلتر",()=>vo({})]])}function yt(e=x(),t="أسبوع",n=""){let a=["أسبوع","شهر"],r=t==="شهر",s=e.slice(0,8)+"01",i=new Set(H().map(g=>g.id)),o=B("lesson").filter(g=>i.has(g.g)&&(!n||g.g===n)&&(!g.cancel||!Le()&&!g.archived&&!g.pausedBy)&&(!Le()||Me(g.g,g.date).length)).sort((g,v)=>(g.date+g.time).localeCompare(v.date+v.time)),l=g=>g.cancel?xe(g,F(g.g),"اتلغت"+(g.cancelReason?" • "+g.cancelReason:""),()=>ho(g),ss(g.time),Ce("ملغاة")).replace('class="tile"','class="tile faded"'):ra(g,"day"),d=g=>[...o.filter(v=>v.date===g).map(v=>({time:v.time,html:l(v)})),...Ya(g,g,n).map(v=>({time:v.time||"",html:pr(v,"day")}))],u=g=>ce(d(g).sort((v,S)=>v.time.localeCompare(S.time)).map(v=>v.html)),c=Array.from({length:r?1:7},(g,v)=>V(e,v)),h=g=>[_(g),_(g).includes("/")?"":Qe(g)].filter(Boolean).join(" ");function m(){let g=(tn(s)+1)%7,v=+ot(s).slice(8),S=Array.from({length:g},()=>"<span></span>");for(let y=1;y<=v;y++){let D=e.slice(0,8)+String(y).padStart(2,"0"),O=o.filter(N=>N.date===D&&!N.cancel).length+Ya(D,D,n).length;S.push('<button type="button" data-a="'+At(()=>we(yt,D,t,n))+'" class="'+(D===e?"chosen ":"")+(D===x()?"now":"")+'" aria-label="'+D+" • "+O+'">'+y+(O?"<i>"+O+"</i>":"")+"</button>")}return'<section class="month"><div class="monthNames">'+[6,0,1,2,3,4,5].map(y=>"<b>"+Dn()[y].replace(/^ال/,"").slice(0,te()?3:9)+"</b>").join("")+'</div><div class="monthDays">'+S.join("")+"</div></section>"}let w=g=>r?g<0?V(s,-1).slice(0,8)+"01":V(ot(s),1):V(e,7*g),j=r?new Intl.DateTimeFormat(te()?"en-GB":"ar-EG",{month:"long",year:"numeric",timeZone:"UTC"}).format(new Date(s+"T12:00:00Z")):Qe(e)+" — "+Qe(V(e,6));return"<h2>الجدول</h2>"+Gt(a,a.indexOf(t),g=>we(yt,e,a[g],n))+'<div class="stepper">'+ye("chevron-right","السابق",()=>we(yt,w(-1),t,n))+C(j,()=>T("تاريخ العرض",[["date","اليوم","date",e,!0],["g","المجموعة",[["","كل المجموعات"],...pe(H())],n]],g=>we(yt,g.date,t,g.g),"عرض"),"calendar-days","link")+ye("chevron-left","التالي",()=>we(yt,w(1),t,n))+"</div>"+(n?ee(C(F(n)+" ✕",()=>we(yt,e,t),"users")):"")+(r?m():"")+c.map(g=>{let v=u(g);return v||r||g===x()?'<div class="dayHead">'+k(h(g))+"</div>"+(v||X("مفيش حصص")):""}).join("")+(!r&&!c.some(g=>d(g).length)?X("مفيش حصص في الأسبوع ده"):"")+(b("teach")?ee(C("إضافة موعد",()=>ln(n,null,e),"calendar-plus","primary"),C("إجازة",Oi,"calendar-off")):"")+(b("report")&&c.some(g=>u(g))&&!r?C("مشاركة جدول الأسبوع",()=>po(c,n),"share-2","soft full"):"")}function ln(e,t,n=x()){p(H().length,"أنشئ مجموعة أولًا");let a=t!=null&&t.series?B("lesson").filter(r=>r.series===t.series&&!r.cancel&&r.date>=t.date):[];T(t?"تغيير الميعاد":"ميعاد جديد",[!t&&["g","المجموعة",pe(H()),e,!0],["date","التاريخ","date",t&&t.date>=x()?t.date:n,!0],["time","الساعة","time",(t==null?void 0:t.time)||Qn(),!0],a.length>1&&["scope","التغيير يشمل",["هذه الحصة","هذه وما بعدها"]],["topic","عنوان الدرس • اختياري","text",t==null?void 0:t.topic],["more","تفاصيل إضافية","more"],["kind","نوع الموعد",["درس","مراجعة","امتحان"],t==null?void 0:t.kind],!t&&["n","عدد مرات التكرار الأسبوعي","int",1,!0],["address","عنوان زيارة منزلية","text",t==null?void 0:t.address],["fare","تكلفة الانتقال التقديرية","cash",Xe((t==null?void 0:t.fare)||0)]],r=>{let s=r.scope==="هذه وما بعدها",i=(t==null?void 0:t.series)||P(),o=t?s?a:[t]:Array(r.n<=104?r.n:0).fill(null);p(o.length&&!o.some(c=>c==null?void 0:c.closed),"راجع التكرار والحصص المغلقة");let l=o.filter(Boolean).map(c=>c.id),d=[];for(let[c,h]of o.entries()){p(!(h!=null&&h.started),"لا يمكن نقل حصة بدأت");let m=V(r.date,h?(Date.parse(h.date)-Date.parse(t.date))/864e5:c*7),w={...h||f.lesson(r.g,m,r.time),series:i,date:m,time:r.time,kind:r.kind,topic:r.topic,address:r.address,fare:r.fare,original:(h==null?void 0:h.original)||h||void 0};h!=null&&h.clash&&Object.assign(w,{cancel:!1,clash:!1,cancelReason:""}),s&&(h!=null&&h.slot)&&(w.slot={date:m,time:r.time}),d.push(f.schedule(w,d,l))}f.commit("teach",d,"موعد");let u=d[0];!t||!b("report")||(me(),Ut(u.g,"ميعاد حصة "+F(u.g)+" اتغيّر من "+Ge(t.date)+" الساعة "+de(t.time)+" إلى "+Ge(u.date)+" الساعة "+de(u.time)+(s?"، وده الميعاد الثابت من هنا ورايح.":".")+`
`+E().name,"لو عايز تبلّغ الأهالي بالميعاد الجديد، راجع الرسالة وابعتها."))})}function ms(e){f.require("teach",e.g);let t=e.series?B("lesson").filter(s=>s.series===e.series&&!s.cancel&&!s.started&&s.date>=e.date):[],n=e.started?B("attendance","l",e.id):[],a=n.filter(s=>s.fee||s.units),r=a.filter(s=>{var i;return((i=s.policy)==null?void 0:i.retainOnCancel)&&!s.makeup});T("إلغاء الحصة",[["reason","سبب الإلغاء","text",e.date<x()&&!e.started?"لم تُعقد":"اعتذار",!0],!e.started&&t.length>1&&["scope","الإلغاء يشمل",["هذه الحصة","هذه وما بعدها"]],b("report")&&e.date>=x()&&["tell","جهّز رسالة للأهالي بعد الإلغاء","check"]],s=>{var i;if(e.started)f.mark(e.id,n,!0,s.reason);else if(s.scope==="هذه وما بعدها"){Wn(t,s.reason);let o=B("lesson").filter(l=>l.series===e.series&&l.repeat);o.length&&f.commit("teach",o.map(l=>({...l,repeat:!1})),"إيقاف التكرار")}else Wn([e],s.reason);he("اتلغت"),((i=Ie.slice(-1)[0])==null?void 0:i.page)===tt&&Ie.pop(),s.tell&&(me(),Ut(e.g,"نعتذر، حصة "+F(e.g)+" "+Ge(e.date)+" الساعة "+de(e.time)+` اتلغت.
`+E().name))},"تأكيد الإلغاء","<p>"+k(F(e.g)+" • "+_(e.date)+" • "+de(e.time))+"</p>"+(e.started?"<p>حسب شروط كل اشتراك وقت التسجيل، ستُعكس الخصومات لعدد "+(a.length-r.length)+" وستبقى لعدد "+r.length+". تُعاد حقوق التعويض المستخدمة ولا تُسجَّل دفعة نقدية.</p>":""))}function ho(e){Ye(F(e.g),_(e.date)+" • "+de(e.time)+" • ملغاة"+(e.cancelReason?" • "+e.cancelReason:""),[b("teach",e.g)&&!e.started&&["رجّع الحصة للجدول",()=>{f.commit("teach",[f.schedule({...e,cancel:!1,clash:!1,cancelReason:""})],"رجوع حصة ملغاة"),me()},"rotate-ccw","primary full"],["صفحة المجموعة",()=>M(on,e.g),"users"]])}function Oi(){f.require("teach"),T("إجازة",[["from","من يوم","date",x(),!0],["to","لحد يوم","date",x(),!0],["g","المجموعة",[["","كل المجموعات"],...pe(H())]],["reason","السبب","text","إجازة",!0]],e=>{p(e.from<=e.to,"تاريخ النهاية قبل البداية");let t=Ve().filter(n=>!n.started&&!n.closed&&n.date>=e.from&&n.date<=e.to&&(!e.g||n.g===e.g)&&b("teach",n.g));p(t.length,"مفيش حصص في الفترة دي"),J("تأكيد الإجازة",K(t.length,"حصة")+" هتتلغي في "+K(new Set(t.map(n=>n.g)).size,"مجموعة")+"، والمواعيد الأسبوعية بعد الإجازة هتفضل زي ما هي.",()=>{Wn(t,e.reason);let n=e.reason+(e.to===e.from?" يوم "+Ge(e.from):" من "+Ge(e.from)+" لحد "+Ge(e.to))+`، ومفيش حصص في الفترة دي.
`+E().name;he("اتلغت "+K(t.length,"حصة")),b("report")&&(me(),Ut(e.g,n))},"إلغاء الحصص")},"مراجعة")}function po(e,t){let n=Ve().filter(r=>(!t||r.g===t)&&e.includes(r.date)),a=e.map(r=>{let s=n.filter(i=>i.date===r);return s.length?Ge(r)+`
`+s.map(i=>"• "+de(i.time)+" "+F(i.g)).join(`
`):""}).filter(Boolean).join(`

`);Ut(t,`جدول الحصص

`+a+`

`+E().name)}function mo(){return"<h2>زيارات منزلية</h2>"+Z("الزيارة هي أي حصة متسجل لها عنوان. اضغط عليها علشان تفتح الخريطة.")+(ce(Ve().filter(e=>e.address&&!e.closed).map(e=>Y(F(e.g)+" • "+e.address,[_(e.date)+" "+de(e.time),e.travel&&"اتحرك قبلها بـ "+K(e.travel,"دقيقة"),b("finance")&&"صافي تقديري "+q(e.terms.price-(e.fare||0))].filter(Boolean).join(" • "),()=>Yt("","geo:0,0?q="+encodeURIComponent(e.address)),"map-pin")))||X("اكتب عنوان الزيارة في تفاصيل ميعاد الحصة"))}function si(e,t=-1){var r;let n=e.parents||[],a=n[t]||{};T(t<0?"ولي أمر تاني":a.name,[["name","الاسم","text",a.name,!0],["phone","الهاتف","tel",a.phone,!0],["relation","صلة القرابة","text",a.relation],["pref","تفضيل التواصل",["واتساب","مشاركة","لا تواصل"],a.pref],["reports","تلقي التقارير","check",(r=a.reports)!=null?r:!0],["finance","المعلومات المالية","check",a.finance],t>=0&&["remove","إزالة ولي الأمر","check"]],s=>{let i=n.slice();t<0?i.push(s):s.remove?i.splice(t,1):i[t]=s,f.commit("roster",[{...e,parents:i}],"ولي أمر")})}function fo(e,t){T("العضوية",[["old","العضوية",[["","إضافة عضوية"],...t.map(n=>[n.id,F(n.g)])]],["g","المجموعة التالية",[["","إيقاف أو انسحاب"],...pe(H())]],["date","تاريخ السريان","date",x(),!0],["returnOn","عودة تلقائية بعد الإيقاف المؤقت • اختياري","date"],["reason","السبب أو الحالة"]],n=>{let a=[],r=L("member",n.old);n.returnOn&&(p(r&&!n.g&&n.returnOn>n.date,"اختر عضوية للإيقاف وتاريخ عودة بعد تاريخ السريان"),p(!r.end||n.returnOn<r.end,"يجب أن تسبق العودة نهاية العضوية"),a.push({t:"member",id:P(),s:e.id,g:r.g,start:n.returnOn,end:r.end,resumedFrom:r.id})),r&&(p(r.start<=n.date&&!B("attendance","s",e.id).some(s=>s.g===r.g&&s.date>=n.date),"توجد سجلات لاحقة أو تاريخ غير صحيح"),a.push({...r,end:n.date,reason:n.reason})),n.g&&(f.capacity(n.g,n.date),p(!f.members(n.g,n.date).some(s=>s.s===e.id),"عضوية مكررة"),a.push({t:"member",id:P(),s:e.id,g:n.g,start:n.date})),p(a.length,"اختر عضوية"),f.commit("roster",a,"تغيير العضوية")})}function go(e){T("شروط الطالب",[["special","السعر الخاص • فارغ للإلغاء","text",e.special==null?"":Xe(e.special)],["from","يسري من","date",e.from||x(),!0],["pct","خصم ٪ • ١٠٠ للمنحة","int",e.pct||0],["off","خصم ثابت","cash",Xe(e.off||0)],["limit","حد الدين • فارغ لتعطيله","text",e.limit==null?"":Xe(e.limit)]],t=>{p(t.pct<=100,"النسبة بحد أقصى ١٠٠"),f.commit("finance",[{...e,...t,special:t.special?Yn(t.special):null,limit:t.limit?Yn(t.limit):null}],"شروط السعر")})}function wo(){f.require("book");let e=B("booking").filter(i=>{var o;return!((o=L("group",i.g))!=null&&o.archived)&&b("book",i.g)}),t=i=>["مؤكد","اعتذار"].includes(i.status),n=e.filter(i=>!t(i)).sort((i,o)=>(i.until||i.follow||"").localeCompare(o.until||o.follow||"")),a=e.filter(t).reverse(),r=i=>n.filter(o=>o.status==="انتظار"&&o.g===i).sort((o,l)=>o.at.localeCompare(l.at))[0],s=i=>{var o;return xe(i,i.name,[i.status,F(i.g),_(i.until||i.follow)].filter(Boolean).join(" • "),()=>yo(i),"calendar-clock",i.status==="انتظار"&&((o=r(i.g))==null?void 0:o.id)===i.id?Ce("أول الانتظار"):"")};return"<h2>الحجوزات</h2>"+Be("استفسار جديد",()=>T("استفسار",[["name","الاسم","text","",!0],["phone","الهاتف","tel"],["g","المجموعة",pe(H()),null,!0],["source","عرفنا منين؟"],["follow","ميعاد المتابعة","date",x()]],i=>f.commit("book",[{...i,t:"booking",id:P(),status:"استفسار"}],"استفسار")))+H().map(i=>{let o=r(i.id),l=n.filter(d=>d.g===i.id&&d.status==="مؤقت"&&d.until>=x()).length;return!o||l+f.members(i.id).length>=i.capacity?"":Y("مقعد متاح • "+i.name,"أول الانتظار • "+o.name,()=>J("نقل لحجز مؤقت",o.name+" • يومان بدون عربون",()=>{f.capacity(i.id,x()),f.commit("book",[{...o,status:"مؤقت",until:V(x(),2)}],"نقل من الانتظار")}),"bell")}).join("")+(ce(n.map(s))||X("مفيش حجوزات مفتوحة"))+(a.length?'<details class="more"><summary>حجوزات انتهت • '+a.length+"</summary>"+ce(a.map(s))+"</details>":"")}function yo(e){let t=(n,a={},r=[])=>f.commit("book",[{...e,...a,status:n},...r],"حجز • "+n);if(e.status==="مؤكد")return M(qe,e.s);if(e.status==="اعتذار")return J("حجز مغلق",e.name+" • "+_(e.at.slice(0,10)),()=>{},"إغلاق");T(e.name,[["until","مهلة الحجز","date",e.until||V(x(),2),!0],b("pay")&&e.status!=="مؤقت"&&["deposit","عربون نقدي","cash","0"]],n=>{f.capacity(e.g,x(),e.id),p(n.until>=x(),"انتهت المهلة");let a=[];if(n.deposit){let r=P(),s={t:"entry",id:P(),label:"عربون "+e.name,booking:e.id,g:e.g,cash:n.deposit,receipt:r};a.push(s,{t:"receipt",id:r,method:"نقد",ref:e.name,number:B("receipt").length+1,items:[s]})}t("مؤقت",n,a),a.length&&M(Tn,a[1].id)},"تثبيت حجز مؤقت",Z("العربون بيرجع كامل لو اعتذر، وبيتحسب للطالب لما تأكد الحجز.")+ee(e.phone?C("اتصال",()=>Jn(e.phone),"phone"):"",e.status==="مؤقت"?C("تأكيد وتسجيل",()=>J("تسجيل الطالب",e.name,()=>M(qe,f.student(e.name,e.g,{phone:e.phone},x(),e)))):C("انتظار",()=>{t("انتظار"),me()}),C("اعتذار",()=>J("إلغاء الحجز","رد نقدي "+q(e.deposit),()=>{e.deposit&&f.require("refund",e.g),t("اعتذار",{},e.deposit?[{t:"entry",id:P(),g:e.g,booking:e.id,cash:-e.deposit,label:"رد عربون"}]:[])}),"","warn")))}function bo(e,t){p(!B("pass","s",t).some(n=>n.origin===e.id),"تم المنح"),T("منح تعويض",[["until","صالح حتى","date",V(x(),14),!0],["max","الاستخدامات","int",1,!0],["paid","حسب التسعير العادي","check"]],n=>f.commit("attend",[{...n,t:"pass",id:P(),s:t,g:e.g,origin:e.id,uses:[]}],"حق تعويض"))}function ko(e){return Pe("pass",e).map(t=>Y(F(t.g),"متبقي "+(t.max-t.uses.length)+" • "+t.until,()=>{f.require("attend",t.g);let n=L("lesson",t.origin),a=Ve().filter(r=>!r.closed&&r.date>=x()&&r.date<=t.until&&r.id!==n.id&&!t.uses.includes(r.id)&&(!n.topic||r.topic===n.topic)&&r.terms.subject===n.terms.subject&&Rt(r).length<r.terms.capacity&&!Rt(r).some(s=>s.id===e));T("حجز تعويض",[["booked","الحصة",[["","إلغاء الحجز"],...a.map(r=>[r.id,F(r.g)+" "+r.date+" "+r.time])]]],r=>f.commit("attend",[{...t,...r}],"حجز تعويض"))},"refresh-cw",t.booked?Ce("محجوز"):"")).join("")||X("لا توجد حقوق تعويض")}function zi(e,t=!1){let n=L("lesson",e),a=n.g,r=Rt(n),s=t?e:a,i=L("layout",s)||{t:"layout",id:s,g:a,cols:4,rows:Math.ceil(n.terms.capacity/4),map:{}},o=i.map,l=c=>{f.commit("attend",[{...i,...c}],"المقاعد"),me()},d=(c,h)=>{let m={...o};if(h&&h!=="X")for(let w in m)m[w]===h&&(m[w]=m[c]||"");m[c]=h,l({map:m})};function u(c){T("مقعد "+(c+1),[["s","التخصيص",[["","شاغر"],["X","معطّل"],...pe(r)],o[c]]],h=>d(c,h.s))}return setTimeout(()=>{document.querySelectorAll("[data-seat]").forEach(c=>{c.ondragstart=h=>h.dataTransfer.setData("text/plain",c.dataset.seat),c.ondragover=h=>h.preventDefault(),c.ondrop=h=>{h.preventDefault();let m=o[h.dataTransfer.getData("text/plain")];m&&m!=="X"&&d(+c.dataset.seat,m)}})}),"<h2>"+(t?"توزيع الامتحان":"خريطة الجلوس")+"</h2>"+ee(C("الأبعاد",()=>T("المقاعد",[["rows","الصفوف","int",i.rows],["cols","الأعمدة","int",i.cols],["aisle","ممر بعد العمود","int",i.aisle]],c=>{p(c.cols*c.rows>0&&c.rows*c.cols<=500,"حتى ٥٠٠ مقعد"),l(c)})),C("امتحان عشوائي",()=>{let c=Pt(r),h=Array.from({length:i.rows*i.cols},(j,g)=>g),m=h.filter(j=>o[j]!=="X");p(m.length>=c.length,"راجع عدد المقاعد المتاحة");let w=Object.fromEntries(h.filter(j=>o[j]==="X").map(j=>[j,"X"]));c.forEach((j,g)=>w[m[g]]=j.id),f.commit("attend",[{...i,id:e,map:w}],"توزيع امتحان"),we(zi,e,!0)}),C("طباعة",()=>M(()=>vt("كشف المقاعد",ue(["المقعد","الطالب"],Array.from({length:i.rows*i.cols},(c,h)=>{var m;return[h+1,o[h]==="X"?"معطل":((m=r.find(w=>w.id===o[h]))==null?void 0:m.name)||"شاغر"]})))),"printer"))+'<div style="overflow:auto"><div class="seat" style="grid-template-columns:repeat('+i.cols+',minmax(74px,1fr))">'+Array.from({length:i.rows*i.cols},(c,h)=>{var w;let m=r.find(j=>j.id===o[h]);return'<section draggable="true" data-seat="'+h+'" style="padding:2px;margin:0;'+(h%i.cols+1===i.aisle?"margin-left:14px":"")+'">'+C(m?m.name:o[h]==="X"?"معطل":"شاغر",()=>m&&!t?Lt(e,m.id,1):u(h),"",m&&Ae((w=_e(e,m.id))==null?void 0:w.state)?"primary full":"soft full")+C(String(h+1),()=>u(h),"pencil","link")+"</section>"}).join("")+"</div></div>"}function fs(e,t){T("ملاحظة",[["text","نص الملاحظة","area"],["file","تسجيل صوتي من ملف","file"]],async n=>{var a;p(n.text||n.file,"اكتب ملاحظة أو اختر ملفًا"),n.file&&p(n.file.type.startsWith("audio/"),"اختر ملفًا صوتيًا"),n.file=await cn(n.file),f.commit("attend",[{...n,t:"note",id:P(),s:e,l:t,g:(a=L("lesson",t))==null?void 0:a.g}],"ملاحظة")})}var da=()=>["g","المجموعة",[["","غير موزع"],...pe(H())]];function vo(e){T("فلاتر التقرير",[["from","من","date",e.from],["to","إلى","date",e.to],da(),["s","الطالب",[["","الكل"],...pe(Ue())]],["more","فلاتر تانية","more"],["method","الدفع",["",...cs]],["branch","الفرع"],["subject","المادة"],["family","الأسرة"],["box","الخزنة"]],t=>M(uo,t),"عرض")}function Co(){f.require("finance");let e=B("installment").filter(t=>f.inScope(t)&&b("finance",t.g,t.s)&&!t.cancel).sort((t,n)=>t.date.localeCompare(n.date));return"<h2>جدول الأقساط</h2>"+Be("تقسيط رسوم جديدة",()=>T("تقسيط رسوم جديدة",[Bn(),da(),["label","البند","text","قسط",!0],["total","إجمالي الرسوم","cash","",!0],["count","عدد الأقساط","int",3,!0],["date","أول استحقاق","date",x(),!0],["interval","الفاصل بالأيام","int",30,!0]],t=>{let n=La(t.total,t.date,t.count,t.interval);T("اعتماد جدول "+ne(t.s),[],()=>f.installments(t.s,t.g,t.total,t.date,t.count,t.interval,t.label),"اعتماد","<p>يُضاف كل قسط للرسوم في موعده عند فتح الحساب. لا تكرر رسومًا مسجلة بالفعل.</p>"+ue(["تاريخ الاستحقاق","القيمة"],n.map(a=>[a.date,q(a.amount)])))},"معاينة"))+(e.map(t=>{let n=L("entry",t.id);return Y(ne(t.s)+" • "+t.label,t.date+" • "+q(t.amount),()=>n?M(ve,[n],t.label):T("قسط لم يُحتسب بعد",[["date","التاريخ الجديد","date",t.date,!0],["cancel","إلغاء القسط","check"],["reason","السبب","text","",!0]],a=>f.commit("finance",[{...t,...a}],"تعديل قسط")),"calendar-clock",Ce(n?"احتُسب":t.date<=x()?"راجع حد الدين":"مجدول"))}).join("")||X("لا توجد أقساط"))}function Ni(e){f.require("finance");let t=e+"-01",n=ot(t),a=Dt({from:t,to:n}),r=Ze(a),s=new Map;for(let l of a){let d=l.g||"";s.has(d)||s.set(d,[]),s.get(d).push(l)}let i=[["صافي النقد",r.cash],["الرسوم",r.fee],["المصروفات والتكلفة والاتفاقات",r.expense+r.cost+r.due],["صافي الربح",r.profit]],o=Math.max(1,...i.map(l=>Math.abs(l[1])));return"<h2>ملخص الشهر</h2>"+na(e,l=>we(Ni,l))+"<section>"+i.map(([l,d])=>'<div class="row"><small class="grow">'+k(l)+"</small><b>"+k(q(d))+"</b></div>"+(ze?"":vn(Math.abs(d)*100/o))).join("")+C("كل حركات الشهر",()=>M(ve,a,"حركات "+ut(e)),"list-checks","soft full")+"</section>"+oe("الربح حسب المجموعة")+(ce([...s].map(([l,d])=>Y(l?F(l):"غير موزع",K(d.length,"حركة"),()=>M(ve,d,l?F(l):"غير موزع"),"receipt",'<b class="amount">'+k(q(Ze(d).profit))+"</b>")))||X("مفيش حركات في الشهر ده"))+"<small>الربح عند استحقاق الرسوم، بعد التكلفة والمصروفات ونصيب الشركاء. قيمة الباقة عند التفعيل.</small>"}function gs(e){T("رسوم على طالب",[Bn(e),["label","البيان",["امتحان","مذكرة","حصة","قسط","رصيد سابق","أخرى"]],["fee","المبلغ","cash","",!0],["more","المجموعة والتاريخ","more"],da(),["date","الاستحقاق","date",x(),!0]],n=>J("اعتماد الرسوم",ne(n.s)+" • "+n.label+" • "+q(n.fee),()=>f.commit("finance",[{...n,t:"entry",id:P()}],"رسوم")),"مراجعة");let t=()=>ke("g").value=ao(ke("s").value)||"";ke("s").onchange=t,t()}function Ri(e){T("مصروف",[["label","الفئة",["طباعة","انتقال","إيجار","رواتب","أخرى"]],["expense","المبلغ","cash","",!0],["repeat","ذكّرني كل شهر","check"],["more","تاريخ أو ملاحظة أو مرفق","more"],["date","التاريخ","date",x(),!0],!e&&da(),["ref","ملاحظة"],["file","مرفق اختياري","file"],["box","الخزنة","text","الرئيسية"]],async t=>{p(t.expense>0,"اكتب المبلغ"),p(t.date<=x(),"راجع تاريخ المصروف"),e&&(t.l=e.id,t.g=e.g),t.file=await cn(t.file),J("اعتماد المصروف",t.label+" • "+q(t.expense),()=>f.commit("finance",[{...t,t:"entry",id:P(),cash:-t.expense}],"مصروف"))},"مراجعة")}function Mo(e){let t=!e.source&&!e.receipt&&!e.item&&!e.sub&&!e.booking&&!e.partner&&!e.internal&&!e.reverse&&!B("entry").some(n=>n.reverse===e.id||n.appliedTo===e.id);T(e.label,[],()=>{},"إغلاق","<p>"+k([_(e.date),e.ref,e.box,q(e.cash||e.fee||e.due)].filter(Boolean).join(" • "))+"</p>"+ee(e.file?C("حفظ المرفق",()=>bn(e.file)):"",t&&b("refund")?C("عكس القيد",()=>T("قيد تصحيح",[["reason","السبب","text","",!0]],n=>{let a={...e,id:P(),date:x(),label:"عكس • "+n.reason,reverse:e.id};for(let r of["expense","cash","fee","cost","wallet","paid"])a[r]=-(e[r]||0);f.commit("refund",[a],"عكس قيد",e.id+"-reverse")}),"rotate-ccw","warn"):""))}function xo(){let e=Dt(),t=[...new Set(["الرئيسية",...e.map(n=>n.box)])];return"<h2>الخزائن</h2>"+Be("حركة خزنة",()=>T("تسجيل حركة",[["type","النوع",["افتتاحي","توريد داخلي","تسوية إضافة","تسوية خصم","إغلاق يومي"]],["box","الخزنة","text","الرئيسية",!0],["to","الخزنة المستلمة للتحويل"],["amount","المبلغ أو الجرد الفعلي","cash","",!0],["reason","البيان"]],n=>{let a={t:"entry",id:P(),box:n.box,internal:!0,label:n.type+" "+n.reason,cash:n.amount},r=[a];n.type==="توريد داخلي"&&(p(n.to&&n.to!==n.box,"اختر خزنة أخرى"),r.push({...a,id:P(),box:n.to}),a.cash*=-1),n.type==="تسوية خصم"&&(a.cash*=-1),n.type==="إغلاق يومي"&&(a.diff=n.amount-U(e.filter(s=>s.box===n.box),"cash"),a.label+=" • فرق "+q(a.diff),a.cash=0),J("تأكيد الحركة",a.label+" • "+q(n.amount),()=>f.commit("finance",r,a.label))}))+t.map(n=>{let a=e.filter(r=>r.box===n);return Y(n,q(U(a,"cash")),()=>M(ve,a,n),"wallet")}).join("")}function So(){return"<h2>السنتر والمساعدون</h2>"+Be("اتفاق جديد",()=>T("اتفاق",[["name","الاسم","text","",!0],["g","المجموعة",pe(H()),null,!0],["base","الأساس",["التحصيل","الاستحقاق","الحضور","الحصة","الساعة","ثابت","تسجيل"]],["rate","نسبة مئوية لأول اختيارين أو مبلغ","text","",!0],["items","احتساب المذكرات","check"]],e=>{e.rate=["التحصيل","الاستحقاق"].includes(e.base)?Number(se(e.rate)):Yn(e.rate),p(e.rate>0,"راجع القيمة"),f.commit("finance",[{...e,t:"agreement",id:P()}],"اتفاق")},"حفظ","<small>النسب بعد الخصم والرد. الحضور يستبعد التجربة. الثابت مرة لكل فترة تعتمدها.</small>"))+B("agreement").filter(e=>b("finance",e.g)).map(e=>{let t=B("entry").filter(a=>a.partner===e.id),n=Ze(t);return"<section><h3>"+k(e.name+" • "+e.base)+"</h3><p>المستحق "+q(n.due)+" • مدفوع "+q(n.settled)+" • متبقي "+q(n.outstanding)+"</p>"+ee(C("احتساب فترة",()=>T("فترة الاتفاق",[["start","من","date",x().slice(0,8)+"01",!0],["end","حتى","date",x(),!0]],a=>{p(a.start<=a.end&&!t.some(s=>s.start&&s.start<=a.end&&s.end>=a.start),"فترة متداخلة أو غير صالحة");let r=Ps(f,e,a.start,a.end);J("إثبات الاستحقاق",q(r),()=>f.commit("finance",[{...a,t:"entry",id:P(),partner:e.id,g:e.g,due:r,label:e.name}],"اتفاق"))})),C("سداد",()=>T("سداد",[["settled","المبلغ","cash",Xe(Math.max(0,n.outstanding))]],a=>{p(a.settled>0&&a.settled<=n.outstanding,"راجع المتبقي"),f.commit("finance",[{...a,t:"entry",id:P(),partner:e.id,g:e.g,cash:-a.settled,label:"سداد "+e.name}],"سداد اتفاق")})))+"</section>"}).join("")}function jo(){let e=B("sub").filter(a=>a.end>=x()&&a.end<=V(x(),30)&&b("finance",a.g)),t=B("booking").filter(a=>a.status==="مؤقت"&&a.until>=x()&&b("finance",a.g)),n=[...e.filter(a=>!a.transferredTo&&!L("log","renew-"+a.id)&&!L("log","family-"+a.familyId)).map(a=>[ne(a.s),a.end,a.familyId?a.share:rt(a.plan,L("student",a.s),V(a.end,1))]),...t.map(a=>[a.name,a.until,L("group",a.g).price])];return"<h2>توقعات ٣٠ يومًا</h2><small>بفرض تجديد كل اشتراك وتأكيد الحجوزات المؤقتة بسعر المجموعة.</small>"+ue(["الاسم","الموعد","التقدير"],n.map(([a,r,s])=>[a,r,q(s)]))+"<h3>"+q(n.reduce((a,r)=>a+r[2],0))+"</h3>"}function Fi(e="الكل"){let t=["الكل","حجز","استلم ولم يدفع","مدفوع بانتظار التسليم","مكتمل","مجاني","مرتجع"];return"<h2>المذكرات والمخزون</h2>"+ee(C("صنف جديد",()=>T("إضافة صنف",[["name","المذكرة","text","",!0],["initial","الكمية","int",0],["price","سعر البيع","cash"],["cost","تكلفة النسخة","cash"],["more","الفرع والإصدار والتنبيه","more"],["branch","الفرع","text",f.user.branch||"الرئيسي"],["edition","الإصدار والدفعة"],["min","نبّهني لما يفضل كام نسخة","int",3]],n=>f.commit("finance",[{...n,t:"product",id:P()}],"صنف")),"plus",jt().length?"soft":"primary"),jt().length?C("تسليم أو حجز",()=>ws(),"package"):"")+(jt().length?"":X("سجّل المذكرات والكتب اللي بتبيعها، وتابع مين استلم ومين دفع"))+jt().map(n=>{let a=In(f,n.id),r=B("order").filter(i=>i.product===n.id&&!i.returned&&i.delivered),s=r.filter(i=>!i.price).length*n.cost;return xe(n,Ha(n),[n.edition,q(n.price),r.length&&"الربح "+q(U(r,"price")-r.length*n.cost),s&&"تكلفة المجاني "+q(s)].filter(Boolean).join(" • "),()=>T("حركة مخزون",[["label","المعاملة",["توريد","تالف","جرد فعلي","نقل"]],["qty","عدد النسخ","int",1,!0],["to","إلى",[["","اختر للنقل"],...pe(jt().filter(i=>i.id!==n.id).map(i=>({...i,name:Ha(i)})))]]],i=>{let o=i.label==="جرد فعلي"?i.qty-a:i.label==="توريد"?i.qty:-i.qty;p(o+a>=0,"المخزون لا يكفي");let l=[{...i,t:"movement",product:n.id,id:P(),qty:o}];i.label==="نقل"&&(p(i.to,"حدد الوجهة"),l.push({...l[0],product:i.to,qty:-o,id:P()})),f.commit("finance",l,i.label)}),"package",Ce("باقي "+a+(a<=n.min?" • اطلب":"")))}).join("")+(B("order").length?Gt(t,t.indexOf(e),n=>we(Fi,t[n])):"")+B("order").filter(n=>(e==="الكل"||n.status===e)&&jt().some(a=>a.id===n.product)).map(n=>Y(ne(n.s),L("product",n.product).name+" • "+n.status,()=>{if(n.returned)return M(ve,B("entry").filter(a=>a.item===n.id),"تسوية مرتجع");T("حركة النسخة",[["act","الإجراء",[...n.sold?[]:["تسليم آجل","تسليم ودفع","تسليم من المحفظة","مجاني","دفع"],...n.sold&&!n.delivered?["تسليم"]:[],...n.sold&&n.price&&!n.paid?["دفع","من المحفظة"]:[],...n.sold?["رد"]:[]]]],a=>J("تأكيد",a.act+" • "+ne(n.s),()=>Aa(f,n,a.act)))},"book-open")).join("")}var Ha=e=>e.name+(e.branch&&e.branch!=="الرئيسي"?" • "+e.branch:"");function jt(){return B("product").filter(e=>!f.user.branch||e.branch===f.user.branch)}function ws(e,t){p(jt().length,"سجّل صنفًا من المذكرات أولًا"),T("نسخة مذكرة",[Bn(e),["product","الصنف",pe(jt().map(n=>({...n,name:Ha(n)+" • "+q(n.price)})))],["act","الإجراء",["حجز","تسليم آجل","تسليم ودفع","تسليم من المحفظة","دفع","مجاني"]]],n=>J("مراجعة النسخة",ne(n.s)+" • "+n.act,()=>{var a;return Aa(f,{...n,id:P(),l:t,g:(a=L("lesson",t))==null?void 0:a.g},n.act)}))}var Kn=["الاسم","الهاتف","الصف","الكود"];function bt(e,t,n="Excel"){f.require("export"),f.commit("export",[],"تصدير "+e),n==="Excel"?dn(e+".xlsx","application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",Us(t)):dn(e+".csv","text/csv",Vs(t))}function Lo(e=Ue()){let t=n=>B("member","s",n.id).filter(a=>{var r;return $e(a,x())&&b("read",a.g,n.id)&&!((r=L("group",a.g))!=null&&r.archived)}).map(a=>F(a.g)).join(" • ");T("تصدير الكشف",[["type","الصيغة",["Excel","CSV"]],["phone","تضمين أرقام الهواتف","check"]],n=>bt("الطلاب",[[...Kn,"المجموعة",...n.phone?["هاتف الطالب"]:[]],...e.map(a=>[a.name,n.phone?a.phone:"",a.grade,a.code,t(a),...n.phone?[a.studentPhone]:[]])],n.type),"تصدير",Z(K(e.length,"طالب")))}function Hi(e){if(!H().length)return et();T("استيراد طلاب",[["g","المجموعة",pe(H()),e,!0],["file","ملف CSV أو XLSX","file","",!0]],async t=>{p(t.file.size<=5e6,"الحد ٥ ميجا");let[n,...a]=Ys(new Uint8Array(await t.file.arrayBuffer()));p(n&&a.length,"لم يتم العثور على صفوف");let r=n.map((o,l)=>[l,o||"عمود "+(l+1)]),s=(o,l)=>{let d=n.findIndex(u=>o.test(Q(u)));return d<0?l&&n.length<=l?"":l:d},i=[/اسم|name/,/هاتف|تليفون|موبايل|رقم|phone|mobile/,/صف|مرحله|grade|class/,/كود|code/];T("مطابقة الأعمدة",["name","phone","grade","code"].map((o,l)=>[o,Kn[l],l?[["","تجاهل"],...r]:r,s(i[l],l)]),o=>{let{accepted:l,errors:d}=Ta(a,o,Ue());T("مراجعة الاستيراد",[],()=>Gi(t.g,l,"استيراد"),"إضافة "+K(l.length,"طالب"),"<p>المرفوض "+d.length+" • تشابه الاسم أو الهاتف لا يدمج الطلاب</p>"+ue(["الاسم","الهاتف","تنبيه"],l.slice(0,80).map(u=>[u.name,u.phone,u.similar?"تشابه":""]))+(d.length?ue(["صف","الاسم","الهاتف","المشكلة"],d.slice(0,50))+(b("export")?C("تقرير المرفوض",()=>bt("المرفوض",d,"CSV")):""):""))},"معاينة")},"التالي",Z("أول صف في الملف لازم يكون عناوين الأعمدة.")+(b("export")?C("قالب Excel",()=>bt("قالب",[Kn]),"download"):""))}function Gi(e,t,n){p(t.length,"لا توجد صفوف جديدة");let a=x(),r=B("booking","g",e).filter(d=>d.status==="مؤقت"&&d.until>=a),s=L("group",e),i=t.length+f.members(e).length+r.length,o=[];s.capacity<i&&(p($(),"عدّل السعة قبل الاستيراد"),o.push({...s,capacity:i}));let l=E().serial||0;for(let{similar:d,...u}of t){let c=P();o.push({...u,grade:u.grade||s.grade,t:"student",id:c,start:a,code:String(1e3+ ++l),token:P()},{t:"member",s:c,g:e,id:P(),start:a})}f.commit("roster",[...o,{...E(),serial:l}],n),he("اتضاف "+K(t.length,"طالب"))}function Bo(e){return e.split(`
`).map(t=>{var s;let n=se(t).replace(/[\u200e\u200f\u202a-\u202e\u2066-\u2069]/g,""),a=((s=n.match(/(\+|00)?\d[\d\s-]{5,17}\d/))==null?void 0:s[0])||"";return[n.replace(a," ").replace(/^\s*\d{1,3}\s*[-.)•–:\\/]*\s*/,"").replace(/[\t,،;|]+/g," ").replace(/^[\s•*–.-]+|[\s•–.:-]+$/g,"").replace(/\s+/g," "),a]}).filter(t=>t[0]||t[1])}function ua(e){if(!H().length)return et();T("لصق قايمة أسماء",[["g","المجموعة",pe(H()),e,!0],["names","اكتب كل طالب في سطر، ورقم ولي الأمر جنبه لو موجود","area","",!0]],t=>{let{accepted:n,errors:a}=Ta(Bo(t.names),{name:0,phone:1},Ue()),r=n.map(({importKey:i,...o})=>o),s=L("group",t.g).capacity<r.length+f.members(t.g).length;T("مراجعة الأسماء",[],()=>Gi(t.g,r,"إضافة أسماء"),"إضافة "+K(r.length,"طالب"),Z(F(t.g)+(s?" • السعة هتزيد علشان تكفي العدد":""))+ue(["الاسم","الهاتف","تنبيه"],r.map(i=>[i.name,i.phone,i.similar?"اسم أو رقم مشابه موجود":""]))+(a.length?"<p>سطور محتاجة مراجعة</p>"+ue(["سطر","الاسم","الهاتف","المشكلة"],a.map(([i,...o])=>[i-1,...o])):""))},"مراجعة",Z("مثال: أحمد محمد 01012345678 — تقدر تنسخ القايمة من واتساب أو إكسل وتلصقها هنا.")),ke("names").rows=8}async function cn(e,t=!1){if(!e)return null;let n=G?G.attachmentLimit():2e6;p(e.size<=n,n<2e6?"ذاكرة محدودة • الحد ١٨٠ كيلوبايت للمرفق":"الحد ٢ ميجا للملف"),t&&p(["image/png","image/jpeg","image/webp"].includes(e.type),"اختر PNG أو JPEG أو WebP");let a=St(new Uint8Array(await e.arrayBuffer()));return t?"data:"+e.type+";base64,"+a:{data:a,name:e.name,type:e.type}}function bn(e){dn(e.name,e.type||"application/octet-stream",Kt(e.data))}function Ga(e=!1){f.require("owner"),T("نسخة مشفّرة",[["pass","كلمة مرور • ٨ أحرف على الأقل","password","",!0],["repeat","التأكيد","password","",!0],["files","تضمين المرفقات والصور","check",!0]],async t=>{p(t.pass.length>=8&&t.pass===t.repeat,"راجع كلمة المرور والتأكيد");let n=f.rows();t.files||(n=n.filter(r=>r.t!=="pdf")),t.files||(n=JSON.parse(JSON.stringify(n,(r,s)=>["photo","file","logo","sign","image","audio"].includes(r)?void 0:s)));let a=await Hs(n,t.pass);if(e===!0){p(G&&be==="main"&&$()&&!He,"اختر الدفتر الأساسي"),G.driveBackup(St(a)),f.commit("owner",[],"طلب حفظ نسخة مشفرة على Drive");return}dn("LessonBook-"+x()+".lbk","application/octet-stream",a),f.commit("owner",[{...E(),backupAttempt:x()}],"إنشاء نسخة")},e===!0?"فتح Google Drive":"اختيار مكان الحفظ",(e===!0?"<p>اختر حسابك ومجلدك ثم اضغط حفظ في Drive. راجع اكتمال الرفع قبل حذف أي بيانات.</p>":"")+"<p>فقدان كلمة المرور يمنع استعادة النسخة. احتفظ بها منفصلة واختبر الملف بعد الحفظ.</p>")}function Vi(){f.require("owner"),T("استعادة نسخة",[["file","اختر ملف lbk","file","",!0],["pass","كلمة مرور النسخة","password","",!0]],async e=>{let t;try{t=await Gs(new Uint8Array(await e.file.arrayBuffer()),e.pass)}catch{throw Error("تعذّر التحقق من الملف أو كلمة المرور. البيانات لم تتغير.")}Ui(t)},"تحقق ومعاينة")}function Ui(e){let t=new Wt(e);p(t.cfg.name,"لا توجد نسخة محفوظة"),J("استبدال الدفتر",t.cfg.name+" • "+t.cfg.currency+" • صافي النقد "+(Ze(t.all("entry")).cash/10**_t(t.cfg.currency)).toFixed(_t(t.cfg.currency))+" • "+K(t.all("student").length,"طالب")+" • "+K(t.all("lesson").length,"حصة")+" • "+K(t.all("entry").length,"حركة")+". النسخة هتحل محل البيانات الحالية.",()=>{!G&&be==="main"&&Vn("safety",f.rows(),!0);let n=e.map(a=>a.t==="settings"?{...a,bio:!1,notify:!1,alerts:!1}:a);Vn(be,n,!0),zt(be)},"تأكيد الاستعادة")}async function kn(e,t){return p(/^\d{4,12}$/.test(se(e)),"اكتب من ٤ إلى ١٢ رقمًا"),St(await Nn(se(e),new TextEncoder().encode(t)))}var W=(e,t)=>te()?t:e;function Yi(){return f.require("owner"),'<h2>الإعدادات</h2><div class="menuList">'+Y(W("بيانات المدرّس","Teacher profile"),W("الاسم والتواصل والشعار والتوقيع والكارنيه","Name, contact, logo, signature and card"),()=>ct("profile"),"user-round")+Y(W("الأمان","Security"),W("تسجيل الدخول والرمز والبصمة وصلاحيات المستخدمين","Sign-in, PIN, biometrics and permissions"),()=>M($i),"shield-check")+Y(W("المظهر واللغة","Display and language"),W("اللون والخط وحجمه ولغة التطبيق","Colors, font, text size and language"),()=>ct("display"),"sun")+Y(W("النسخ والاستعادة","Backup and restore"),W("حفظ الدفتر واسترجاعه وتذكير النسخ","Save, restore and schedule reminders"),()=>M(Va),"database")+(G&&be==="main"?Y(W("الإشعارات","Notifications"),W("الحصص والامتحانات والزيارات","Lessons, exams and visits"),()=>ct("alerts"),"bell"):"")+Y(W("تفضيلات الدفتر","Ledger preferences"),W("العملة والتوقيت والأقسام الظاهرة","Currency, time zone and visible tools"),()=>ct("ledger"),"settings")+"</div>"+ee(C("سياسة الخصوصية",Ls,"shield-check","link"),C("عن المطوّر",Bs,"user-round","link"))}function $i(){return f.require("owner"),"<h2>"+W("الأمان","Security")+"</h2>"+el()+'<div class="menuList">'+Y(W("الرمز والبصمة","PIN and biometrics"),W("تعيين رمز المالك ووقت القفل التلقائي","Owner PIN and automatic lock"),()=>ct("security"),"lock")+Y("المستخدمون",W("الدعوات والأدوار وصلاحيات الوصول","Invitations, roles and access"),()=>M(Zi),"users")+Y("سجل التدقيق",W("راجع من نفّذ كل عملية ووقت تنفيذها","Review who did what and when"),()=>M(_o),"clipboard-list")+(E().pin?Y("قفل وتبديل",W("اقفل الدفتر أو ادخل بحساب آخر","Lock or switch users"),ha,"lock"):"")+"</div>"}function Va(){return f.require("owner"),"<h2>"+W("النسخ والاستعادة","Backup and restore")+'</h2><div class="menuList">'+Y("نسخة احتياطية",W("حفظ ملف مشفّر بكلمة مرور","Save an encrypted file"),()=>Ga(),"download")+(G&&be==="main"?Y("نسخة على Google Drive",W("اختر الحساب والمجلد في Drive","Choose your Drive account and folder"),()=>Ga(!0),"upload"):"")+Y("استعادة نسخة",W("اختيار ملف ومراجعة البيانات قبل الاستبدال","Review a file before restoring"),Vi,"rotate-ccw")+Y(W("تذكير النسخ","Backup reminders"),W("تحديد عدد الأيام بين التذكيرات","Choose the interval in days"),()=>ct("backup"),"bell")+(be==="main"?Y("العودة لنسخة الأمان",W("مراجعة الدفتر السابق للاستعادة","Review the previous ledger"),()=>Ui($a("safety")),"database"):"")+"</div>"}function ct(e){var d;f.require("owner");let t=E(),n={profile:[W("بيانات المدرّس","Teacher profile"),"name specialty center contact location logo clearLogo sign color"],display:[W("المظهر واللغة","Display and language"),"mode language fontFace fontScale fontPreview theme"],security:[W("الرمز والبصمة","PIN and biometrics"),"pin bio timeout"],ledger:[W("تفضيلات الدفتر","Ledger preferences"),"currency tz scoring stock visits bookings"],backup:[W("تذكير النسخ","Backup reminders"),"remind"],alerts:[W("الإشعارات","Notifications"),"alerts lead notify"]},[a,r]=n[e],s=[["mode",te()?"Appearance":"المظهر",[!G&&["",te()?"Follow the device":"حسب الجهاز"],["light",te()?"Light":"فاتح"],["dark",te()?"Dark":"غامق"]].filter(Boolean),t.mode||(G?"light":"")],["language","لغة التطبيق • Language",[["ar","العربية"],["en","English"]],t.language||"ar"],["fontFace",te()?"App font":"خط التطبيق",[["noto",te()?"Noto (default)":"دفترينو • Noto"],["cairo","Cairo"],["phone",te()?"Follow phone font":"اتباع خط الهاتف"]],t.fontFace||"noto"],["fontScale",te()?"Text size":"حجم الخط",va.map((u,c)=>[String(u),(te()?["Small","Default","Medium","Large","Extra large"]:["صغير","افتراضي","متوسط","كبير","كبير جدًا"])[c]+" • "+u+"%"]),t.fontScale||"100"],["fontPreview",'<div class="fontPreview"><small>'+(te()?"Preview":"معاينة الخط")+"</small><strong>"+(te()?"Today’s attendance":"كشف حضور اليوم")+"</strong><div>"+(te()?"Present 18 • Absent 2":"حاضر ١٨ • غائب ٢")+"</div></div>","html"],["theme","لون التطبيق",Object.entries(Zt).map(([u,c])=>[u,c[0]]),t.theme||"daftarino"],["name","اسم المدرس","text",t.name,!0],["specialty","المادة والتخصص","text",t.specialty],["center","اسم السنتر","text",t.center],["contact","هاتف التواصل المطبوع","tel",t.contact],["location","العنوان المختصر","text",t.location],["logo","الشعار من ملف","file"],t.logo&&["clearLogo","حذف الشعار","check"],["color","لون الكارنيه","color",t.color||"#503CE4"],["currency","العملة",[["EGP","جنيه مصري"],["SAR","ريال سعودي"],["AED","درهم إماراتي"],["KWD","دينار كويتي"],["BHD","دينار بحريني"],["OMR","ريال عماني"],["JOD","دينار أردني"],["QAR","ريال قطري"],["TND","دينار تونسي"],["MAD","درهم مغربي"],["IQD","دينار عراقي"],["LYD","دينار ليبي"],["USD","دولار"]],t.currency],["tz","المنطقة الزمنية",[["Africa/Cairo","القاهرة"],["Asia/Riyadh","الرياض"],["Asia/Dubai","دبي"],["Asia/Kuwait","الكويت"],["Asia/Amman","عمّان"],["Asia/Baghdad","بغداد"],["Africa/Tunis","تونس"],["Africa/Casablanca","الدار البيضاء"],["UTC","UTC"]],t.tz],["sign","التوقيع من ملف","file"],(G==null?void 0:G.supportsBio())&&["bio","السماح لأي بصمة مسجلة بالجهاز بفتح حساب المالك","check",t.bio],["pin","تعيين رمز المالك أو تغييره","password"],["timeout","القفل بعد دقائق من الخمول","int",t.timeout||5],["remind","تذكير النسخ بالأيام","int",t.remind||7],G&&be==="main"&&["notify","تنبيه التحرك للزيارات • توقيت تقريبي حسب النظام","check",t.notify],G&&be==="main"&&["alerts","تذكير الحصص والمراجعات والامتحانات","check",t.alerts],G&&be==="main"&&["lead","قبل الموعد بالدقائق","int",(d=t.lead)!=null?d:60],...["scoring","stock","visits","bookings"].map((u,c)=>[u,["إظهار أزرار التقييم في كشف الحصة","إظهار المخزون","إظهار الزيارات","إظهار الحجوزات"][c],"check",t[u]!==!1])];if(T(a,r.split(" ").map(u=>s.find(c=>c&&c[0]===u)),async u=>{if(e==="ledger")p(u.currency===t.currency||!B("entry").length&&!H().length,"لا تغيّر عملة دفتر له أسعار أو حركات");else if(e==="security"){p(u.timeout>=1,"حدّد دقيقة واحدة على الأقل للقفل"),p(!u.bio||u.pin||t.pin,"عيّن رمز المالك قبل تفعيل البصمة");let c=u.pin?P():t.salt;u.pin=u.pin?await kn(u.pin,c):t.pin,u.salt=c}else if(e==="profile"){u.logo=u.logo?await ba(u.logo):u.clearLogo?null:t.logo,delete u.clearLogo;for(let c of["specialty","center","contact","location"])p(u[c].length<=60,"اختصر بيانات الطباعة إلى ٦٠ حرفًا لكل سطر");u.sign=await cn(u.sign,!0)||t.sign}else e==="backup"&&p(u.remind>=1,"حدّد يومًا واحدًا على الأقل");f.commit("owner",[{...E(),...u}],"إعدادات • "+a),(e==="alerts"||e==="ledger")&&Oa(!!(u.alerts||u.notify))},"حفظ",e==="profile"?'<section class="identity">'+(t.logo?'<img class="previewPic" src="'+k(t.logo)+'">':nt("user-round"))+"<strong>"+k(t.name)+"</strong>"+js()+"</section><small>تظهر هذه البيانات على المطبوعات. اترك البيانات الخاصة فارغة.</small>":e==="display"?'<div class="swatches">'+Object.entries(Zt).map(([u,c])=>'<button type="button" style="background:'+c[1]+'" aria-label="'+k(c[0])+'" data-a="'+At(()=>{R.querySelector("[name=theme]").value=u,R.querySelector(".fontPreview").style.borderColor=c[1]})+'"></button>').join("")+"</div>":e==="security"?"<small>اترك الرمز فارغًا للاحتفاظ بالرمز الحالي.</small>":""),e!=="display")return;let i=R.querySelector("[name=fontFace]"),o=R.querySelector("[name=fontScale]"),l=()=>Ca(R.querySelector(".fontPreview"),i.value,o.value);i.onchange=o.onchange=l,l()}function ha(){if(!E().pin)return he("عيّن رمز المالك من الإعدادات أولًا");nn={},He=!0,Ie=[],rn()}var ii=0;function Do(){an.innerHTML='<div class="welcome">'+Zn(!0)+"<h2>دفتر مقفول</h2>"+Be("تسجيل الدخول",Ao,"lock")+"</div>"}var Ot=null;function Ao(){let e=E().bio&&(G==null?void 0:G.supportsBio());function t(){if(!(!He||!e||!R.open)){Ot=R.querySelector("form");try{G.bio()}catch{Ot=null,he("تعذّر فتح البصمة، استخدم الرمز")}}}let n=E(),a=[{name:"المالك",id:"owner",role:"مالك",pin:n.pin,salt:n.salt},...B("user").filter(r=>!r.disabled&&!r.invite)];if(T("تسجيل الدخول",[["id","المستخدم",pe(a)],["pin","الرمز","password","",!0]],async r=>{p(Date.now()>=ii,"انتظر قليلًا");let s=a.find(i=>i.id===r.id);if(await kn(r.pin,s.salt)!==s.pin)throw ii=Date.now()+2500,Error("رمز غير صحيح");f.user=s,He=!1,Mn=Date.now(),ze=!1,Vt()},"فتح",ee(e?C("بصمة المالك",t,"lock"):"",C("استخدام دعوة",Eo))),e){let r=R.querySelector("[name=id]"),s=R.querySelector(".wrap button");r.onchange=()=>{Ot=null,s.style.display=r.value==="owner"?"":"none"},t()}}var qo={مدرس:"حضور وواجبات ودرجات مجموعته، من غير الحسابات",سكرتير:"الطلاب والحجوزات، من غير الحسابات",مساعد:"تسجيل الحضور، والتحصيل لو سمحت له",محاسب:"الحسابات والتحصيل والتقارير المالية",مصحح:"رصد الدرجات بس","مدير فرع":"كل شغل الفرع بتاعه",طالب:"يشوف بياناته هو بس","ولي أمر":"يشوف بيانات أولاده بس"};function To(){T("دعوة مستخدم",[["name","الاسم","text","",!0],["role","الدور",Object.keys(Da).slice(1)],["",'<small id="roleNote" class="hint"></small>',"html"],["branch","الفرع"],["g","المجموعة",[["","كل المجموعات"],...pe(H())]],["ids","كود الطالب • ولو أكتر من واحد سيب مسافة بينهم"],["collect","السماح للمساعد بالتحصيل","check"],["box","الخزنة • اختياري"]],async r=>{let s=["طالب","ولي أمر"].includes(r.role),i=s?Ue().filter(d=>se(r.ids).split(/[ ,،]+/).includes(d.code)).map(d=>d.id):null;p(!s||i.length&&(r.role!=="طالب"||i.length===1),"راجع الأكواد"),p(r.role!=="مدير فرع"||r.branch,"حدد الفرع"),p(r.role!=="مدرس"||r.g,"حدد مجموعة المدرس"),s&&(r.g=r.box=r.branch=""),r.role==="مدير فرع"&&(r.g="");let o=String(1e5+crypto.getRandomValues(new Uint32Array(1))[0]%9e5),l=P();f.commit("owner",[{...r,t:"user",id:P(),children:i,groups:r.g?[r.g]:[],collect:r.role==="مساعد"&&r.collect,salt:l,invite:await kn(o,l),expires:Date.now()+36e5}],"دعوة"),J("رمز الدعوة • ساعة واحدة",o+" • استخدمه على هذا الجهاز من شاشة القفل",()=>{})});let e=ke("role"),t=r=>ke(r).closest("label"),n=new Set(H().map(r=>r.branch)).size<2,a=()=>{let r=e.value,s=["طالب","ولي أمر"].includes(r);t("branch").hidden=s||n&&r!=="مدير فرع",t("g").hidden=s||r==="مدير فرع",t("ids").hidden=!s,t("collect").hidden=r!=="مساعد",t("box").hidden=!["مساعد","محاسب","مدير فرع"].includes(r),re("#roleNote").textContent=qo[r]};e.onchange=a,a()}function Zi(){return f.require("owner"),"<h2>المستخدمون</h2>"+Z("كل مستخدم له رمز وصلاحيات على قد شغله، ومن غير ما يشوف باقي الدفتر.")+(E().pin?Be("دعوة مستخدم",To,"user-plus"):Z("حدد رمزك الأول علشان محدش غيرك يفتح حساب المالك.")+Be("حدد رمز المالك",()=>ct("security"),"lock"))+B("user").map(e=>xe(e,e.name,e.role+" • "+(e.disabled?"موقوف":e.invite?"دعوة":"نشط"),()=>J("تغيير الوصول",e.disabled?"إعادة تفعيل":"إيقاف وإلغاء الدعوة",()=>f.commit("owner",[{...e,disabled:!e.disabled,expires:0}],"وصول")),"shield-check")).join("")}function Eo(){T("تفعيل دعوة",[["code","رمز الدعوة","password","",!0],["pin","رمزك الجديد","password","",!0]],async e=>{for(let t of B("user").filter(n=>n.invite&&!n.disabled&&n.expires>Date.now()))if(await kn(e.code,t.salt)===t.invite){let n={...t,invite:null,pin:await kn(e.pin,t.salt)};f.commit("read",[n],"تفعيل محلي"),he("تم التفعيل • سجّل الدخول");return}throw Error("دعوة غير صالحة")})}for(let e of["pointerdown","keydown","input"])document.addEventListener(e,()=>Mn=Date.now());setInterval(()=>{!He&&E().pin&&Date.now()-Mn>(E().timeout||5)*6e4&&ha()},1e4);window.pauseApp=()=>Rn=Date.now();window.resumeApp=()=>{Rn&&E().pin&&Date.now()-Rn>(E().timeout||5)*6e4&&ha(),Rn=null};var Ea=["A","B","C","D"];function Wi(){return f.require("grade"),"<h2>بنك الأسئلة</h2>"+Be("سؤال جديد",()=>ri())+(B("question").length?"":X("اكتب أسئلتك مرة واحدة، واعمل منها امتحانات بأكتر من نموذج"))+B("question").filter(e=>!e.g||b("grade",e.g)).map(e=>xe(e,e.name,[e.lesson,e.level,K(e.points,"درجة")].filter(Boolean).join(" • "),()=>ri(e),"book-open")).join("")}function ri(e={}){var t;T("السؤال",[["name","نص السؤال والمعادلة","area",e.name,!0],["type","النوع",["اختيار","صح أو خطأ","أكمل","مقالي"],e.type],["choices","البدائل • كل بديل في سطر","area",(t=e.options)==null?void 0:t.join(`
`)],["key","رقم الاختيار الصحيح أو الإجابة","text",e.key,!0],["points","الدرجة","int",e.points||1,!0],["lesson","الدرس","text",e.lesson],["more","التصنيف والتفسير والصورة","more"],["subject","المادة","text",e.subject],["grade","الصف","text",e.grade],["chapter","الباب","text",e.chapter],["level","الصعوبة",["سهل","متوسط","صعب"],e.level],["explain","التفسير","area",e.explain],["mix","السماح بخلط الاختيارات","check",e.mix],["image","صورة من ملف","file"]],async n=>{n.options=n.type==="اختيار"?n.choices.split(`
`).filter(Boolean):n.type==="صح أو خطأ"?["صح","خطأ"]:[],n.key=se(n.key),p(n.points>0&&(n.type!=="اختيار"||n.options.length>=2)&&(!n.options.length||n.options[+n.key-1]),"راجع الاختيارات والمفتاح والدرجة"),n.image=await cn(n.image,!0)||e.image,f.commit("grade",[{...n,t:"question",id:e.id||P()}],"سؤال")})}function _i(e){f.require("grade",e);let t=B("exam").filter(n=>(!e||n.g===e)&&b("grade",n.g)).sort((n,a)=>(a.date+(a.time||"")).localeCompare(n.date+(n.time||"")));return"<h2>الامتحانات</h2>"+(e?Z(F(e)):"")+Be("امتحان جديد",()=>Po(e),"plus")+ee(e?C("كشف الدرجات",()=>M(ga,e),"clipboard-list"):"",C("بنك الأسئلة",()=>M(Wi),"book-open"))+(ce(t.map(n=>{let a=B("result","g",n.g).filter(r=>r.exam===n.id).length;return xe(n,n.name,[!e&&F(n.g),_(n.date),a?"اترصد "+a:""].filter(Boolean).join(" • "),()=>M(pa,n.id),"file-text",Ce(n.published?"معتمد":a?"لسه متعتمدش":"من غير درجات"))}))||X("لسه مفيش امتحانات"))}function Po(e){p(H().length,"أضف مجموعة أولًا");let t=B("question");T("إعداد الامتحان",[["g","المجموعة",pe(H()),e,!0],["name","الاسم","text","",!0],["date","التاريخ","date",x(),!0],["time","الساعة","time","16:00",!0],["max","الدرجة الكلية","int",20],["more",t.length?"أسئلة من البنك والمدة":"المدة والتعليمات","more"],["duration","الدقائق","int",60,!0],["instructions","التعليمات","area"],...t.length?[["count","عدد أسئلة عشوائية • صفر للاختيار اليدوي","int",0],["lesson","قيد الدرس"],["subject","قيد المادة"],["grade","قيد الصف"],["level","قيد الصعوبة",["","سهل","متوسط","صعب"]],...t.map((n,a)=>["q"+a,n.name,"check"])]:[]],n=>{let a=n.count?Pt(t.filter(s=>["lesson","subject","level","grade"].every(i=>!n[i]||s[i]===n[i]))).slice(0,n.count):t.filter((s,i)=>n["q"+i]);p(a.length>=(n.count||0),"المتاح "+a.length+" أسئلة فقط"),p(n.duration&&(a.length||n.max),"راجع المدة والدرجة");let r={...n,t:"exam",id:P(),models:Is(a),max:a.length?U(a,"points"):n.max};J("تثبيت الامتحان",[n.name,a.length&&K(a.length,"سؤال"),"من "+K(r.max,"درجة"),Ge(n.date)+" "+de(n.time)].filter(Boolean).join(" • "),()=>{f.commit("grade",[r],"امتحان"),M(pa,r.id)})},"مراجعة")}function pa(e,t="A"){var d;let n=L("exam",e);f.require("grade",n.g);let a=n.models[t],r=Me(n.g,n.date),s=B("result","g",n.g).filter(u=>u.exam===e),i=zs(s),o={};for(let u of i)(d=u.scores)==null||d.forEach((c,h)=>{let m=n.models[u.code][h];c<m.points&&(o[m.name]=(o[m.name]||0)+1)});let l=[0,0,0,0];return i.forEach(u=>l[Math.min(3,Math.floor(u.total*4/n.max))]++),"<h2>"+k(n.name)+'</h2><div class="row">'+Ce(n.published?"معتمد":"لسه متعتمدش")+'<small class="grow">'+k([F(n.g),_(n.date),n.time&&de(n.time),"من "+n.max].filter(Boolean).join(" • "))+"</small></div>"+(n.published?ee(b("report",n.g)?C("ابعت النتيجة للأسر",()=>Ss(n.g,"نتيجة"),"message-circle","primary"):"",C("كشف الدرجات",()=>M(ga,n.g),"clipboard-list")):ee(C("رصد الدرجات",()=>Oo(n,r,t),"pencil",i.length?"soft":"primary"),i.length?C("اعتماد",()=>J("اعتماد النتيجة","النتيجة هتظهر في ملف الطالب وتقاريره وتقدر تبعتها للأسر. بعد الاعتماد الدرجات مش بتتعدل.",()=>f.commit("grade",[{...n,published:!0}],"اعتماد النتائج"),"اعتماد النتيجة"),"check","primary"):""))+(a.length?Gt(Ea,Ea.indexOf(t),u=>we(pa,e,Ea[u]))+ee(C("الأسئلة",()=>M(oi,n,t,!1),"printer"),C("المفتاح",()=>M(oi,n,t,!0),"check"),C("ورقة تظليل",()=>M(()=>vt("تظليل "+t,'<img style="width:100%;max-height:230mm;object-fit:contain" src="'+qa(n,t).toDataURL()+'">')),"scan-line"),n.published?"":C("تصحيح OMR",()=>zo(n,t),"scan-line")):"")+(i.length?'<section><div class="row"><span class="grow">نسبة النجاح</span><b>'+Math.round(i.filter(u=>u.total>=n.max/2).length/i.length*100)+"٪ من "+i.length+"</b></div>"+ue(["أقل من ٢٥٪","٢٥–٤٩","٥٠–٧٤","٧٥ فأكثر"],[l])+(Object.keys(o).length?ue(["السؤال","أخطاء"],Object.entries(o).sort((u,c)=>c[1]-u[1])):"")+"</section>":"")+oe("الطلاب",C("المؤقت",()=>Io(n),"timer","link"))+ce(r.map(u=>{var h;let c=L("result",e+u.id);return Y(u.name,c?c.status==="مرصود"?c.total+" / "+c.max+" • ترتيب "+((h=i.find(m=>m.s===u.id))==null?void 0:h.rank):c.status:"غير مرصود",()=>n.published?M(qe,u.id,3):Ji(n,u,t),"graduation-cap")}))}function oi(e,t,n){return f.require("grade",e.g),vt(e.name+" • "+t+(n?" • نموذج الإجابة":""),"<p>الاسم ..................................   الكود ..................</p><p>"+k([e.instructions,K(e.duration,"دقيقة"),K(e.max,"درجة")].filter(Boolean).join(" • "))+"</p>"+e.models[t].map((a,r)=>'<section class="question"><b>'+k(r+1+". "+a.name+" ("+a.points+")")+"</b>"+(a.image?'<div><img src="'+k(a.image)+'"></div>':"")+"<p>"+k(n?a.key+" • "+a.explain:a.options.length?a.options.map((s,i)=>i+1+" ـ "+s).join("     "):"........................................................................")+"</p></section>").join(""))}function Io(e){let t=Date.now()+e.duration*6e4;R.innerHTML='<div style="display:grid;place-items:center;height:85vh"><h2>'+k(e.name)+'</h2><h1 id="count" style="font-size:4rem"></h1>'+C("خروج",()=>R.close())+"</div>",R.showModal();let n=()=>{let r=Math.max(0,Math.ceil((t-Date.now())/1e3));re("#count").textContent=Math.floor(r/60)+":"+String(r%60).padStart(2,"0")};n();let a=setInterval(n,500);R.onclose=()=>{clearInterval(a),R.onclose=null,R.style=""},R.style="max-height:100%;height:100%;border-radius:0"}function Ki(e,t,n,a){return p(!L("exam",e.id).published,"تم الاعتماد"),{t:"result",id:e.id+t.id,s:t.id,g:e.g,exam:e.id,code:n,date:e.date,max:e.max,status:"مرصود",...a}}function Oo(e,t,n){T("الدرجات من "+e.max,t.map((s,i)=>{var o,l;return["s"+i,s.name,"text",(l=(o=L("result",e.id+s.id))==null?void 0:o.total)!=null?l:""]}),s=>{let i=[];t.forEach((o,l)=>{var c;let d=se(s["s"+l]);if(!d)return;let u=+d;p(Number.isFinite(u)&&u>=0&&u<=e.max,"راجع "+o.name),((c=L("result",e.id+o.id))==null?void 0:c.total)!==u&&i.push(Ki(e,o,n,{total:u}))}),i.length&&f.commit("grade",i,"درجات"),he(i.length?"اترصدت درجات "+K(i.length,"طالب"):"مفيش درجات جديدة")},"حفظ",Z("اكتب الدرجات اللي معاك، والخانة الفاضية بتفضل زي ما هي."));let a=R.querySelector("form"),r=[...a.querySelectorAll("input")];a.classList.add("gradeRows"),r.forEach((s,i)=>{s.inputMode="decimal",s.dir="ltr",s.enterKeyHint=r[i+1]?"next":"done",s.onkeydown=o=>{o.key!=="Enter"||!r[i+1]||(o.preventDefault(),r[i+1].focus())}})}function Ji(e,t,n,a){let r=e.models[n];T(t.name+" • "+n,[!a&&["status","الحالة",["مرصود","غائب","معفى"]],...r.flatMap((s,i)=>{var o;return[a&&["",'<img src="'+a[i].crop+'"><b class="error">'+k(a[i].reason)+"</b>","html"],["q"+i,i+1+" • "+s.name+(s.options.length?"":" من "+s.points),s.options.length?[["","راجع"],["0","بلا إجابة"],...s.options.map((l,d)=>[d+1,l])]:"text",(o=a==null?void 0:a[i].answer)!=null?o:"",!!a]]}),!r.length&&["total","الدرجة من "+e.max,"text"]],s=>{var o;let i={status:s.status||"مرصود"};i.status==="مرصود"&&(r.length?Object.assign(i,Os(r,r.map((l,d)=>se(s["q"+d])))):(p(s.total!==""&&+se(s.total)>=0&&+se(s.total)<=e.max,"راجع الدرجة"),i.total=+se(s.total))),J("تأكيد الدرجة",t.name+" • "+n+" • "+((o=i.total)!=null?o:i.status)+" / "+e.max,()=>f.commit("grade",[Ki(e,t,n,i)],"درجة"))},"مراجعة")}function zo(e,t){qa(e,t);let n=async r=>{let s=await createImageBitmap(r.file),i=document.createElement("canvas"),o=Math.min(1,1800/s.height);i.width=s.width*o,i.height=s.height*o,i.getContext("2d").drawImage(s,0,0,i.width,i.height),s.close();let l=Fs(i,e,t);i.width=0,Ji(e,L("student",r.s),t,l)},a=G!=null&&G.hasCamera()?C("تصوير ورقة الإجابات",()=>{let r=R.querySelector("form"),s=r.elements.namedItem("s").value;p(s,"اختر طالبًا أولًا"),window.omrCapture=i=>{window.omrCapture=void 0,R.open&&r.isConnected&&!He&&n({s,file:new Blob([Kt(i)],{type:"image/jpeg"})}).catch(mn)},G.omr()},"scan-line"):"";T("تصحيح ورقة "+t,[["s","اختر الطالب يدويًا",pe(Me(e.g,e.date)),null,!0],["file","صورة كاملة للورقة","file","",!0],["",a,"html"]],n,"قراءة محلية","<small>تجريبي لقالب التطبيق فقط. راجع كل إجابة قبل اعتمادها. لا تُحفظ الصورة في الدفتر.</small>")}function No(e){let t=B("unit","g",e),n=t.filter(l=>l.completed),a=U(t,"weight"),r=a?Math.round(U(n,"weight")*100/a):0,s=Ve().filter(l=>l.g===e&&l.date>=x()&&!l.closed),i=a-U(n,"weight"),o=n.sort((l,d)=>l.at.localeCompare(d.at)).slice(-1)[0];return"<h2>المنهج</h2>"+Z(F(e))+(t.length?'<section class="figure"><div class="row"><b class="grow">'+r+"٪</b><small>"+k(o?"آخر درس: "+o.name:"لسه مبدأتش")+"</small></div>"+vn(r)+"<small>"+k(i?"فاضل "+K(i,"حصة")+" • "+(s[i-1]?"هتخلص تقريبًا "+_(s[i-1].date):"المواعيد اللي في الجدول مش هتكفي"):"المنهج خلص")+"</small></section>":X("ضيف دروس المنهج وعدد حصص كل درس، والتطبيق يقولك هتخلص إمتى"))+Be("درس جديد",()=>T("المنهج",[["term","الفترة","text","الترم الأول"],["chapter","الوحدة والباب"],["name","الدرس","text","",!0],["weight","الحصص المخططة","int",1,!0]],l=>{p(!t.some(d=>d.term===l.term&&d.chapter===l.chapter&&Q(d.name)===Q(l.name)),"الدرس مسجل"),f.commit("teach",[{...l,t:"unit",id:P(),g:e}],"منهج")}))+t.map(l=>xe(l,l.name,[l.term,l.chapter].filter(Boolean).join(" • "),()=>J("تحديث التقدم",l.completed?"إعادة الدرس للخطة":"إتمام الدرس",()=>f.commit("teach",[{...l,completed:!l.completed}],"تقدم")),"book-open",Ce(l.completed?"اكتمل":"مخطط"))).join("")}var Hn=["لم يحِن موعده","مسلّم","متأخر","غير مسلّم","معفى"];function ma(e,t){let n=Me(e),a=L("lesson",t);return"<h2>الواجبات</h2>"+Z(F(e))+(a?C(a.topic?"الدرس: "+a.topic:"تسجيل الدرس",()=>Di(a),"book-open","soft full"):"")+Be("واجب جديد",()=>{var r;p(n.length,"ضيف طلاب للمجموعة الأول"),T("واجب جديد",[["name","الوصف والصفحات","area","",!0],["due","آخر موعد","date",((r=Bi(e,t))==null?void 0:r.date)||V(x(),3),!0],["more","الدرجة والمرفق والطلاب","more"],["max","الدرجة","int",10],["file","مرفق","file"],...n.map((s,i)=>["s"+i,s.name,"check",!0])],async s=>{let i=n.filter((o,l)=>s["s"+l]).map(o=>o.id);p(i.length,"اختر الطلاب"),f.commit("teach",[{t:"hw",g:e,l:t,id:P(),targets:i,name:s.name,due:s.due,max:s.max,file:await cn(s.file)}],"واجب")})})+(ce(B("hw","g",e).slice().sort((r,s)=>s.due.localeCompare(r.due)).map(r=>{let s=r.targets.filter(i=>[1,2].includes(ys(r,i).status)).length;return xe(r,r.name,"آخر موعد "+_(r.due)+" • سلّم "+s+" من "+r.targets.length,()=>M(Ro,r.id),"notebook-pen")}))||X("لسه مفيش واجبات"))}function ys(e,t){let n=L("task",e.id+t)||{t:"task",id:e.id+t,g:e.g,s:t,hw:e.id,status:0};return!n.status&&e.due<x()?{...n,status:3}:n}function Ro(e){let t=L("hw",e),n=t.targets.filter(i=>L("student",i)&&!L("student",i).trash).map(i=>ys(t,i)).sort((i,o)=>ft(L("student",i.s),L("student",o.s))),a=n.filter(i=>!L("task",i.id)),r=(i,o)=>{f.commit("teach",[{...i,...o}],"تسليم"),me()},s=i=>T(ne(i.s),[["status","الحالة",Hn.map((o,l)=>[l,o]),i.status],["score","الدرجة من "+t.max,"text",i.score],["note","ملاحظة","area",i.note]],o=>{o.score=o.score===""?null:+se(o.score),p(o.score==null||o.score>=0&&o.score<=t.max,"راجع الدرجة"),f.commit("teach",[{...i,...o,status:+o.status}],"تسليم")});return"<h2>"+k(t.name)+"</h2>"+Z(F(t.g)+" • آخر موعد "+_(t.due))+ee(a.length?C("تحديث الجميع",()=>T("إدخال جماعي",[["status","حالة غير المرصود",Hn.map((i,o)=>[o,i]),1]],i=>f.commit("teach",a.map(o=>({...o,status:+i.status})),"واجبات")),"list-checks","primary"):"",t.file?C("المرفق",()=>bn(t.file),"download"):"")+n.map(i=>{let o=L("task",i.id);return'<section class="roll"><div class="row"><div class="grow"><strong>'+k(ne(i.s))+"</strong><small>"+k([o?[1,2,3].includes(i.status)?"":Hn[i.status]:i.status?"فات الميعاد":"",i.score!=null&&i.score+" / "+t.max,i.note].filter(Boolean).join(" • "))+"</small></div>"+ye("pencil","درجة وملاحظة "+ne(i.s),()=>s(i))+'</div><div class="states">'+[[1,"سلّم"],[2,"متأخر"],[3,"مسلّمش"]].map(([l,d])=>C(d,()=>r(i,{status:l}),"",o&&i.status===l?"chosen state"+l:"")).join("")+"</div></section>"}).join("")}var vn=e=>'<div class="meter"><i style="width:'+Math.max(0,Math.min(100,e))+'%"></i></div>';function Ft(e,t="",n="9999-12-31"){let a=w=>w.date>=t&&w.date<=n,r=Pe("attendance",e).filter(w=>w.state&&a(w)&&!L("lesson",w.l).cancel).sort((w,j)=>w.date.localeCompare(j.date)),s=Pe("result",e).filter(w=>{var j;return((j=L("exam",w.exam))==null?void 0:j.published)&&a(w)}).sort((w,j)=>w.date.localeCompare(j.date)),i=s.filter(w=>w.status==="مرصود"),o=B("hw").filter(w=>w.targets.includes(e)&&b("read",w.g,e)&&w.due>=t&&w.due<=n).map(w=>({...ys(w,e),h:w})),l=r.filter(w=>Ae(w.state)).length,d=r.filter(w=>w.state===2).length,u=Pe("participation",e).filter(a).length,c=i.map(w=>Math.round(w.total/w.max*100)),h=c.length>=2?c.slice(-1)[0]-c.slice(-2)[0]:null,m=new Map;return i.forEach(w=>{var j;return(j=w.scores)==null?void 0:j.forEach((g,v)=>{let S=L("exam",w.exam).models[w.code][v],y=S.lesson||"غير مصنف",D=m.get(y)||[0,0,0];D[0]+=g,D[1]+=S.points,D[2]++,m.set(y,D)})}),{a:r,exams:s,scores:i,hw:o,present:l,late:d,part:u,ratios:c,delta:h,lessons:m}}function Xi(e,t,n,a){let r=Ft(e,n,a);if(t==="الواجبات")return r.hw.slice().sort((i,o)=>o.h.due.localeCompare(i.h.due)).map(i=>'<section><div class="row"><b class="grow">'+k(i.h.name)+"</b>"+Ce(Hn[i.status])+"</div><small>"+k([i.h.due,i.score!=null&&i.score+" / "+i.h.max,i.note].filter(Boolean).join(" • "))+"</small>"+(i.h.file?C("المرفق",()=>bn(i.h.file),"download"):"")+"</section>").join("")||X("لا واجبات");if(t==="الامتحانات")return r.exams.length?ue(["الامتحان","التاريخ","النتيجة"],r.exams.slice().reverse().map(i=>[L("exam",i.exam).name,i.date,i.status==="مرصود"?i.total+" / "+i.max:i.status])):X("لسه مفيش نتايج معتمدة");let s=r.hw.filter(i=>![0,4].includes(i.status));return"<section><h3>الحضور "+r.present+" من "+r.a.length+"</h3>"+vn(100*r.present/(r.a.length||1))+"<small>"+k([r.late&&"التأخير "+r.late,r.part&&"المشاركة "+r.part,s.length&&"واجبات مسلّمة "+r.hw.filter(i=>[1,2].includes(i.status)).length+" من "+s.length].filter(Boolean).join(" • "))+"</small></section>"+(r.scores.length?"<section><h3>الامتحانات</h3>"+r.scores.map((i,o)=>"<small>"+k(L("exam",i.exam).name+" • "+i.date+" • "+i.total+"/"+i.max)+"</small>"+vn(r.ratios[o])).join("")+(r.delta==null?"":"<small>التغير عن السابق • "+r.delta+" نقطة مئوية</small>")+"</section>":"")+(r.lessons.size?ue(["الدرس","المكتسب","الأسئلة","المتابعة"],[...r.lessons].map(([i,[o,l,d]])=>[i,o+"/"+l,d,o/l>=.75?"نقطة قوة":"مراجعة"])):"")}function Qi(e=""){let t=er().filter(n=>!e||B("member","s",n.student.id).some(a=>a.g===e));return"<h2>محتاجين متابعة</h2>"+Z(e?F(e):"التطبيق بيراجع الغياب والتأخير والواجبات والدرجات، والقرار ليك.")+t.map(({student:n,id:a,reasons:r})=>'<section class="bill" '+Bt(n)+">"+oe(n.name,ye("user-round","ملف "+n.name,()=>M(qe,n.id,4)))+"<small>"+k(r.join(" • "))+"</small>"+ee(b("report")&&qt(n).length?C("رسالة",()=>Ht(n,"السلام عليكم، حابين نطمّن على "+n.name+`.
`+r.join("، ")+`.
`+E().name),"message-circle","primary"):"",C("تمت المتابعة",()=>T("متابعة "+n.name,[["plan","عملت إيه؟","area","تواصل مع الأسرة"],["until","فكّرني تاني يوم • اختياري","date"]],s=>f.commit("read",[{...s,id:a,s:n.id,t:"follow",until:s.until||"9999-12-31"}],"متابعة")),"check"),Ms(n))+"</section>").join("")+(t.length?"":X("لا توجد مهام حالية"))+($()?C("ضبط القواعد",Fo,"settings","soft full"):"")}function er(){return Le()?[]:xn("follow",()=>{let e=E().rules||tr,t=[];for(let n of Ue()){let a=Ft(n.id),r=a.a[a.a.length-1],s=[],[i,o,l]=a.ratios.slice(-3),d=(m,w)=>s.push([m,w]);if(!B("member","s",n.id).some(m=>{var w;return $e(m,x())&&!((w=L("group",m.g))!=null&&w.archived)}))continue;a.a.length>=e.absent&&a.a.slice(-e.absent).every(m=>m.state===3)&&d("غياب متتالٍ "+e.absent,"غاب آخر "+e.absent+" حصص"),a.late>=e.late&&d("تأخير "+a.late,"اتأخر "+a.late+" مرات");let u=a.hw.filter(m=>m.status===3).length;if(u>=e.hw&&d("واجبات غير مسلّمة",u+" واجبات متسلمتش"),a.ratios.length>=3&&l<o&&o<i&&d("انخفاض آخر ٣ نتائج","درجاته بتنزل في آخر ٣ امتحانات"),r&&r.date<V(x(),-e.days)&&d("انقطاع منذ "+r.date,"آخر حضور مسجل "+_(r.date)),!s.length)continue;let c=n.id+s.map(m=>m[0]).join()+((r==null?void 0:r.id)||""),h=L("follow",c);(!h||h.until<=x())&&t.push({student:n,id:c,reasons:s.map(m=>m[1])})}return t})}var tr={absent:3,late:3,hw:2,debt:1e4,days:21};function Fo(){let e={...tr,...E().rules};T("حدود المتابعة",[["absent","نبّهني بعد كام حصة غياب ورا بعض","int",e.absent,!0],["late","نبّهني بعد كام مرة تأخير","int",e.late,!0],["hw","نبّهني بعد كام واجب متسلمش","int",e.hw,!0],["days","نبّهني لو مفيش حضور من كام يوم","int",e.days,!0]],t=>{p(Object.values(t).every(n=>n>0),"القيم موجبة"),f.commit("owner",[{...E(),rules:{...e,...t}}],"قواعد")})}function bs(e){let t=E().weights||{attendance:1,hw:2,top:5,improved:3},n=Me(e).map(a=>{var s;let r=i=>{let o=Ft(a.id,i);return hr(a.id,i)+o.present*t.attendance+o.hw.filter(l=>l.status===1).length*t.hw+o.ratios.filter(l=>l>=90).length*t.top+o.ratios.filter((l,d)=>d&&l>o.ratios[d-1]).length*t.improved};return{...a,points:r("")-U(B("reward","s",a.id),"spent"),week:r(V(x(),-6)),delta:(s=Ft(a.id).delta)!=null?s:0}});return"<h2>المكافآت</h2>"+Z(F(e))+ee(H().length>1?C("مجموعة تانية",()=>ar(bs),"users"):"",$()?C("قيمة النقاط",()=>T("النقاط",Object.entries(t).map(([a,r],s)=>[a,["حضور","واجب","تفوق","تحسن"][s],"int",r]),a=>f.commit("owner",[{...E(),weights:a}],"نقاط"))):"",C("شهادات",()=>nr(n),"printer"))+n.sort((a,r)=>r.points-a.points).map(a=>Y(a.name,a.points+" نقطة",()=>T("مكافأة "+a.name,[["spent","النقاط","int",1,!0],["name","المكافأة","text","",!0]],r=>{p(r.spent<=a.points,"الرصيد غير كافٍ"),f.commit("teach",[{...r,s:a.id,t:"reward",id:P(),g:e}],"مكافأة")},"استبدال النقاط",Z("الرصيد "+a.points+" نقطة")+(B("reward","s",a.id).length?ue(["المكافأة","النقاط"],B("reward","s",a.id).map(r=>[r.name,r.spent])):"")),"trophy",a.week>0&&a.week===Math.max(...n.map(r=>r.week))?Ce("طالب الأسبوع"):a.delta>0&&a.delta===Math.max(...n.map(r=>r.delta))?Ce("الأكثر تحسنًا"):"")).join("")}function nr(e){T("الشهادات",[["title","العنوان","text","شهادة تقدير"],["body","النص","area","تقديرًا لاجتهادك ومثابرتك"],...e.map((t,n)=>["s"+n,t.name,"check",!0])],t=>M(()=>vt(t.title,e.filter((n,a)=>t["s"+a]).map(n=>'<section style="text-align:center;border:5px double #b98d32;padding:40px;break-inside:avoid"><h2>'+k(t.title)+"</h2><h1>"+k(n.name)+"</h1><p>"+k(t.body)+"</p><br>"+k(E().name)+"</section>").join(""))))}function ar(e){let t=H();p(t.length,"أضف مجموعة أولًا");let n=a=>e===xs?e(a):M(e,a);if(t.length===1)return n(t[0].id);Ye("اختر مجموعة","",t.slice().sort(ft).map(a=>[Ke(a),()=>n(a.id),"users"]))}function sr(e){f.require("report",null,e),T("تقرير فردي",[["from","من","date",x().slice(0,8)+"01",!0],["to","حتى","date",x(),!0],["note","ملحوظة للأسرة","area"],["plan","خطة المتابعة","area"],b("finance")&&["finance","تضمين الرصيد المالي","check"]],t=>{p(t.from<=t.to,"راجع الفترة"),M(Ho,e,t)},"معاينة")}function Ho(e,t){f.require("report",null,e),Pe("member",e);let n=t.finance&&b("finance")?Se(e):0;return vt("تقرير الطالب • "+ne(e),"<p>"+k(t.from+" – "+t.to)+"</p>"+Xi(e,"الأداء",t.from,t.to)+"<h3>خطة المتابعة</h3><p>"+k(t.plan||"مراجعة الدروس المحددة وإعادة حل التدريبات.")+"</p><p>"+k(t.note)+"</p>"+(t.finance&&b("finance")?"<p>"+(n?"الرصيد المستحق الآن • "+q(n):"لا توجد مبالغ مستحقة")+"</p>":"")+(E().sign?'<img class="photo" src="'+k(E().sign)+'">':""))}function Go(e){f.require("report",e),f.require("export",e),T("تقارير منفصلة داخل ZIP",[["from","من","date",x().slice(0,8)+"01",!0],["to","إلى","date",x(),!0],["plan","الخطة العامة","area"]],t=>{p(t.from<=t.to,"راجع الفترة");let n=Me(e).map(a=>{let r=Ft(a.id,t.from,t.to),s=[{text:t.from+" – "+t.to},{text:"الحضور "+r.present+" من "+r.a.length+" • متأخر "+r.late+" • مشاركة "+r.part,percent:Math.round(100*r.present/(r.a.length||1))},{text:"واجبات مسلّمة "+r.hw.filter(i=>[1,2].includes(i.status)).length+" من "+r.hw.filter(i=>![0,4].includes(i.status)).length},...r.scores.map((i,o)=>({text:L("exam",i.exam).name+" • "+i.total+" / "+i.max,percent:r.ratios[o]})),...[...r.lessons].map(([i,[o,l,d]])=>({text:i+" • "+o+" / "+l+" • عدد الأسئلة "+d+" • "+(o/l>=.75?"نقطة قوة":"مراجعة")})),{text:t.plan}];return{title:"تقرير الطالب • "+a.name,code:a.code,lines:s}});p(n.length,"لا يوجد طلاب"),f.commit("export",[],"تجهيز تقارير منفصلة"),G.reports(JSON.stringify({students:n,teacher:E().name,logo:E().logo}))},"حفظ الملفات","<p>الأرشيف للمدرّس فقط. أرسل لكل أسرة ملف ابنها منفردًا. لا يتضمن التقرير الجماعي معلومات مالية أو ملاحظات داخلية.</p>")}function ir(e){f.require("report",e);let t=Me(e);return"<h2>تقارير وكارنيهات</h2>"+Z(F(e))+ta([["message-circle","رسائل للأسر",()=>Ss(e)],["id-card","كارنيهات المجموعة",()=>rr(t)],["trophy","شهادات",()=>nr(t)],b("attend")&&["table-2","كشف الحضور",()=>M(fa,e)],b("grade")&&["clipboard-list","كشف الدرجات",()=>M(ga,e)],["star","مكافآت",()=>M(bs,e)],G&&b("export")&&["download","تقارير PDF منفصلة",()=>Go(e)]])+oe("تقرير طالب")+Z("اختر الطالب لمعاينة تقريره منفردًا قبل الطباعة.")+ce(t.map(n=>Y(n.name,n.code,()=>sr(n.id),"file-text")))}var Vo=["","✓","م","غ","ع"];function fa(e,t=x().slice(0,7)){f.require("attend",e);let n=t+"-01",a=ot(n),r=B("lesson","g",e).filter(d=>!d.cancel&&d.date>=n&&d.date<=a&&(d.closed||B("attendance","l",d.id).some(u=>u.state))).sort((d,u)=>(d.date+d.time).localeCompare(u.date+u.time)),s=new Set(B("member","g",e).filter(d=>d.start!==d.end&&d.start<=a&&(!d.end||d.end>n)).map(d=>d.s)),i=[...s].map(d=>L("student",d)).filter(d=>d&&!d.trash&&b("read",e,d.id)).sort(ft),o=i.map(d=>{let u=r.map(c=>{var h;return((h=_e(c.id,d.id))==null?void 0:h.state)||0});return{s:d,marks:u,here:u.filter(Ae).length,all:u.filter(Boolean).length}}),l="<h2>كشف الحضور</h2>"+na(t,d=>we(fa,e,d));return r.length&&o.length?vt("كشف حضور "+F(e)+" • "+ut(t),'<div class="gridSheet">'+ue(["الطالب","حضر",...r.map(d=>+d.date.slice(8))],o.map(d=>[d.s.name,d.here+"/"+d.all,...d.marks.map(u=>Vo[u])]))+"</div><small>✓ حاضر • م متأخر • غ غائب • ع بعذر • الخانة الفاضية معناها لم يُسجّل</small>",b("export")?C("Excel",()=>bt("كشف حضور "+F(e)+" "+t,[["الكود","الاسم",...r.map(d=>d.date),"حضر","غاب","المسجل"],...o.map(d=>[d.s.code,d.s.name,...d.marks.map(u=>u?We[u]:""),d.here,d.marks.filter(u=>u>2).length,d.all])]),"download"):"",l):l+X(o.length?"مفيش حضور متسجل في الشهر ده":"مفيش طلاب في الشهر ده")}function ga(e){f.require("grade",e);let t=B("exam").filter(s=>s.g===e&&!s.cancel&&B("result","g",e).some(i=>i.exam===s.id&&i.total!=null)).sort((s,i)=>s.date.localeCompare(i.date)).slice(-12),n=Me(e).map(s=>{let i=t.map(d=>L("result",d.id+s.id)),o=i.filter(d=>(d==null?void 0:d.status)==="مرصود"),l=o.length?Math.round(o.reduce((d,u)=>d+u.total/u.max,0)*100/o.length):null;return{s,cells:i,average:l}}),a=s=>s?s.status==="مرصود"?s.total:s.status:"",r="<h2>كشف الدرجات</h2>";return t.length&&n.length?vt("كشف درجات "+F(e),'<div class="gridSheet">'+ue(["الطالب","المتوسط",...t.map(s=>s.name+" /"+s.max)],n.map(s=>[s.s.name,s.average==null?"—":s.average+"٪",...s.cells.map(a)]))+"</div>"+(t.some(s=>!s.published)?"<small>فيه امتحانات لسه متعتمدتش.</small>":""),b("export")?C("Excel",()=>bt("كشف درجات "+F(e),[["الكود","الاسم",...t.map(s=>s.name+" / "+s.max),"المتوسط ٪"],...n.map(s=>{var i;return[s.s.code,s.s.name,...s.cells.map(a),(i=s.average)!=null?i:""]})]),"download"):"",r):r+X("ارصد درجات امتحان واحد على الأقل علشان يظهر الكشف")}function Uo(e){let t=document.createElement("canvas");return JsBarcode(t,e.token.split("-").join("").slice(0,20),{format:"CODE128",height:55,width:3,displayValue:!1,margin:25}),'<img style="width:100%;height:12mm;border-radius:0" src="'+t.toDataURL()+'">'}function rr(e){p(e.length,"لا يوجد طلاب"),T("تصميم الكارنيه",[["token","إظهار رمز عشوائي قابل للتبديل","check"],["subtitle","سطر إضافي"],e.length===1&&["photo","صورة اختيارية من ملف","file"]],async t=>{if(t.photo){let n={...e[0],photo:await ba(t.photo)};f.commit("roster",[n],"صورة كارنيه"),e=[n]}M(()=>vt("كارنيهات الطلاب",'<div class="cards">'+e.map(n=>'<div class="card" style="--cardcolor:'+(/^#[0-9a-f]{6}$/i.test(E().color)?E().color:"#503CE4")+'"><div class="row cardBrand" style="color:var(--cardcolor)">'+(E().logo?'<img style="height:35px" src="'+k(E().logo)+'">':nt("book-open"))+"<div><b>"+k(E().name)+"</b>"+js()+'</div></div><div class="row studentLine">'+(n.photo?'<img class="photo" src="'+k(n.photo)+'">':"")+"<div><h2>"+k(n.name)+"</h2><b>كود "+n.code+"</b><small>"+k(Pe("member",n.id).filter(a=>$e(a,x())).map(a=>F(a.g)).join(" • "))+"</small></div></div>"+k(t.subtitle)+(t.token?Uo(n):"")+"</div>").join("")+"</div>"))},"معاينة",e.length===1&&b("roster")?C("إلغاء الرمز وإصدار بديل",()=>J("استبدال الرمز","لن يعمل الرمز القديم",()=>f.commit("roster",[{...e[0],token:P()}],"استبدال رمز"))):"")}var wa={حضور:`السلام عليكم، {الطالب} حضر حصة اليوم.
{المدرس}`,غياب:`السلام عليكم، {الطالب} لم يحضر حصة اليوم. نرجو الاطمئنان عليه.
{المدرس}`,تأخير:`السلام عليكم، {الطالب} وصل متأخرًا عن حصة اليوم.
{المدرس}`,واجب:`السلام عليكم، نرجو متابعة واجب {الطالب}.
{المدرس}`,نتيجة:`السلام عليكم، نتيجة {الطالب} في آخر امتحان هي {الدرجة}.
{المدرس}`,سداد:`السلام عليكم، المتبقي على {الطالب} {المبلغ}. شكرًا لحضرتك.
{المدرس}`,اشتراك:`السلام عليكم، نرجو تجديد اشتراك {الطالب}.
{المدرس}`,دفعة:`السلام عليكم، تم تسجيل دفعة لحساب {الطالب}. شكرًا لحضرتك.
{المدرس}`,موعد:`السلام عليكم، تغيّر موعد حصة {الطالب}.
{المدرس}`,إجازة:`السلام عليكم، الحصة القادمة لمجموعة {الطالب} إجازة.
{المدرس}`,مراجعة:`السلام عليكم، نذكركم بموعد مراجعة {الطالب}.
{المدرس}`,حجز:`السلام عليكم، نرجو تأكيد حجز {الطالب}.
{المدرس}`};function Yt(e,t=""){return G?G.send(e,t):t?window.open(t,"_blank","noopener,noreferrer"):navigator.share?navigator.share({text:e}):navigator.clipboard.writeText(e).then(()=>he("تم النسخ"))}function qt(e){var n,a;let t=(e.parents||[]).filter(r=>r.pref!=="لا تواصل");return e.phone&&!(e.parents||[]).some(r=>r.phone===e.phone)&&t.unshift({name:"ولي الأمر",phone:e.phone,reports:(n=e.mainReports)!=null?n:!0,finance:(a=e.mainFinance)!=null?a:!0}),t.filter(r=>r.phone)}var Ua={اشتراك:"finance",دفعة:"finance",سداد:"finance",نتيجة:"reports"};function ya(e,t){var r;let n=((r=L("template",e))==null?void 0:r.text)||wa[e],a={الطالب:t.name,المدرس:E().name};if(n.includes("{الدرجة}")){let s=Ft(t.id).scores.slice(-1)[0];p(s,"لا توجد نتيجة معتمدة"),a.الدرجة=s.total+"/"+s.max}return n.includes("{المبلغ}")&&(f.require("finance"),p(!ze,"أظهر المبالغ الأول"),p(Se(t.id),"مفيش عليه فلوس"),a.المبلغ=q(Se(t.id))),Object.entries(a).reduce((s,[i,o])=>s.split("{"+i+"}").join(o),n)}function Ht(e,t,n="",a){f.require("report",null,e.id),p(f.visible(e.id),"خارج النطاق"),n==="finance"&&f.require("finance");let r=qt(e),s=r.filter(i=>!n||i[n]);p(r.length,"سجّل رقم ولي الأمر في ملف "+e.name),p(s.length,"ولي الأمر مش مسموح له بالمعلومة دي. راجع بيانات الطالب."),T("رسالة • "+e.name,[s.length>1&&["i","المستلم",s.map((i,o)=>[o,i.name+" • "+i.phone])],["text","نص الرسالة","area",t,!0]],i=>{ks(s[+i.i||0].phone,i.text),a==null||a()},"افتح واتساب",s.length>1?"":Z(s[0].name+" • "+s[0].phone)),R.querySelector("form").insertAdjacentHTML("beforeend",C("مشاركة بتطبيق تاني",async()=>{await Yt(ke("text").value),f.commit("report",[],"طلب مشاركة فردية"),a==null||a(),R.close(),me()},"share-2","link full")),ke("text").rows=6}function ks(e,t){let n=ja(e,E().currency);return p(n,"راجع رقم الهاتف"),f.commit("report",[],"فتح مسودة واتساب"),Yt(t,"https://wa.me/"+n+"?text="+encodeURIComponent(t))}function Jn(e){let t=ja(e,E().currency);return p(t,"راجع رقم الهاتف"),Yt("","tel:+"+t)}function or(e){return Le()||!(b("roster")||b("report",null,e.id))?[]:[...qt(e),...e.studentPhone?[{name:"الطالب",phone:e.studentPhone}]:[]]}var vs=e=>or(e).length>0;function Cs(e){let t=or(e);if(p(t.length,"سجّل رقم ولي الأمر في ملف "+e.name),t.length===1)return Jn(t[0].phone);Ye("اتصال",e.name,t.map(n=>[n.name+" • "+n.phone,()=>Jn(n.phone),"phone"]))}var Ms=e=>vs(e)?ye("phone","اتصال بولي أمر "+e.name,()=>Cs(e)):"";function xs(e){f.require("report",e);let t=b("finance",e)?qn().filter(n=>Me(e).some(a=>a.id===n.s)).length:0;Ye("رسائل "+F(e),"",[["رسالة واحدة لجروب الأهالي",()=>Ut(e,`السلام عليكم،

`+E().name),"users"],["رسالة لكل ولي أمر لوحده",()=>Ss(e),"message-circle"],t&&["تذكير بالمصاريف • "+t,()=>M(ca,e),"hand-coins"],$()&&["قوالب الرسائل",()=>M(lr),"pencil"]])}function Ss(e,t){f.require("report",e);let n=Me(e).filter(a=>qt(a).length);p(n.length,"لا توجد أرقام تواصل متاحة"),T("اختيار المستلمين",[["type","القالب",Object.keys(wa),t],["more","اختيار طلاب معينين","more"],...n.map((a,r)=>["s"+r,a.name+" • "+a.code,"check",!0])],a=>{let r=n.filter((s,i)=>a["s"+i]).map(s=>({s:s.id}));p(r.length,"اختر طالبًا على الأقل"),M(Yo,e,a.type,r)},"مراجعة فردية",Z("هتراجع رسالة كل طالب لوحدها وتبعتها بنفسك. لن يتم إرسال أي رسالة تلقائيًا."))}function Yo(e,t,n){f.require("report",e);let a=Ua[t];return"<h2>رسائل • "+k(t)+"</h2>"+Z("اضغط على اسم لمراجعة رسالته وفتح تطبيق المشاركة. فتح التطبيق لا يؤكد الإرسال أو التسليم.")+n.map(r=>{let s=L("student",r.s),i="";try{a==="finance"&&f.require("finance",e),p(qt(s).some(o=>!a||o[a]),"ولي الأمر مش مسموح له بالمعلومة دي"),i=ya(t,s)}catch(o){return'<section class="faded"><strong>'+k(s.name)+"</strong><small>"+k(o.message)+"</small></section>"}return Y(s.name+" • "+s.code,i,()=>Ht(s,i,a,()=>{r.opened=!0}),"message-circle",Ce(r.opened?"اتفتحت":"للمراجعة"))}).join("")}function $o(e){f.require("report",null,e.id),p(qt(e).length,"سجّل رقم ولي الأمر في ملف "+e.name),Ye("رسالة لولي أمر "+e.name,"اختار نوع الرسالة، وهتقدر تعدّلها قبل ما تبعتها.",Object.keys(wa).filter(t=>Ua[t]!=="finance"||b("finance")).map(t=>[t,()=>Ht(e,ya(t,e),Ua[t]),"message-circle"]).concat([["رسالة تانية",()=>Ht(e,"السلام عليكم، بخصوص "+e.name+`

`+E().name),"pencil"]]))}function lr(){return"<h2>قوالب الرسائل</h2>"+Z("{الطالب} بيتبدل باسم الطالب، و{الدرجة} بآخر نتيجة، و{المبلغ} باللي عليه، و{المدرس} باسمك.")+ce(Object.entries(wa).map(([e,t])=>{var r;let n=(r=L("template",e))==null?void 0:r.text,a=n||t;return Y(e,a,()=>T(e,[["text","استخدم {الطالب} و{الدرجة} و{المبلغ} و{المدرس}","area",a,!0]],s=>f.commit("owner",[{...s,id:e,t:"template"}],"قالب"),"حفظ",n&&n!==t?C("رجوع للنص الأصلي",()=>{ke("text").value=t},"rotate-ccw","link"):""),"message-circle")}))}function Zo(){T("آلة حاسبة",[["x","العدد الأول","text","",!0],["op","العملية",["+","−","×","÷"]],["y","العدد الثاني","text","",!0]],e=>{let t=+se(e.x),n=+se(e.y),a={"+":t+n,"−":t-n,"×":t*n,"÷":t/n}[e.op];p(Number.isFinite(a),"راجع الأعداد والقسمة"),J("النتيجة",String(+a.toFixed(8)),()=>{})},"حساب")}function Wo(){T("اسأل دفترَك",[["q","اكتب سؤالك","area","مين غاب أكتر من مرتين الشهر ده؟",!0],["g","تحديد المجموعة",[["","كل المجموعات"],...pe(H())]]],e=>{var c;let t=Q(e.q),n=e.g,a=/النهارده|اليوم/.test(t)?x():x().slice(0,8)+"01",r=x(),s=H().filter(h=>t.includes(Q(h.name))||t.includes(Q(h.name.split("•")[0])));if(!n&&!s.length&&/ في /.test(t))throw Error("اختر المجموعة من القائمة للتأكد من نطاق السؤال");!n&&s.length===1&&(n=s[0].id),p(n||s.length<2,"حدد المجموعة");let i=a+" – "+r+" • "+(n?F(n):"كل المجموعات");if(/جمعت|تحصيل|ربح/.test(t)){f.require("finance",n);let h=Dt({from:a,to:r,g:n}),m=h.filter(w=>!w.internal&&w.cash>0);return M(()=>"<h3>"+k(i)+"</h3>"+_a(dt("المقبوض",q(U(m,"cash")),()=>M(ve,m,"المقبوض")),dt("صافي الربح",q(Ze(h).profit),()=>M(ve,h,"حساب الربح")))+ve(h,"السجلات"))}let o=/فلوس|دين|مديون/.test(t),l=/غاب|غياب/.test(t),d=/تحسن|نزل|تراجع/.test(t);p(o||l||d,"جرّب سؤالًا عن الغياب أو التحصيل أو الديون أو التحسن"),o&&f.require("finance",n);let u=+(((c=t.match(/\d+/))==null?void 0:c[0])||(/مرتين/.test(t)?2:0));M(()=>"<h3>"+k(o?"أرصدة حتى الآن":i)+"</h3>"+((n?Me(n):Ue()).map(h=>{let m=Ft(h.id,a,r),w=m.a.filter(g=>g.state===3&&(!n||g.g===n)),j=o?f.balance(h.id,n).debt:l?w.length:m.delta;return(o?j<=0:l?j<=u:!j)?"":Y(h.name,o?q(j):l?w.map(g=>g.date).join(" • "):j+" نقطة مئوية",()=>M(qe,h.id,o?5:l?1:4),"search")}).join("")||X("لم أجد نتائج")))},"بحث محلي",(G!=null&&G.offlineVoice()?C("إملاء محلي",()=>G.voice(),"mic"):"")+"<small>جرّب «جمعت كام النهارده وصافي الربح كام؟» أو «مين عليه فلوس؟» أو «مين اتحسن؟»</small>")}function _o(){return"<h2>سجل التدقيق</h2>"+ue(["العملية","المستخدم","التوقيت"],B("log").slice().reverse().map(e=>{var t;return[e.label,e.by==="owner"?E().name:(t=L("user",e.by))==null?void 0:t.name,new Date(e.at).toLocaleString(te()?"en-GB":"ar-EG")]}))}function Ko(){let e=[],t=(r,s)=>{let i=s.filter(Boolean);i.length&&e.push('<section class="toolGroup"><h3>'+k(r)+"</h3>"+ta(i)+"</section>")},n=r=>()=>ar(r);t("المواعيد والحجوزات",[["calendar-days","الجدول",()=>M(yt)],b("teach")&&["calendar-off","إجازة",Oi],b("book")&&E().bookings!==!1&&["calendar-clock","الحجوزات",()=>M(wo)],b("teach")&&E().visits!==!1&&["map-pin","زيارات منزلية",()=>M(mo)]]),t("الدروس والتقييم",[b("teach")&&["notebook-pen","الواجبات",n(ma)],b("grade")&&["timer","الامتحانات",()=>M(_i)],b("grade")&&["book-open","بنك الأسئلة",()=>M(Wi)],b("grade")&&["file-text","أرشيف الامتحانات",()=>M(Gn)],b("teach")&&["library-big","المنهج",n(No)],b("teach")&&["trophy","لائحة الشرف",()=>M(Xn)],b("teach")&&["star","المكافآت",n(bs)]]),t("الكشوف والتواصل",[b("attend")&&!Le()&&["table-2","كشف الحضور",n(fa)],b("grade")&&["clipboard-list","كشف الدرجات",n(ga)],b("report")&&["file-text","تقارير وكارنيهات",n(ir)],!Le()&&["list-checks","المتابعة",()=>M(Qi)],b("report")&&["message-circle","رسائل للأهالي",n(xs)],$()&&["pencil","قوالب الرسائل",()=>M(lr)]]),t("إدارة الدفتر",[b("finance")&&E().stock!==!1&&["package","المذكرات",()=>M(Fi)],$()&&["settings","الإعدادات",()=>M(Yi)],$()&&["database","نسخة أمان",()=>M(Va)],$()&&["users","المستخدمون",()=>M(Zi)],$()&&["school","نهاية العام",()=>M(Xo)],$()&&["rotate-ccw","الأرشيف والسلة",()=>M(cr)]]),t("أدوات إضافية",[["search","اسأل دفترَك",Wo],["calculator","آلة حاسبة",Zo],["shield-check","سياسة الخصوصية",Ls],["user-round","عن المطوّر",Bs]]);let a=$()?[["user-round","بيانات المدرّس","اسم شعار توقيع كارنيه هاتف profile logo",()=>ct("profile")],["shield-check","الأمان","رمز الرقم السري بصمة تسجيل دخول حساب جوجل مستخدمين المستخدمون صلاحيات قفل سجل التدقيق google pin security",()=>M($i)],["sun","المظهر واللغة","خط لون حجم ليلي غامق font color language display dark",()=>ct("display")],["database","النسخ والاستعادة","نسخة احتياطية استعادة درايف drive backup restore",()=>M(Va)],G&&be==="main"&&["bell","الإشعارات","تنبيه تذكير notifications",()=>ct("alerts")],["settings","تفضيلات الدفتر","عملة توقيت إظهار أقسام ledger",()=>ct("ledger")]].filter(Boolean).map(([r,s,i,o])=>'<div data-hint="'+i+'">'+C(s,o,r,"toolAction")+"</div>").join(""):"";return'<div class="moreHead"><div class="grow"><strong>'+k($()?E().name:f.user.name)+"</strong><small>"+k(f.user.role)+"</small></div>"+(E().pin?C("قفل وتبديل",ha,"lock","soft"):"")+ye(Xa()?"sun":"moon","الوضع الليلي",Sr)+'</div><label class="search">'+nt("search")+'<input id="toolSearch" type="search" placeholder="'+W("ابحث عن أداة أو إعداد","Find a tool or setting")+'"></label><div id="quickSettings" hidden>'+a+'</div><div id="toolGroups">'+e.join("")+'</div><small id="noTools" hidden>'+W("لا توجد نتائج","No matches")+"</small>"+($()&&be==="main"?C("فتح التجربة المنفصلة",gi,"circle-play","soft full"):"")+($()&&be==="demo"?C("خروج من التجربة",()=>zt("main"),"arrow-right","soft full")+C("مسح بيانات التجربة",()=>J("مسح التجربة","ستظل بيانات الدفتر الحقيقي كما هي",()=>{Vn("demo",[],!0),zt("main")}),"x","warn full"):"")}function Jo(e){J("نقل للأرشيف",e.name+" • يتم إيقاف العضويات من الغد مع حفظ الحساب والسجل السابق",()=>{f.commit("owner",mi(e),"أرشفة"),jn()})}function cr(){f.require("owner");let e=B("student").filter(n=>n.trash),t=vr();return"<h2>الأرشيف والسلة</h2>"+(t||e.length?Z("اضغط على أي عنصر علشان ترجّعه، أو اضغط مطوّلًا لتحديد أكتر من عنصر. الحسابات والسجل القديم محفوظين."):X("مفيش حاجة في الأرشيف"))+t+e.map(n=>xe(n,n.name,n.trash+" • "+n.code,()=>T("ملف مؤرشف",[["action","الإجراء",["استرجاع","محو بيانات الاتصال والصور"]]],a=>{if(a.action==="استرجاع")return Wa([n]);J("محو دائم","ستُحذف بيانات الاتصال والصور لهذا الملف من الدفتر الحالي. تظل النسخ السابقة منفصلة.",()=>f.commit("owner",[{...n,photo:null,phone:"",studentPhone:"",parents:[],address:"",note:"",school:"",importKey:null}],"محو بيانات"))}),"rotate-ccw")).join("")}function Xo(){return f.require("owner"),"<h2>نهاية العام</h2>"+Z("اعمل مجموعة السنة الجديدة الأول، وبعدها انقل الطلاب ليها. كل طالب بيفضل بنفس الكود والحساب والسجل.")+Be("نقل طلاب لسنة جديدة",()=>T("العام الجديد",[["g","المجموعة الحالية",pe(H()),null,!0],["dest","المجموعة الجديدة",pe(H()),null,!0],["grade","الصف الجديد","text","",!0],["date","السريان","date",x(),!0]],e=>{p(e.g!==e.dest,"أنشئ مجموعة مستقلة للعام الجديد");let t=Me(e.g,e.date),n=t.map(r=>f.transferable(r.id,e.g,e.date)),a=n.map(r=>r.reduce((s,i)=>s+f.remaining(i),0));T("معاينة الترحيل",[["wallet","إتاحة رصيد المحفظة في العام الجديد","check",!0],["debt","استمرار الدين في الحساب","check",!0],["passes","استمرار حقوق التعويض","check",!0],a.some(Boolean)&&["packages","نقل الحصص الباقية لباقة جديدة بنفس تاريخ الانتهاء دون رسوم • يلزم أن تكون المجموعة الجديدة بنظام الباقة","check",L("group",e.dest).plan==="باقة"],...t.map((r,s)=>["s"+s,r.name+" • دين "+q(f.balance(r.id).debt)+" • رصيد "+q(f.balance(r.id).wallet)+" • حصص "+a[s],"check",!0])],r=>{let s=P(),i=t.filter((l,d)=>r["s"+d]),o=[];p(i.length&&f.members(e.dest,e.date).length+i.length<=L("group",e.dest).capacity,"راجع السعة والاختيار");for(let l of i){let d=f.members(e.g,e.date).find(c=>c.s===l.id),u=f.balance(l.id);if(p(!f.members(e.dest,e.date).some(c=>c.s===l.id),"عضوية مكررة"),p(r.wallet||!u.wallet,"سوِّ رصيد المحفظة قبل إنهاء العام دون ترحيله"),p(r.debt||!u.debt,"سوِّ الديون قبل إنهاء العام دون ترحيلها"),o.push({...d,end:e.date},{t:"member",id:P(),g:e.dest,s:l.id,start:e.date},{...l,grade:e.grade}),r.packages)for(let c of n[t.indexOf(l)])o.push(...f.transferPackage(c,e.dest,e.date,s));r.passes||o.push(...B("pass","s",l.id).filter(c=>c.g===e.g&&c.until>=e.date).map(c=>({...c,until:V(e.date,-1),booked:""})))}o.push({t:"year",id:s,packages:!!r.packages,passes:r.passes,...e,previous:t.map(l=>[l.id,l.grade]),selected:i.map(l=>l.id)}),f.commit("owner",o,"ترحيل سنوي")},"اعتماد","<p>الطالب يحتفظ بنفس الحساب. الترحيل لا يُنشئ دفعة أو دينًا جديدًا. لإيقاف الترحيل سوِّ المبالغ أولًا. الحصص غير المنقولة تظل مرتبطة بالباقة القديمة.</p>")},"التالي"),"calendar-days")+B("year").map(e=>Y(F(e.g)+" ← "+F(e.dest),e.date+" • استمر "+e.selected.length+" من "+e.previous.length,()=>M(()=>{let[t,n]=f.compareYears(e),a=r=>r.count?Math.round(r.present*100/r.count)+"٪":"—";return"<h2>مقارنة العامين</h2><p>للطلاب المنقولين فقط، حسب السجلات المتاحة قبل تاريخ النقل وبعده. لا تشمل الحصص الملغاة أو نتائج غير منشورة.</p>"+ue(["المؤشر",F(e.g),F(e.dest)],[["من",t.start,n.start],["إلى",t.end,n.end],["نسبة الحضور المسجّل",a(t),a(n)],["مرات الحضور",t.present,n.present],["درجات منشورة",t.exams,n.exams],["متوسط النسب",t.avg==null?"—":t.avg+"٪",n.avg==null?"—":n.avg+"٪"],["رسوم المجموعة",q(t.amounts.fee),q(n.amounts.fee)],["سداد مخصص للمجموعة",q(t.amounts.paid),q(n.amounts.paid)]])+oe("استمر "+e.selected.length+" • لم يُنقل "+(e.previous.length-e.selected.length))+ue(["الطالب","الصف السابق","الحالة"],e.previous.map(([r,s])=>[ne(r),s,e.selected.includes(r)?"استمر":"لم يُنقل"]))}),"calendar-clock")).join("")}window.voiceText=e=>{let t=re("dialog[open] [name=q]");t&&!He&&(t.value=e)};window.unlockOwner=()=>{!He||!E().bio||!G||!R.open||!(Ot!=null&&Ot.isConnected)||(Ot=null,ze=!1,He=!1,f.user={id:"owner",role:"مالك"},Mn=Date.now(),Vt())};function Qo(e){p(!ze,"أظهر المبالغ أولًا"),T("طباعة حرارية",[["width","عرض الورق",[[384,"٥٨ مم"],[576,"٨٠ مم"]]]],async t=>{await document.fonts.ready;let n=document.createElement("canvas"),a=+t.width,r=[E().name,...[E().specialty,E().center,E().contact,E().location].filter(Boolean),"إيصال رقم "+e.number,e.at.slice(0,10)+" • "+e.method];for(let i of e.items){f.require("pay",i.g,i.s);let o=ne(i.s);for(let l=0;l<o.length;l+=24)r.push(o.slice(l,l+24));r.push((i.detail||i.label)+" "+q(i.cash||i.paid||i.fee),"متبقي "+q(i.after))}r.push("صافي المقبوض "+q(U(e.items,"cash"))),n.width=a,n.height=r.length*41+24,p(n.height<=6e3,"استخدم PDF للإيصالات الطويلة");let s=n.getContext("2d");s.fillStyle="white",s.fillRect(0,0,a,n.height),s.fillStyle="black",s.font="bold 24px Cairo",s.direction="rtl",s.textAlign="right",r.forEach((i,o)=>s.fillText(i,a-12,39+41*o,a-24)),G.thermal(n.toDataURL().split(",")[1])},"اختيار الطابعة","<small>طابعات ESC/POS المتوافقة المقترنة فقط. تأكد من اسم الطابعة قبل الإرسال.</small>")}var Pa=new WeakMap;async function ba(e){if(Pa.has(e))return Pa.get(e);let t=(async()=>{p(e.size<=15e6&&["image/jpeg","image/png","image/webp"].includes(e.type),"اختر صورة JPG أو PNG أو WebP حتى ١٥ ميجابايت");let n=new Image,a=URL.createObjectURL(e);try{await new Promise((i,o)=>{n.onload=i,n.onerror=()=>o(Error("تعذّر قراءة الصورة")),n.src=a})}finally{URL.revokeObjectURL(a)}let r=document.createElement("canvas"),s=Math.min(1,480/Math.max(n.width,n.height));return r.width=Math.max(1,Math.round(n.width*s)),r.height=Math.max(1,Math.round(n.height*s)),r.getContext("2d").drawImage(n,0,0,r.width,r.height),r.toDataURL("image/webp",.86)})();return Pa.set(e,t),t}function js(){let e=E();return'<div class="teacherDetails">'+[e.specialty,e.center,e.contact,e.location].filter(Boolean).map(t=>"<bdi>"+k(t)+"</bdi>").join(" · ")+"</div>"}function el(){if(!G||be!=="main"||!$())return"";let e=G.googleAccount();return'<section class="cloud">'+(e?"<bdi>"+k(e)+"</bdi>":"")+ee(C(e?"تسجيل الخروج من جوجل":"تسجيل الدخول بجوجل",()=>G.googleLogin(!!e),"user-round"))+"<small>حساب جوجل اختياري. يظل رمز الدفتر مستقلًا.</small></section>"}window.accountChanged=e=>{He||be!=="main"||!$()||(!E().name&&e?T("بيانات المدرس",[["name","اسم المدرس","text",e,!0]],t=>{Qa(t.name),et()},"متابعة"):(me(),he(e?"تم تسجيل الدخول":"تم تسجيل الخروج")))};function Ls(){T("سياسة الخصوصية",[],()=>{},"إغلاق",qs(te()))}function Bs(){R.open&&R.close();let e=te(),t='<path fill="currentColor" stroke="none" d="M12 1a10.8 10.8 0 0 0-9.36 16.2L1.1 23l5.92-1.54A10.8 10.8 0 1 0 12 1zm0 2a8.8 8.8 0 1 1-4.7 16.23l-3.4.88.9-3.34A8.8 8.8 0 0 1 12 3zm-3.65 3.9c-.4 0-1.8 1.22-1.8 2.86 0 2.1 2.54 5.41 5.81 6.82 2.27.98 3.34.84 4.45-.08.5-.4.76-1.67.6-1.98-.1-.18-2.47-1.39-2.81-1.42-.42-.04-1.11 1.48-1.54 1.4-1.48-.4-3.04-1.88-3.65-3.09-.1-.34 1.16-1.05.94-1.69l-1-2.46c-.16-.42-.62-.36-1-.36Z"/>',n='<path fill="currentColor" stroke="none" d="M14 22V13h3l.5-3.5H14V7.3c0-1 .3-1.8 1.9-1.8H18V2.3c-.7-.1-1.7-.3-3-.3-3.2 0-5 1.9-5 5v2.5H7V13h3v9Z"/>',a=(r,s,i)=>`<button type="button" aria-label="${r}" data-a="${At(()=>Yt("",s))}"><svg aria-hidden="true" viewBox="0 0 24 24">${i}</svg></button>`;R.innerHTML=`<div class="devHandle"></div>
    <div class="bar devBar"><h2>عن المطوّر</h2>${ye("x","إغلاق",()=>R.close())}</div>
    <div class="developer">
      <section class="devBio">
        <img src="developer.png" alt="م. أحمد حسن عبدالله" draggable="false">
        <span>${e?"Designed and developed by":"صمّمه وطوّره"}</span>
        <h2>م. أحمد حسن عبدالله</h2>
        <div>${e?"Designer and developer of Daftarino":"مطوّر ومصمّم تطبيق "+k(Re.name)}</div>
      </section>
      <div class="devLinks">
        ${a(e?"Primary WhatsApp":"واتساب الأساسي","https://wa.me/201015421255",t)}
        ${a(e?"Alternate WhatsApp":"واتساب الإضافي","https://wa.me/201017452196",t)}
        ${a(e?"Facebook":"فيسبوك","https://www.facebook.com/share/1EEHVLdMi2/",n)}
      </div>
      <div class="devPrayer">
        <svg aria-hidden="true" viewBox="0 0 24 24" stroke="currentColor" fill="none" stroke-linejoin="round"><path d="M12 21 3.7 12.6C-1.4 7.1 6 0 11 5.3l1 1 1-1C18 0 25.4 7.1 20.3 12.6Z"/></svg>
        <p>${e?"If Daftarino makes your work easier, please keep me and my family in your prayers. May God bless you and your family too.":"لو «دفترينو» نفعك في شغلك وسهّل عليك حساباتك، متنساش تدعي لي ولأسرتي بالخير والستر والبركة وراحة البال، ولكم بالمثل."}</p>
      </div>
    </div>`,R.showModal(),R.scrollTop=0}Ts();zt();function dr(e,t,n){if(!b("report",t,e.id)||Le())return"";let a=qt(e).filter(s=>!s.pref||s.pref==="واتساب");if(!a.length)return"";function r(s){var u;let i=Pe("attendance",e.id).filter(c=>{var h;return c.g===t&&c.state&&!((h=L("lesson",c.l))!=null&&h.cancel)&&c.date.slice(0,7)===((n==null?void 0:n.date)||x()).slice(0,7)}),o=n&&L("quick",n.id+"_"+e.id),l=n&&((u=_e(n.id,e.id))==null?void 0:u.state),d=["السلام عليكم، متابعة "+e.name+" • "+F(t),n?"حصة "+Ge(n.date)+(l?": "+We[l]:""):"",n!=null&&n.topic?"الدرس: "+n.topic:"",i.length?"حضور الشهر حتى الآن "+i.filter(c=>Ae(c.state)).length+" من "+i.length:"",o&&Cn(o)?"نقاط الحصة "+Cn(o):"",(o==null?void 0:o.quiz)!=null?"الاختبار السريع "+o.quiz+" من "+o.max:"",E().name].filter(Boolean).join(`
`);return ks(s.phone,d)}return ye("message-circle","واتساب ولي أمر "+e.name,()=>a.length===1?r(a[0]):Ye("ابعت لمين؟",e.name,a.map(s=>[s.name+" • "+s.phone,()=>r(s),"message-circle"])))}function Cn(e){return(e.hw||0)+(e.focus||0)+(e.quiz||0)}function ur(e){return Pe("quick",e).filter(t=>{var n;return!((n=L("lesson",t.l))!=null&&n.cancel)})}function hr(e,t=""){return ur(e).reduce((n,a)=>n+(a.date>=t?Cn(a):0),0)}function tl(e){let t=ur(e),n=t.every(a=>a.g===t[0].g);return t.length?oe("نقاط الحصص",Ce(hr(e)+" نقطة"))+ue(["الحصة","واجب","تركيز","اختبار"],t.slice().sort((a,r)=>r.date.localeCompare(a.date)).map(a=>[(n?"":F(a.g)+" • ")+Qe(a.date),a.hw,a.focus,a.quiz==null?"—":a.quiz+"/"+a.max])):""}function nl(e,t,n,a){let r=e.id+"_"+t.id,s=L("quick",r)||{id:r,t:"quick",s:t.id,g:e.g,l:e.id,date:e.date,hw:0,focus:0},i=!a&&An(ls(e,t.id));function o(d){p(!L("lesson",e.id).closed&&!L("lesson",e.id).cancel,"الحصة مغلقة"),f.commit("teach",[{...s,...d}],"تقييم في الحصة"),me()}let l=()=>{var d;return T("تقييم "+t.name,[["hw","نقاط الواجب","int",s.hw],["focus","نقاط التركيز","int",s.focus],["quiz","درجة الاختبار • اتركها فارغة لو لم يُختبر","text",(d=s.quiz)!=null?d:""],["max","من","int",s.max||10,!0]],u=>{u.quiz=u.quiz===""?null:Number(se(u.quiz)),p(u.max>0&&(u.quiz===null||Number.isSafeInteger(u.quiz)&&u.quiz>=0&&u.quiz<=u.max),"راجع درجة الاختبار"),o(u)},"حفظ التقييم","<small>كل درجة في الاختبار تساوي نقطة. يمكن تصحيح الأرقام هنا.</small>")};return"<section "+Bt(t)+' class="roll st'+a+'"><div class="row"><div class="grow"><strong>'+k(t.name)+"</strong><small>"+k([t.code,a&&We[a],(n==null?void 0:n.exit)&&"انصرف",(n==null?void 0:n.trial)&&"تجربة",(n==null?void 0:n.free)&&"من غير خصم",(n==null?void 0:n.subscription)&&n.policy.plan==="باقة"&&"باقي "+f.remaining(f.unitAccount(L("sub",n.subscription)))].filter(Boolean).join(" • "))+(i?'<i class="chip stop">'+k(i)+"</i>":"")+"</small></div>"+dr(t,e.g,e)+ye("ellipsis-vertical","خيارات "+t.name,()=>Xr(e,t,n))+'</div><div class="states">'+[1,3,4,2].map(d=>C(d===4?"بعذر":We[d],()=>Lt(e.id,t.id,d),"",a===d?"chosen state"+d:"")).join("")+"</div>"+(b("teach",e.g)&&Ra()?'<div class="scores">'+C("واجب +"+s.hw,()=>o({hw:s.hw+1}),"","")+C("تركيز +"+s.focus,()=>o({focus:s.focus+1}),"","")+C(s.quiz==null?"اختبار":s.quiz+" / "+s.max,l,"pencil","")+"</div>":"")+"</section>"}function Xn(e=""){f.require("teach");let t=H().filter(s=>sa(s)&&(!e||Fe(s)===e)),n=s=>{let i=new Map;for(let o of s)for(let l of Me(o.id)){let d=B("quick","s",l.id).filter(u=>{var c;return u.g===o.id&&!((c=L("lesson",u.l))!=null&&c.cancel)}).reduce((u,c)=>u+Cn(c),0);d&&i.set(l.id,(i.get(l.id)||0)+d)}return[...i].sort((o,l)=>l[1]-o[1]||Un.compare(ne(o[0]),ne(l[0])))},a=n(t),r=gn().filter(s=>H().some(i=>Fe(i)===s));return"<h2>لائحة الشرف</h2>"+Z("نقاط الواجب والتركيز والاختبار السريع • قبل استبدال المكافآت")+(r.length>1?Ja("الصف",[["","كل الصفوف"],...r],e,s=>we(Xn,s)):"")+oe("أفضل ١٠ طلاب")+(ce(a.slice(0,10).map(([s,i])=>Y(ne(s),"المركز "+(a.findIndex(o=>o[1]===i)+1),()=>M(qe,s,4),a.findIndex(o=>o[1]===i)<3?"trophy":"star",Ce(i+" نقطة"),a.findIndex(o=>o[1]===i)<3?"gold":"")))||X("ابدأ بإضافة نقاط من كشف الحصة"))+(!e&&r.length>1&&a.length?oe("أوائل الصفوف")+ce(r.map(s=>{let i=n(t.filter(o=>Fe(o)===s));return i.length?Y(s,i.filter(o=>o[1]===i[0][1]).map(o=>ne(o[0])).join(" • "),()=>M(Xn,s),"trophy",Ce(i[0][1]+" نقطة"),"gold"):""})):"")}function Ya(e,t,n){return b("grade")?B("exam").filter(a=>{var r;return!((r=L("group",a.g))!=null&&r.archived)&&!a.cancel&&a.date>=e&&a.date<=t&&(!n||a.g===n)&&b("grade",a.g)}).sort((a,r)=>(a.date+(a.time||"")).localeCompare(r.date+(r.time||""))):[]}function pr(e,t=""){return xe(e,"امتحان • "+e.name,[t||e.date===x()?"":_(e.date),F(e.g)].filter(Boolean).join(" • "),()=>M(pa,e.id),e.time?ss(e.time):"timer")}function Gn(e=""){f.require("grade");let t=B("pdf").filter(r=>{var s;return((s=r.file)==null?void 0:s.data)&&b("grade",r.g)});function n(){p(H().length,"أنشئ مجموعة أولًا"),T("أرشفة امتحان",[["g","المجموعة والصف",H().map(r=>[r.id,Fe(r)+" • "+Ke(r)]),null,!0],["name","عنوان اختياري"],["file","ملف PDF","file","",!0]],async r=>{let s=await cn(r.file);p(s.data.startsWith("JVBERi0"),"اختر ملف PDF صحيح");let i=Fe(L("group",r.g));f.commit("grade",[{t:"pdf",id:P(),name:r.name||s.name,g:r.g,grade:i,date:x(),file:{...s,type:"application/pdf"}}],"أرشفة امتحان"),we(Gn,i)})}let a=[...new Set(t.map(r=>r.grade))];return"<h2>أرشيف الامتحانات</h2>"+Be("إضافة PDF",n,"plus")+ee(C("الكل",()=>we(Gn)),...a.map(r=>C(r,()=>we(Gn,r),"",r===e?"primary":"soft")))+(a.filter(r=>!e||r===e).map(r=>oe(r)+t.filter(s=>s.grade===r).reverse().map(s=>{let i=o=>{if(f.require("grade",s.g),G)return G.pdfFile(s.file.data,o);bn(s.file)};return"<section "+Bt(s)+"><strong>"+k(s.name)+"</strong><small>"+k(s.date+" • "+F(s.g))+"</small>"+ee(C("فتح",()=>i(!1),"file-text"),C("مشاركة",()=>i(!0),"share-2"),C("حفظ",()=>bn(s.file),"download"),$()?C("حذف",()=>J("حذف الملف",s.name,()=>f.commit("owner",[{...s,deleted:!0}],"حذف ملف")),"","warn"):"")+"</section>"}).join("")).join("")||X("احفظ امتحاناتك هنا للرجوع إليها في أي وقت"))}function Qt(e=(a=>(a=H()[0])==null?void 0:a.id)(),t=x().slice(0,7),n=0){if(!e)return"<h2>دفع الشهر</h2>"+X("أضف مجموعة أولًا");f.require("finance",e);let{list:r,data:s}=al(e,t),i=r.filter(c=>c.left>0),o=r.filter(c=>c.left<=0&&c.paid>0),l=[r,i,o][n],d=U(r,"paid"),u=d+U(i,"left");return"<h2>دفع الشهر</h2>"+(H().length>1?Ja("المجموعة",pe(H()),e,c=>we(Qt,c,t,n)):"<small>"+k(F(e))+"</small>")+na(t,c=>we(Qt,e,c,n))+'<section class="figure"><div class="row"><b class="grow">'+k(q(d))+"</b><small>"+k("من "+q(u))+'</small></div><div class="track"><i style="width:'+(u&&!ze?Math.round(d*100/u):0)+'%"></i></div></section>'+Gt(["الكل • "+r.length,"عليهم باقي • "+i.length,"دفعوا • "+o.length],n,c=>we(Qt,e,t,c))+Nt(l.map(c=>c.student),c=>{let h=s.get(c.id);return"<section "+Bt(c)+' class="bill">'+oe(c.name,Ce(h.state))+"<small>"+k(["حضر "+h.count+" من "+h.total,h.paid?"دفع "+(ze?"••••":fn(h.paid))+" من "+q(h.fee):"المطلوب "+q(h.fee),(h.left<0?"زيادة ":"باقي ")+q(Math.abs(h.left))].filter(Boolean).join(" • "))+"</small>"+(h.left>0?ee(C("تسجيل الدفع",()=>li(h),"wallet","primary"),b("report")?C(ds.has(x()+c.id)?"اتفتحت الرسالة":"تذكير",()=>us(c),"message-circle"):"",ye("user-round","ملف "+c.name,()=>M(qe,c.id))):ee(C("تسوية",()=>li(h),"wallet","link"),C("الملف",()=>M(qe,c.id),"user-round","link")))+"</section>"})+Z("الحساب هنا لرسوم المجموعة بس، من غير المذكرات والعربون.")}function al(e,t){let n=L("group",e),a=t+"-01",r=ot(a),s=new Map,i=new Map,o=new Map;for(let d of B("entry","g",e))!d.s||d.item||d.booking||f.billedMonth(d)!==t||(s.has(d.s)||s.set(d.s,[]),s.get(d.s).push(d));let l=Ve().filter(d=>d.g===e&&d.date>=a&&d.date<=r&&(d.started||d.closed||B("attendance","l",d.id).length));for(let d of B("member","g",e))d.start>r||d.end&&d.end<=a||d.start===d.end||(i.has(d.s)||i.set(d.s,[]),i.get(d.s).push(d));for(let[d,u]of i){let c=L("student",d);if(!c||c.trash)continue;let h=l.filter(y=>u.some(D=>$e(D,y.date))),m=u.map(y=>y.start).sort()[0],w=m>a?m:a,j=Ze(s.get(d)||[]),g=n.plan==="شهري"&&!B("sub","s",d).some(y=>y.g===e&&y.start<=r&&y.end>=a)&&!j.fee,v=g?rt(n,c,w):j.fee,S=v-j.paid;o.set(d,{s:d,g:e,month:t,student:c,from:w,end:r,dueNew:g,fee:v,left:S,paid:j.paid,state:S>0?j.paid>0?"جزئي":"لم يدفع":S<0?"رصيد دائن":v||j.paid?"دفع":g?"بدون رسوم":"لا مستحقات",count:h.filter(y=>{var D;return Ae((D=_e(y.id,d))==null?void 0:D.state)}).length,total:h.length})}return{list:[...o.values()].sort((d,u)=>ft(d.student,u.student)),data:o}}function li(e){let t=P();T(e.student.name,[["amount","المدفوع فعليًا","cash",fn(Math.max(0,e.left)),!0],["discount","خصم من المتبقي","cash","0"],["method","طريقة الدفع",cs],["more","الدفع كان في يوم تاني؟","more"],["date","تاريخ الدفع","date",x(),!0]],n=>{p(n.amount+n.discount>0||e.dueNew,"اكتب المبلغ"),p(n.discount<=Math.max(0,e.left),"الخصم أكبر من الباقي"),p(n.date<=x(),"راجع تاريخ الدفع");let a=e.left-n.discount-n.amount,r=[{s:e.s,value:n.amount,discount:n.discount,bill:e.dueNew?e:void 0}],s={g:e.g,month:e.month,method:n.method,ref:e.month,date:n.date===x()?void 0:n.date};J("مراجعة السداد",[e.student.name,ut(e.month),"تحصيل "+q(n.amount),n.discount&&"خصم "+q(n.discount),(a<0?"رصيد دائن ":"باقي ")+q(Math.abs(a))].filter(Boolean).join(" • "),()=>{f.settle(r,s,t)&&he(n.amount?"تم الحفظ • إيصال "+L("receipt",t).number:"تم حفظ التسوية")},"اعتماد")},"مراجعة",Z(ut(e.month)+" • حضر "+e.count+" من "+e.total+" • باقي "+q(e.left)))}
