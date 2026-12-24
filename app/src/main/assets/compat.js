var Yt={daftarino:["دفترينو","#503CE4","#503CE4","#BBB1FF","#ECEAFF","#38335D"],jade:["زمردي","#00685c","#004239","#7fe9ce","#def4ed","#15463f"],ocean:["أزرق","#1656af","#122b61","#9aceff","#e4efff","#183552"],plum:["بنفسجي","#7040af","#331565","#d2b2ff","#f0e7ff","#3d2858"],berry:["توتي","#a32954","#5e1034","#ffacc7","#fce7f0","#501c34"],copper:["نحاسي","#964213","#532308","#ffc39b","#ffecdf","#522e21"],slate:["كحلي","#36506b","#122535","#b8d8ee","#e0edf5","#243849"]},te=()=>document.documentElement.lang==="en",ya=[90,100,110,120,135];function ba(e,t,n){let a=ya.includes(Number(n))?Number(n):100;e.style.setProperty("--text-scale",a+"%"),e.style.setProperty("--text-face",t==="phone"?"system-ui, sans-serif":t==="cairo"?"Cairo, sans-serif":"NotoSans, NotoArabic, sans-serif"),e.style.setProperty("--heading-face",t==="phone"||t==="cairo"?"var(--text-face)":"NotoSans, Kufi, sans-serif")}function js(e,t){let[,n,a,i,s,r]=Object.prototype.hasOwnProperty.call(Yt,e.theme)?Yt[e.theme]:Yt.daftarino,o=document.documentElement;ba(o,e.fontFace,e.fontScale),o.lang=e.language==="en"?"en":"ar",document.title=te()?"Daftarino":"دفترينو",o.dir=te()?"ltr":"rtl";for(let[l,c]of Object.entries({"brand-primary":n,"brand-night":i,"brand-bg":a,mint:t?r:s}))o.style.setProperty("--"+l,c)}function Ls(e){return"<small>14 December 2026</small>"+(e?[["Who controls the data?","Teachers decide what to collect. Only enter necessary details with permission, especially for minors. The developer cannot access your local ledger."],["On your device","Student and guardian details, attendance, photos, marks, payments, settings and files are stored in encrypted SQLite using Android Keystore. Photos are optional, selected from files and used for profiles and cards, never for identification or attendance."],["Google and backups","Google sign-in is optional. Google Play services manages your session. Your name can prefill the teacher field and the email identifies the account. Signing out does not erase the ledger. Drive opens separately only on request. Confirm the destination account. A password-encrypted copy can include attachments. Keep the password separately. Google policies apply to its services."],["Sharing and permissions","No advertising or analytics. You choose exports and communications. PDF, spreadsheets and shared copies may be unencrypted. A WhatsApp draft shares the number and message with WhatsApp. Device permissions support reminders, dictation, Bluetooth printing and system biometrics. Only the optional answer sheet tool can open an external camera app."],["Retention and deletion","Remove a photo from Edit. Archiving does not erase financial records. Clearing app storage deletes the local ledger and keys. Delete exports and Drive backups separately. Sign out or revoke Google access in your Google Account. Contact the developer via About without student information."]]:[["مسؤولية البيانات","المدرّس يحدد ما يجمعه وأسباب استخدامه. اكتفِ بالضروري واحصل على الموافقات اللازمة، خصوصًا لبيانات القاصرين وصورهم. لا يستطيع المطوّر الاطلاع على دفترك المحلي."],["ما يُحفظ على الجهاز","يحفظ التطبيق بيانات المدرّس والطلاب والأسر والحضور والدرجات والحسابات والإعدادات والمرفقات في SQLite مشفّرة بمفاتيح يحميها Android Keystore. صورة الطالب اختيارية من ملف، وتظهر في ملفه وكارنيهه دون تحليل الوجه أو إثبات الحضور بها."],["جوجل والنسخ الاحتياطي","تسجيل الدخول اختياري وتدير خدمات Google Play الجلسة. نعرض البريد لتحديد الحساب ويمكن استخدام الاسم لملء بيانات المدرّس. تسجيل الخروج لا يمسح الدفتر. لا يتم رفع نسخة تلقائيًا. عند طلب الحفظ يفتح Drive لاختيار الحساب والمجلد. راجع الحساب، فقد يختلف عن حساب الدخول. النسخة مشفّرة بكلمة مرور وقد تتضمن المرفقات والصور. احتفظ بالكلمة منفصلة. تخضع خدمات جوجل لسياستها."],["المشاركة والأذونات","لا توجد إعلانات أو أدوات تتبّع. تحدد بنفسك الملفات والمستلمين. قد تكون ملفات الطباعة والجداول والنسخ المؤقتة غير مشفّرة. فتح مسودة واتساب يمرّر الرقم والنص إلى الخدمة. الأذونات الاختيارية للتنبيهات والإملاء والطباعة بالبلوتوث وقفل النظام. أداة ورقة الإجابة وحدها قد تفتح تطبيق تصوير خارجي."],["الاحتفاظ والحذف","يمكن تغيير الصورة أو حذفها من تعديل الطالب. الأرشفة لا تمحو السجلات المالية. مسح بيانات التطبيق يحذف الدفتر المحلي ومفاتيحه. احذف النسخ الخارجية وملفات Drive بشكل منفصل. يمكنك تسجيل الخروج أو إلغاء الإذن من حساب جوجل. للتواصل افتح «عن المطوّر» ولا ترسل بيانات طلاب."]]).map(([n,a])=>"<h3>"+n+"</h3><p>"+a+"</p>").join("")}var wa=new Map(`اليوم|Today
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
`).map(e=>e.split("|")));function Ss(e){let t=e.trim();if(wa.has(t))return e.replace(t,wa.get(t));let n=t.match(/^(إيصال رقم|إيصال|كود|تركيز|واجب|حضور الباقي|أهلًا،|السعر|تقييم) (.+)$/);return n?{"إيصال رقم":"Receipt #",إيصال:"Receipt",كود:"Code",تركيز:"Focus",واجب:"Homework","حضور الباقي":"Mark remaining","أهلًا،":"Welcome,",السعر:"Price",تقييم:"Score"}[n[1]]+" "+n[2]:e.split(" • ").map(a=>wa.get(a)||a).join(" • ")}function Bs(){let e=t=>{if(t.nodeType===3){if(!t.parentElement||t.parentElement.closest("textarea,bdi,script,style,svg,[translate=no]"))return;let n=Ss(t.data);n!==t.data&&(t.data=n)}else if(t.nodeType===1){for(let n of["aria-label","placeholder"])t.hasAttribute(n)&&t.setAttribute(n,Ss(t.getAttribute(n)));for(let n of t.childNodes)e(n)}};new MutationObserver(t=>{if(te())for(let n of t)for(let a of n.addedNodes)e(a)}).observe(document.body,{childList:!0,subtree:!0})}var Oe={name:"دفترينو",primary:"#503CE4",night:"#BBB1FF",accent:"#45E6BC",background:"#503CE4",symbol:"M169 0 H502 C784.8 0 1014 229.2 1014 512 S784.8 1024 502 1024 H169 Q102 1024 102 957 V67 Q102 0 169 0 Z",rings:"M51.2 266.3 H163.8 a51.2 51.2 0 0 1 0 102.4 H51.2 a51.2 51.2 0 0 1 0 -102.4 Z M51.2 655.3 H163.8 a51.2 51.2 0 0 1 0 102.4 H51.2 a51.2 51.2 0 0 1 0 -102.4 Z",mark:"M337.92 522.24 L491.52 675.84 L798.72 348.16",ar:"M671.648,254.536L685.568,254.536C684.985,251.974 684.290,249.899 683.484,248.312C682.651,246.725 681.595,245.360 680.317,244.219C679.066,243.049 677.524,242.089 675.691,241.337L678.024,235.489C681.748,236.993 684.734,239.304 686.985,242.423C689.236,245.541 690.861,249.635 691.861,254.703L691.861,259.548L671.648,259.548L671.648,254.536M658.353,235.280C657.491,235.280 656.811,235.016 656.311,234.486C655.810,233.930 655.560,233.192 655.560,232.273C655.560,231.326 655.797,230.588 656.269,230.059C656.769,229.530 657.464,229.265 658.353,229.265C659.214,229.265 659.881,229.530 660.353,230.059C660.853,230.588 661.103,231.326 661.103,232.273C661.103,233.192 660.853,233.930 660.353,234.486C659.853,235.016 659.186,235.280 658.353,235.280M642.682,259.548C642.543,259.548 642.474,259.479 642.474,259.339L642.474,254.703C642.474,254.592 642.543,254.536 642.682,254.536L648.642,254.536C647.308,252.949 646.641,251.111 646.641,249.022C646.641,245.903 647.711,243.439 649.851,241.629C651.990,239.791 654.977,238.872 658.811,238.872L666.230,238.872L666.230,259.548L642.682,259.548M658.853,254.536L660.020,254.536L660.020,243.885L658.936,243.885C657.047,243.885 655.588,244.358 654.560,245.305C653.532,246.224 653.018,247.574 653.018,249.356C653.018,250.999 653.518,252.280 654.518,253.199C655.519,254.090 656.964,254.536 658.853,254.536M629.846,235.280C628.984,235.280 628.303,235.016 627.803,234.486C627.303,233.930 627.053,233.192 627.053,232.273C627.053,231.326 627.303,230.588 627.803,230.059C628.303,229.530 628.984,229.265 629.846,229.265C630.707,229.265 631.374,229.530 631.846,230.059C632.346,230.588 632.596,231.326 632.596,232.273C632.596,233.219 632.346,233.957 631.846,234.486C631.346,235.016 630.679,235.280 629.846,235.280M636.931,235.280C636.069,235.280 635.389,235.016 634.888,234.486C634.388,233.930 634.138,233.192 634.138,232.273C634.138,231.326 634.388,230.588 634.888,230.059C635.389,229.530 636.069,229.265 636.931,229.265C637.792,229.265 638.459,229.530 638.931,230.059C639.431,230.588 639.681,231.326 639.681,232.273C639.681,233.192 639.431,233.930 638.931,234.486C638.431,235.016 637.764,235.280 636.931,235.280M624.177,259.548C624.039,259.548 623.969,259.479 623.969,259.339L623.969,254.703C623.969,254.592 624.039,254.536 624.177,254.536L630.637,254.536L630.637,238.872L636.847,238.872L636.847,254.536L643.099,254.536C643.238,254.536 643.307,254.592 643.307,254.703L643.307,259.339C643.307,259.479 643.238,259.548 643.099,259.548L624.177,259.548M619.176,259.548L619.176,260.217C619.176,263.085 618.384,265.354 616.801,267.025C615.217,268.724 613.105,269.573 610.466,269.573C609.049,269.573 607.743,269.406 606.548,269.072C605.353,268.738 604.103,268.125 602.797,267.234L605.298,263.182C606.020,263.656 606.659,263.976 607.215,264.143C607.798,264.310 608.479,264.393 609.257,264.393C610.368,264.393 611.257,263.962 611.924,263.099C612.619,262.263 612.966,261.205 612.966,259.924L612.966,238.872L619.176,238.872L619.176,254.536L624.594,254.536C624.733,254.536 624.803,254.592 624.803,254.703L624.803,259.339C624.803,259.479 624.733,259.548 624.594,259.548L619.176,259.548M587.418,259.548C587.279,259.548 587.210,259.479 587.210,259.339L587.210,254.703C587.210,254.592 587.279,254.536 587.418,254.536L594.712,254.536L594.712,238.872L600.922,238.872L600.922,259.548L587.418,259.548M590.794,269.991C589.933,269.991 589.252,269.712 588.752,269.155C588.252,268.626 588.002,267.902 588.002,266.983C588.002,266.064 588.252,265.326 588.752,264.769C589.252,264.240 589.933,263.976 590.794,263.976C591.655,263.976 592.322,264.240 592.794,264.769C593.295,265.298 593.545,266.036 593.545,266.983C593.545,267.930 593.295,268.668 592.794,269.197C592.294,269.726 591.628,269.991 590.794,269.991M597.879,269.991C597.018,269.991 596.337,269.712 595.837,269.155C595.337,268.626 595.087,267.902 595.087,266.983C595.087,266.064 595.337,265.326 595.837,264.769C596.337,264.240 597.018,263.976 597.879,263.976C598.740,263.976 599.407,264.240 599.880,264.769C600.380,265.326 600.630,266.064 600.630,266.983C600.630,267.902 600.380,268.626 599.880,269.155C599.379,269.712 598.713,269.991 597.879,269.991M579.249,235.280C578.388,235.280 577.707,235.016 577.207,234.486C576.707,233.930 576.457,233.192 576.457,232.273C576.457,231.326 576.693,230.588 577.166,230.059C577.666,229.530 578.360,229.265 579.249,229.265C580.111,229.265 580.778,229.530 581.250,230.059C581.750,230.588 582.000,231.326 582.000,232.273C582.000,233.192 581.750,233.930 581.250,234.486C580.750,235.016 580.083,235.280 579.249,235.280M570.997,259.548C570.858,259.548 570.789,259.479 570.789,259.339L570.789,254.703C570.789,254.592 570.858,254.536 570.997,254.536L576.207,254.536L576.207,238.872L582.417,238.872L582.417,254.536L587.835,254.536C587.974,254.536 588.043,254.592 588.043,254.703L588.043,259.339C588.043,259.479 587.974,259.548 587.835,259.548L570.997,259.548M555.202,269.573C553.312,269.573 551.673,269.420 550.284,269.113C548.922,268.835 547.602,268.320 546.324,267.568L548.742,263.015C549.881,263.600 550.951,264.004 551.951,264.226C552.951,264.477 553.993,264.602 555.077,264.602C556.660,264.602 557.869,264.185 558.703,263.349C559.564,262.542 559.995,261.525 559.995,260.300L559.995,259.548L555.868,259.548C552.896,259.548 550.603,258.713 548.992,257.042C547.408,255.343 546.616,252.935 546.616,249.816C546.616,247.449 547.186,245.458 548.325,243.843C549.492,242.200 551.076,240.961 553.076,240.125C555.077,239.290 557.341,238.872 559.869,238.872L566.204,238.872L566.204,254.536L571.414,254.536C571.553,254.536 571.622,254.592 571.622,254.703L571.622,259.339C571.622,259.479 571.553,259.548 571.414,259.548L566.204,259.548L566.204,260.300C566.177,263.113 565.204,265.354 563.287,267.025C561.370,268.724 558.675,269.573 555.202,269.573L555.202,269.573M559.995,254.536L559.995,243.885L558.661,243.885C556.883,243.885 555.493,244.386 554.493,245.388C553.493,246.391 552.993,247.811 552.993,249.649C552.993,252.907 554.368,254.536 557.119,254.536L559.995,254.536",en:"M628.800,346.510C628.800,350.897 627.545,354.205 625.034,356.435C622.548,358.640 619.050,359.743 614.541,359.743L607.155,359.743L607.155,333.786L615.345,333.786C618.075,333.786 620.439,334.271 622.438,335.241C624.461,336.210 626.021,337.640 627.118,339.530C628.239,341.396 628.800,343.723 628.800,346.510L628.800,346.510M623.060,346.656C623.060,343.772 622.426,341.663 621.158,340.330C619.891,338.973 618.051,338.294 615.638,338.294L612.676,338.294L612.676,355.199L615.053,355.199C620.391,355.199 623.060,352.351 623.060,346.656L623.060,346.656M640.556,339.494C643.237,339.494 645.285,340.076 646.699,341.239C648.137,342.378 648.856,344.135 648.856,346.510L648.856,359.743L645.053,359.743L643.993,357.053L643.847,357.053C642.994,358.119 642.092,358.895 641.141,359.379C640.191,359.864 638.887,360.106 637.229,360.106C635.450,360.106 633.975,359.597 632.805,358.580C631.635,357.537 631.050,355.950 631.050,353.817C631.050,351.709 631.793,350.158 633.280,349.164C634.767,348.146 636.997,347.589 639.971,347.492L643.445,347.383L643.445,346.510C643.445,345.468 643.164,344.705 642.604,344.220C642.068,343.735 641.312,343.493 640.337,343.493C639.362,343.493 638.411,343.638 637.485,343.929C636.559,344.196 635.633,344.535 634.706,344.947L632.915,341.275C633.987,340.718 635.169,340.282 636.461,339.967C637.778,339.651 639.143,339.494 640.556,339.494L640.556,339.494M641.324,350.618C639.569,350.667 638.350,350.982 637.668,351.563C636.985,352.145 636.644,352.908 636.644,353.854C636.644,354.678 636.888,355.271 637.375,355.635C637.863,355.974 638.497,356.144 639.277,356.144C640.447,356.144 641.434,355.805 642.238,355.126C643.042,354.423 643.445,353.442 643.445,352.181L643.445,350.545L641.324,350.618M664.086,343.965L659.369,343.965L659.369,359.743L653.921,359.743L653.921,343.965L650.923,343.965L650.923,341.348L653.921,339.894L653.921,338.440C653.921,336.743 654.202,335.434 654.762,334.513C655.347,333.568 656.164,332.902 657.212,332.514C658.284,332.126 659.540,331.932 660.978,331.932C662.050,331.932 663.013,332.017 663.866,332.187C664.744,332.357 665.451,332.550 665.987,332.768L664.598,336.731C664.183,336.610 663.732,336.501 663.245,336.404C662.757,336.283 662.197,336.222 661.563,336.222C660.807,336.222 660.247,336.452 659.881,336.913C659.540,337.373 659.369,337.955 659.369,338.658L659.369,339.894L664.086,339.894L664.086,343.965M674.197,355.780C674.806,355.780 675.391,355.720 675.952,355.599C676.512,355.477 677.073,355.332 677.633,355.162L677.633,359.198C677.048,359.440 676.317,359.646 675.440,359.816C674.587,360.009 673.648,360.106 672.624,360.106C671.430,360.106 670.357,359.913 669.407,359.525C668.481,359.137 667.737,358.470 667.177,357.525C666.640,356.556 666.372,355.223 666.372,353.526L666.372,343.965L663.776,343.965L663.776,341.675L666.774,339.857L668.347,335.677L671.820,335.677L671.820,339.894L677.414,339.894L677.414,343.965L671.820,343.965L671.820,353.526C671.820,354.278 672.039,354.847 672.478,355.235C672.917,355.599 673.490,355.780 674.197,355.780L674.197,355.780M688.439,339.494C691.120,339.494 693.168,340.076 694.582,341.239C696.020,342.378 696.739,344.135 696.739,346.510L696.739,359.743L692.936,359.743L691.876,357.053L691.730,357.053C690.877,358.119 689.975,358.895 689.024,359.379C688.073,359.864 686.769,360.106 685.112,360.106C683.332,360.106 681.858,359.597 680.688,358.580C679.518,357.537 678.933,355.950 678.933,353.817C678.933,351.709 679.676,350.158 681.163,349.164C682.650,348.146 684.880,347.589 687.854,347.492L691.327,347.383L691.327,346.510C691.327,345.468 691.047,344.705 690.487,344.220C689.950,343.735 689.195,343.493 688.220,343.493C687.245,343.493 686.294,343.638 685.368,343.929C684.442,344.196 683.515,344.535 682.589,344.947L680.797,341.275C681.870,340.718 683.052,340.282 684.344,339.967C685.660,339.651 687.025,339.494 688.439,339.494L688.439,339.494M689.207,350.618C687.452,350.667 686.233,350.982 685.551,351.563C684.868,352.145 684.527,352.908 684.527,353.854C684.527,354.678 684.771,355.271 685.258,355.635C685.746,355.974 686.379,356.144 687.159,356.144C688.329,356.144 689.317,355.805 690.121,355.126C690.925,354.423 691.328,353.442 691.328,352.181L691.328,350.545L689.207,350.618M712.078,339.530C712.346,339.530 712.663,339.542 713.029,339.567C713.394,339.591 713.687,339.627 713.906,339.676L713.504,344.765C713.333,344.717 713.078,344.680 712.736,344.656C712.419,344.608 712.139,344.583 711.895,344.583C710.969,344.583 710.079,344.753 709.226,345.092C708.373,345.407 707.678,345.928 707.142,346.656C706.630,347.383 706.374,348.376 706.374,349.637L706.374,359.743L700.927,359.743L700.927,339.894L705.058,339.894L705.862,343.238L706.118,343.238C706.703,342.220 707.508,341.348 708.532,340.621C709.555,339.894 710.737,339.530 712.078,339.530M718.862,332.114C719.666,332.114 720.361,332.308 720.946,332.696C721.531,333.059 721.823,333.750 721.823,334.768C721.823,335.762 721.531,336.452 720.946,336.840C720.361,337.228 719.666,337.422 718.862,337.422C718.033,337.422 717.326,337.228 716.741,336.840C716.181,336.452 715.900,335.762 715.900,334.768C715.900,333.750 716.181,333.059 716.741,332.696C717.326,332.308 718.033,332.114 718.862,332.114M721.568,339.894L721.568,359.743L716.120,359.743L716.120,339.894L721.568,339.894M737.199,339.530C739.344,339.530 741.063,340.112 742.355,341.275C743.647,342.414 744.292,344.256 744.292,346.801L744.292,359.743L738.845,359.743L738.845,348.146C738.845,346.716 738.589,345.650 738.077,344.947C737.565,344.220 736.748,343.856 735.627,343.856C733.970,343.856 732.836,344.426 732.227,345.565C731.617,346.680 731.313,348.291 731.313,350.400L731.313,359.743L725.865,359.743L725.865,339.894L730.033,339.894L730.764,342.439L731.057,342.439C731.691,341.421 732.556,340.681 733.653,340.221C734.774,339.760 735.956,339.530 737.199,339.530L737.199,339.530M766.615,349.782C766.615,353.078 765.738,355.623 763.983,357.416C762.252,359.210 759.888,360.106 756.890,360.106C755.037,360.106 753.380,359.707 751.917,358.907C750.479,358.107 749.346,356.944 748.517,355.417C747.688,353.866 747.274,351.987 747.274,349.782C747.274,346.486 748.139,343.953 749.870,342.184C751.600,340.415 753.977,339.530 756.999,339.530C758.876,339.530 760.534,339.930 761.972,340.730C763.410,341.530 764.543,342.693 765.372,344.220C766.201,345.723 766.615,347.577 766.615,349.782L766.615,349.782M752.831,349.782C752.831,351.745 753.148,353.236 753.782,354.253C754.440,355.247 755.500,355.744 756.963,355.744C758.401,355.744 759.437,355.247 760.071,354.253C760.729,353.236 761.058,351.745 761.058,349.782C761.058,347.819 760.729,346.353 760.071,345.383C759.437,344.390 758.389,343.893 756.926,343.893C755.488,343.893 754.440,344.390 753.782,345.383C753.148,346.353 752.831,347.819 752.831,349.782L752.831,349.782",stroke:122.88};function P(){if(crypto.randomUUID)return crypto.randomUUID();let e=crypto.getRandomValues(new Uint8Array(16));return e[6]=64|e[6]&15,e[8]=128|e[8]&63,Array.from(e,(t,n)=>([4,6,8,10].includes(n)?"-":"")+t.toString(16).padStart(2,"0")).join("")}var ae=e=>String(e!=null?e:"").replace(/[٠-٩۰-۹]/g,t=>t.charCodeAt(0)&15).replace("٫","."),K=e=>ae(e).normalize("NFKD").replace(/[\u0640\u064B-\u065F]/g,"").replace(/ى/g,"ي").replace(/ة/g,"ه").toLowerCase().trim(),p=(e,t)=>{if(!e)throw Error(t)},lr={EGP:"20",SAR:"966",AED:"971",KWD:"965",BHD:"973",OMR:"968",JOD:"962",QAR:"974",TND:"216",MAD:"212",IQD:"964",LYD:"218"};function Ma(e,t="EGP"){let n=ae(e).replace(/[^\d+]/g,""),a=n.replace(/\D/g,"");if(n[0]!=="+"){let i=lr[t]||"20";a.slice(0,2)==="00"?a=a.slice(2):a[0]==="0"?a=i+a.slice(1):(i==="20"&&/^1[0125]\d{8}$/.test(a)||i!=="20"&&a.length<=9)&&(a=i+a)}return/^[1-9]\d{8,14}$/.test(a)?a:""}var Zt=e=>["KWD","BHD","OMR","JOD","TND","IQD","LYD"].includes(e)?3:2;function Ds(e,t="EGP"){let n=Zt(t),a=ae(e||0).trim();p(new RegExp("^\\d+(?:\\.\\d{1,"+n+"})?$").test(a),"راجع المبلغ وعدد المنازل العشرية");let[i,s=""]=a.split("."),r=Number(i+s.padEnd(n,"0"));return p(Number.isSafeInteger(r)&&r<=1e12,"المبلغ كبير جدًا"),r}var U=(e,t)=>e.reduce((n,a)=>n+(+a[t]||0),0),V=(e,t)=>new Date(Date.parse(e+"T12:00:00Z")+t*864e5).toISOString().slice(0,10),ka=new Map;function cr(e="Africa/Cairo"){return ka.has(e)||ka.set(e,new Intl.DateTimeFormat("sv-SE",{timeZone:e})),ka.get(e).format(new Date)}function it(e){return new Date(Date.UTC(+e.slice(0,4),+e.slice(5,7),0)).toISOString().slice(0,10)}function qn(e,t){return p(Number.isSafeInteger(e)&&e>=0&&Number.isInteger(t)&&t>0&&t<=5e3,"راجع المبلغ وعدد الأنصبة"),Array.from({length:t},(n,a)=>Math.floor(e/t)+(a<e%t?1:0))}function xa(e,t,n,a){return p(Number.isInteger(n)&&n>=1&&n<=120&&a>0&&a<=366,"راجع عدد الأقساط والفاصل"),qn(e,n).map((i,s)=>({amount:i,date:V(t,s*a)}))}function dr(e){var t;return K([e.name,e.code,e.phone,e.studentPhone,...(e.parents||[]).map(n=>n.phone),e.token,(t=e.token)==null?void 0:t.split("-").join("")].join(" "))}var va=e=>new Set(Array.from({length:Math.max(e.length-2,0)},(t,n)=>e.slice(n,n+3))),An=e=>new Intl.DateTimeFormat("en-GB",{timeZone:e,hour:"2-digit",minute:"2-digit"}).format(new Date),at=e=>+e.slice(0,2)*60+ +e.slice(3,5),Ze=["لم يُسجّل","حاضر","متأخر","غائب","غياب بعذر"],Sa=["بالحصة","بالساعة","باقة","شهري","فترة متجددة","ترم","سنة","درس خاص","مراجعة","كورس مكثف","عائلي"],Te={none:"فعّل الاشتراك أولًا",used:"انتهت الحصص • راجع الباقة",cycle:"انتهت حصص الدورة الأصلية",frozen:"الاشتراك مجمد",limit:"تجاوز حد الدين"},ja={مالك:"*",مدرس:"read roster attend teach grade report",سكرتير:"read roster book",مساعد:"read attend",محاسب:"read finance pay refund export",مصحح:"read grade","مدير فرع":"read roster attend teach grade report book finance pay refund export",طالب:"read self","ولي أمر":"read self"};function ht(e,t,n,a){var i,s;return e.role==="مالك"?!0:n&&e.branch&&e.branch!==n.branch||n&&((i=e.groups)!=null&&i.length)&&!e.groups.includes(n.id)||e.children&&a&&!e.children.includes(a)?!1:((s=ja[e.role])==null?void 0:s.split(" ").includes(t))||!!(t==="pay"&&e.collect)}var Ye=(e,t)=>e.start<=t&&(!e.end||e.end>t),Le=e=>e===1||e===2,Tt=e=>{let t=e.slice();for(let n=t.length-1;n>0;n--){let a=Math.floor(Math.random()*(n+1));[t[n],t[a]]=[t[a],t[n]]}return t};function $e(e){let t={};for(let n of["fee","paid","cash","wallet","cost","expense","units","due","settled"])t[n]=U(e,n);return{...t,debt:t.fee-t.paid,profit:t.fee-t.cost-t.expense-t.due,outstanding:t.due-t.settled}}function st(e,t,n,a=e.duration){let i=e.price;if(t.special!=null&&t.from<=n&&(i=t.special),e.plan==="بالساعة"&&(i=Math.round(i*a/60)),e.plan==="شهري"&&e.prorate){let s=new Date(Date.UTC(+n.slice(0,4),+n.slice(5,7),0)).getUTCDate();i=Math.round(i*(s-Number(n.slice(-2))+1)/s)}return Math.max(0,Math.round(i*(100-(+t.pct||0))/100)-(t.off||0))}function Ca(e,t){let n=(Date.parse(t.date)-Date.parse(e.date))/864e5*1440+at(t.time)-at(e.time);return(n>=0?n-e.duration:-n-t.duration)<(e.branch===t.branch?0:Math.max(e.travel||0,t.travel||0))}var $t=class e{constructor(t=[],n=()=>{}){this.save=n,this.data=Object.create(null),this.index=new Map,this.studentTerms=new Map,this.searchIndex=new Map,t.forEach(a=>this.apply(a)),this.user={role:"مالك",id:"owner"}}apply(t){var i;let n=this.data[t.t]||(this.data[t.t]=new Map),a=n.get(t.id);if(a)for(let s of["s","g","l"])a[s]&&((i=this.index.get(a.t+s+a[s]))==null||i.delete(t.id));if(t.t==="student"){for(let s of va(this.studentTerms.get(t.id)||"")){let r=this.searchIndex.get(s);r==null||r.delete(t.id),r!=null&&r.size||this.searchIndex.delete(s)}if(this.studentTerms.delete(t.id),!t.deleted){let s=dr(t);this.studentTerms.set(t.id,s);for(let r of va(s))this.searchIndex.has(r)||this.searchIndex.set(r,new Set),this.searchIndex.get(r).add(t.id)}}if(t.deleted){n.delete(t.id);return}n.set(t.id,t);for(let s of["s","g","l"])if(t[s]){let r=t.t+s+t[s];this.index.has(r)||this.index.set(r,new Map),this.index.get(r).set(t.id,t)}}all(t,n,a){var i;return[...((i=n?this.index.get(t+n+a):this.data[t])==null?void 0:i.values())||[]]}get(t,n){var a;return(a=this.data[t])==null?void 0:a.get(n)}rows(){return Object.values(this.data).flatMap(t=>[...t.values()])}get cfg(){return this.get("settings","config")||{currency:"EGP",tz:"Africa/Cairo"}}day(){return cr(this.cfg.tz)}require(t,n,a){p(ht(this.user,t,n?this.get("group",n):null,a),"غير مصرح بهذا الإجراء")}checkMemberships(t){let n=t.filter(c=>c.t==="member");if(!n.length)return;let a=new Set(n.map(c=>c.id)),i=this.all("member").filter(c=>!a.has(c.id)),s=new Map(this.all("booking").map(c=>[c.id,c]));for(let c of t)c.t==="booking"&&s.set(c.id,c);let r=[...i,...n],o=this.day();for(let c of new Set(n.map(u=>u.g))){let u=r.filter(S=>S.g===c),d=this.get("group",c);if(!d)continue;let h=new Map,m=(S,g)=>h.set(S,(h.get(S)||0)+g);for(let S of u)m(S.start,1),S.end&&m(S.end,-1);for(let S of s.values())S.g===c&&S.status==="مؤقت"&&S.until>=o&&(m(o,1),m(V(S.until,1),-1));m(o,0);let w=0;for(let S of[...h.keys()].sort())w+=h.get(S),S>=o&&p(w<=d.capacity,"تجاوز السعة في "+S)}let l=new Map;for(let c of r)l.has(c.s)||l.set(c.s,[]),l.get(c.s).push(c);for(let c of n)if(!(c.end&&c.end<=o))for(let u of l.get(c.s)){if(c.id===u.id||u.end&&u.end<=c.start||c.end&&c.end<=u.start)continue;p(c.g!==u.g,"توجد عضوية أخرى في نفس الفترة");let d=this.all("lesson","g",u.g).filter(h=>!h.cancel&&Ye(u,h.date));for(let h of this.all("lesson","g",c.g))h.cancel||!Ye(c,h.date)||p(!d.some(m=>Ca(m,h)),"تعارض الطالب مع حصة في "+h.date+" • "+h.time)}}checkGuest(t,n,a){let i=n.id,s=new Set([...this.members(n.g,n.date).map(r=>r.s),...this.all("attendance","l",i).filter(r=>r.state!==0).map(r=>r.s),...this.all("pass").filter(r=>r.booked===i&&r.id!==a).map(r=>r.s)]);p(s.has(t)||s.size<n.terms.capacity,"اكتمل عدد الحصة");for(let r of this.all("member","s",t))p(!this.all("lesson","g",r.g).some(o=>o.id!==i&&!o.cancel&&Ye(r,o.date)&&Ca(o,n)),"تعارض مع موعد آخر للطالب");for(let r of this.all("pass","s",t)){let o=this.get("lesson",r.booked);o&&!o.cancel&&r.id!==a&&p(!Ca(n,o),"تعارض مع تعويض محجوز")}}inScope(t){var n;if(this.user.role==="مالك")return!0;if(t.g){let a=this.get("group",t.g);if(!a||!ht(this.user,"read",a,t.s))return!1}else if((n=this.user.groups)!=null&&n.length&&["entry","installment"].includes(t.t)||this.user.branch&&["entry","installment"].includes(t.t)&&t.branch!==this.user.branch)return!1;return!t.s||this.visible(t.s)}validateBatch(t,n){var o,l,c,u;this.checkMemberships(t);let a=new Set,i=new Map,s=new Set;for(let d of t)a.add(d.t+"/"+d.id);let r=(d,h)=>!!this.get(d,h)||a.has(d+"/"+h);for(let d of t){if(this.user.role!=="مالك"){if(p((o={read:["follow","user"],roster:["group","student","member","booking","settings","entry","lesson"],attend:["lesson","attendance","layout","note","pass","participation","entry"],teach:["quick","unit","hw","task","lesson","reward","pass"],finance:["student","entry","receipt","order","product","movement","sub","agreement","installment"],grade:["pdf","question","exam","result"],pay:["entry","receipt","order"],book:["booking","entry","receipt"],refund:["entry","receipt"]}[n])==null?void 0:o.includes(d.t),"غير مصرح بتعديل هذا السجل"),d.t==="user"){let w=this.get("user",d.id);p((w==null?void 0:w.invite)&&!w.disabled&&w.expires>Date.now()&&d.invite===null&&d.pin&&Object.keys(w).every(S=>["invite","pin"].includes(S)||d[S]===w[S]),"دعوة غير صالحة")}d.t==="follow"&&p(!this.user.children,"غير مصرح"),d.t==="student"&&this.get("student",d.id)&&p(this.visible(d.id),"طالب خارج النطاق"),d.s&&d.t!=="user"&&!a.has("student/"+d.s)&&p(this.visible(d.s),"طالب خارج النطاق"),n==="pay"&&d.t==="order"&&(this.require("finance",d.g,d.s),p(t.some(w=>w.t==="entry"&&w.item===d.id&&w.paid===d.price&&w.s===d.s),"تسوية غير صحيحة")),d.t==="product"&&this.user.branch&&p(d.branch===this.user.branch,"صنف خارج الفرع"),["order","movement"].includes(d.t)&&this.user.branch&&p(((l=this.get("product",d.product))==null?void 0:l.branch)===this.user.branch,"صنف خارج الفرع"),["entry","installment"].includes(d.t)&&(p(!((c=this.user.groups)!=null&&c.length)||d.g,"اختر مجموعة ضمن نطاق حسابك"),this.user.branch&&!d.g&&(p(!d.branch||d.branch===this.user.branch,"خارج الفرع"),d.branch=this.user.branch));let m=this.get(d.t,d.id);m!=null&&m.g&&this.require(n,m.g,m.s)}for(let[h,m]of[["s","student"],["g","group"],["l","lesson"]])d[h]&&p(r(m,d[h]),"مرجع غير موجود • "+h);if(d.t==="layout"){let h=Object.values(d.map).filter(m=>m&&m!=="X");p(h.length===new Set(h).size,"الطالب مكرر في المقاعد"),p(!Object.keys(d.map).some(m=>d.map[m]&&+m>=d.cols*d.rows),"أفرغ المقاعد خارج الأبعاد الجديدة أولًا")}if(d.t==="pass"&&d.booked){let h=this.get("lesson",d.booked);p(h&&!h.closed&&!h.cancel&&d.until>=h.date&&d.uses.length<d.max,"التعويض غير متاح"),this.require("attend",h.g,d.s),this.checkGuest(d.s,h,d.id)}d.t==="lesson"&&n==="roster"&&this.require("teach",d.g),d.t==="lesson"&&d.cancel&&this.require("teach",d.g),d.t==="attendance"&&p(d.id===d.l+"_"+d.s&&Number.isInteger(d.state)&&d.state>=0&&d.state<=4,"بيانات الحضور غير صالحة"),d.t==="receipt"&&(p(d.number>0&&!s.has(d.number)&&!this.all("receipt").some(h=>h.number===d.number),"رقم إيصال مكرر"),s.add(d.number),this.require("pay")),d.t==="entry"&&(d.source&&n==="attend"?p(a.has("attendance/"+d.source)&&d.l&&d.s&&!d.paid&&!d.cash&&!d.wallet,"تسوية غير مرتبطة بحضور"):d.booking&&n==="roster"?p(a.has("booking/"+d.booking)&&d.wallet===((u=this.get("booking",d.booking))==null?void 0:u.deposit)&&!d.cash,"عربون غير مطابق"):n==="pay"||n==="book"?this.require("pay",d.g,d.s):this.require("finance",d.g,d.s),d.s&&(i.has(d.s)||i.set(d.s,[]),i.get(d.s).push(d)))}for(let[d,h]of i){let m=this.get("student",d),w=$e(h);(m==null?void 0:m.limit)!=null&&w.debt>0&&h.some(S=>S.fee>0)&&p(this.balance(d).debt+w.debt<=m.limit,Te.limit),w.wallet<0&&p(this.balance(d).wallet+w.wallet>=0,"رصيد المحفظة لا يكفي")}}commit(t,n,a,i=P()){var c;if(this.require(t),this.get("log",i))return!1;this.validateBatch(n,t);let s=new Date().toISOString(),r=this.user.id,o=new Set;for(let u of n){if(this.require(t,u.g,u.s),this.user.role!=="مالك"&&(u.t==="group"&&(p(!this.user.branch||this.user.branch===u.branch,"خارج الفرع"),this.require(t,u.id)),u.t==="user"&&p(u.id===this.user.id||((c=this.get("user",u.id))==null?void 0:c.invite)&&u.invite===null,"غير مصرح"),u.t==="settings"&&p(t==="roster"&&Object.keys(u).every(d=>d==="serial"||u[d]===this.cfg[d]),"إعدادات المالك فقط")),p(!o.has(u.t+u.id),"عملية مكررة"),o.add(u.t+u.id),["entry","receipt","log","movement"].includes(u.t)&&p(!this.get(u.t,u.id),"تم التسجيل من قبل"),u.t==="entry")for(let d of["cash","wallet","fee","cost","due","settled","expense","paid","units"])p(u[d]==null||Number.isSafeInteger(u[d]),"قيمة غير صالحة");u.t==="entry"&&Object.assign(u,{date:u.date||this.day(),currency:this.cfg.currency,box:u.box||this.user.box||"الرئيسية"}),Object.assign(u,{at:s,by:r,op:i})}let l=[...n,{t:"log",id:i,label:a,at:s,by:r,refs:n.map(u=>[u.t,u.id,u.s||"",u.g||""])}];return this.save(l),l.forEach(u=>this.apply(u)),!0}members(t,n=this.day()){return this.all("member","g",t).filter(a=>Ye(a,n))}capacity(t,n,a=""){let i=this.get("group",t),s=this.all("booking","g",t).filter(r=>r.id!==a&&r.status==="مؤقت"&&r.until>=n).length;p(this.members(t,n).length+s<i.capacity,"اكتمل العدد • راجع الانتظار")}student(t,n,a={},i=this.day(),s){this.require("roster",n),this.capacity(n,i,s==null?void 0:s.id),p(t.trim(),"اكتب الاسم");let r=P(),o=String(1001+(this.cfg.serial||0)),l=[{...this.cfg,t:"settings",id:"config",serial:+o-1e3},{...a,t:"student",id:r,name:t.trim(),code:o,start:i,token:P()},{t:"member",id:P(),g:n,s:r,start:i}];return s&&(p(s.status==="مؤقت"&&s.until>=i,"راجع صلاحية الحجز"),l.push({...s,status:"مؤكد",s:r}),s.deposit&&l.push({t:"entry",id:s.id+"-link",s:r,g:n,wallet:s.deposit,booking:s.id,label:"تحويل العربون للمحفظة"})),this.commit("roster",l,"تسجيل "+o),r}visible(t){return this.user.role==="مالك"?!0:ht(this.user,"read",null,t)&&this.all("member","s",t).some(n=>ht(this.user,"read",this.get("group",n.g),t))}search(t,n){let a=K(t),i;for(let r of va(a)){let o=this.searchIndex.get(r);if(!o)return[];(!i||o.size<i.size)&&(i=o)}return(n||(i?Array.from(i,r=>this.get("student",r)):this.all("student"))).filter(r=>{var o;return r&&!r.trash&&(!i||i.has(r.id))&&this.visible(r.id)&&((o=this.studentTerms.get(r.id))==null?void 0:o.includes(a))})}schedule(t,n=[],a=[]){let i=new Set(this.members(t.g,t.date).map(s=>s.s));for(let s of[...this.all("lesson"),...n]){if(s.id===t.id||s.cancel||a.includes(s.id))continue;let r=(Date.parse(s.date)-Date.parse(t.date))/864e5*1440+at(s.time)-at(t.time),o=r>=0?r-t.duration:-r-s.duration,l=t.branch!==s.branch?Math.max(t.travel||0,s.travel||0):0;o>=l||(p(!(o<0&&t.branch===s.branch&&t.room&&t.room===s.room),"تعارض القاعة • "+s.date+" "+s.time),p(t.teacher!==s.teacher&&t.g!==s.g,"تعارض المدرس أو الانتقال • "+s.date+" "+s.time),p(!this.members(s.g,s.date).some(c=>i.has(c.s)),"تعارض طالب • "+s.date))}return t}lesson(t,n=this.day(),a=An(this.cfg.tz),i={}){let s=this.get("group",t);return{t:"lesson",id:P(),g:t,date:n,time:a,tz:this.cfg.tz,teacher:s.teacher||this.cfg.name,branch:s.branch,room:s.room,travel:s.travel,duration:s.duration,terms:{...s},...i}}continueWeekly(t=14,n=28){if(this.user.role!=="مالك")return[];let a=this.day(),i=new Map,s=[];for(let r of this.all("lesson")){if(!r.series||!r.slot)continue;let o=i.get(r.series);(!o||r.slot.date>o.slot.date)&&i.set(r.series,r)}for(let r of i.values()){let o=this.get("group",r.g);if(!r.repeat||!o||o.archived||r.slot.date>=V(a,t))continue;let l=[],c=r.slot.time;for(let u=V(r.slot.date,7);u<=V(a,n);u=V(u,7)){if(u<a)continue;let d=this.lesson(r.g,u,c,{series:r.series,repeat:!0,slot:{date:u,time:c}});try{l.push(this.schedule(d,l))}catch(h){l.push({...d,cancel:!0,cancelReason:h.message,clash:!0})}}if(l.length){let u="weekly-"+r.series+"-"+r.slot.date;this.commit("teach",l,"استكمال الجدول الأسبوعي",u)&&s.push(...l)}}return s}balance(t,n){return p(this.visible(t),"طالب خارج النطاق"),$e(this.all("entry","s",t).filter(a=>this.inScope(a)&&(!n||a.g===n)))}subscribe(t,n,a,i,s={}){this.require("finance",n,t);let r=this.get("group",n),o=this.get("student",t);p(a<=i,"تاريخ النهاية قبل البداية");let l=r.plan==="عائلي",c=l?[...new Set([t,...s.siblings||[]])]:[t];l&&p(c.length>1&&o.family,"اختر فردين على الأقل بنفس رمز الأسرة"),p(!s.auto||this.user.role==="مالك","التجديد التلقائي للمالك");let u=st(r,o,a),d=qn(u,c.length),h=[],m=l?P():null;c.forEach((w,S)=>{let g=this.get("student",w);p(g&&(!l||g.family===o.family),"رمز الأسرة غير مطابق"),p(this.all("member","s",w).some(B=>B.g===n&&Ye(B,a)),"راجع تاريخ العضوية • "+g.name),p(!this.all("sub","s",w).some(B=>B.g===n&&B.start<=i&&B.end>=a),"يوجد اشتراك متداخل • "+g.name);let v=P(),j=r.plan==="باقة"?r.count:0,y={s:w,g:n};h.push({...s,t:"sub",id:v,...y,start:a,end:i,familyId:m,share:d[S],plan:{...r}},{t:"entry",id:v,...y,fee:d[S],units:j,sub:v,label:"اشتراك "+r.plan,terms:r})}),this.commit("finance",h,"اشتراك")}installments(t,n,a,i,s,r,o){this.require("finance",n,t),p(a>=s,"قيمة القسط أقل من أصغر وحدة");let l=P(),c=xa(a,i,s,r).map(({date:u,amount:d},h)=>({t:"installment",id:P(),g:n,s:t,amount:d,date:u,series:l,label:o+" • "+(h+1)+" / "+s}));this.commit("finance",c,"جدولة أقساط",l)}postDue(t=this.day()){this.require("finance");let n=this.all("installment").filter(a=>!a.cancel&&a.date<=t&&!this.get("entry",a.id)&&ht(this.user,"finance",this.get("group",a.g),a.s)&&this.inScope(a));for(let a of n)try{this.commit("finance",[{t:"entry",id:a.id,series:a.series,fee:a.amount,s:a.s,g:a.g,label:a.label,date:a.date}],"استحقاق قسط","due-"+a.id)}catch(i){if(i.message!==Te.limit)throw i}}usedUp(t){return(t==null?void 0:t.plan.plan)==="باقة"&&!t.transferredTo&&!this.get("log","renew-"+t.id)&&this.remaining(t)<=0}renewalStart(t){let n=this.day(),a=V(t.end,1);if(n<=t.end&&!this.usedUp(t))return a;let i=this.all("attendance","s",t.s).filter(s=>s.g===t.g&&(s.units||s.fee)&&s.date>=t.start).reduce((s,r)=>r.date>s?r.date:s,"");return n<=t.end?i<n?n:V(i,1):n<=V(t.end,7)?a:n}renew(t,n=!1,a="",i){let s=this.get("sub",t);if(this.require("finance",s.g,s.s),p(!s.transferredTo,"نُقلت حقوق الباقة إلى مجموعة أخرى"),this.get("log","renew-"+t)||s.familyId&&this.get("log","family-"+s.familyId))return!1;if(s.familyId){let j=this.all("sub").filter(A=>A.familyId===s.familyId&&A.start===s.start),y=V(s.end,1),B=V(y,(Date.parse(s.end)-Date.parse(s.start))/864e5);p(!n||y<=this.day()&&j.every(A=>A.auto&&(!A.freeze||A.freeze<this.day())),"راجع تجميد الأسرة");let O=P(),N=[];for(let A of j){let ne=A.s,I=A.g,z=P();p(this.members(I,y).some(ie=>ie.s===ne)&&!this.all("sub","s",ne).some(ie=>ie.g===I&&ie.start>=y),"راجع عضويات واشتراكات الأسرة"),N.push({...A,id:z,familyId:O,start:y,end:B,due:y,previous:A.id,freeze:null},{t:"entry",id:z,s:ne,g:I,sub:z,fee:A.share,terms:A.plan,label:"تجديد عائلي"})}return this.commit("finance",N,"تجديد الأسرة","family-"+s.familyId)}let r=i?{...i}:s.plan;p(r.plan===s.plan.plan,"نظام المجموعة اتغيّر، سجّل اشتراك جديد");let o=V(s.end,1),l=a||this.day(),c=!n&&l<=s.end&&this.usedUp(s);if(c){let j=this.all("attendance","s",s.s).filter(y=>y.subscription===t&&y.units).reduce((y,B)=>B.date>y?B.date:y,s.start);o=j<l?l:V(j,1)}else!n&&a>o&&(o=a);p(!n||s.auto&&o<=this.day(),"لم يحن الموعد"),p(this.members(s.g,o).some(j=>j.s===s.s),"انتهت العضوية"),p(!this.all("sub","s",s.s).some(j=>j.g===s.g&&j.start>=o),"يوجد اشتراك أحدث");let u=(Date.parse(s.end)-Date.parse(s.start))/864e5,d=s.plan.plan==="شهري"?new Date(Date.UTC(+o.slice(0,4),+o.slice(5,7),0)).toISOString().slice(0,10):V(o,u),h=st(r,this.get("student",s.s),o),m=P(),w=s.carry?Math.max(0,this.remaining(s)):0,S=r.plan==="باقة"?r.count:0,g={s:s.s,g:s.g},v=[{...s,id:m,previous:t,start:o,end:d,due:o,freeze:null,plannedEnd:void 0,plan:r,share:h},{...g,t:"entry",id:m,sub:m,fee:h,units:S+w,label:"تجديد "+r.plan,terms:r}];return w&&v.push({...g,t:"entry",id:P(),sub:t,units:-w,label:"ترحيل المتبقي",target:m}),c&&v.push({...s,end:V(o,-1),plannedEnd:s.end}),this.commit("finance",v,"تجديد","renew-"+t)}remaining(t){return U(this.all("entry","s",t.s).filter(n=>n.sub===t.id),"units")}unitAccount(t){if((t==null?void 0:t.plan.plan)!=="باقة")return t;let n=new Set;for(;t.transferredTo||t.carry&&this.get("log","renew-"+t.id);){p(!n.has(t.id),"ترحيل دائري"),n.add(t.id);let a=t.transferredTo?this.get("sub",t.transferredTo):this.all("sub","s",t.s).find(i=>i.previous===t.id);p(a&&a.s===t.s&&a.plan.plan==="باقة","تحقق من الاشتراك المرحّل"),t=a}return t}transferable(t,n,a){return this.require("owner"),this.all("sub","s",t).filter(i=>i.g===n&&i.plan.plan==="باقة"&&!i.transferredTo&&i.start<=a&&i.end>=a&&!this.get("log","renew-"+i.id)&&this.remaining(i)>0)}transferPackage(t,n,a,i){this.require("owner");let{s,g:r}=t,o=this.get("group",n);p(n!==r&&(o==null?void 0:o.plan)==="باقة","اختر مجموعة جديدة بخطة باقة لترحيل الحصص"),p(this.transferable(s,r,a).includes(t),"الباقة غير متاحة للترحيل"),p(!this.all("sub","s",s).some(d=>d.g===n&&d.start<=t.end&&d.end>=a),"يوجد اشتراك متداخل بالمجموعة الجديدة"),p(!this.all("attendance","s",s).some(d=>d.g===r&&d.date>=a&&d.state&&!this.get("lesson",d.l).cancel),"يوجد حضور بعد تاريخ الترحيل، راجع التاريخ");let l=P(),c=this.remaining(t),u={t:"entry",year:i,s,label:"نقل حصص العام السابق"};return[{...t,transferredTo:l,transferredOn:a,auto:!1},{t:"sub",id:l,s,g:n,start:a,end:t.end,due:a,plan:{...o},share:0,auto:!1,carry:t.carry,freeze:t.freeze,previous:t.id,year:i},{...u,id:P(),g:r,sub:t.id,units:-c,target:l},{...u,id:P(),g:n,sub:l,units:c,sourceSub:t.id}]}compareYears(t){this.require("owner");let n=t.date,a=r=>{let l=Number(n.slice(0,4))+r+n.slice(4,8)+"01";return l.slice(0,8)+(n.slice(8)<it(l).slice(8)?n.slice(8):it(l).slice(8))},i=new Set(t.selected),s=(r,o,l)=>{let c=h=>i.has(h.s)&&h.date>=o&&h.date<l,u=this.all("attendance","g",r).filter(h=>c(h)&&h.state&&!this.get("lesson",h.l).cancel),d=this.all("result","g",r).filter(h=>{var m;return c(h)&&h.status==="مرصود"&&h.max>0&&((m=this.get("exam",h.exam))==null?void 0:m.published)});return{start:o,end:V(l,-1),count:u.length,present:u.filter(h=>Le(h.state)).length,exams:d.length,avg:d.length?Math.round(d.reduce((h,m)=>h+m.total/m.max,0)*100/d.length):null,amounts:$e(this.all("entry","g",r).filter(c))}};return[s(t.g,a(-1),n),s(t.dest,n,a(1))]}subscription(t,n,a=this.day()){let i=this.all("sub","s",t).filter(s=>s.g===n);return i.find(s=>s.start<=a&&s.end>=a)||i.find(s=>s.end<a&&s.grace&&V(s.end,s.grace)>=a&&!this.get("log","renew-"+s.id))}marking(t,n,a=!1,i=""){var d,h,m,w,S;let s=this.get("lesson",t),{g:r,date:o,terms:l}=s;this.require("attend",r),p(!s.closed&&!s.cancel,"الحصة مغلقة"),a&&(this.require("teach",r),n=this.all("attendance","l",t)),p(new Set(n.map(g=>g.s)).size===n.length,"الطالب مكرر في الحصة");let c=new Set(this.members(r,o).map(g=>g.s)),u=[];for(let{s:g,state:v,out:j,makeup:y,trial:B,free:O}of n){let N=t+"_"+g,A=this.get("attendance",N),ne=this.get("student",g);if(y=y||(A==null?void 0:A.makeup),B=B||(A==null?void 0:A.trial),O=!!(O!=null?O:A!=null&&A.free),p(ne&&(c.has(g)||y||B||A),"الطالب خارج المجموعة"),(A==null?void 0:A.state)===v&&O===!!(A!=null&&A.free)&&!j&&!a)continue;!a&&(B||y)&&Le(v)&&!Le(A==null?void 0:A.state)&&this.checkGuest(g,s,y);let I=o===this.day(),z=I?new Date().toISOString():null,ie=Le(v),je=Le(A==null?void 0:A.state),oe=A!=null&&A.subscription?this.get("sub",A.subscription):null,Je=(oe==null?void 0:oe.plannedEnd)&&oe.end<o&&!A.units&&!A.fee,me=oe&&!Je?oe:this.subscription(g,r,o),fe=(Je?null:A==null?void 0:A.policy)||(me==null?void 0:me.plan)||l,qe=this.unitAccount(me);qe&&qe.g!==r&&(this.require("attend",qe.g,g),p(!me.transferredOn||o<me.transferredOn||a,"الحصص نُقلت للمجموعة الجديدة"));let nt=(d=Je?null:A==null?void 0:A.rate)!=null?d:st(fe,ne,o,s.duration),ft=!(fe.plan==="شهري"&&!me)&&!a&&!B&&!O&&!!((h=fe.bill)!=null&&h.includes(v));if(y){let Ie=this.get("pass",y);p((Ie==null?void 0:Ie.s)===g&&(a||!Ie.booked||Ie.booked===t),"تعويض غير صالح");let qt=(Ie.uses||[]).filter(Ct=>Ct!==t);ie&&!a&&(p(Ie.until>=o&&qt.length<Ie.max,"انتهى حق التعويض"),qt.push(t)),u.push({...Ie,uses:qt,booked:Ie.booked===t?"":Ie.booked}),Ie.paid||(ft=!1)}let At=0,vt=0;if(ft)if(me){if(p(!me.freeze||o>me.freeze,Te.frozen),fe.plan==="باقة"){if(qe.id!==me.id&&!(A!=null&&A.units)){let Ie=(S=(m=this.get("entry",me.id))==null?void 0:m.units)!=null?S:(w=this.all("entry","s",g).find(Ct=>Ct.sub===me.id&&Ct.sourceSub))==null?void 0:w.units,qt=this.all("attendance","s",g).filter(Ct=>Ct.subscription===me.id);p(Ie+U(qt,"units")>0,Te.cycle)}p(this.remaining(qe)-((A==null?void 0:A.units)||0)>0,Te.used),vt=-1}}else p(!Sa.slice(2,7).concat(["كورس مكثف","عائلي"]).includes(fe.plan),Te.none),At=nt;a&&fe.retainOnCancel&&!y&&(At=A.fee||0,vt=A.units||0);let ut=At-((A==null?void 0:A.fee)||0),Ut=vt-((A==null?void 0:A.units)||0);ut>0&&ne.limit!=null&&p(this.balance(g).debt+ut<=ne.limit,Te.limit),(ut||Ut)&&u.push({t:"entry",id:P(),s:g,l:t,g:(qe==null?void 0:qe.g)||r,sub:qe==null?void 0:qe.id,reason:a?i:void 0,fee:ut,units:Ut,label:a?"إلغاء حصة":A?"تسوية حضور":"حصة",terms:fe,source:N}),u.push({t:"attendance",id:N,s:g,g:r,l:t,date:o,state:v,policy:fe,rate:nt,subscription:me==null?void 0:me.id,units:vt,fee:At,trial:B,free:O||void 0,makeup:y,enter:ie?je?A.enter:z:null,exit:ie?j?A.exit||z:A==null?void 0:A.exit:null,late:v===2?(A==null?void 0:A.state)===2?A.late:I?Math.max(0,at(An(s.tz))-at(s.time)):0:0})}if(a){for(let g of this.all("pass").filter(v=>v.booked===t&&!u.some(j=>j.t==="pass"&&v.id===j.id)))u.push({...g,booked:""});u.push({...s,cancel:!0,cancelReason:i})}return u}mark(t,n,a=!1,i=""){let s=this.marking(t,n,a,i);s.length&&this.commit("attend",s,a?"إلغاء وتسوية":"الحضور")}openCharges(t){this.require("pay",null,t),p(this.visible(t),"طالب خارج النطاق");let n=this.all("entry","s",t).filter(l=>this.inScope(l)),a=new Map,i=new Map,s=new Map,r=0;for(let l of n){if(l.item){let h=this.get("order",l.item);l.fee>0&&h&&!h.returned&&h.price>h.paid&&a.set(l.id,{...l,left:h.price-h.paid});continue}l.fee>0&&a.set(l.id,{...l,left:l.fee});let c=this.get("entry",l.reverse)||l,u=c.appliedTo||(c.fee>0&&c!==l?c.id:""),d=(l.paid||0)-Math.min(0,l.fee||0);if(d)if(u)i.set(u,(i.get(u)||0)+d);else if(c.billMonth){let h=c.billMonth+c.g;s.set(h,(s.get(h)||0)+d)}else r+=d}let o=(l,c)=>{let u=Math.max(0,Math.min(l.left,c));return l.left-=u,c-u};for(let l of a.values()){if(l.item)continue;l.left-=i.get(l.id)||0,l.left<0&&(r-=l.left,l.left=0);let c=this.billedMonth(l)+l.g;s.get(c)>0&&s.set(c,o(l,s.get(c)))}for(let l of s.values())r+=l;for(let l of a.values())l.item||(r=o(l,r));return[...a.values()].filter(l=>l.left>0)}billedOn(t){var i,s;let n=this.get("entry",t.reverse)||t,a=this.get("entry",n.appliedTo)||n;return a.billMonth?a.billMonth+"-01":((i=this.get("sub",a.sub))==null?void 0:i.start)||((s=this.get("lesson",a.l))==null?void 0:s.date)||a.date||""}billedMonth(t){return this.billedOn(t).slice(0,7)}unbilled(t,n=this.day(),a=6){let i=this.get("group",t),s=new Map;if((i==null?void 0:i.plan)!=="شهري"||i.archived)return s;let r=new Set,o=new Set,l=new Map;for(let d of this.all("lesson","g",t))d.cancel||(r.add(d.date.slice(0,7)),(d.started||d.closed||this.all("attendance","l",d.id).some(h=>h.state))&&o.add(d.date.slice(0,7)));for(let d of this.all("entry","g",t)){if(!d.s||!d.fee||d.item||d.booking)continue;let h=this.billedMonth(d)+d.s;l.set(h,(l.get(h)||0)+d.fee)}let c=this.all("member","g",t).filter(d=>d.start!==d.end),u=n.slice(0,8)+"01";for(let d=0;d<=a;d++){let h=u.slice(0,7),m=it(u);if(d?o.has(h):!r.size||r.has(h))for(let w of c){if(w.start>m||w.end&&w.end<=u||l.get(h+w.s))continue;let S=this.get("student",w.s);if(!S||S.trash||this.all("sub","s",w.s).some(y=>y.g===t&&y.start<=m&&y.end>=u))continue;let g=w.start>u?w.start:u,v=st(i,S,g),j=s.get(w.s)||[];!v||j.some(y=>y.month===h)||(j.unshift({g:t,month:h,from:g,end:m,date:g,fee:v}),s.set(w.s,j))}u=V(u,-1).slice(0,8)+"01"}return s}owed(t,n=this.day()){let a=this.openCharges(t).map(s=>{var r;return{charge:s.id,g:s.g,item:s.item,label:s.label,month:s.sub&&((r=this.get("sub",s.sub))==null?void 0:r.plan.plan)==="شهري"?this.billedMonth(s):"",date:this.billedOn(s),left:s.left}}),i=Math.max(0,-this.balance(t).debt);for(let s of new Set(this.all("member","s",t).map(r=>r.g)))if(ht(this.user,"read",this.get("group",s),t))for(let r of this.unbilled(s,n).get(t)||[]){let o=Math.min(i,r.fee);i-=o,r.fee>o&&a.push({...r,label:"اشتراك شهري",left:r.fee-o,unbilled:!0})}return a.sort((s,r)=>s.date.localeCompare(r.date))}draft(t,n,a){let i=["settings","group","receipt"].flatMap(l=>this.all(l)),s=["member","sub","entry","order","attendance"].flatMap(l=>this.all(l,"s",t)),r=new Set([n,...s.map(l=>l.l)]);for(let l of r)this.get("lesson",l)&&i.push(this.get("lesson",l));i.push({...this.get("student",t),limit:null},...s);let o=new e(i,l=>a.push(...l.filter(c=>c.t!=="log")));return o.user=this.user,o}settlingOne({s:t,value:n=0,discount:a=0,bill:i},s,r){var A,ne;let{method:o="نقد",ref:l="",date:c,box:u,l:d,g:h,month:m="",type:w="سداد"}=s;this.require("pay",null,t),p(Number.isSafeInteger(n)&&n>=0&&Number.isSafeInteger(a)&&a>=0,"أدخل مبلغًا موجبًا"),p(n||a||i,"اكتب المبلغ"),p(["سداد","محفظة"].includes(w),"بند غير معروف");let S=[],g=this.draft(t,d,S),v=[],j=[],y=I=>{g.subscribe(t,I.g,I.from,I.end,{due:I.from}),v.push(I)};if(i)y(i);else if(!m){let I=n+a;for(let z of this.owed(t)){if(I<=0)break;if(z.unbilled){if(!ht(this.user,"finance",this.get("group",z.g),t))continue;y(z)}I-=z.left}}let B=()=>g.openCharges(t).filter(I=>!m||I.g===h&&!I.item&&g.billedMonth(I)===m).sort((I,z)=>g.billedOn(I).localeCompare(g.billedOn(z))),O=m?{billMonth:m}:{};if(a){let I=[],z=a,ie=(je,oe)=>{I.push({t:"entry",id:P(),s:t,g:(oe==null?void 0:oe.g)||h,fee:-je,appliedTo:oe==null?void 0:oe.id,label:"خصم",...O}),z-=je};for(let je of B())z>0&&!je.item&&ie(Math.min(z,je.left),je);z>0&&ie(z),g.commit("finance",I,"خصم")}let N=n;for(let I of B()){let z=Math.min(N,I.left);if(z<=0)break;I.item&&(z<I.left||!ht(this.user,"finance",this.get("group",I.g),t))||(j.push({s:t,g:I.g,value:z,type:w,appliedTo:I.id,box:u,date:c,l:d}),N-=z)}if(N>0){p(w==="سداد","راجع الرصيد والمستحق");let I=(A=this.all("member","s",t).filter(z=>Ye(z,this.day()))[0])==null?void 0:A.g;j.push({s:t,g:h||I,value:N,type:w,box:u,date:c,l:d})}j.length&&g.payment(j,o,l,r);for(let I of S){if(I.t!=="entry"||!I.receipt)continue;Object.assign(I,O);let z=g.get("sub",(ne=g.get("entry",I.appliedTo))==null?void 0:ne.sub);(z==null?void 0:z.plan.plan)==="شهري"&&(I.detail="اشتراك شهر "+ +z.start.slice(5,7)+"/"+z.start.slice(0,4))}return{rows:S,months:v,credit:Math.max(0,N),debt:g.balance(t).debt,right:v.length||a||S.some(I=>I.t==="order")?"finance":"pay"}}settling(t,n={},a=P()){p(t.length&&new Set(t.map(c=>c.s)).size===t.length,"أدخل التوزيع");let i=t.map(c=>this.settlingOne(c,n,a)),s=i.flatMap(c=>c.rows),r=s.filter(c=>c.t==="entry"&&c.receipt),o=s.find(c=>c.t==="receipt"),l=s.filter(c=>c.t!=="receipt");return o&&l.push({...o,items:r}),{rows:l,items:r,months:i.flatMap(c=>c.months),credit:U(i,"credit"),debt:U(i,"debt"),right:i.some(c=>c.right==="finance")?"finance":"pay"}}settle(t,n={},a=P()){if(this.get("log",a))return;let{rows:i,right:s}=this.settling(t,n,a);return this.commit(s,i,"تحصيل",a),a}refundable(t){if(t!=null&&t.item||!(t!=null&&t.receipt)||t.label!=="سداد"||!(t.cash>0))return 0;let n=this.all("entry","s",t.s).filter(a=>a.reverse===t.id);return t.cash+U(n,"cash")}payment(t,n,a="",i=P(),s=[],r="تحصيل",o="pay"){var h;if(this.get("log",i))return;p(t.every(m=>this.get("student",m.s)),"طالب غير صالح");let l=[],c=[],u=new Set,d=new Map;for(let m of t){p(this.visible(m.s),"غير مصرح بالتحصيل للطالب");let{s:w,g:S,l:g,value:v,type:j="سداد"}=m,y=d.get(w)||this.balance(w);p(Number.isSafeInteger(v)&&v>0,"أدخل مبلغًا موجبًا");let B={t:"entry",id:P(),receipt:i,label:j,s:w,g:S,l:g,method:n,ref:a,item:m.item,box:m.box};if(m.date&&(p(/^\d{4}-\d\d-\d\d$/.test(m.date)&&m.date<=this.day(),"راجع تاريخ الدفع"),B.date=m.date),m.appliedTo){p(["سداد","محفظة"].includes(j)&&!u.has(m.appliedTo),"توزيع غير صحيح");let N=this.openCharges(w).find(A=>A.id===m.appliedTo);if(p(N&&N.left>=v&&N.g===S,"راجع قيمة البند والمبلغ المتبقي"),u.add(N.id),B.appliedTo=N.id,B.detail=N.label,N.item){let A=this.get("order",N.item);this.require("finance",S,w),p(v===N.left,"سدّد المتبقي على النسخة بالكامل"),B.item=N.item,c.push({...A,paid:A.price,status:"مكتمل",walletPaid:j==="محفظة"})}}if(j==="إيداع")B.cash=v,B.wallet=v;else if(j==="استرداد محفظة")this.require("refund",S,w),p(y.wallet>=v,"الرصيد غير كافٍ"),B.wallet=-v,B.cash=-v;else if(j==="رد سداد"){this.require("refund",S,w);let N=this.get("entry",m.reverse);p(N&&N.s===w&&N.g===S&&((h=m.reason)==null?void 0:h.trim()),"حدد إيصال السداد والسبب"),this.require("refund",N.g,w),p(this.refundable(N)+U(l.filter(A=>A.reverse===N.id),"cash")>=v&&y.paid>=v,"أكبر من المدفوع المتاح"),B.reverse=N.id,B.reason=m.reason,B.paid=-v,B.cash=-v}else j==="محفظة"?(p(y.wallet>=v&&y.debt>=v,"راجع الرصيد والمستحق"),B.paid=v,B.wallet=-v):j==="إعفاء"?(this.require("finance",S,w),p(y.debt>=v,"أكبر من الدين"),B.fee=-v):(p(j==="سداد","بند غير معروف"),B.cash=v,B.paid=v);let O=$e([y,B]);d.set(w,O),l.push({...B,after:O.debt})}return p(l.length,"أدخل التوزيع"),l.every(m=>m.label==="محفظة")&&(n="من رصيد الدفتر"),l.every(m=>m.label==="إعفاء")&&(n="دون تحصيل"),this.commit(o,[...s,...c,...l,{t:"receipt",id:i,number:this.all("receipt").length+1,method:n,ref:a,label:r,items:l,date:l[0].date}],r,i),i}};function Tn(e,t){let n=e.get("product",t),a=e.all("movement").filter(i=>i.product===t);return n.initial+U(a,"qty")}function La(e,t,n){var S;let{id:a,s:i,g:s,l:r,product:o}=t,l=e.get("product",o);p(l,"اختر صنفًا");let c=e.get("order",a);p(!c||c===t||c.op===t.op&&c.product===o&&c.s===i,"راجع حالة النسخة الحالية");let u=[],d={...t,t:"order"},h=(g,v)=>u.push({t:"entry",id:P(),s:i,g:s,l:r,item:a,label:g,...v}),m=g=>{p(Tn(e,o)+g>=0,"المخزون لا يكفي"),u.push({t:"movement",id:P(),product:o,qty:g,order:a,label:n})};if(p(!t.returned,"تم الرد"),n==="رد")e.require("refund",s,i),p(t.sold,"لم يتم البيع"),t.delivered&&m(1),h("مرتجع "+l.name,{cost:t.delivered?-l.cost:0,fee:-t.price,cash:t.walletPaid?0:-t.paid,wallet:t.walletPaid?t.paid:0,paid:-t.paid}),d.returned=!0;else{let g=["تسليم آجل","تسليم ودفع","مجاني","تسليم","تسليم من المحفظة"].includes(n),v=["تسليم من المحفظة","من المحفظة"].includes(n),j=v||["تسليم ودفع","دفع"].includes(n);g&&(p(!t.delivered,"سبق التسليم"),m(-1),d.delivered=!0),j&&p(!t.paid,"سبق السداد"),(g||j)&&(d.price=(S=t.price)!=null?S:n==="مجاني"?0:l.price,v&&(p(e.balance(i).wallet>=d.price,"الرصيد غير كافٍ"),d.walletPaid=!0),d.sold=!0,d.paid=j?d.price:t.paid||0,h(l.name+" • "+n,{fee:t.sold?0:d.price,cost:g?l.cost:0,cash:j&&!v?d.price:0,wallet:v?-d.price:0,paid:j?d.price:0}))}d.status=d.returned?"مرتجع":d.sold?d.delivered?d.price?d.paid?"مكتمل":"استلم ولم يدفع":"مجاني":"مدفوع بانتظار التسليم":"حجز";let w=u.find(g=>g.t==="entry");if(w&&d.returned){let g=e.all("entry","s",i).find(v=>v.item===a&&v.paid>0);g&&(w.reverse=g.id)}if(w&&(w.paid||w.cash)){let g=P();w.receipt=g,w.after=e.balance(i).debt+(w.fee||0)-(w.paid||0),u.push({t:"receipt",id:g,number:e.all("receipt").length+1,items:[w],method:d.walletPaid?"من رصيد الدفتر":"نقد",ref:l.name,label:n})}e.commit("finance",[d,...u],n,a+"-"+n)}function As(e,t,n,a){let i=e.all("entry").filter(o=>o.g===t.g&&o.date>=n&&o.date<=a&&!o.partner&&!o.internal&&(!o.item||t.items)),s=e.all("lesson","g",t.g).filter(o=>o.closed&&!o.cancel&&o.date>=n&&o.date<=a),r={التحصيل:U(i,"cash")/100,الاستحقاق:U(i,"fee")/100,الحضور:s.reduce((o,l)=>o+e.all("attendance","l",l.id).filter(c=>Le(c.state)&&!c.trial).length,0),الحصة:s.length,الساعة:U(s,"duration")/60,ثابت:1,تسجيل:e.all("member","g",t.g).filter(o=>o.start>=n&&o.start<=a).length}[t.base];return Math.round(r*t.rate)}function qs(e){return Object.fromEntries(["A","B","C","D"].map(t=>[t,(t==="A"?e:Tt(e)).map(n=>{let a=n.options.map((s,r)=>r),i=t==="A"||!n.mix?a:Tt(a);return{...n,options:i.map(s=>n.options[s]),key:n.options.length?String(i.indexOf(+n.key-1)+1):n.key}})]))}function Ts(e,t){let n=e.map((a,i)=>{let s=t[i];return a.options.length?(p(String(s)==="0"||a.options[+s-1]!=null,"راجع الاختيارات"),a.key===String(s)?a.points:0):(p(s!==""&&s!=null&&+s>=0&&+s<=a.points,"راجع درجة السؤال "+(i+1)),+s)});return{scores:n,total:n.reduce((a,i)=>a+i,0),max:U(e,"points")}}function Es(e){let t=e.filter(n=>n.total!=null&&n.status==="مرصود").sort((n,a)=>a.total-n.total);return t.map((n,a)=>({...n,rank:t.findIndex(i=>i.total===n.total)+1}))}function Ps(e,t,n){let a=2166136261;for(let i of e+":"+t+":"+n)a=Math.imul(a^i.charCodeAt(0),16777619);return(a>>>0).toString(2).padStart(32,"0")}var Is=[[50,50],[950,50],[950,1350],[50,1350]],En=(e,t)=>[260+155*t,230+45*e];function Ba(e,t){let n=e.models[t],a=n.length;p(a>0&&a<=24&&n.every(r=>r.options.length>=2&&r.options.length<=5),"القالب يدعم من ١ إلى ٢٤ سؤال اختيار، من ٢ إلى ٥ بدائل");let i=document.createElement("canvas");i.width=1e3,i.height=1400;let s=i.getContext("2d");s.fillStyle="#fff",s.fillRect(0,0,1e3,1400),s.fillStyle="#000";for(let[r,o]of Is)s.fillRect(r-22,o-22,44,44);return s.textAlign="center",s.font="bold 27px Cairo",s.fillText("نموذج "+t+"   •   "+e.id.slice(0,8)+"   •   "+a+" أسئلة",500,74),[...Ps(e.id,t,a)].forEach((r,o)=>{+r&&s.fillRect(110+o*25,110,16,16)}),s.font="22px Cairo",s.fillText("الاسم .....................................     ظلّل دائرة واحدة بالكامل لكل سؤال",500,170),n.forEach((r,o)=>{s.fillText(o+1,120,En(o,0)[1]+7),r.options.forEach((l,c)=>{let[u,d]=En(o,c);s.beginPath(),s.arc(u,d,14,0,Math.PI*2),s.lineWidth=2,s.stroke(),s.fillText(c+1,u-37,d+7)})}),i}function ur([e,t,n,a]){let i=t[0]-n[0],s=t[1]-n[1],r=a[0]-n[0],o=a[1]-n[1],l=e[0]-t[0]+n[0]-a[0],c=e[1]-t[1]+n[1]-a[1],u=i*o-r*s;p(Math.abs(u)>1e3,"علامات غير واضحة");let d=(l*o-r*c)/u,h=(i*c-l*s)/u;return(m,w)=>{let S=(m-50)/900,g=(w-50)/1300,v=1+d*S+h*g;return[0,1].map(j=>Math.round((e[j]*(1-S-g)+t[j]*(1+d)*S+a[j]*(1+h)*g)/v))}}function Os(e,t,n){let a=e.width,i=e.height,s=e.getContext("2d",{willReadFrequently:!0}),r=t.models[n];p(a>=500&&i>=680&&a<i&&a*i<=5e6,"صورة رأسية واضحة مطلوبة");let o=s.getImageData(0,0,a,i).data,l=new Uint8Array(a*i);for(let m=0;m<l.length;m++)l[m]=(o[4*m]+o[4*m+1]*2+o[4*m+2])/4;let c=Is.map(([m,w])=>{let S=m<500?0:Math.floor(a*.75),g=w<700?0:Math.floor(i*.77),v=S+Math.floor(a*.25),j=g+Math.floor(i*.23),y=Math.max(6,Math.round(a*.013)),B=0,O;for(let I=g+y*2;I<j-y*2;I+=2)for(let z=S+y*2;z<v-y*2;z+=2){let ie=0,je=0;for(let Je=-1;Je<=1;Je++)for(let me=-1;me<=1;me++)ie+=l[(I+Je*y)*a+z+me*y],(Je||me)&&(je+=l[(I+Je*y*2)*a+z+me*y*2]);let oe=je/8-ie/9;oe>B&&(B=oe,O=[z,I])}p(B>105,"تعذر تحديد المربعات الأربعة");let N=0,A=0,ne=0;for(let I=O[1]-y*2;I<=O[1]+y*2;I++)for(let z=O[0]-y*2;z<=O[0]+y*2;z++)l[I*a+z]<125&&(N+=z,A+=I,ne++);return p(ne>6*y*y,"تعذر قراءة علامة المحاذاة"),[N/ne,A/ne]}),u=ur(c);function d(m,w,S){let g=0,v=0;for(let j=-S;j<=S;j+=2)for(let y=-S;y<=S;y+=2){let[B,O]=u(m+j,w+y);v+=l[O*a+B],g++}return v/g}let h=Array.from({length:32},(m,w)=>d(118+w*25,118,4)<130?"1":"0").join("");return p(h===Ps(t.id,n,r.length),"الورقة غير مقروءة أو النموذج غير مطابق"),r.map((m,w)=>{let S=m.options.map((O,N)=>{let[A,ne]=En(w,N);return d(A,ne,7)/Math.max(1,d(A+25,ne,4))}),g=S.map((O,N)=>O<.46?N+1:0).filter(Boolean),v=S.some(O=>O>=.46&&O<.79)?"ثقة منخفضة":g.length>1?"متعددة":g.length?"":"فارغة",j=document.createElement("canvas");j.width=780,j.height=42;let y=j.getContext("2d"),B=y.createImageData(780,42);for(let O=0;O<780*42;O++){let[N,A]=u(117+O%780,En(w,0)[1]-21+Math.floor(O/780));B.data.fill(l[A*a+N],4*O,4*O+3),B.data[4*O+3]=255}return y.putImageData(B,0,0),{reason:v,answer:v?"":g[0],crop:j.toDataURL()}})}var Mt=new TextEncoder,Pn=new TextDecoder;function xt(e){let t="";for(let n=0;n<e.length;n+=16384)t+=String.fromCharCode(...e.slice(n,n+16384));return btoa(t)}var Wt=e=>Uint8Array.from(atob(e),t=>t.charCodeAt(0));async function In(e,t,n=31e4){let a=await crypto.subtle.importKey("raw",Mt.encode(e),"PBKDF2",!1,["deriveBits"]);return new Uint8Array(await crypto.subtle.deriveBits({name:"PBKDF2",salt:t,iterations:n,hash:"SHA-256"},a,256))}async function zs(e,t){let n=crypto.getRandomValues(new Uint8Array(16)),a=crypto.getRandomValues(new Uint8Array(12)),i=await crypto.subtle.importKey("raw",await In(t,n),"AES-GCM",!1,["encrypt"]),s=await crypto.subtle.encrypt({name:"AES-GCM",iv:a},i,Mt.encode(JSON.stringify({schema:2,rows:e})));return Mt.encode(JSON.stringify({salt:xt(n),iv:xt(a),body:xt(new Uint8Array(s))}))}async function Ns(e,t){var h;let n=JSON.parse(Pn.decode(e)),a=Wt(n.iv),i=await crypto.subtle.importKey("raw",await In(t,Wt(n.salt)),"AES-GCM",!1,["decrypt"]),{schema:s,rows:r}=JSON.parse(Pn.decode(await crypto.subtle.decrypt({name:"AES-GCM",iv:a},i,Wt(n.body))));p([1,2].includes(s)&&Array.isArray(r)&&r.some(m=>m.t==="settings"&&m.id==="config"&&m.name),"نسخة غير متوافقة");let o=new Set;for(let m of r)p(/^[a-zA-Z]+$/.test(m.t)&&typeof m.id=="string"&&!o.has(m.t+"/"+m.id),"سجل غير صالح"),o.add(m.t+"/"+m.id);let l=new Set,c=new Set,u=new Set,d=r.find(m=>m.t==="settings"&&m.id==="config");p(d&&/^[A-Z]{3}$/.test(d.currency)&&d.tz,"إعدادات العملة أو التوقيت غير صالحة"),new Intl.DateTimeFormat("ar",{timeZone:d.tz}).format(new Date);for(let m of r){if(p(!m.deleted,"سجل محذوف غير متوقع"),m.t==="student"&&(p(/^\d+$/.test(m.code)&&!l.has(m.code)&&m.name,"كود طالب مكرر أو غير صالح"),l.add(m.code)),m.t==="entry"){p(m.currency===d.currency,"عملة مختلفة");for(let w of["fee","cash","wallet","units","due","cost","paid","expense","settled"])p(m[w]==null||Number.isSafeInteger(m[w]),"قيمة مالية غير سليمة");m.receipt&&p(o.has("receipt/"+m.receipt),"إيصال غير موجود")}if(m.t==="receipt"){p(Number.isInteger(m.number)&&m.number>0&&!c.has(m.number)&&((h=m.items)==null?void 0:h.length),"رقم إيصال مكرر أو غير صالح"),c.add(m.number);for(let w of m.items)p(o.has("entry/"+w.id)&&w.receipt===m.id,"عدم اتساق الإيصال مع الدفتر")}m.t==="attendance"&&(p(m.id===m.l+"_"+m.s&&!u.has(m.id)&&[0,1,2,3,4].includes(m.state),"بيانات حضور غير صالحة"),u.add(m.id)),m.l&&p(o.has("lesson/"+m.l),"حصة مفقودة"),m.s&&p(o.has("student/"+m.s),"طالب مفقود"),m.g&&p(o.has("group/"+m.g),"مجموعة مفقودة")}return r}function ln(e,t,n){if(window.Device)return Device.exportFile(e,t,xt(n));let a=document.createElement("a");a.download=e,a.href=URL.createObjectURL(new Blob([n],{type:t})),a.click(),setTimeout(()=>URL.revokeObjectURL(a.href),3e4)}function Rs(e){return Mt.encode("\uFEFF"+e.map(t=>t.map(n=>'"'+String(n!=null?n:"").replace(/^([\s]*[=+@-])/,"'$1").split('"').join('""')+'"').join(",")).join(`\r
`))}function hr(e){let t=[],n=[],a="",i=!1,s=e.split(`
`)[0].includes(";")?";":",";e=e.replace(/^\uFEFF/,"")+`
`;for(let r=0;r<e.length;r++){let o=e[r];o==='"'?i&&e[r+1]==='"'?(a+='"',r++):i=!i:!i&&(o===s||o===`
`)?(n.push(a.trim()),a="",o===`
`&&(n.some(Boolean)&&t.push(n),n=[])):o!=="\r"&&(a+=o)}return p(!i,"علامات تنصيص غير مكتملة"),t}function Fs(e){let t=o=>String(o!=null?o:"").split("&").join("&amp;").split("<").join("&lt;").split(">").join("&gt;"),n="http://schemas.openxmlformats.org/",a=n+"spreadsheetml/2006/main",i=n+"officeDocument/2006/relationships",s=o=>(o>25?s(Math.floor(o/26)-1):"")+String.fromCharCode(65+o%26),r=(o,l)=>Mt.encode('<Relationships xmlns="'+n+'package/2006/relationships"><Relationship Id="rId1" Type="'+i+"/"+o+'" Target="'+l+'"/></Relationships>');return fflate.zipSync({"[Content_Types].xml":Mt.encode('<Types xmlns="'+n+'package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/></Types>'),"_rels/.rels":r("officeDocument","xl/workbook.xml"),"xl/workbook.xml":Mt.encode('<workbook xmlns="'+a+'" xmlns:r="'+i+'"><sheets><sheet name="كشف" sheetId="1" r:id="rId1"/></sheets></workbook>'),"xl/_rels/workbook.xml.rels":r("worksheet","worksheets/sheet1.xml"),"xl/worksheets/sheet1.xml":Mt.encode('<worksheet xmlns="'+a+'"><sheetViews><sheetView workbookViewId="0" rightToLeft="1"/></sheetViews><sheetData>'+e.map((o,l)=>'<row r="'+(l+1)+'">'+o.map((c,u)=>'<c r="'+s(u)+(l+1)+'" t="inlineStr"><is><t>'+t(c)+"</t></is></c>").join("")+"</row>").join("")+"</sheetData></worksheet>")})}function Hs(e){if(e[0]!==80||e[1]!==75)return hr(Pn.decode(e));let t=0,n=fflate.unzipSync(e,{filter:s=>(t+=s.originalSize,p(t<25e6,"الملف كبير"),/xl\/(sharedStrings|worksheets\/sheet1)\.xml$/.test(s.name))}),a=(s,r)=>[...new DOMParser().parseFromString(Pn.decode(n["xl/"+s+".xml"]||new Uint8Array),"application/xml").getElementsByTagName(r)],i=a("sharedStrings","si").map(s=>s.textContent);return a("worksheets/sheet1","row").map(s=>{let r=[];for(let o of s.children){let l=[...(o.getAttribute("r")||"").replace(/\d/g,"")].reduce((c,u)=>c*26+u.charCodeAt(0)-64,0)-1;p(l>=0&&l<200,"راجع عدد الأعمدة"),r[l]=o.getAttribute("t")==="s"?i[+o.textContent]:o.textContent}return r})}function Da(e,t,n){let a=new Set(n.map(l=>K(l.name))),i=new Set(n.map(l=>l.phone).filter(Boolean)),s=[],r=[],o=new Set(n.map(l=>l.importKey).filter(Boolean));return e.forEach((l,c)=>{var g;let u=(g=l[t.name])==null?void 0:g.trim(),d=ae(l[t.phone]||"").replace(/[\s-]/g,""),h=d.replace(/^(1[0125]\d{8})$/,"0$1"),m=l[t.grade]||"",w=JSON.stringify([u,d,m,l[t.code]||""]),S=u?h&&!/^\+?\d{7,15}$/.test(h)?"رقم غير صحيح":o.has(w)?"صف مستورد من قبل":"":"الاسم مطلوب";S?r.push([c+2,u,h,S]):(o.add(w),s.push({name:u,phone:h,grade:m,importKey:w,similar:a.has(K(u))||i.has(h)}),a.add(K(u)),h&&i.add(h))}),{accepted:s,errors:r}}var Gs={house:`<svg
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
`};document.title=Oe.name;for(let[e,t]of Object.entries({primary:Oe.primary,night:Oe.night,accent:Oe.accent,bg:Oe.background}))document.documentElement.style.setProperty("--brand-"+e,t);var le=e=>document.querySelector(e),tn=le("#app"),R=le("dialog"),H=window.Device,k=e=>String(e!=null?e:"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),tt=e=>Gs[e]||"",Q=e=>'<div class="empty">'+k(e)+"</div>",ke=e=>'<span class="chip">'+k(e)+"</span>",Ga=e=>JSON.parse(H?H.read(e):localStorage.getItem(e)||"[]");function Fn(e,t,n=!1){if(H)p(H.save(e,JSON.stringify(t),n),"لم يتم الحفظ • تحقق من مساحة الجهاز");else{let a=new $t(n?[]:Ga(e));t.forEach(i=>a.apply(i)),localStorage.setItem(e,JSON.stringify(a.rows()))}}var f,ye="main",Pe=[],Ne=!1,He=!1,nn=new Map,Vs=0,Et=0,ii,Us,vn=Date.now(),On,D=(...e)=>{let t=f.all(...e);return["exam","unit","hw","question","pdf","booking","product","schoolgrade"].includes(e[0])?t.filter(n=>!n.archived):t},L=(...e)=>f.get(...e),q=()=>f.cfg,x=()=>f.day(),Kn=()=>An(q().tz),b=(e,t,n)=>ht(f.user,e,L("group",t),n),$=()=>f.user.role==="مالك",Se=()=>!!f.user.children,G=()=>D("group").filter(e=>b("read",e.id)&&!e.archived&&(!Se()||D("member","g",e.id).some(t=>b("read",e.id,t.s)))),ve=(e,t=x())=>f.members(e,t).map(n=>L("student",n.s)).filter(n=>n&&!n.trash&&b("read",e,n.id)).sort(mt),ze=()=>{let e=new Set(G().flatMap(t=>D("member","g",t.id).map(n=>n.s)));return D("student").filter(t=>!t.trash&&b("read",null,t.id)&&($()||e.has(t.id))).sort(mt)},Ee=(e,t)=>(f.require("read",null,t),p($()||D("member","s",t).some(n=>b("read",n.g,t)),"خارج نطاق الحساب"),D(e,"s",t).filter(n=>f.inScope(n))),F=e=>L("group",e)?Ke(L("group",e)):"عام",ee=e=>{var t;return((t=L("student",e))==null?void 0:t.name)||"عام"},Ta=0,Ys=new Map;function Cn(e,t){let n=[ye,Ta,x(),f.user.id,Ne].join("|"),a=Ys.get(e);if((a==null?void 0:a.stamp)===n)return a.value;let i=t();return Ys.set(e,{stamp:n,value:i}),i}var Hn=new Intl.Collator("ar",{numeric:!0,sensitivity:"base"}),mt=(e,t)=>Hn.compare(e.name,t.name)||Hn.compare(e.code||"",t.code||""),We=e=>+e.slice(8,10)+"/"+ +e.slice(5,7);function W(e){if(!e)return"";let t=Math.round((Date.parse(e)-Date.parse(x()))/864e5),n=te()?["Yesterday","Today","Tomorrow"]:["امبارح","اليوم","بكرة"];if(Math.abs(t)<2)return n[t+1];let a=jn()[Qt(e)];return t>0&&t<7?a:a+" "+We(e)+(e.slice(0,4)===x().slice(0,4)?"":"/"+e.slice(0,4))}var Gn=e=>Ds(e,q().currency),Xe=e=>(e/10**Zt(q().currency)).toFixed(Zt(q().currency)),E=e=>Ne?"••••":Xe(e||0).replace(/\.0+$/,"")+" "+(q().currency==="EGP"?"ج.م":q().currency),Bt=e=>(nn.set(++Vs,e),Vs);function C(e,t,n="",a="soft"){return'<button type="button" class="'+a+'" data-a="'+Bt(t)+'">'+tt(n)+k(e)+"</button>"}var Ae=(e,t,n="plus")=>C(e,t,n,"primary full"),we=(e,t,n)=>'<button type="button" class="icon" aria-label="'+k(t)+'" data-a="'+Bt(n)+'">'+tt(e)+"</button>",Y=(e,t,n,a="book-open",i="",s="")=>'<button type="button" class="tile" data-a="'+Bt(n)+'">'+(a[0]==="<"?a:'<span class="ic '+s+'">'+tt(a)+"</span>")+'<span class="grow"><strong>'+k(e)+"</strong><small>"+k(t)+"</small></span>"+i+tt("chevron-left")+"</button>",rt=new Set;function ri(){document.querySelectorAll("#pickBar [data-a]").forEach(e=>nn.delete(+e.dataset.a))}var hn,_t,Xt=0;function jt(e){return'data-kind="'+k(e.t)+'" data-record="'+k(e.id)+'"'}function Ce(e,...t){return Y(...t).replace("<button ",()=>"<button "+jt(e)+" ")}function Jn(e){return He||R.open||!tn.contains(e)?null:e.closest("[data-record]")||e.closest("main .tile")}function Kt(){var e;clearTimeout(hn),_t=null;for(let t of rt)t.classList.remove("picked");rt.clear(),ri(),(e=le("#pickBar"))==null||e.remove(),document.body.classList.remove("picking")}function oi(e){let t=[...rt][0];if(t&&t.dataset.kind!==e.dataset.kind)return pe("حدّد عناصر من نفس النوع");rt.has(e)?(rt.delete(e),e.classList.remove("picked")):(rt.add(e),e.classList.add("picked")),li()}document.addEventListener("pointerdown",e=>{clearTimeout(hn),Xt=0;let t=Jn(e.target);!t||e.button!==0||!e.isPrimary||(_t=[e.clientX,e.clientY],hn=setTimeout(()=>{!t.isConnected||He||R.open||(Xt=1/0,oi(t))},510))});document.addEventListener("pointermove",e=>{_t&&Math.hypot(e.clientX-_t[0],e.clientY-_t[1])>10&&clearTimeout(hn)});for(let e of["pointerup","pointercancel","scroll"])document.addEventListener(e,()=>{clearTimeout(hn),_t=null,Xt===1/0&&(Xt=Date.now()+650)},!0);document.addEventListener("contextmenu",e=>{Jn(e.target)&&e.preventDefault()});document.addEventListener("click",e=>{let t=Jn(e.target);!t||!rt.size&&Date.now()>Xt||(e.preventDefault(),e.stopImmediatePropagation(),Date.now()>Xt&&oi(t))},!0);function li(){var d;if(!rt.size)return Kt();let e=[...rt],t=e[0],n=t.dataset.kind,a=[...new Set(e.map(h=>L(n,h.dataset.record)).filter(Boolean))],i=e.length===1,s=a[0],r=le("#pickBar")||document.createElement("aside");r.id="pickBar",r.setAttribute("aria-label","إجراءات التحديد"),document.body.classList.add("picking"),ri();let o=[];function l(h,m,w="soft"){o.push(C(h,()=>(Kt(),m()),"",w))}let c=t.matches("[data-a]")?t:t.querySelector(".tile,[data-a]"),u=$()&&((d=Pe[Pe.length-1])==null?void 0:d.page)===ar&&a.length;u?l("استرجاع",()=>Ua(a),"primary"):i&&n==="student"?l("الملف",()=>M(De,s.id)):i&&c&&n!=="schoolgrade"&&l("فتح",()=>c.click()),$()&&a.length&&!u&&(n==="group"&&(i&&l("تعديل",()=>Qe(s)),l("نقل لسنة أو ترم",()=>Ks(a,!1)),l("نسخ بدون طلاب",()=>Ks(a,!0))),n==="schoolgrade"&&i&&l("تعديل الاسم",()=>T("تعديل الصف",[["name","اسم الصف","text",s.name,!0]],h=>{p(!mn().some(m=>m!==s.name&&K(m)===K(h.name)),"الصف موجود"),f.commit("owner",[{...s,name:h.name},...D("group").filter(m=>Fe(m)===s.name).map(m=>({...m,grade:h.name}))],"تعديل الصف")})),n==="student"&&(i&&l("تعديل",()=>bt(null,s)),l("تصدير كشف",()=>yt("طلاب محددون",[Wn,...a.map(h=>[h.name,h.phone||"",h.grade||"",h.code])]))),n==="lesson"&&i&&!s.started&&!s.closed&&l("تعديل الموعد",()=>rn(s.g,s,s.date)),Object.hasOwnProperty.call(Vn,n)&&l("حذف",()=>pr(a),"warn")),n==="user"&&$()&&l("إيقاف الوصول",()=>_("إيقاف الوصول","سيتم إيقاف الحسابات المحددة وإلغاء الدعوات المعلقة.",()=>f.commit("owner",a.map(h=>({...h,disabled:!0,expires:0})),"إيقاف حسابات"))),n==="receipt"&&$()&&l("تصدير",()=>yt("إيصالات محددة",[["رقم الإيصال","الطريقة","المبلغ"],...a.map(h=>[h.number,h.method,E(U(h.items,"cash"))])])),n==="entry"&&$()&&l("تصدير",()=>yt("عمليات محددة",[["التاريخ","البيان","القيمة"],...a.map(h=>[h.date,h.label,E(h.cash||h.fee||h.paid)])])),b("export")&&l("مشاركة العناوين",()=>Vt(e.map(h=>{var m;return((m=h.querySelector("strong,h3"))==null?void 0:m.textContent)||h.innerText.split(`
`)[0]}).join(`
`))),r.innerHTML=re("تم تحديد "+e.length,J(C("تحديد الكل",()=>{n==="student"&&(xe!=null&&xe.showAll)&&xe.showAll();for(let h of tn.querySelectorAll("main [data-record],main .tile")){let m=Jn(h);m&&m.dataset.kind===n&&m.getClientRects().length&&(rt.add(m),m.classList.add("picked"))}li()},"","link"),C("إلغاء",Kt,"","link")))+J(...o),r.isConnected||document.body.append(r)}var Vn={booking:"حجز",product:"مذكرة",schoolgrade:"صف",group:"مجموعة",lesson:"حصة",question:"سؤال",hw:"واجب",exam:"امتحان",pdf:"ملف",unit:"درس",student:"طالب"},Va=e=>e.t==="lesson"?F(e.g)+" • "+e.date+" "+e.time:e.t==="group"?Ke(e):e.name;function pr(e){f.require("owner");let t=e[0].t,n={student:"سيتم إيقاف عضويات الطالب في كل المجموعات من الغد، مع حفظ الحساب والحضور. يمكن استرجاع الملف وعضوياته من السلة.",group:"ستختفي المجموعات وتتوقف مواعيدها المقبلة. ستبقى ملفات الطلاب والحسابات والسجلات محفوظة.",lesson:"سيتم إلغاء المواعيد غير المبدوءة فقط.",exam:"لن يتم حذف امتحان معتمد أو له نتائج."};_("نقل إلى السلة",e.length+" • "+e.slice(0,4).map(Va).join("، ")+(e.length>4?"…":"")+" — "+(n[t]||"يمكنك الاسترجاع من الأرشيف والسلة."),()=>{f.require("owner");let a=[];function i(s,r){p(!s.started&&!s.closed&&!D("attendance","l",s.id).length,"لا يمكن حذف حصة بدأت أو لها حضور"),p(!D("pass").some(o=>o.booked===s.id),"ألغِ حجز التعويض المرتبط بالحصة أولًا"),a.push({...s,cancel:!0,pausedBy:r,archived:x()})}for(let s of e){let r=L(s.t,s.id);if(p(r&&!r.archived&&!r.trash,"تغيّرت القائمة، أعد التحديد"),t==="student")a.push(...ci(r));else if(t==="lesson")i(r,"single");else{if(t==="booking"&&p(!r.deposit&&!r.s&&!["مؤقت","مؤكد"].includes(r.status),"سوّ الوديعة وأغلق الحجز أولًا"),t==="product"&&p(!Tn(f,r.id)&&!D("order").some(o=>o.product===r.id&&!o.returned),"لا يمكن حذف صنف له مخزون أو طلبات"),t==="schoolgrade"&&p(!G().some(o=>Fe(o)===r.name),"انقل مجموعات الصف أولًا"),t==="group"){p(!D("booking","g",r.id).some(o=>o.status==="مؤقت"&&(o.deposit||o.until>=x())),"راجع الحجوزات المؤقتة للمجموعة أولًا");for(let o of D("lesson","g",r.id).filter(l=>!l.closed&&!l.cancel))p(!o.started,"أنه الحصة الجارية أولًا"),o.date>=x()&&i(o,"group")}t==="exam"&&p(!r.published&&!D("result").some(o=>o.exam===r.id),"لا يمكن حذف امتحان معتمد أو له نتائج"),a.push({...r,archived:x()})}}f.commit("owner",a,"نقل إلى السلة • "+Vn[t]),pe("تم النقل إلى الأرشيف والسلة")},"تأكيد الحذف")}function ci(e){let t=V(x(),1),n=D("member","s",e.id).filter(a=>!a.end||a.end>t);return[{...e,trash:x(),previousMemberships:n.map(a=>({id:a.id,start:a.start,g:a.g,end:a.end||null}))},...n.map(a=>({...a,end:a.start>t?a.start:t}))]}function Ua(e){f.require("owner");let t=e.some(n=>{var a;return(a=n.previousMemberships)==null?void 0:a.length});T("استرجاع",[t&&["members","استرجاع عضويات المجموعات السابقة","check",!0]],n=>{var i;f.require("owner");let a=[];for(let s of e){let r=L(s.t,s.id);if(p(r&&(r.archived||r.trash),"تغيّرت القائمة، أعد التحديد"),r.t==="student"){if(n.members)for(let l of r.previousMemberships||[]){let c=L("member",l.id),u=V(r.trash,1);p(c&&c.s===r.id&&c.g===l.g&&c.start===l.start&&c.end===(c.start>u?c.start:u),"تغيرت العضوية، استرجع الملف فقط"),p(!((i=L("group",c.g))!=null&&i.archived),"استرجع المجموعة أولًا أو استرجع الملف فقط"),a.push({...c,end:l.end})}let o={...r,trash:null};delete o.previousMemberships,a.push(o);continue}if(r.t==="group"||r.t==="lesson"){let o=r.t==="group"?D("lesson","g",r.id).filter(l=>l.pausedBy==="group"):[r];r.t==="lesson"&&p(!L("group",r.g).archived,"استرجع المجموعة أولًا");for(let l of o){let c={...l,pausedBy:null,archived:null,cancel:!1};f.schedule(c,a.filter(u=>u.t==="lesson")),a.push(c)}}r.t==="schoolgrade"&&p(![...D("schoolgrade"),...a].some(o=>o.t==="schoolgrade"&&K(o.name)===K(r.name)),"يوجد صف بهذا الاسم"),r.t!=="lesson"&&a.push({...r,archived:null})}f.commit("owner",a,"استرجاع من السلة")},"استرجاع","<p>"+k(e.length+" • "+e.slice(0,4).map(Va).join("، "))+"</p>")}function mr(){return Object.keys(Vn).flatMap(e=>f.all(e)).filter(e=>e.archived&&e.pausedBy!=="group").map(e=>Ce(e,Va(e),Vn[e.t]+" • "+e.archived,()=>Ua([e]),"rotate-ccw")).join("")}var re=(e,t="")=>'<div class="bar"><h3>'+k(e)+"</h3>"+t+"</div>",Ya=(...e)=>'<div class="grid">'+e.join("")+"</div>",J=(...e)=>'<div class="wrap">'+e.join("")+"</div>",Xn=e=>'<div class="tools">'+e.filter(Boolean).map(([t,n,a])=>C(n,a,t,"tool")).join("")+"</div>",ot=(e,t,n)=>'<button data-a="'+Bt(n)+'"><small>'+k(e)+"</small><b>"+k(t)+"</b></button>",de=(e,t)=>'<div style="overflow:auto"><table><thead><tr>'+e.map(n=>"<th>"+k(n)+"</th>").join("")+"</tr></thead><tbody>"+t.map(n=>"<tr>"+n.map(a=>"<td>"+k(a)+"</td>").join("")+"</tr>").join("")+"</tbody></table></div>",Ft=(e,t,n)=>'<div class="tabs">'+e.map((a,i)=>C(a,()=>n(i),"",i===t?"active":"")).join("")+"</div>",ce=(...e)=>{let t=e.flat().filter(Boolean).join("");return t?'<div class="menuList">'+t+"</div>":""},fr=e=>'<span class="count">'+k(e)+"</span>",X=e=>e?'<p class="hint">'+k(e)+"</p>":"",Mn=e=>{let t=e.filter(Boolean);return t.length?'<div class="quick">'+t.map(([n,a,i])=>C(a,i,n,"")).join("")+"</div>":""},M=(e,...t)=>{var n;Pe.push({page:e,args:t,y:scrollY,query:(n=le("#q"))==null?void 0:n.value,limit:xe==null?void 0:xe.limit}),an()},ge=(e,...t)=>{Pe.pop(),M(e,...t)},Ht=(e=0)=>{Pe=[],Et=e,an()};function xn(){if(!R.open&&rt.size){Kt();return}if(R.open){R.close();return}if(!He)if(Pe.length){let e=Pe.pop();an(e.y,e.query,e.limit)}else Et?Ht():ye==="demo"?It("main"):H==null||H.exit()}window.backApp=xn;function pe(e){clearTimeout(Us),le("#toast").textContent=e,Us=setTimeout(()=>le("#toast").textContent="",3500)}function pn(e){let t=le("dialog .error");R.open&&t?(t.textContent=e.message,t.scrollIntoView({block:"center"})):pe(e.message)}document.addEventListener("click",async e=>{var n;let t=e.target.closest("[data-a]");if(t)try{await((n=nn.get(+t.dataset.a))==null?void 0:n(t))}catch(a){pn(a)}});var Sn=(e,t)=>e.map(n=>{let[a,i]=Array.isArray(n)?n:[n,n];return'<option value="'+k(a)+'" '+(String(t)===String(a)?"selected":"")+">"+k(i)+"</option>"}).join(""),se=e=>e.map(t=>[t.id,(t.t==="group"?Ke(t):t.name)+(t.code?" • "+t.code:"")]),$a=(e,t=ze(),n="الطالب")=>["s",n,e||t.length===1?se(t):[["","اختر الطالب"],...se(t)],e,!0],Be=e=>R.querySelector("[name="+e+"]");function gr(e){if(e.options.length<13||e.name==="s"&&e.value)return;let t=document.createElement("input"),n=document.createElement("div");t.type="search",t.className="pickSearch",t.placeholder=Z("اكتب جزء من الاسم أو الكود","Type part of the name or code"),t.setAttribute("aria-label",t.placeholder),n.className="pickList",e.before(t,n),t.oninput=()=>{let a=K(t.value).split(" ").filter(Boolean);n.innerHTML=a.length?[...e.options].filter(i=>i.value&&a.every(s=>K(i.text).includes(s))).slice(0,6).map(i=>'<button type="button" data-pick="'+k(i.value)+'">'+k(i.text)+"</button>").join("")||"<small>لا توجد نتائج</small>":""},t.onkeydown=a=>{if(a.key!=="Enter")return;a.preventDefault();let i=n.querySelectorAll("[data-pick]");i.length===1&&i[0].click()},n.onclick=a=>{let i=a.target.closest("[data-pick]");i&&(e.value=i.dataset.pick,t.value=n.textContent="",e.dispatchEvent(new Event("change",{bubbles:!0})))}}var Za=(e,t,n,a)=>'<select class="chooser" aria-label="'+k(e)+'" data-change="'+Bt(a)+'">'+Sn(t,n)+"</select>";document.addEventListener("change",e=>{var n,a;let t=(n=e.target.dataset)==null?void 0:n.change;if(t)try{(a=nn.get(+t))==null||a(e.target.value)}catch(i){pn(i)}});var Un=e=>Xe(e).replace(/\.0+$/,""),lt=e=>new Intl.DateTimeFormat(te()?"en-GB":"ar-EG-u-nu-latn",{month:"long",year:e.slice(0,4)===x().slice(0,4)?void 0:"numeric",timeZone:"UTC"}).format(new Date(e+"-15T12:00:00Z")),$s=(e,t)=>{let n=+e.slice(0,4)*12+ +e.slice(5,7)-1+t;return String(Math.floor(n/12)).padStart(4,"0")+"-"+String(n%12+1).padStart(2,"0")},Qn=(e,t)=>'<div class="stepper">'+we("arrow-right","الشهر السابق",()=>t($s(e,-1)))+C(lt(e),()=>T("اختيار الشهر",[["m","الشهر","month",e,!0]],n=>t(n.m),"عرض"),"calendar-days","link")+we("chevron-left","الشهر التالي",()=>t($s(e,1)))+"</div>";function cn([e,t,n="text",a="",i=!1]){let s=' name="'+e+'" '+(i?"required":"");if(n==="html")return t;if(n==="check")return'<label class="field check"><input type="checkbox" '+s+(a?" checked":"")+">"+k(t)+"</label>";let r=Array.isArray(n)?"<select "+s+">"+Sn(n,a)+"</select>":n==="area"?"<textarea "+s+">"+k(a)+"</textarea>":"<input "+s+' type="'+(["cash","int"].includes(n)?"text":n)+'" '+(n==="cash"?'inputmode="decimal" dir="ltr"':n==="int"?'inputmode="numeric" dir="ltr"':n==="tel"?'dir="ltr"':"")+' value="'+k(a)+'">';return'<label class="field">'+k(t)+r+"</label>"}function T(e,t,n,a="حفظ",i=""){let s=t.filter(Boolean),r=s.findIndex(d=>d[2]==="more"),o=r<0?s:s.slice(0,r),l=r<0?[]:s.slice(r+1);R.open&&R.close(),R.innerHTML='<div class="bar"><h2>'+k(e)+"</h2>"+we("x","إغلاق",()=>R.close())+"</div>"+i+"<form>"+o.map(cn).join("")+(l.length?'<details class="more"><summary>'+k(s[r][1])+"</summary>"+l.map(cn).join("")+"</details>":"")+'<p class="error" role="alert"></p><button class="primary full">'+k(a)+"</button></form>";let c=R.querySelector("form");c.querySelectorAll("input[type=file][name=photo],input[type=file][name=logo]").forEach(d=>{d.accept="image/jpeg,image/png,image/webp",d.onchange=async()=>{var m;(m=d.parentNode.querySelector("img"))==null||m.remove();let h=d.files[0];if(h)try{let w=await ga(h);if(d.files[0]!==h)return;let S=document.createElement("img");S.className="previewPic",S.src=w,d.after(S)}catch(w){d.value="",pn(w)}}});let u=c.querySelector("input[name=grade]");if(u){let d=document.createElement("datalist");d.id="grades",d.innerHTML=Sn(mn().filter(h=>h!=="بدون صف")),u.setAttribute("list","grades"),c.appendChild(d)}for(let d of c.querySelectorAll("select"))["s","g","dest"].includes(d.name)&&gr(d);c.addEventListener("invalid",d=>{let h=d.target.closest("details");h&&(h.open=!0)},!0),c.onsubmit=async d=>{d.preventDefault();let h=c.querySelector("button.primary");h.disabled=!0;try{let m={};for(let[S,g,v]of s){if(v==="html"||v==="more")continue;let j=c.elements.namedItem(S),y=j.value.trim();v==="int"&&y&&p(/^\d+$/.test(ae(y))&&Number.isSafeInteger(+ae(y)),"راجع "+g),m[S]=v==="check"?j.checked:v==="file"?j.files[0]:v==="int"?+ae(y):v==="cash"?Gn(y):v==="tel"?ae(y):y}let w=await n(m);c.isConnected&&w!==!1&&(R.close(),ue())}catch(m){pn(m)}finally{h.disabled=!1}},R.showModal(),R.scrollTop=0}var _=(e,t,n,a="تأكيد")=>T(e,[],n,a,"<p>"+k(t)+"</p>");function Ue(e,t,n){R.open&&R.close(),R.innerHTML='<div class="bar"><h2>'+k(e)+"</h2>"+we("x","إغلاق",()=>R.close())+"</div>"+X(t)+'<div class="sheetActions">'+n.filter(Boolean).map(([a,i,s,r])=>C(a,()=>(R.close(),i()),s,r||"toolAction")).join("")+"</div>",R.showModal(),R.scrollTop=0}function ue(){var e;R.open&&R.close(),an(scrollY,(e=le("#q"))==null?void 0:e.value,xe==null?void 0:xe.limit)}var wr=matchMedia("(prefers-color-scheme:dark)"),di="";function Wa(){let e=di||q().mode;return e==="dark"||e!=="light"&&wr.matches}function yr(){let e=Wa()?"light":"dark";$()?f.commit("owner",[{...q(),mode:e}],"تغيير المظهر"):di=e,ue()}function an(e=0,t,n){Kt(),clearInterval(ii),nn.clear(),R.open&&R.close(),R.textContent="";let a=Wa();if(document.documentElement.classList.toggle("dark",a),js(q(),a),He){le("#toast").textContent="",xe=null,gt=null,Mo();return}if(!q().name){br();return}if(b("finance"))try{f.postDue()}catch(u){pe(u.message)}let i=["اليوم","المجموعات","الطلاب","الحسابات","المزيد"],s=["house","users","graduation-cap","wallet","menu"],r=Pe.slice(-1)[0],o;try{o=r?r.page(...r.args):[qr,Tr,Zn,Oa,Go][Et]()}catch(u){o=Q(u.message)}let l=r?Oe.name:i[Et];r&&o.slice(0,4)==="<h2>"&&(l=o.slice(4,o.indexOf("</h2>")),o=o.slice(o.indexOf("</h2>")+5));let c=i.map((u,d)=>d===3&&!b("finance")&&!b("pay")?"":C(u,()=>Ht(d),s[d],Et===d?"active":"")).join("");tn.innerHTML='<header><div class="row">'+(!r&&Et===0?Yn(!0):(r?we("arrow-right","رجوع",xn):Yn())+'<strong role="heading" aria-level="1">'+l+"</strong>")+(ye==="demo"?'<span class="chip">تجربة</span>':"")+'</div><div class="row">'+(b("pay")?we(Ne?"eye-off":"eye","إخفاء المبالغ",()=>{Ne=!Ne,ue()}):"")+we("search","بحث شامل",()=>M(Zn))+(!r&&Et===0&&$()?we("settings","الإعدادات",()=>M(Ri)):"")+"</div></header><main>"+o+"</main><nav>"+c+"</nav>",le("#schoolYear")&&(le("#schoolYear").onchange=u=>{Re=u.target.value,Re==="none"&&(ct=""),ue()}),le("#toolSearch")&&(le("#toolSearch").oninput=u=>{let d=K(u.target.value.trim()),h=0;for(let m of document.querySelectorAll(".toolGroup")){let w=K(m.querySelector("h3").textContent).includes(d),S=!1;for(let g of m.querySelectorAll("button"))g.hidden=!w&&!K(g.textContent).includes(d),g.hidden||(S=!0);m.hidden=!S,S&&h++}le("#quickSettings").hidden=!d;for(let m of document.querySelectorAll("#quickSettings [data-hint]"))m.hidden=!K(m.textContent+" "+m.dataset.hint).includes(d),m.hidden||h++;le("#noTools").hidden=!!h||!d}),Er(t,n),window.scrollTo(0,e)}function Ea(e=!1){var n,a;if(ye!=="main"||!H)return;let t=q().notify&&q().visits!==!1?D("lesson").filter(i=>i.address&&!i.closed&&!i.cancel&&!i.started&&i.date>=x()).map(({date:i,time:s,tz:r,travel:o})=>({date:i,time:s,tz:r,travel:o||0})):[];if(q().alerts)for(let i of[...D("lesson"),...D("exam")])!((n=L("group",i.g))!=null&&n.archived)&&!i.closed&&!i.cancel&&!i.started&&i.time&&i.date>=x()&&t.push({date:i.date,time:i.time,tz:i.tz||q().tz,travel:(a=q().lead)!=null?a:60});H.visits(JSON.stringify(t),!!e)}function It(e="main"){en={},Re=ct="",gt=null,xe=null,vn=Date.now(),ye=e,Ta++;let t=Ga(e);if(!t){tn.textContent="تعذر فتح البيانات المشفرة. لم يتم استبدالها.";return}f=new $t(t,n=>{Fn(e,n),Ta++,n.some(a=>["lesson","exam","group"].includes(a.t))&&queueMicrotask(()=>Ea())}),Ea(),He=!!q().pin,Ne=!1,Ht()}function _a(e){f.commit("owner",[{...q(),name:e,t:"settings",id:"config"}],"تأسيس الدفتر")}function Yn(e=!1){let t=te(),n=e?t?"248 108":"1480 560":"1024 1024",a=e?t?"translate(7 21) scale(.06445)":"translate(1052 80) scale(.390625)":"",s=e?`<path fill="currentColor" transform="${t?"translate(-493 -275) scale(.95)":"scale(6.62 6.62) translate(-546 -203.35)"}" d="${t?Oe.en:Oe.ar}"/>`:"";return`<svg class="daftarino${e?" logo wordmark":""}" role="img" aria-label="${t?"Daftarino":Oe.name}" viewBox="0 0 ${n}">
    ${s}<g transform="${a}"><path class="cover" d="${Oe.symbol}"/>
    <path fill="${Oe.accent}" d="${Oe.rings}"/>
    <path class="tick" fill="none" stroke-width="${Oe.stroke}" stroke-linecap="round" stroke-linejoin="round" d="${Oe.mark}"/></g></svg>`}function br(){tn.innerHTML='<div class="welcome"><h1>'+Yn(!0)+'</h1><p class="muted">'+(te()?"Everything a teacher needs, in one pocket.<br>Your data stays on your device.":"كل شغل المدرّس في جيبه.<br>بياناتك محفوظة على جهازك")+"</p>"+Ae("ابدأ على الجهاز",()=>T("أهلًا بك",[["name","اسم المدرّس","text","",!0]],e=>{_a(e.name),Qe()},"أنشئ أول مجموعة"),"arrow-right")+C("استعادة نسخة",()=>zi(),"upload","soft full")+(H?C("تسجيل الدخول بجوجل",()=>H.googleLogin(!1),"user-round","soft full"):"")+C("جرّب ببيانات تدريبية",ui,"circle-play","link full")+J(C("سياسة الخصوصية",Ms,"shield-check","link"),C("عن المطوّر",xs,"user-round","link"))+"</div>"}function ui(){if(It("demo"),!q().name){_a("أ. مريم");let e=P(),t={t:"group",id:e,name:"تالتة إعدادي • السبت والثلاثاء",subject:"الرياضيات",grade:"الثالث الإعدادي",branch:"السنتر",room:"١",teacher:"مريم",duration:90,capacity:24,plan:"باقة",price:35e3,count:8,bill:[1,2]};f.commit("owner",[t],"مجموعة"),["نور أحمد علي","عمر أحمد علي","يوسف محمود","ملك خالد","هنا محمد","مالك كريم"].forEach((n,a)=>{let i=f.student(n,e,{phone:a<2?"01000000001":"0100000000"+a});f.subscribe(i,e,x(),V(x(),30)),a<3&&f.payment([{s:i,g:e,value:35e3}],"نقد")}),f.commit("owner",[f.lesson(e,x(),Kn(),{topic:"نظرية فيثاغورس"})],"موعد")}Ht()}var jn=()=>te()?["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"]:["الأحد","الاثنين","الثلاثاء","الأربعاء","الخميس","الجمعة","السبت"],Qt=e=>new Date(e+"T12:00:00Z").getUTCDay();function he(e){if(!e)return"";let t=+e.slice(0,2);return(t%12||12)+e.slice(2)+" "+(te()?t<12?"AM":"PM":t<12?"ص":"م")}function hi(e,t=[],n=x()){let a=[6,0,1,2,3,4,5],i=jn(),s=new Map(t.map(j=>[j.i,j.time])),r=[["weekly",'<div class="weekly"><strong>المواعيد الأسبوعية</strong><small>اختار أيام الحصة وبعدها الساعة.</small><div class="days">'+a.map(j=>'<button type="button" aria-pressed="'+s.has(j)+'" data-weekday="'+j+'">'+i[j]+"</button>").join("")+'</div><div class="weekConfig" hidden><div class="weekRows"></div>'+cn(["repeat","كمّل نفس المواعيد كل أسبوع تلقائيًا","check",!0])+'<div class="twin">'+cn(["first","بداية الجدول","date",n])+"<div data-weeks hidden>"+cn(["weeks","عدد الأسابيع","int",4])+'</div></div><strong class="weekTotal" aria-live="polite"></strong></div></div>',"html"]],o,l,c=null,u=j=>{var y;return(y=l.elements.namedItem(j))==null?void 0:y.value.trim()},d=()=>l.elements.namedItem("repeat").checked;function h(){var A,ne,I;let j=u("first"),y=d()?4:+ae(u("weeks")),B={teacher:u("teacher")||(e==null?void 0:e.teacher)||q().name,branch:(A=u("branch"))!=null?A:e==null?void 0:e.branch,room:(ne=u("room"))!=null?ne:e==null?void 0:e.room,duration:(e==null?void 0:e.duration)||+ae(u("duration")),travel:(e==null?void 0:e.travel)||+ae(u("travel")||0)};if(!j||!Number.isInteger(y)||y<1||y>104||!B.duration)return;let O=D("lesson").filter(z=>!z.cancel);for(let z of D("exam"))if(!((I=L("group",z.g))!=null&&I.archived)&&z.date&&z.time&&!z.cancel){let ie=L("group",z.g);ie&&O.push({...z,teacher:ie.teacher||q().name,branch:ie.branch,room:ie.room,duration:z.duration||ie.duration,travel:ie.travel})}let N=[];for(let[z,ie]of s){let je=(z-Qt(j)+7)%7,oe=Array.from({length:y},(fe,qe)=>V(j,je+qe*7)),Je=[];for(let fe of O){let qe=(Date.parse(fe.date)-Date.parse(oe[0]))/864e5,nt=fe.branch===B.branch?0:Math.max(fe.travel||0,B.travel),ft=(e==null?void 0:e.id)===fe.g||K(B.teacher)===K(fe.teacher||q().name),At=B.room&&B.room===fe.room&&B.branch===fe.branch;if(!ft&&!e&&!At)continue;let vt=qe*1440+at(fe.time);for(let ut=Math.max(0,Math.floor((vt-B.duration-nt)/10080));ut<y&&ut*10080<vt+fe.duration+nt;ut++){let Ut=vt-ut*10080;if(Ut>=1440+B.duration+nt)continue;let Ie=e&&!ft&&f.members(e.id,oe[ut]).some(qt=>f.members(fe.g,fe.date).some(Ct=>Ct.s===qt.s));(ft||At||Ie)&&Je.push({from:Ut-B.duration-nt,to:Ut+fe.duration+nt,x:fe})}}let me=fe=>{var nt;let qe=at(fe);return(nt=Je.find(ft=>qe>ft.from&&qe<ft.to))==null?void 0:nt.x};N.push({i:z,time:ie,dates:oe,blocked:me})}return{meta:B,calendar:N}}function m(){let j=h(),y=0,B="",O=!!j;o.querySelector("[data-weeks]").hidden=d();for(let[N,A]of s){let ne=o.querySelector('[data-row="'+N+'"]'),I=j==null?void 0:j.calendar.find(oe=>oe.i===N),z=A&&(I==null?void 0:I.blocked(A)),ie=ne.querySelector("small"),je=ne.querySelector("input");je.value!==A&&(je.value=A),ie.classList.toggle("busyTime",!!z),ie.textContent=I?z?"محجوز • "+W(z.date)+" • "+he(z.time):A?he(A)+" • أول حصة "+W(I.dates[0])+" "+We(I.dates[0]):"حدّد وقت الحصة":"راجع البداية والمدة والأسابيع",(!A||z)&&(O=!1),I&&(y+=I.dates.length,B=[B,I.dates[I.dates.length-1]].sort()[1]),ne.querySelector(".slots").hidden=!!A&&!z&&c!==N,ne.querySelector("[data-times]").hidden=!A||!!z;for(let oe of ne.querySelectorAll("[data-slot]"))oe.disabled=!I||!!I.blocked(oe.dataset.slot),oe.setAttribute("aria-pressed",String(oe.dataset.slot===A))}o.querySelector(".weekTotal").textContent=O&&y?y+" حصة • حتى "+We(B)+(d()?" • والجدول بيكمّل لوحده كل أسبوع":""):""}function w(j,y){s.set(j,y);for(let[B,O]of s)O||s.set(B,y);c=null,m()}function S(){o.querySelector(".weekConfig").hidden=!s.size,o.querySelector(".weekRows").innerHTML=a.filter(j=>s.has(j)).map(j=>'<div class="weekRow" data-row="'+j+'"><label>'+i[j]+'<input type="time" dir="ltr" value="'+s.get(j)+'"></label><small></small><button type="button" class="link" data-times>غيّر من الأوقات الفاضية</button><div class="slots">'+Array.from({length:48},(y,B)=>{let O=(B+16)%48,N=String(Math.floor(O/2)).padStart(2,"0")+(O%2?":30":":00");return'<button type="button" data-slot="'+N+'">'+he(N)+"</button>"}).join("")+"</div></div>").join(""),m()}function g(){o=R.querySelector(".weekly"),l=o.closest("form"),o.onclick=j=>{let y=j.target.closest("button");if(y)if(y.hasAttribute("data-weekday")){let B=+y.dataset.weekday;s.has(B)?s.delete(B):s.set(B,[...s.values()].find(Boolean)||""),y.setAttribute("aria-pressed",String(s.has(B))),S()}else if(y.hasAttribute("data-times")){let B=+y.closest("[data-row]").dataset.row;c=c===B?null:B,m()}else y.dataset.slot&&w(+y.closest("[data-row]").dataset.row,y.dataset.slot)},o.onchange=j=>{let y=j.target.closest("[data-row]");y&&j.target.value&&w(+y.dataset.row,j.target.value)},l.addEventListener("input",j=>{let y=j.target.closest("[data-row]");y&&s.set(+y.dataset.row,j.target.value),(y||["teacher","duration","first","weeks","repeat","travel","branch","room"].includes(j.target.name))&&m()}),s.size&&S()}function v(j){if(!s.size)return[];f.require("teach",e==null?void 0:e.id);let y=h(),B=d();p(y,"راجع تاريخ البداية والمدة وعدد الأسابيع من ١ إلى ١٠٤");let O=[];for(let{i:N,time:A,dates:ne,blocked:I}of y.calendar){p(A,"اختر توقيت "+i[N]);let z=I(A);p(!z,"الموعد محجوز • "+i[N]+" "+((z==null?void 0:z.date)||""));let ie=P();for(let je of ne)O.push(f.schedule({...y.meta,t:"lesson",id:P(),g:j.id,date:je,time:A,series:ie,repeat:B,slot:{date:je,time:A},tz:q().tz,terms:{...j}},O))}return O}return{fields:r,attach:g,build:v}}function ea(e){let t=D("lesson","g",e.id).filter(s=>s.series&&!s.cancel),n=t.reduce((s,r)=>r.date>s?r.date:s,""),a=ns().includes(e),i=hi(e,a?Qa(e.id):[],a&&n>=x()?V(n,1):x());T(a?"كمّل المواعيد الأسبوعية":"إضافة مواعيد أسبوعية",i.fields,()=>{let s=i.build(e);p(s.length,"اختر يومًا واحدًا على الأقل"),f.commit("teach",s,"إضافة مواعيد أسبوعية"),pe("اتحط في الجدول "+s.length+" حصة")},"إضافة للجدول","<small>"+k(e.name)+" • "+e.duration+" دقيقة • المواعيد الحالية ستظل كما هي.</small>"),i.attach()}var Re="",ct="",dn={first:"الترم الأول",second:"الترم الثاني",both:"العام كامل"},Ka=()=>String(+x().slice(0,4)-(+x().slice(5,7)<8?1:0)),Ja=e=>e?e+"/"+(+e+1):"غير مصنّفة",pi=e=>e.academicYear?Ja(e.academicYear)+" • "+dn[e.semester||"both"]:"غير مصنّفة",Ke=e=>{var n;if(!e.academicYear)return e.name;let t=Cn("periods",()=>{let a=new Map;for(let i of D("group"))i.archived||a.set(i.name,(a.get(i.name)||new Set).add((i.academicYear||"")+(i.semester||"")));return a});return e.name+(e.archived||((n=t.get(e.name))==null?void 0:n.size)>1?" • "+pi(e):"")};function Xa(){let e=+Ka();return[...new Set([...G().map(t=>t.academicYear),...q().schoolYears||[],Re,...[-2,-1,0,1,2].map(t=>String(e+t))])].filter(t=>/^\d{4}$/.test(t)).sort().reverse().map(t=>[t,Ja(t)])}function mi(e={},t=!1){let n=e.id?e.academicYear||"":Re&&Re!=="none"?Re:Ka();return[["academicYear","السنة الدراسية",[...t?[]:[["","غير مصنّفة"]],...Xa()],n,t],["semester","الفصل الدراسي",[["both",dn.both],["first",dn.first],["second",dn.second]],e.semester||!e.id&&ct||"both",!0]]}function ta(e){return(!Re||(e.academicYear||"none")===Re)&&(!ct||e.semester===ct||e.semester==="both")}function kr(){let e=()=>T("سنة دراسية جديدة",[["startYear","سنة البداية مثل 2026","int",+Ka()+1,!0]],t=>{p(t.startYear>=1900&&t.startYear<=2199,"أدخل سنة البداية من ١٩٠٠ إلى ٢١٩٩");let n=String(t.startYear);(q().schoolYears||[]).includes(n)||f.commit("owner",[{...q(),schoolYears:[...q().schoolYears||[],n]}],"إضافة سنة دراسية"),Re=n,ct=""},"فتح السنة");return'<div class="period"><div class="row"><select id="schoolYear" aria-label="السنة الدراسية">'+Sn([["","كل السنوات"],...Xa(),["none","غير مصنّفة"]],Re)+"</select>"+($()?C("سنة جديدة",e,"plus","link"):"")+"</div>"+(Re==="none"?"":Ft(["الكل","الترم الأول","الترم الثاني"],["","first","second"].indexOf(ct),t=>{ct=["","first","second"][t],ue()}))+"</div>"}var Zs=e=>(e+1)%7;function Qa(e){let t=D("lesson","g",e).filter(r=>r.series&&!r.cancel),n=x(),a=V(n,13),i=t.filter(r=>r.date>=n&&r.date<=a);!i.length&&t.length&&(a=t.reduce((r,o)=>o.date>r?o.date:r,""),i=t.filter(r=>r.date>V(a,-7)));let s=new Map;for(let r of i){let{date:o,time:l}=r.slot||r;s.set(Qt(o)+l,{i:Qt(o),time:l})}return[...s.values()].sort((r,o)=>Zs(r.i)-Zs(o.i)||r.time.localeCompare(o.time))}function na(e){let t=Qa(e),n=jn();return t.length?new Set(t.map(a=>a.time)).size===1?t.map(a=>n[a.i]).join(Z(" و"," & "))+" "+he(t[0].time):t.map(a=>n[a.i]+" "+he(a.time)).join("، "):""}var Ws=["ابتدا","عداد","ثانو","جامع"],vr=[/اول/,/ثان|تان/,/ثالث|تالت/,/رابع/,/خامس/,/سادس/];function _s(e){if(e==="بدون صف")return 999;let t=K(e).replace(/[أإآ]/g,"ا"),n=Ws.findIndex(s=>t.includes(s)),a=n<0?t:t.split(Ws[n])[0],i=vr.findIndex(s=>s.test(a));return(n<0?50:n*10)+(i<0?9:i)}var Cr=()=>q().currency==="EGP"?"ج.م":q().currency;function Ks(e,t){f.require("owner"),T(t?"نسخ مجموعات فارغة":"تصنيف المجموعات",mi({},!0),n=>{let a=e.map(r=>({...r,...n,id:t?P():r.id})),i=new Set(e.map(r=>r.id)),s=G().filter(r=>t||!i.has(r.id));for(let r of a)p(![...s,...a].some(o=>o.id!==r.id&&K(o.name)===K(r.name)&&o.academicYear===r.academicYear&&o.semester===r.semester&&Fe(o)===Fe(r)&&o.subject===r.subject&&o.branch===r.branch),"توجد مجموعة مطابقة في نفس السنة والترم");f.commit("owner",a,t?"نسخ إعدادات المجموعات":"تصنيف المجموعات"),Re=n.academicYear,ct=n.semester==="both"?"":n.semester,Ht(1)},t?"إنشاء نسخ فارغة":"نقل مع السجلات","<p>"+e.length+" مجموعة • "+(t?"هننسخ الاسم والتسعير والإعدادات فقط، بدون طلاب أو حصص أو مدفوعات.":"ستتغير السنة والترم مع الاحتفاظ بالطلاب وكل السجلات.")+"</p>")}function Qe(e={}){var s;let t=!e.id&&b("teach")?hi():null,n=["شهري","بالحصة","باقة",...Sa.filter(r=>!["شهري","بالحصة","باقة"].includes(r))];T(e.id?"تعديل المجموعة":"مجموعة جديدة",[["name","اسم المجموعة","text",e.name,!0],["grade","المرحلة والصف","text",e.grade],["plan","التسعير",n,e.plan||"شهري"],["planHint",'<small id="planHint"></small>',"html"],["price","السعر","cash",e.price?Xe(e.price):"",!e.id],["count","عدد حصص الباقة","int",e.count||8,!0],["duration","مدة الحصة بالدقائق","int",e.duration||60,!0],...(t==null?void 0:t.fields)||[],["more","إعدادات إضافية","more"],["subject","المادة","text",(s=e.subject)!=null?s:q().specialty],...mi(e),["capacity","السعة • ١ للدرس الفردي","int",e.capacity||30,!0],["branch","الفرع","text",e.branch||f.user.branch||"الرئيسي"],["room","القاعة","text",e.room],["teacher","المدرس","text",e.teacher||q().name],["travel","مدة الانتقال بالدقائق","int",e.travel||0],["retainOnCancel","عند إلغاء حصة بدأت، أبقِ ما خُصم بالفعل بدل إعادته للطالب • باستثناء التعويض","check",e.retainOnCancel],["prorate","حساب نسبي لأول شهر","check",e.prorate],...Ze.slice(1).map((r,o)=>["b"+o,"احتساب • "+r,"check",(e.bill||[1,2]).includes(o+1)])],r=>{p(r.capacity&&r.duration&&r.count,"راجع السعة والمدة والعدد");let o=e.id||P();p(r.capacity>=f.members(o).length,"السعة أقل من المسجلين");let l={...e,...r,t:"group",id:o,bill:[1,2,3,4].filter(u=>r["b"+(u-1)])};l.academicYear?p(!G().some(u=>u.id!==o&&u.academicYear===l.academicYear&&u.semester===l.semester&&K(u.name)===K(l.name)&&Fe(u)===Fe(l)&&u.subject===l.subject&&u.branch===l.branch),"توجد مجموعة مطابقة في نفس السنة والترم"):(p(l.semester==="both","اختر سنة دراسية لتحديد الترم"),l.semester="");let c=(t==null?void 0:t.build(l))||[];f.commit("roster",[l,...c],"حفظ مجموعة"),ta(l)||(Re=l.academicYear||"none",ct=l.semester==="both"?"":l.semester),e.id||M(sn,o)}),t==null||t.attach();let a=r=>R.querySelector("[name="+r+"]"),i=()=>{let r=a("plan").value,o={شهري:["الشهر","month"],باقة:["الباقة كلها","package"],بالحصة:["الحصة","lesson"],بالساعة:["الساعة","hour"]}[r]||["الاشتراك","plan"];a("count").closest("label").hidden=r!=="باقة",a("price").closest("label").firstChild.data=Z("سعر ","Price per ")+Z(o[0],o[1])+" • "+Cr(),le("#planHint").textContent={شهري:"مبلغ ثابت كل شهر مهما كان عدد الحصص.",بالحصة:"كل حضور بيتسجل على الطالب بتمن الحصة.",باقة:"الطالب بيدفع عدد حصص، وكل حضور بيخصم حصة لحد ما تخلص.",بالساعة:"التمن بيتحسب من مدة الحصة.",عائلي:"اشتراك واحد بيتقسم على الإخوة."}[r]||"اشتراك له بداية ونهاية بتحددهم للطالب."};a("plan").onchange=i,i()}var Ve=()=>{let e=new Set(G().map(t=>t.id));return D("lesson").filter(t=>e.has(t.g)&&!t.cancel&&(!Se()||ve(t.g,t.date).length)).sort((t,n)=>(t.date+t.time).localeCompare(n.date+n.time))},aa=(e,t)=>Ce(e,t===!0?W(e.date):F(e.g),[t===!0||e.date===x()?"":W(e.date),e.kind==="درس"?"":e.kind,e.topic,e.room&&"قاعة "+e.room,e.date===x()&&e.duration+" دقيقة"].filter(Boolean).join(" • "),()=>ki(e),es(e.time),e.closed?ke("انتهت"):e.started?'<span class="chip live">جارية</span>':""),es=e=>'<span class="when">'+k(he(e))+"</span>";function Mr(){var t,n;let e=x();for(let a of D("sub"))if(!((t=L("group",a.g))!=null&&t.archived)&&!((n=L("student",a.s))!=null&&n.trash)&&a.auto&&a.end<e&&!L("log","family-"+a.familyId)&&!L("log","renew-"+a.id)&&(!a.freeze||a.freeze<e))try{f.renew(a.id,!0)}catch(i){pe("راجع التجديد • "+i.message)}try{f.continueWeekly()}catch(a){pe("راجع الجدول • "+a.message)}}function xr(e){let t=e.date===x(),n=b("attend")&&!Se();return'<section class="hero"><div class="row">'+ke(e.started?"الحصة الجارية":"الحصة القادمة")+"<small>"+k(W(e.date))+"</small></div><h1>"+k(F(e.g))+'</h1><div class="row">'+tt("clock-3")+k([he(e.time),e.duration+" دقيقة",e.room&&"قاعة "+e.room,!Se()&&ve(e.g,e.date).length+" طالب"].filter(Boolean).join(" • "))+"</div>"+C(n&&e.started?"كمّل الحصة":n&&t?"ابدأ الحصة":"تفاصيل الحصة",()=>n&&t&&!e.started?ts(e):ki(e),n&&(t||e.started)?"circle-play":"calendar-days")+"</section>"}function ts(e){let t=()=>{f.commit("attend",[{...e,started:Date.now()}],"بدء حصة"),M(et,e.id)};if(e.date===x())return t();_("بدء حصة "+W(e.date),F(e.g)+" • "+he(e.time)+" — الحضور هيتسجل بتاريخ "+We(e.date)+".",t,"ابدأ الحصة")}function Sr(e){let t=W(e.date)+" "+Z("الساعة","at")+" "+he(e.time);Ue(F(e.g),[t,e.duration+" دقيقة",e.room&&"قاعة "+e.room,e.topic].filter(Boolean).join(" • "),[b("attend")&&["ابدأ الحصة",()=>ts(e),"circle-play","primary full"],b("teach")&&["تغيير الميعاد",()=>rn(e.g,e),"calendar-clock"],b("teach")&&["إلغاء الحصة",()=>ds(e),"calendar-off"],b("report")&&["رسالة لجروب الأهالي",()=>Gt(e.g,"تذكير بحصة "+F(e.g)+" "+Ge(e.date)+" الساعة "+he(e.time)+`.
`+q().name),"message-circle"],["صفحة المجموعة",()=>M(sn,e.g),"users"]])}function Gt(e,t,n=""){f.require("report",e),T("رسالة لجروب الأهالي",[["text","نص الرسالة","area",t,!0]],a=>Vt(a.text),"اختار الجروب وابعت",X(n||"هتفتح قايمة المشاركة علشان تختار الجروب بنفسك. مفيش رسالة بتتبعت لوحدها."))}function fi(){if(!b("attend")||Se())return[];let e=V(x(),-21);return Ve().filter(t=>t.date<x()&&!t.closed&&(t.started||t.date>=e))}function jr(){f.require("attend");let e=fi(),t=e.filter(n=>!n.started&&b("teach",n.g));return"<h2>حصص محتاجة تسجيل</h2>"+X("سجّل حضورها، أو عرّفنا إنها ماحصلتش، علشان الحساب والتقارير يفضلوا مظبوطين.")+e.map(n=>'<section class="groupcard">'+aa(n)+J(C(n.started?"كمّل الحصة":"سجّل الحضور",()=>n.started?M(et,n.id):ts(n),"circle-play","primary"),!n.started&&b("teach",n.g)?C("ماحصلتش",()=>ds(n),"calendar-off"):"",!n.started&&b("teach",n.g)?C("اتنقلت",()=>rn(n.g,n),"calendar-clock"):"")+"</section>").join("")+(t.length>1?C("كلها ماحصلتش",()=>_("إلغاء الحصص اللي فاتت",t.length+" حصة من غير حضور هتتلغي. مفيش أي خصم على الطلاب.",()=>$n(t,"لم تُعقد"),"إلغاء الحصص"),"calendar-off","soft full"):"")+(e.length?"":Q("كل الحصص اتسجلت"))}function $n(e,t){let n=new Set(e.map(a=>a.id));f.commit("teach",[...e.map(a=>({...a,cancel:!0,cancelReason:t})),...D("pass").filter(a=>n.has(a.booked)).map(a=>({...a,booked:""}))],"إلغاء حصص • "+t)}function ns(){if(!b("teach")||Se())return[];let e=V(x(),7),t=V(x(),-21);return G().filter(n=>{if(!b("teach",n.id)||!ve(n.id).length)return!1;let a=D("lesson","g",n.id).filter(s=>s.series&&!s.cancel);if(a.length<2||a.some(s=>s.repeat&&s.date>=x()))return!1;let i=a.reduce((s,r)=>r.date>s?r.date:s,"");return i<=e&&i>=t})}var gi=()=>b("teach")?D("lesson").filter(e=>e.clash&&e.cancel&&e.date>=x()&&b("teach",e.g)):[];function Lr(){return"<h2>مواعيد متعارضة</h2>"+X("مواعيد متكررة ماتحطتش في الجدول لأن فيه ميعاد تاني في نفس الوقت. غيّر وقتها أو سيبها ملغية.")+gi().map(e=>"<section><strong>"+k(F(e.g))+"</strong><small>"+k(W(e.date)+" • "+he(e.time)+" • "+e.cancelReason)+"</small>"+J(C("تغيير الميعاد",()=>rn(e.g,e),"calendar-clock","primary"),C("سيبها ملغية",()=>{f.commit("teach",[{...e,clash:!1}],"تأكيد إلغاء ميعاد"),ue()}))+"</section>").join("")}function Br(){var s;if(Se())return"";let e=[],t=(r,o,l,c,u)=>{r&&e.push(Y(l,c,u,o,fr(r),"gold"))},n=fi();if(t(n.length,"calendar-clock","حصص محتاجة تسجيل","فاتت ومتقفلتش أو متسجلش حضورها",()=>M(jr)),b("finance")){let r=Bn();t(r.length,"hand-coins","عليهم فلوس","الإجمالي "+E(U(r,"total")),()=>M(ra)),t(Bi().length,"refresh-cw","اشتراكات محتاجة تجديد","خلصت أو قربت تخلص",()=>M(bi))}let a=ns();t(a.length,"calendar-days","مواعيد هتخلص",a.map(r=>r.name).join("، "),()=>a.length===1?ea(a[0]):M(Dr));let i=gi();if(t(i.length,"triangle-alert","مواعيد متعارضة","ميعاد متكرر وقته محجوز",()=>M(Lr)),t(Wi().length,"list-checks","طلاب محتاجين متابعة","غياب أو تأخير أو واجبات",()=>M(Zi)),b("finance")){let r=cs();t(r.length,"receipt","مصروفات شهرية","لسه متسجلتش الشهر ده",()=>M(Di))}return $()&&ye==="main"&&D("student").length&&(q().backupAttempt?V(q().backupAttempt,q().remind||7)<=x():((s=D("log")[0])==null?void 0:s.at.slice(0,10))<V(x(),-1))&&e.push(Y("خد نسخة أمان",q().backupAttempt?"آخر نسخة "+W(q().backupAttempt):"لسه مفيش نسخة محفوظة برّه التطبيق",za,"database","","gold")),e.length?re("محتاج انتباهك")+ce(e):""}var Dr=()=>"<h2>مواعيد هتخلص</h2>"+X("آخر حصص متسجلة للمجموعات دي قربت. كمّل المواعيد علشان الجدول والتنبيهات يفضلوا شغالين.")+ce(ns().map(e=>Y(Ke(e),na(e.id),()=>ea(e),"calendar-plus")));function Ar(){if(!$()||ye!=="main"||q().guided)return"";let e=G()[0],t=[["ضيف أول مجموعة",!!D("group").length,()=>Qe()],["ضيف أسماء طلابك",!!D("student").length,()=>la(e==null?void 0:e.id)],["حدد مواعيد الحصص",D("lesson").length>0,()=>ea(e)],["خد حضور أول حصة",!!D("attendance").length,()=>fn(e==null?void 0:e.id)]],n=t.findIndex(a=>!a[1]);return n<0?"":'<section class="steps"><div class="bar"><h3>خطوات البداية</h3>'+C("إخفاء",()=>{f.commit("owner",[{...q(),guided:!0}],"إخفاء خطوات البداية"),ue()},"","link")+"</div>"+t.map(([a,i,s],r)=>i?'<div class="step done">'+tt("circle-check")+"<span>"+a+"</span></div>":r===n?C(a,s,"arrow-right","primary full"):'<div class="step"><i>'+(r+1)+"</i><span>"+a+"</span></div>").join("")+"</section>"}function qr(){$()&&Mr();let e=Ve(),t=e.filter(l=>l.date===x()),n=at(Kn()),a=t.find(l=>l.started&&!l.closed)||e.find(l=>!l.closed&&(l.date>x()||l.date===x()&&at(l.time)+l.duration>n)),i=Ha(x(),x(),""),s=[...t.map(l=>({time:l.time,html:aa(l)})),...i.map(l=>({time:l.time||"",html:or(l)}))].sort((l,c)=>l.time.localeCompare(c.time)),r=Ar(),o='<div class="hello"><h2>'+k(Z("أهلًا، ","Welcome, ")+($()?q().name:f.user.name))+"</h2><small>"+k(new Intl.DateTimeFormat(te()?"en-GB":"ar-EG",{timeZone:q().tz,weekday:"long",day:"numeric",month:"long"}).format(new Date))+"</small></div>"+r;if(a?o+=xr(a):r||(o+='<section class="hero"><small>جدولك</small><h1>لا توجد حصة قادمة</h1>'+(b("attend")?C(G().length?"ابدأ حصة":"أنشئ مجموعة",()=>G().length?fn():Qe(),"plus"):"")+"</section>"),Se()||(o+=Mn([b("attend")&&G().length&&["circle-play","حصة جديدة",()=>fn()],b("roster")&&["user-plus","طالب جديد",()=>bt()],b("pay")&&["wallet","تحصيل",()=>dt()],["calendar-days","الجدول",()=>M(wt)]])),o+=Br(),s.length&&!(s.length===1&&t[0]===a)&&(o+=re("جدول اليوم")+'<div class="menuList"><div class="todaySummary">'+[Z("الحصص","Lessons")+" "+t.length,i.length&&Z("الامتحانات","Exams")+" "+i.length,Z("حصص انتهت","Completed")+" "+t.filter(l=>l.closed).length].filter(Boolean).join(" • ")+"</div>"+s.map(l=>l.html).join("")+"</div>"),b("finance")){let l=Lt({from:x(),to:x()}),c=l.filter(d=>d.cash>0&&!d.internal),u=l.filter(d=>d.expense);o+=Ya(ot("تحصيل اليوم",E(U(c,"cash")),()=>M(be,c,"تحصيل اليوم")),ot("مصروفات اليوم",E(U(u,"expense")),()=>M(be,u,"مصروفات اليوم")))}return Se()&&(o+=ze().map(wi).join("")),ye==="demo"&&$()&&(o+=C("الخروج من التجربة",()=>It("main"),"arrow-right","soft full")),o}var Fe=e=>{var t;return((t=e.grade)==null?void 0:t.trim())||"بدون صف"};function mn(){return[...new Set([...$()?D("schoolgrade").map(e=>e.name):[],...G().map(Fe)])]}function Tr(){let e=G().filter(ta).sort(mt),t=new Map;for(let r of Ve())!r.closed&&r.date>=x()&&!t.has(r.g)&&t.set(r.g,r);let n=mn().filter(r=>!Re&&!ct||e.some(o=>Fe(o)===r)).sort((r,o)=>_s(r)-_s(o)||Hn.compare(r,o)),a=()=>T("صف جديد",[["name","اسم الصف مثل أولى إعدادي","text","",!0]],r=>{p(!mn().some(o=>K(o)===K(r.name)),"الصف موجود"),f.commit("owner",[{t:"schoolgrade",id:P(),name:r.name}],"صف جديد"),Qe({grade:r.name})},"حفظ وإضافة مجموعة"),i=r=>{let o=$()&&D("schoolgrade").find(l=>l.name===r);return"<div "+(o?jt(o):"")+">"+re(r,b("roster")?we("plus","مجموعة جديدة في "+r,()=>Qe({grade:r==="بدون صف"?"":r})):"")+"</div>"},s=r=>{let o=t.get(r.id),l=na(r.id);return'<section class="groupcard" '+jt(r)+">"+Y(Ke(r),[ve(r.id).length+" طالب",b("finance")?r.plan+" "+E(r.price):""].filter(Boolean).join(" • "),()=>M(sn,r.id),"users")+(l||o?'<small class="when2">'+tt("clock-3")+"<span>"+k(l||W(o.date)+" • "+he(o.time))+"</span></small>":"")+(b("attend")?J(C("حصة جديدة",()=>fn(r.id),"circle-play","primary"),b("finance")?C("دفع الشهر",()=>M(Jt,r.id),"wallet"):""):"")+"</section>"};return(G().length?kr():"")+(b("roster")?Ae("مجموعة جديدة",()=>Qe(),"plus"):"")+(e.length?"":Q("لا توجد مجموعات هنا بعد"))+n.map(r=>(n.length>1||r!=="بدون صف"?i(r):"")+e.filter(o=>Fe(o)===r).map(s).join("")).join("")+J(b("teach")&&e.length?C("لائحة الشرف",()=>M(_n),"trophy"):"",$()?C("صف جديد",a,"plus"):"")+(e.length&&$()?X("اضغط مطوّلًا على أي مجموعة علشان تنقلها أو تنسخها أو تحذفها."):"")}function sn(e){f.require("read",e);let t=L("group",e),n=ve(e);if(t.archived)return Q("المجموعة في السلة");let a=Ve().filter(o=>o.g===e&&o.date>=x()&&!o.closed),i=Ve().filter(o=>o.g===e&&o.date===x()&&o.closed),s=x().slice(0,7),r=o=>{let l=D("attendance","s",o.id).filter(c=>{var u;return c.g===e&&c.state&&c.date.slice(0,7)===s&&!((u=L("lesson",c.l))!=null&&u.cancel)});return'<div class="person">'+Ce(o,o.name,o.code+(l.length?" • حضر "+l.filter(c=>Le(c.state)).length+" من "+l.length+" الشهر ده":""),()=>M(De,o.id),"user-round")+sr(o,e)+"</div>"};return"<h2>"+k(Ke(t))+'</h2><div class="meta"><span>'+k([na(e),t.grade,t.subject,K(t.teacher)!==K(q().name)&&t.teacher,t.branch!=="الرئيسي"&&t.branch,t.room&&"قاعة "+t.room,b("finance")?t.plan+" "+E(t.price):"",t.academicYear&&pi(t)].filter(Boolean).join(" • "))+"</span>"+(b("roster",e)?C("تعديل",()=>Qe(t),"pencil","link"):"")+"</div>"+(b("attend")?Ae("ابدأ الحصة",()=>fn(e),"circle-play"):"")+Mn([b("finance")&&["wallet","دفع الشهر",()=>M(Jt,e)],b("roster")&&["user-plus","طالب جديد",()=>bt(e)],b("attend")&&!Se()&&["table-2","كشف الحضور",()=>M(ha,e)],b("teach")&&["calendar-days","مواعيد أسبوعية",()=>ea(t)],b("teach")&&["notebook-pen","واجب",()=>M(ua,e)],b("grade")&&["timer","امتحان",()=>M(Vi,e)],b("report")&&["message-circle","رسائل",()=>ks(e)],b("report")&&["file-text","تقارير",()=>M(Qi,e)]])+re("الحصص",(b("teach")?C("موعد",()=>rn(e),"plus","link"):"")+C("التقويم",()=>M(wt,x(),"شهر",e),"","link"))+(ce([...i,...a.slice(0,2)].map(o=>aa(o,!0)))||'<section class="hint">مفيش مواعيد جاية. حدد المواعيد الأسبوعية علشان الجدول والتنبيهات يشتغلوا.</section>')+re("الطلاب"+(n.length?" • "+n.length:""))+(n.length>6?Ot(n,r):Ot(n,r).replace('class="search"','class="search" hidden'))+(!n.length&&b("roster")?J(C("لصق قايمة أسماء",()=>la(e),"clipboard-paste"),C("استيراد من إكسل",()=>Ii(e),"upload")):"")}var wi=e=>Ce(e,e.name,e.code+" • "+(e.grade||"طالب"),()=>M(De,e.id),"user-round"),xe;function Ot(e,t=wi,n=!1,a=""){return xe={arr:e,fn:t,extra:n},'<label class="search">'+tt("search")+'<input id="q" type="search" aria-label="البحث" placeholder="الاسم أو الكود أو الهاتف"></label>'+a+'<div id="results"></div>'}function Er(e,t){var l;let n=le("#q");if(!n){xe=null;return}let{arr:a,fn:i,extra:s}=xe,r=t||(((l=Pe.slice(-1)[0])==null?void 0:l.page)===et?a.length:40);e&&(n.value=e),xe.showAll=()=>{r<a.length&&(r=a.length,o())};function o(){Kt(),xe.limit=r,le("#results").querySelectorAll("[data-a]").forEach(h=>nn.delete(+h.dataset.a));let u=f.search(n.value,a),d=s&&n.value?(Array.isArray(s)?s:G()).filter(h=>K(Ke(h)+" "+h.subject).includes(K(n.value))).map(h=>Ce(h,Ke(h),h.subject,()=>M(sn,h.id),"users")).join(""):"";le("#results").innerHTML=d+(u.slice(0,r).map(h=>i(h)).join("")||(d?"":Q("لا توجد نتائج")))+(u.length>r?C("عرض المزيد",()=>{r+=40,o()},"plus","soft full"):"")}n.oninput=o,n.onkeydown=c=>{if(c.key!=="Enter")return;let u=a.filter(h=>h.code===ae(n.value.trim())||h.token===n.value.trim()||h.token.split("-").join("").slice(0,20)===n.value.trim()),d=Pe.slice(-1)[0];if((d==null?void 0:d.page)===et&&u.length===1){let h=d.args[0],m=u[0];_("تأكيد الحضور",m.name+" • "+m.code,()=>St(h,m.id,1))}else(d==null?void 0:d.page)===et&&u.length===0&&_("راجع الكود","لا يوجد كود مطابق هنا. راجع المجموعة أو احجز تعويضًا من ملف الطالب.",()=>M(Zn),"بحث بالطلاب")},o()}var en={year:"",term:"",group:""};function yi(e,t){return G().filter(n=>(!e||(n.academicYear||"none")===e)&&(!t||n.semester===t||n.semester==="both"))}function Pr(){let{year:e,term:t,group:n}=en;T("تصفية الطلاب",[["year","السنة الدراسية",[["","كل السنوات"],...Xa(),["none","غير مصنّفة"]],e],["term","الفصل الدراسي",[["","الترمان"],["first","الترم الأول"],["second","الترم الثاني"]],t],["group","المجموعة",[["","كل المجموعات"],...se(G())],n]],o=>{en=o},"عرض الطلاب");let a=R.querySelector("[name=year]"),i=R.querySelector("[name=term]"),s=R.querySelector("[name=group]");function r(){a.value==="none"&&(i.value=""),i.disabled=a.value==="none";let o=yi(a.value,i.value);s.innerHTML=Sn([["","كل المجموعات"],...o.map(l=>[l.id,[Fe(l),Ke(l)].join(" • ")])],s.value)}a.onchange=i.onchange=r,r()}function Zn(){var d,h;let e=((d=Pe[Pe.length-1])==null?void 0:d.page)===Zn,{year:t,term:n,group:a}=e?{}:en,i=!!(t||n||a),s=yi(t,n).filter(m=>!a||m.id===a),r=new Map;for(let m of s)for(let w of D("member","g",m.id))!b("read",m.id,w.s)||w.start===w.end||(r.has(w.s)||r.set(w.s,new Set),r.get(w.s).add(Ke(m)));let o=ze().filter(m=>!i||r.has(m.id)),l=m=>Ce(m,m.name,[m.code,...r.get(m.id)||[]].join(" • "),()=>M(De,m.id),"user-round");if(e)return"<h2>بحث</h2>"+Ot(o,l,!0);let c=a?F(a):[t==="none"?"غير مصنّفة":t?Ja(t):"",dn[n]].filter(Boolean).join(" • "),u=a||(i?(h=s[0])==null?void 0:h.id:void 0);return Ot(o,l,i?s:!0,(b("roster")?Mn([["user-plus","إضافة طالب",()=>bt(u)],["clipboard-paste","لصق أسماء",()=>la(u)],["upload","استيراد",()=>Ii(u)],b("export")&&["download","تصدير",()=>vo(f.search(le("#q").value,o))]]):"")+re("الطلاب • "+o.length,C("تصفية الطلاب",Pr,"users","link"))+(i?'<div class="undoBar"><span>'+k(c)+"</span>"+C("مسح التصفية",()=>{en={},ue()},"x","link")+"</div>":""))}function bt(e,t,n=!1){var i,s,r;if(!t&&!G().length)return Qe();let a=t||{};T(t?"بيانات الطالب":"طالب جديد",[["name","اسم الطالب","text",a.name,!0],!t&&["g","المجموعة",se(G()),e||((i=G().find(ta))==null?void 0:i.id),!0],["phone","هاتف ولي الأمر","tel",a.phone],["studentPhone","هاتف الطالب","tel",a.studentPhone],!t&&["again","احفظ وضيف طالب تاني بعده","check",n],["more",t?"بيانات أكتر":"صورة وبيانات إضافية","more"],["photo","صورة الطالب من الملفات • اختياري","file"],a.photo&&["clearPortrait","إزالة الصورة من الملف والكارنيه","check"],t&&["grade","الصف","text",a.grade],["school","المدرسة","text",a.school],["address","العنوان","text",a.address],["family","رمز الأسرة • نفس الرمز للإخوة","text",a.family],["note","ملاحظات داخلية","area",a.note],["mainReports","ولي الأمر يستلم النتايج والتقارير","check",(s=a.mainReports)!=null?s:!0],["mainFinance","ولي الأمر يستلم الحساب والإيصالات","check",(r=a.mainFinance)!=null?r:!0]],async o=>{o.photo?o.photo=await ga(o.photo):o.photo=o.clearPortrait?null:a.photo,delete o.clearPortrait;let{again:l,g:c,...u}=o;if(t)return f.commit("roster",[{...t,...u}],"تعديل طالب")&&void 0;let d=f.student(u.name,c,{...u,grade:L("group",c).grade});return l?(ue(),bt(c,null,!0),pe("اتضاف "+u.name.trim()),!1):M(De,d)},t?"حفظ":"إضافة")}function De(e,t=0){let n=L("student",e),a=Ee("member",e).filter(d=>{var h;return d.start!==d.end&&!((h=L("group",d.g))!=null&&h.archived)}),i=a.filter(d=>Ye(d,x())),s=b("finance"),r=!Se(),o=r&&b("roster"),l=["نظرة عامة","الحضور","الواجبات","الامتحانات","الأداء"];s&&l.push("الحساب"),r&&(Ee("order",e).length&&l.push("المذكرات"),Ee("pass",e).length&&l.push("التعويضات"),l.push("الملاحظات"),$()&&l.push("التغييرات"));let c=l[t],u="";return t||(u=Ir(n,a,i)),c==="الحضور"&&(u=Or(e)),c==="الحساب"&&(u=zr(n,i)),c==="الملاحظات"&&(u=Ae("ملاحظة",()=>us(e),"pencil")+(n.note?"<section><small>ملاحظات داخلية</small>"+k(n.note)+"</section>":"")+Ee("note",e).slice().reverse().map(d=>"<section><small>"+k(W(d.date))+"</small>"+k(d.text)+(d.file?'<audio controls style="max-width:100%" src="data:'+k(d.file.type)+";base64,"+k(d.file.data)+'"></audio>':"")+"</section>").join("")),c==="التغييرات"&&(u=de(["الحدث","التاريخ"],D("log").filter(d=>d.refs.some(h=>h.includes(e))).reverse().map(d=>[d.label,d.at.slice(0,10)]))),c==="التعويضات"&&(u=mo(e)),c==="المذكرات"&&(u=de(["الصنف","الحالة"],Ee("order",e).map(d=>[L("product",d.product).name,d.status]))),["الواجبات","الامتحانات","الأداء"].includes(c)&&(u=$i(e,c)),c==="الأداء"&&(u+=Zo(e)),"<h2>"+k(n.name)+'</h2><section class="pupil"><div class="row">'+(n.photo?'<img alt="صورة الطالب" class="portrait" src="'+k(n.photo)+'">':'<span class="ic">'+tt("user-round")+"</span>")+'<div class="grow"><strong>'+k([n.grade,n.school].filter(Boolean).join(" • ")||n.name)+"</strong><small>"+k("كود "+n.code)+"</small></div>"+(o?C("تعديل",()=>bt(null,n),"pencil","link"):"")+"</div></section>"+Ft(l,t,d=>ge(De,e,d))+u}function Ir(e,t,n){let a=e.id,i=b("finance"),s=!Se(),r=s&&b("roster"),o=x().slice(0,7),l=Ee("attendance",a).filter(g=>{var v;return g.state&&g.date.slice(0,7)===o&&!((v=L("lesson",g.l))!=null&&v.cancel)}),c=i?Me(a):0,u=i?f.balance(a):null,d=s&&b("roster")?gn(e):[],h=i?Ee("sub",a).slice().sort((g,v)=>v.start.localeCompare(g.start)):[],m=h.filter(g=>g.end>=x()&&!g.transferredTo),w=h.filter(g=>!m.includes(g)),S=r?[e.phone&&!(e.parents||[]).some(g=>g.phone===e.phone)&&["ولي الأمر",e.phone,()=>bt(null,e)],...(e.parents||[]).map((g,v)=>[g.name+(g.relation?" • "+g.relation:""),g.phone,()=>ei(e,v)]),e.studentPhone&&["الطالب",e.studentPhone,()=>bt(null,e)]].filter(Boolean):[];return(s?Mn([ws(e)&&["phone","اتصال",()=>ys(e)],b("report")&&["message-circle","رسالة",()=>No(e)],b("pay")&&["wallet","تحصيل",()=>{var g;return dt(a,(g=n[0])==null?void 0:g.g)}],b("report")&&["file-text","تقرير",()=>Xi(a)]]):"")+(i?'<section class="owed"><div class="row"><span class="grow">'+(c?"المستحق عليه":"مفيش عليه فلوس")+"</span>"+(c?"<b>"+k(E(c))+"</b>":"")+"</div>"+(c?"<small>"+k(ia(f.owed(a)).join(" • "))+"</small>":"")+(u.debt<0?"<small>له رصيد زيادة "+k(E(-u.debt))+"</small>":"")+(u.wallet>0?"<small>في المحفظة "+k(E(u.wallet))+"</small>":"")+"</section>":"")+(l.length?'<section><div class="row"><span class="grow">حضور الشهر ده</span><b>'+k(l.filter(g=>Le(g.state)).length+" من "+l.length)+"</b></div>"+bn(100*l.filter(g=>Le(g.state)).length/l.length)+"</section>":"")+re("المجموعات")+(ce(t.slice().sort((g,v)=>v.start.localeCompare(g.start)).map(g=>Y(F(g.g),g.end?(g.end>x()?"لحد ":"انتهت ")+W(g.end):g.start>x()?"هيبدأ "+W(g.start):na(g.g)||"من "+W(g.start),()=>M(sn,g.g),"users")))||Q("مش في أي مجموعة"))+(m.length?re("الاشتراك")+ce(m.map(Js)):"")+(S.length||r?re("التواصل",r?C("ولي أمر",()=>ei(e),"plus","link"):"")+S.map(([g,v,j])=>'<div class="person">'+Y(g,v,j,"user-round")+we("phone","اتصال "+g,()=>Fa(v))+we("message-circle","واتساب "+g,()=>gs(v,"السلام عليكم، بخصوص "+e.name+`
`+q().name))+"</div>").join("")+(S.length?"":Q("ضيف رقم ولي الأمر علشان تقدر تتواصل معاه")):"")+(d.length?re("إخوة أو نفس الرقم")+ce(d.map(g=>Y(g.name,[g.code,g.grade].filter(Boolean).join(" • "),()=>M(De,g.id),"users",r&&!(e.family&&g.family===e.family)?ke("مش مربوطين"):"")))+(r&&d.some(g=>!(e.family&&g.family===e.family))?C("اربطهم كأسرة واحدة",()=>Nr(e,d),"users","soft full"):""):"")+(s?re("إجراءات تانية")+Xn([i&&["calendar-plus","اشتراك",()=>as(a,n)],i&&["banknote","السعر والخصم",()=>co(e)],i&&["receipt","رسوم",()=>hs(a)],b("finance")&&q().stock!==!1&&["package","مذكرة",()=>ps(a)],r&&["refresh-cw","نقل أو إيقاف",()=>lo(e,n)],r&&["id-card","كارنيه",()=>er([e])],b("attend")&&["pencil","ملاحظة",()=>us(a)],$()&&["database","أرشفة",()=>Vo(e)]]):"")+(w.length?'<details class="more"><summary>اشتراكات سابقة • '+w.length+"</summary>"+ce(w.map(Js))+"</details>":"")}function Or(e){let t=Ee("attendance",e).filter(a=>{var i;return a.state&&!((i=L("lesson",a.l))!=null&&i.cancel)}).sort((a,i)=>i.date.localeCompare(a.date));if(!t.length)return Q("لسه مفيش حضور متسجل");let n=a=>t.filter(i=>i.state===a).length;return'<div class="counts">'+[1,2,3,4].filter(a=>n(a)||a===1||a===3).map(a=>'<div class="st'+a+'"><b>'+n(a)+"</b><small>"+Ze[a]+"</small></div>").join("")+"</div>"+de(["التاريخ","الحصة","الحالة"],t.map(a=>{var i;return[Ge(a.date),[F(a.g),(i=L("lesson",a.l))==null?void 0:i.topic].filter(Boolean).join(" • "),Ze[a.state]+(a.state===2&&a.late?" • "+a.late+" دقيقة":"")+(a.free?" • من غير خصم":"")]}))}function zr(e,t){let n=Me(e.id),a=f.owed(e.id);return'<section class="owed"><div class="row"><span class="grow">'+(n?"المستحق عليه":"مفيش عليه فلوس")+"</span>"+(n?"<b>"+k(E(n))+"</b>":"")+"</div>"+a.map(i=>'<div class="row"><small class="grow">'+k(ji(i))+"</small><small>"+k(E(i.left))+"</small></div>").join("")+"</section>"+J(b("pay")?C("تحصيل",()=>{var i;return dt(e.id,(i=t[0])==null?void 0:i.g)},"wallet","primary"):"",n&&b("report")?C("تذكير",()=>os(e),"message-circle"):"",C("رسوم",()=>hs(e.id),"receipt"))+be(Ee("entry",e.id),"كشف الطالب").replace("<h2>","<h3>").replace("</h2>","</h3>")}function Nr(e,t){T("ربط الإخوة",t.map((n,a)=>["s"+a,n.name+" • "+n.code,"check",!0]),n=>{var s;let a=t.filter((r,o)=>n["s"+o]);p(a.length,"اختر أخ واحد على الأقل");let i=e.family||((s=a.find(r=>r.family))==null?void 0:s.family)||"F"+e.code;f.commit("roster",[e,...a].map(r=>({...r,family:i})),"ربط إخوة"),pe("اتربطوا كأسرة واحدة")},"ربط",X("الربط بيسهّل دفع الإخوة مع بعض والاشتراك العائلي، وكل طالب بيفضل له ملفه وحسابه."))}function as(e,t,n,a=x()){p(t.length,"ضيف الطالب لمجموعة الأول");let i=r=>{let o=L("group",r),l=Qa(r).length;return o.plan==="باقة"&&l?Math.ceil(o.count/l)*7+13:30};T("اشتراك جديد",[["g","المجموعة",t.map(r=>[r.g,F(r.g)]),null,!0],["price",'<p id="subPrice" class="hint"></p>',"html"],["start","البداية","date",a,!0],["end","النهاية","date",V(a,i(t[0].g)),!0],["more","سماح وترحيل وتجديد تلقائي","more"],["due","الاستحقاق","date",a],["grace","السماح بالأيام","int",0],["carry","ترحيل حصص الباقة عند التجديد","check"],$()&&["auto","تجديد تلقائي عند فتح المالك للدفتر بعد انتهاء الدورة","check"]],r=>{let o=L("group",r.g);if(p(!["بالحصة","بالساعة","درس خاص","مراجعة"].includes(o.plan),"اختر خطة اشتراك في إعدادات المجموعة"),o.plan==="شهري"&&(r.end=it(r.start)),o.plan==="عائلي"){let l=L("student",e),c=ve(r.g,r.start).filter(u=>u.id!==e&&l.family&&u.family===l.family);return p(c.length,"حدّد نفس رمز الأسرة في بيانات الإخوة المسجلين بالمجموعة أولًا"),T("الأبناء المشمولون",c.map((u,d)=>["s"+d,u.name+" • "+u.code,"check",!0]),u=>{let d=[l,...c.filter((w,S)=>u["s"+S])];p(d.length>1,"اختر ابنًا آخر على الأقل");let h=st(o,l,r.start),m=qn(h,d.length);r.siblings=d.slice(1).map(w=>w.id),T("اشتراك الأسرة",[],()=>(f.subscribe(e,r.g,r.start,r.end,r),n==null?void 0:n()),"اعتماد الاشتراك","<p>الإجمالي بعد شروط الطالب الأول • "+E(h)+"</p>"+de(["الاسم","النصيب"],d.map((w,S)=>[w.name,E(m[S])])))},"مراجعة")}_("اعتماد الاشتراك",ee(e)+" • "+o.plan+(o.plan==="باقة"?" • "+o.count+" حصة":"")+" • "+E(st(o,L("student",e),r.start))+" • "+r.start+" — "+r.end,()=>(f.subscribe(e,r.g,r.start,r.end,r),n==null?void 0:n()))},"مراجعة");let s=()=>{let r=L("group",Be("g").value);le("#subPrice").textContent=r.plan+(r.plan==="باقة"?" • "+r.count+" حصة":"")+" • "+E(st(r,L("student",e),Be("start").value||x()))};Be("g").onchange=()=>{Be("end").value=V(Be("start").value||x(),i(Be("g").value)),s()},s()}function Js(e){let t=L("log","renew-"+e.id)||L("log","family-"+e.familyId);return Y(e.plan.plan+(e.plan.plan==="شهري"?" "+lt(e.start.slice(0,7)):""),[F(e.g),e.transferredTo?"تم نقل الحصص "+W(e.transferredOn):"من "+We(e.start)+" حتى "+We(e.end),e.freeze>=x()&&"مجمّد"].filter(Boolean).join(" • "),()=>Ue(ee(e.s)+" • "+e.plan.plan,"من "+W(e.start)+" حتى "+W(e.end),[!e.transferredTo&&!t&&["تجديد",()=>ls(e),"refresh-cw","primary full"],["تجميد أو تفعيل",()=>eo(e),"clock-3"],$()&&e.auto&&["إلغاء التجديد التلقائي",()=>{f.commit("owner",[{...e,auto:!1}],"تعطيل تجديد"),ue()},"x"]]),"calendar-clock",ke(e.plan.plan==="باقة"?"باقي "+f.remaining(e)+" حصة":t?"اتجدد":E(e.share)))}function bi(){f.require("finance");let e=Bi(),t=e.filter(n=>n.sub&&!n.sub.familyId&&["used","over"].includes(n.state));return"<h2>اشتراكات محتاجة تجديد</h2>"+(t.length>1?Ae("جدّد لـ "+t.length+" مرة واحدة",()=>Qr(t),"refresh-cw"):"")+(ce(e.map(n=>Ce(n.student,n.student.name,F(n.g)+(n.sub?" • حتى "+W(n.sub.end):""),()=>n.sub?ls(n.sub):as(n.student.id,[{g:n.g}]),n.sub?"refresh-cw":"plus",ke(Li[n.state]+(n.state==="few"?" "+n.left:"")),["used","over","none"].includes(n.state)?"gold":"")))||Q("كل الاشتراكات شغالة"))+X("اضغط على الطالب علشان تجدد له وتحصّل في نفس الوقت.")}function fn(e){let t=i=>{f.commit("attend",[{...i,started:Date.now()}],"بدء حصة"),M(et,i.id)},n=i=>{let s=Ve().find(l=>l.g===i&&l.started&&!l.closed);if(s)return M(et,s.id);let r=Ve().find(l=>l.g===i&&l.date===x()&&!l.closed);if(r)return t(r);let o=f.lesson(i,x(),Kn());try{f.schedule(o)}catch(l){return _("فيه ميعاد قريب",l.message+" — تقدر تبدأ الحصة برضه لو الميعادين مش هيتعارضوا فعلًا.",()=>t(o),"ابدأ برضه")}t(o)},a=G();if(e)return n(e);if(a.length===1)return n(a[0].id);Ue("حصة جديدة","اختار المجموعة وابدأ الحضور على طول.",a.map(i=>[Ke(i),()=>n(i.id),"users"]))}function ki(e){if(Se()||!b("attend"))return Ue(F(e.g),[W(e.date),he(e.time),e.topic,e.branch,e.room&&"قاعة "+e.room].filter(Boolean).join(" • "),[]);if(e.started||e.closed)return M(et,e.id);Sr(e)}var gt,_e=(e,t)=>L("attendance",e+"_"+t);function zt(e){return[...new Set([...ve(e.g,e.date).map(n=>n.id),...D("attendance","l",e.id).map(n=>n.s),...D("pass").filter(n=>n.booked===e.id).map(n=>n.s)])].map(n=>L("student",n)).filter(Boolean).sort(mt)}function St(e,t,n,a=!1,i={}){var c;let s=(c=le("#q"))==null?void 0:c.value,r=scrollY,o=xe==null?void 0:xe.limit,l=(u={})=>{f.mark(e,[{s:t,state:n,out:a,makeup:sa(e,t),...i,...u}]),R.open&&R.close(),an(r,s,o)};try{l()}catch(u){if(!Ln(u.message))throw u;Fr(L("lesson",e),t,u.message,l)}}var sa=(e,t)=>{var n;return(n=D("pass","s",t).find(a=>a.booked===e))==null?void 0:n.id},Rr={[Te.none]:"محتاج اشتراك",[Te.used]:"خلصت الحصص",[Te.cycle]:"خلصت الحصص",[Te.frozen]:"الاشتراك متجمد",[Te.limit]:"راجع حسابه"},Ln=e=>Rr[e]||"";function ss(e,t){try{return f.marking(e.id,[{s:t,state:1,makeup:sa(e.id,t)}]),""}catch(n){return n.message}}function Fr(e,t,n,a){let i=b("finance",e.g),s=D("sub","s",t).filter(l=>l.g===e.g&&!l.transferredTo).sort((l,c)=>c.start.localeCompare(l.start))[0],r=[Te.none,Te.used,Te.cycle].includes(n),o=()=>{try{a()}catch(l){ue(),pe(l.message)}};Ue(ee(t),Ln(n),[i&&r&&s&&s.start<=e.date&&["جدّد وسجّل حضوره",()=>ls(s,o,e.date),"refresh-cw","primary full"],i&&r&&!s&&["اعمل اشتراك وسجّل حضوره",()=>as(t,[{g:e.g}],o,e.date),"plus","primary full"],i&&n===Te.frozen&&["فك التجميد وسجّله",()=>{f.commit("finance",[{...s,freeze:null}],"تفعيل الاشتراك"),o()},"clock-3","primary full"],n===Te.limit&&b("pay")&&["تحصيل",()=>dt(t,e.g,e.id,!0),"wallet","primary full"],["سجّله من غير خصم",()=>a({free:!0}),"user-check"],["ملف الطالب",()=>M(De,t),"user-round"]])}function Hr(e,t){let n=t.filter(s=>Ln(ss(e,s.id))),a=t.filter(s=>!n.includes(s)),i=()=>ge(et,e.id,0);if(!a.length)return i(),pe("الباقيين محتاجين تجديد. اضغط «حاضر» على كل واحد واختار.");_("حضور جماعي","تسجيل "+a.length+" طالبًا دون تعديل الحالات الأخرى"+(n.length?" • ومحتاج تجديد الأول: "+n.map(s=>s.name).join("، "):""),()=>vi(e,a,1,n.length?i:null),"تسجيل الحضور")}function vi(e,t,n,a){f.mark(e.id,t.map(i=>({s:i.id,state:n,makeup:sa(e.id,i.id)}))),gt={id:e.id,items:t.map(i=>_e(e.id,i.id))},a==null||a()}var Xs=e=>Math.max(0,Math.floor((Date.now()-e.started)/6e4))+" دقيقة",Ci=(e,t)=>Ve().find(n=>n.g===e&&n.id!==t&&!n.started&&n.date>x()),Ge=e=>jn()[Qt(e)]+" "+We(e),Pa=!0,Ia=()=>$()?q().scoring!==!1:Pa;function Gr(e,t,n){let a=!D("attendance","l",e.id).some(i=>i.state)&&!D("entry","l",e.id).length&&b("teach",e.g);Ue("أدوات الحصة","",[t.length>1&&["تحديد طلاب",()=>Vr(e,t),"list-checks"],b("teach",e.g)&&["الدرس والواجب",()=>M(ua,e.g,e.id),"notebook-pen"],b("pay",e.g)&&["تحصيل الحصة",()=>M(xi,e.id),"wallet"],["المقاعد",()=>M(qi,e.id),"layout-grid"],["اختيار عشوائي",()=>Zr(e,n),"star"],["طالب زائر",()=>Wr(e),"user-plus"],b("finance")&&["مصروف",()=>Ei(e),"banknote"],b("teach",e.g)&&[Ia()?"إخفاء أزرار التقييم":"إظهار أزرار التقييم",()=>{$()?f.commit("owner",[{...q(),scoring:!Ia()}],"أزرار التقييم"):Pa=!Pa,ue()},"pencil"],a&&["رجوع عن بدء الحصة",()=>{f.commit("teach",[e.series?{...e,started:null}:{...e,cancel:!0,cancelReason:"بدأت بالخطأ"}],"رجوع عن بدء حصة"),xn()},"rotate-ccw"],b("teach",e.g)&&["إلغاء الحصة",()=>ds(e),"calendar-off"]])}function Vr(e,t){T("تسجيل محدد",[["state","الحالة",Ze.slice(1).map((n,a)=>[a+1,n])],...t.map((n,a)=>["s"+a,n.name+" • "+n.code,"check"])],n=>{let a=t.filter((s,r)=>n["s"+r]);p(a.length,"اختر طالبًا لم يُسجّل بعد");let i=+n.state<3?a.filter(s=>Ln(ss(e,s.id))):[];p(!i.length,"محتاجين تجديد الأول: "+i.map(s=>s.name).join("، ")),vi(e,a,+n.state)},"تسجيل")}var Mi=e=>T("عنوان الدرس",[["topic","الدرس","text",e.topic]],t=>f.commit("teach",[{...L("lesson",e.id),...t}],"درس"));function Ur(e,t){let n=t.map(i=>{var s;return((s=_e(e.id,i.id))==null?void 0:s.state)||0}).filter(Boolean),a=Ci(e.g,e.id);return["حصة "+F(e.g)+" • "+Ge(e.date),e.topic&&"الدرس: "+e.topic,...D("hw","g",e.g).filter(i=>i.l===e.id).map(i=>"الواجب: "+i.name+" • التسليم "+Ge(i.due)),n.length&&"الحضور: "+n.filter(Le).length+" من "+n.length,a&&"الحصة الجاية: "+Ge(a.date)+" الساعة "+he(a.time),q().name].filter(Boolean).join(`
`)}function Yr(e,t){let n=D("attendance","s",e).filter(s=>{var r;return s.g===t.g&&s.state&&s.date<=t.date&&!((r=L("lesson",s.l))!=null&&r.cancel)}).sort((s,r)=>r.date.localeCompare(s.date)),a=n.findIndex(s=>s.state<3),i=a<0?n.length:a;return i>1?"غاب آخر "+i+" حصص":"أول غياب له من فترة"}function xi(e){let t=L("lesson",e);f.require("pay",t.g);let n=zt(t).filter(s=>{var r;return Le((r=_e(e,s.id))==null?void 0:r.state)}),a=n.filter(s=>Me(s.id)),i=D("entry","l",e).filter(s=>s.cash>0);return"<h2>تحصيل الحصة</h2>"+X([F(t.g),W(t.date),he(t.time)].join(" • "))+'<div class="grid"><section class="figure"><small>اتحصّل في الحصة</small><b>'+k(E(U(i,"cash")))+'</b></section><section class="figure"><small>باقي على الحاضرين</small><b>'+k(E(a.reduce((s,r)=>s+Me(r.id),0)))+"</b></section></div>"+(ce(a.map(s=>Ce(s,s.name,ia(f.owed(s.id)).join(" • "),()=>dt(s.id,t.g,e,!0),"user-round",'<b class="amount">'+k(E(Me(s.id)))+"</b>")))||Q(n.length?"كل الحاضرين مسددين":"سجّل الحضور الأول"))+C("تحصيل من طالب تاني",()=>dt("",t.g,e,!0),"wallet","soft full")}function et(e,t=-1){let n=L("lesson",e);f.require("attend",n.g);let a=zt(n),i=d=>{var h;return((h=_e(e,d.id))==null?void 0:h.state)||0},s=a.filter(d=>!i(d)),r=a.filter(d=>Le(i(d))),o=n.date===x()&&n.started&&!n.closed,l="<h2>"+k(F(n.g))+'</h2><div class="rosterHead"><div class="row"><small class="grow">'+k([W(n.date),he(n.time),n.topic,n.room&&"قاعة "+n.room,n.closed&&"انتهت"].filter(Boolean).join(" • "))+"</small>"+(o?'<bdi id="timer">'+Xs(n)+"</bdi>":"")+'</div><div class="row"><strong>'+r.length+" حاضر من "+a.length+'</strong><div class="grow"><div class="track"><i style="width:'+Math.round(r.length*100/(a.length||1))+'%"></i></div></div></div></div>';if(n.closed)return l+Si(n,a)+($()?C("إعادة فتح",()=>T("إعادة فتح",[["reason","السبب","text","",!0]],d=>f.commit("owner",[{...n,closed:!1}],"إعادة فتح • "+d.reason)),"rotate-ccw","soft full"):"");o&&(ii=setInterval(()=>{let d=le("#timer");d&&(d.textContent=Xs(n))},1e4));let c=["الكل",...Ze].map((d,h)=>({k:h-1,name:d,n:h?a.filter(m=>i(m)===h-1).length:a.length})).filter(d=>d.k<0||d.n||d.k===t),u=(gt==null?void 0:gt.id)===e;return l+'<div class="classbar">'+(s.length?C("حضور الباقي ("+s.length+")",()=>Hr(n,s),"user-check","primary"):"")+C("إنهاء الحصة",()=>M(Qs,e),"circle-check",s.length?"soft":"primary")+C("أدوات",()=>Gr(n,s,r),"ellipsis-vertical")+"</div>"+(u?'<div class="undoBar"><span>'+k("اتسجل "+gt.items.length+" مرة واحدة")+"</span>"+C("تراجع",()=>{f.mark(e,gt.items.filter(d=>{var h;return((h=_e(e,d.s))==null?void 0:h.op)===d.op}).map(d=>({s:d.s,state:0}))),gt=null,ue()},"rotate-ccw","link")+"</div>":"")+(a.length?(c.length>2?Ft(c.map(d=>d.name+" • "+d.n),c.findIndex(d=>d.k===t),d=>ge(et,e,c[d].k)):"")+Ot(a.filter(d=>t<0||i(d)===t),d=>Wo(n,d,_e(e,d.id),i(d)))+(a.length>6?C("إنهاء الحصة",()=>M(Qs,e),"circle-check","soft full"):""):Q("ضيف طلاب للمجموعة الأول")+(b("roster",n.g)?J(C("طالب جديد",()=>bt(n.g),"user-plus","primary"),C("لصق قايمة أسماء",()=>la(n.g),"clipboard-paste")):""))}function $r(e,t,n){let a=(n==null?void 0:n.state)||0;Ue(t.name,[t.code,Ze[a],(n==null?void 0:n.free)&&"من غير خصم"].filter(Boolean).join(" • "),[Le(a)&&!n.exit&&e.date===x()&&["انصراف",()=>St(e.id,t.id,a,!0),"clock-3"],a&&["إلغاء التسجيل",()=>St(e.id,t.id,0),"rotate-ccw"],((n==null?void 0:n.units)||(n==null?void 0:n.fee))&&["سجّله من غير خصم",()=>St(e.id,t.id,a,!1,{free:!0}),"user-check"],(n==null?void 0:n.free)&&["احسب الحصة عليه",()=>St(e.id,t.id,a,!1,{free:!1}),"wallet"],["مشاركة +١",()=>{f.commit("attend",[{t:"participation",id:P(),g:e.g,l:e.id,s:t.id,date:e.date}],"مشاركة"),ue(),pe("اتسجلت مشاركة لـ "+t.name)},"star"],["ملاحظة",()=>us(t.id,e.id),"pencil"],b("pay")&&["تحصيل",()=>dt(t.id,e.g,e.id,!0),"wallet"],b("finance")&&q().stock!==!1&&["تسليم مذكرة",()=>ps(t.id,e.id),"package"],a>=3&&["منح تعويض",()=>po(e,t.id),"refresh-cw"],ws(t)&&["اتصال",()=>ys(t),"phone"],["ملف الطالب",()=>M(De,t.id),"user-round"]])}function Zr(e,t){p(t.length,"سجّل الحضور أولًا");let n=e.picks||[],a=t.filter(s=>!n.includes(s.id));a.length||(n=[],a=t);let i=Tt(a)[0];f.commit("attend",[{...e,picks:[...n,i.id]}],"اختيار"),ue(),_("الاختيار العشوائي",i.name,()=>f.commit("attend",[{t:"participation",id:P(),g:e.g,l:e.id,s:i.id,date:e.date}],"مشاركة"),"تسجيل مشاركة")}function Wr(e){let t=ze().filter(n=>!zt(e).some(a=>a.id===n.id));p(t.length,"مفيش طلاب من مجموعات تانية"),T("طالب زائر",[$a("",t)],n=>St(e.id,n.s,1,!1,{trial:!0}),"تأكيد الحضور",X("حصة تجربة من غير أي رسوم، والطالب بيفضل في مجموعته زي ما هو."))}function Si(e,t){let n=c=>{var u;return((u=_e(e.id,c.id))==null?void 0:u.state)||0},a=t.filter(c=>n(c)===3),i=D("entry","l",e.id),s=$e(i),r=i.filter(c=>c.cash>0),o=D("quick","g",e.g).filter(c=>c.l===e.id&&kn(c)),l=c=>c?new Date(c).toLocaleTimeString(te()?"en-GB":"ar-EG",{timeZone:e.tz,hour:"2-digit",minute:"2-digit"}):"—";return'<div class="counts">'+[1,2,3,4,0].map(c=>[c,t.filter(u=>n(u)===c).length]).filter(([c,u])=>u||c===1||c===3).map(([c,u])=>'<div class="st'+c+'"><b>'+u+"</b><small>"+Ze[c]+"</small></div>").join("")+"</div>"+ce(b("teach",e.g)&&Y(e.topic?"الدرس: "+e.topic:"اكتب عنوان الدرس","بيظهر في الجدول وفي رسالة الجروب",()=>Mi(e),"book-open"),b("teach",e.g)&&Y("واجب الحصة",D("hw","g",e.g).filter(c=>c.l===e.id).map(c=>c.name).join(" • ")||"لسه مفيش واجب متسجل",()=>M(ua,e.g,e.id),"notebook-pen"),b("report",e.g)&&Y("ملخص لجروب الأهالي","رسالة واحدة من غير أسماء ولا درجات",()=>Gt(e.g,Ur(e,t)),"message-circle"),b("pay",e.g)&&Y("تحصيل الحصة","الحاضرين اللي عليهم فلوس",()=>M(xi,e.id),"wallet"))+(a.length?re("الغايبين • "+a.length)+a.map(c=>'<div class="person">'+Ce(c,c.name,Yr(c.id,e),()=>M(De,c.id,1),"user-round")+bs(c)+(b("report",e.g)&&Dt(c).length?we("message-circle","رسالة غياب "+c.name,()=>Rt(c,fa("غياب",c))):"")+"</div>").join(""):"")+(b("finance")?re("حساب الحصة")+'<div class="grid three">'+ot("رسوم",E(s.fee),()=>M(be,i,"الحصة"))+ot("مقبوض",E(U(r,"cash")),()=>M(be,r,"الحصة"))+ot("مصروفات",E(s.expense),()=>M(be,i,"الحصة"))+"</div>":"")+'<details class="more"><summary>كشف الأسماء بالتفصيل</summary>'+de(["الطالب","الحالة","الدخول","الخروج"],t.map(c=>{let u=_e(e.id,c.id);return[c.name,Ze[(u==null?void 0:u.state)||0]+(u!=null&&u.free?" • من غير خصم":"")+(u!=null&&u.trial?" • تجربة":""),l(u==null?void 0:u.enter),l(u==null?void 0:u.exit)]}))+(o.length?de(["الطالب","واجب","تركيز","اختبار"],o.map(c=>[ee(c.s),c.hw,c.focus,c.quiz==null?"—":c.quiz+"/"+c.max])):"")+"</details>"}function Qs(e){let t=L("lesson",e),n=zt(t),a=n.filter(i=>{var s;return!((s=_e(e,i.id))!=null&&s.state)});return"<h2>مراجعة الحصة</h2>"+X([F(t.g),W(t.date),he(t.time)].join(" • "))+(a.length?'<section class="notice"><strong>'+k(a.length===1?"طالب لسه متسجلش":a.length+" طلاب لسه متسجلوش")+"</strong><p>"+k(a.map(i=>i.name).join("، "))+"</p>"+J(C("ارجع للكشف",()=>{Pe.pop(),ge(et,e,0)}),C("تسجيل غياب",()=>_("تسجيل غياب","هيتسجل غياب: "+a.map(i=>i.name).join("، "),()=>{f.mark(e,a.map(i=>({s:i.id,state:3,makeup:sa(e,i.id)})))},"تسجيل غياب"),"x"))+"</section>":"")+Ae("تأكيد الإغلاق",()=>{let i=L("lesson",e);i.closed||f.commit("attend",[{...i,closed:!0,ended:Date.now()}],"إغلاق"),xn(),pe("الحصة اتقفلت")},"check")+Si(t,n)}var is=["نقد","InstaPay","تحويل بنكي","محفظة إلكترونية"];function dt(e,t,n,a=!1){let i=ze();p(i.length,"أضف طالبًا أولًا");let s=P();T("تحصيل",[$a(e,i),["owed",'<div id="owed" class="owed" aria-live="polite" hidden></div>',"html"],["value","المبلغ","cash","",!0],["method","وسيلة الدفع",is],["more","تاريخ سابق أو حركة تانية","more"],["date","تاريخ الدفع","date",x(),!0],["type","نوع الحركة",["سداد","إيداع","محفظة",...b("refund")?["رد سداد","استرداد محفظة","إعفاء"]:[]]],["split","توزيع على أكثر من طالب","check"],b("finance")&&["allocate","أختار البنود بنفسي","check"],["g","المجموعة",[["","عام"],...se(G())],t],["ref","رقم العملية أو ملاحظة","text"],["box","الخزنة","text",f.user.box||"الرئيسية"]],l=>{p(l.date<=x(),"راجع تاريخ الدفع");let c=l.date===x()?void 0:l.date,u={method:l.method,ref:l.ref,box:l.box,date:c,l:n,g:l.g,type:l.type},d={s:l.s,g:l.g,value:l.value,type:l.type,l:n,box:l.box,date:c},h=g=>{if(g){if(!a)return M(Dn,g);pe("اتسجل • إيصال "+L("receipt",g).number)}},m=g=>{let v=f.settling(g,u,s);return T("مراجعة الدفعة",[],()=>h(f.settle(g,u,s)),"تأكيد وإصدار إيصال",Kr(v,g))},w=g=>{let v=new Map,j=y=>{var N;let O=((N=v.get(y.s))!=null?N:f.balance(y.s).debt)+(["إيداع","استرداد محفظة"].includes(y.type)?0:y.type==="رد سداد"?y.value:-y.value);return v.set(y.s,O),E(O)};T("مراجعة الدفعة",[],()=>h(f.payment(g,l.method,l.ref,s)),"تأكيد وإصدار إيصال",de(["الطالب","الحركة","المبلغ","الدين بعدها"],g.map(y=>[ee(y.s),y.appliedTo?L("entry",y.appliedTo).label:y.type,E(y.value),j(y)]))+"<p>الإجمالي • "+E(l.value)+"</p>")},S=["سداد","محفظة"].includes(l.type);if(l.allocate){p(!l.split&&S,"حدّد طالبًا واحدًا واختر سداد أو محفظة");let g=f.openCharges(l.s);return p(g.length,"لا توجد رسوم مفتوحة على الطالب"),T("توزيع الدفعة على البنود",g.map((v,j)=>["c"+j,[v.date,F(v.g),v.label,"متبقي "+E(v.left)].join(" • "),"cash"]),v=>{let j=g.map((y,B)=>{let O=v["c"+B];return p(O<=y.left&&(!y.item||!O||O===y.left),"راجع المتبقي على كل بند وسدّد النسخة بالكامل"),{...d,g:y.g,appliedTo:y.id,value:O}}).filter(y=>y.value);p(j.length&&U(j,"value")===l.value,"مجموع التوزيع لا يساوي الدفعة"),w(j)},"مراجعة",X("ثمن المذكرة بيتسدد كامل. لو سبت الاختيار للتطبيق بيسدد الأقدم الأول."))}if(l.type==="رد سداد"){let g=Ee("entry",l.s).filter(v=>f.refundable(v)>0&&b("refund",v.g));return p(g.length,"لا توجد إيصالات سداد قابلة للرد"),T("الدفعة الأصلية",[["reverse","الإيصال والمتاح",g.map(v=>[v.id,"رقم "+L("receipt",v.receipt).number+" • "+E(f.refundable(v))]),null,!0],["reason","سبب الاسترداد","text","",!0]],v=>{let j=L("entry",v.reverse);p(f.refundable(j)>=l.value,"المبلغ أكبر من المتاح"),w([{...d,...v,g:j.g}])},"معاينة")}if(l.split){p(l.type==="سداد","التوزيع للسداد فقط");let g=L("student",l.s),v=[g,...gn(g)],j=v.length>1?v:[g,...i.filter(B=>B.id!==g.id)],y=U(v.map(B=>({n:Me(B.id)})),"n")===l.value;return T("توزيع "+E(l.value),j.map((B,O)=>["s"+O,B.name+" • "+B.code+(Me(B.id)?" • عليه "+E(Me(B.id)):""),"cash",y&&Me(B.id)?Un(Me(B.id)):""]),B=>{let O=j.map((N,A)=>({s:N.id,value:B["s"+A]})).filter(N=>N.value);p(U(O,"value")===l.value,"التوزيع لا يساوي الدفعة"),m(O)},"معاينة")}return S?m([{s:l.s,value:l.value}]):w([d])},"مراجعة");let r="",o=()=>{let l=le("#owed"),c=L("student",Be("s").value),u=Be("value"),d=c?Me(c.id):0;l.hidden=!c,l.innerHTML=c?_r(c,d):"",u.value===r&&(u.value=r=d&&!Ne?Un(d):"")};Be("s").onchange=o,o()}function _r(e,t){let n=-f.balance(e.id).debt,a=f.balance(e.id).wallet,i=gn(e).filter(s=>Me(s.id));return'<div class="row"><span class="grow">'+(t?"المطلوب":"مفيش عليه فلوس")+"</span>"+(t?"<b>"+k(E(t))+"</b>":"")+"</div>"+(t?"<small>"+k(ia(f.owed(e.id)).join(" • "))+"</small>":"")+(n>0?"<small>له رصيد زيادة "+k(E(n))+"</small>":"")+(a>0?"<small>في محفظته "+k(E(a))+"</small>":"")+(i.length?"<small>"+k("الإخوة: "+i.map(s=>s.name+" "+E(Me(s.id))).join("، "))+"</small>"+C("حصّل للإخوة مع بعض",()=>{Be("split").checked=!0,Be("value").value=Un(t+U(i.map(s=>({n:Me(s.id)})),"n")),Be("split").closest("details").open=!0},"users","link"):"")}var ji=e=>e.month?"اشتراك "+lt(e.month):e.label==="حصة"||e.item?e.label:e.label+" "+W(e.date);function ia(e){let t=new Map;for(let n of e){let a=ji(n),i=t.get(a)||{n:0,left:0};t.set(a,{n:i.n+1,left:i.left+n.left})}return[...t].map(([n,a])=>(a.n>1?a.n+" × ":"")+n+" "+E(a.left))}function Kr(e,t){let n=t.length>1,a=U(t,"value"),i=U(t.map(s=>({n:Math.max(0,Me(s.s)-s.value)})),"n");return(n?"":"<h3>"+k(ee(t[0].s))+"</h3>")+de([...n?["الطالب"]:[],"البند","المبلغ"],e.items.map(s=>[...n?[ee(s.s)]:[],s.detail||"رصيد زيادة للطالب",E(s.paid)]))+'<div class="owed"><div class="row"><span class="grow">الإجمالي</span><b>'+k(E(a))+'</b></div><div class="row"><span class="grow">الباقي بعد الدفع</span><b>'+k(E(i))+"</b></div></div>"+(e.months.length?X("هيتسجل عليه: "+e.months.map(s=>"اشتراك "+lt(s.month)).join("، ")+"."):"")+X("التسجيل يدوي، تأكد إن الفلوس وصلت.")}var gn=e=>ze().filter(t=>t.id!==e.id&&(e.family&&t.family===e.family||e.phone&&t.phone===e.phone)),Jr=e=>{let t=D("member","s",e).filter(n=>{var a;return Ye(n,x())&&!((a=L("group",n.g))!=null&&a.archived)});return t.length===1?t[0].g:""};function Bn(){return Cn("arrears",()=>{let e=new Map;for(let t of G())for(let[n,a]of f.unbilled(t.id))e.set(n,(e.get(n)||[]).concat(a));return ze().map(t=>({s:t.id,student:t,total:f.balance(t.id).debt+U(e.get(t.id)||[],"fee")})).filter(t=>t.total>0).sort((t,n)=>n.total-t.total||mt(t.student,n.student))})}var Me=e=>Cn("owed",()=>new Map(Bn().map(t=>[t.s,t.total]))).get(e)||0,rs=new Set;function ra(e=""){f.require("finance");let t=Bn(),n=(s,r)=>D("member","s",s.s).some(o=>o.g===r&&o.start!==o.end),a=G().filter(s=>t.some(r=>n(r,s.id))),i=e?t.filter(s=>n(s,e)):t;return"<h2>عليهم فلوس</h2>"+(a.length>1?Za("المجموعة",[["","كل المجموعات"],...se(a)],e,s=>ge(ra,s)):"")+'<div class="grid"><section class="figure"><small>الإجمالي</small><b>'+k(E(U(i,"total")))+'</b></section><section class="figure"><small>عدد الطلاب</small><b>'+i.length+"</b></section></div>"+Ot(i.map(s=>s.student),s=>'<section class="bill" '+jt(s)+">"+re(s.name,'<b class="amount">'+k(E(Me(s.id)))+"</b>")+"<small>"+k(ia(f.owed(s.id)).join(" • "))+"</small>"+J(C("تحصيل",()=>dt(s.id,e,void 0,!0),"wallet","primary"),b("report")?C(rs.has(x()+s.id)?"اتفتحت الرسالة":"تذكير",()=>os(s),"message-circle"):"",bs(s),we("user-round","ملف "+s.name,()=>M(De,s.id)))+"</section>")}function os(e){p(!Ne,"أظهر المبالغ الأول"),Rt(e,fa("سداد",e),"finance",()=>rs.add(x()+e.id))}var Li={used:"خلصت الحصص",over:"انتهى الاشتراك",none:"مفيش اشتراك",few:"باقي",soon:"قرب ينتهي"};function Bi(){return Cn("renewals",()=>{let e=x(),t=V(e,7),n=[],a=new Set;for(let s of G())if(!(!Xr.includes(s.plan)||!b("finance",s.id)))for(let r of ve(s.id)){let o=D("sub","s",r.id).filter(d=>d.g===s.id&&!d.transferredTo).sort((d,h)=>d.start.localeCompare(h.start)),l=o[o.length-1];if(l!=null&&l.familyId){if(a.has(l.familyId))continue;a.add(l.familyId)}let c=(l==null?void 0:l.plan.plan)==="باقة"?f.remaining(l):1/0,u=l?l.start>e?"":c<=0?"used":l.end<e?"over":c<=1?"few":l.end<=t?"soon":"":"none";u&&n.push({student:r,g:s.id,sub:l,state:u,left:c})}let i=Object.keys(Li);return n.sort((s,r)=>i.indexOf(s.state)-i.indexOf(r.state)||mt(s.student,r.student))})}var Xr=["باقة","فترة متجددة","ترم","سنة","كورس مكثف","عائلي"],zn=(e,t,n)=>[e.plan,e.plan==="باقة"&&e.count+" حصة",E(st(e,L("student",t),n))].filter(Boolean).join(" • ");function ls(e,t,n=""){f.require("finance",e.g);let a=f.renewalStart(e),i=n&&a>n?n:a,s=L("group",e.g),r=!e.familyId&&s.plan===e.plan.plan&&(s.price!==e.plan.price||s.plan==="باقة"&&s.count!==e.plan.count);T("تجديد • "+ee(e.s),[r?["terms","الشروط",[["new","السعر الحالي • "+zn(s,e.s,i)],["old","السعر القديم • "+zn(e.plan,e.s,i)]]]:["line",'<p class="hint">'+k(e.familyId?"كل الأسرة • "+E(U(D("sub").filter(o=>o.familyId===e.familyId),"share")):zn(e.plan,e.s,i))+"</p>","html"],!e.familyId&&!t&&["start","يبدأ من","date",i,!0],!t&&b("pay")&&["collect","افتح التحصيل بعد التجديد","check",!0]],o=>{if(f.renew(e.id,!1,o.start||i,o.terms==="new"?{...s}:void 0),t)return t();if(pe("اتجدد الاشتراك"),o.collect)return ue(),dt(e.s,e.g,void 0,!0)},"تجديد")}function Qr(e){T("تجديد جماعي",e.map((t,n)=>["s"+n,t.student.name+" • "+zn(t.sub.plan,t.student.id,f.renewalStart(t.sub)),"check",!0]),t=>{let n=0,a=[];if(e.forEach((i,s)=>{if(t["s"+s])try{f.renew(i.sub.id,!1,f.renewalStart(i.sub))&&n++}catch(r){a.push(i.student.name+": "+r.message)}}),p(n||a.length,"اختر طالبًا على الأقل"),ue(),a.length)return _("اتجدد لـ "+n,"راجع: "+a.join("، "),()=>{},"تمام");pe("اتجدد لـ "+n+" طالب")},"تجديد",X("التجديد بيضيف الرسوم على حساب كل طالب بنفس شروطه القديمة."))}var eo=e=>T("تجميد الاشتراك",[["freeze","مجمّد حتى • امسح للتفعيل","date",e.freeze]],t=>f.commit("finance",[{...e,...t}],"تجميد"),"حفظ"),to=e=>Ce(e,[...new Set(e.items.map(t=>t.s))].map(ee).join("، "),"إيصال "+e.number+" • "+e.method+" • "+W(e.date||e.at.slice(0,10)),()=>M(Dn,e.id),"receipt",'<b class="amount">'+k(E(U(e.items,"cash")))+"</b>");function no(e,t){p(!Ne,"أظهر المبالغ الأول");let n=i=>{let s=L("student",i),r=t.filter(c=>c===i||gn(s).some(u=>u.id===c)),o=e.items.filter(c=>r.includes(c.s)),l=r.reduce((c,u)=>c+Me(u),0);Rt(s,["إيصال رقم "+e.number+" • "+We(e.date||e.at.slice(0,10)),...o.map(c=>ee(c.s)+" • "+(c.detail||c.label)+" • "+E(c.cash||c.paid||c.fee)),"المدفوع: "+E(U(o,"cash"))+" ("+e.method+")",l?"المتبقي: "+E(l):"مفيش أي مبالغ متبقية",q().name].join(`
`),"finance")},a=t.filter((i,s)=>!t.slice(0,s).some(r=>gn(L("student",r)).some(o=>o.id===i)));if(a.length===1)return n(a[0]);Ue("ابعت لمين؟","كل أسرة بتوصلها بيانات ابنها بس.",a.map(i=>[ee(i),()=>n(i),"message-circle"]))}function ao(e,t){let n=t.reduce((a,i)=>a+f.refundable(L("entry",i.id)),0);T("تصحيح إيصال "+e.number,[["reason","السبب","text","",!0]],a=>{let i=f.payment(t.map(s=>({s:s.s,g:s.g,value:f.refundable(L("entry",s.id)),type:"رد سداد",reverse:s.id,reason:a.reason,box:s.box})),e.method,"تصحيح إيصال "+e.number,e.id+"-undo",[],"تصحيح إيصال","refund");p(i,"الإيصال ده اتصحح قبل كده"),pe("اتلغى المبلغ من حساب الطالب، سجّل الدفعة الصح لو محتاج"),M(Dn,i)},"إلغاء المبلغ","<p>"+k("هيتسجل إيصال عكسي بمبلغ "+E(n)+" مربوط بالإيصال الأصلي، والأصلي هيفضل محفوظ.")+"</p>")}function so(e){let t=Lt(e),n=$e(t);return"<h2>نتيجة التقرير</h2>"+X([e.from&&"من "+e.from,e.to&&"إلى "+e.to,e.g&&F(e.g),e.s&&ee(e.s)].filter(Boolean).join(" • "))+Ya(...[["الرسوم","fee"],["صافي النقد","cash"],["ديون بعد السداد","debt"],["المحافظ","wallet"],["المصروفات","expense"],["صافي الربح","profit"]].map(([a,i])=>ot(a,E(n[i]),()=>M(be,t.filter(s=>i==="debt"?s.fee||s.paid:i==="profit"?s.fee||s.cost||s.expense||s.due:s[i]),a))))+"<small>الربح عند استحقاق الرسوم، بعد التكلفة والمصروفات ونصيب الشركاء. قيمة الباقة عند التفعيل.</small>"+C("كل الحركات",()=>M(be,t,"نتيجة التقرير"),"list-checks","soft full")}function cs(){let e=x().slice(0,7);return Lt().filter(t=>t.repeat&&t.expense>0&&t.date.slice(0,7)<e&&!L("log",e+t.id)&&!D("entry").some(n=>n.reverse===t.id))}function Di(){let e=x().slice(0,7);return"<h2>مصروفات شهرية</h2>"+(ce(cs().map(t=>Y(t.label+(t.ref?" • "+t.ref:""),"آخر مرة "+W(t.date),()=>_("تسجيل مصروف هذا الشهر",t.label+" • "+E(t.expense),()=>f.commit("finance",[{...t,id:P(),date:x(),repeat:!1,source:t.id}],"مصروف شهري",e+t.id)),"receipt",'<b class="amount">'+k(E(t.expense))+"</b>")))||Q("كل المصروفات الشهرية اتسجلت"))}function kt(e,t,n="",a="<h2>"+k(e)+"</h2>"){return a+J(C("طباعة أو حفظ PDF",()=>{f.commit("read",[],"طباعة "+e),H?H.print(e):window.print()},"printer","primary"),n)+'<article class="sheet"><div class="row paperhead">'+(q().logo?'<img class="photo" src="'+k(q().logo)+'">':"")+"<div><h2>"+k(q().name)+"</h2>"+Cs()+"<h3>"+k(e)+"</h3></div></div>"+t+"</article>"}function Dn(e){let t=L("receipt",e);for(let s of t.items)f.require("pay",s.g,s.s),p(f.inScope(s),"خارج النطاق");let n=t.items.filter(s=>f.refundable(L("entry",s.id)||s)>0&&b("refund",s.g)),a=[...new Set(t.items.map(s=>s.s).filter(Boolean))],i=t.items.some(s=>D("entry").some(r=>r.reverse===s.id));return kt("إيصال رقم "+t.number,"<p>"+k((t.date&&t.date!==t.at.slice(0,10)?t.date:new Date(t.at).toLocaleString(te()?"en-GB":"ar-EG",{timeZone:q().tz}))+" • "+t.method+" "+t.ref)+"</p>"+de(["الطالب","البند","القيمة","الباقي"],t.items.map(s=>[ee(s.s),s.detail||s.label,E(s.cash||s.paid||s.fee),E(s.after)]))+"<h3>صافي المقبوض • "+E(U(t.items,"cash"))+"</h3><small>تم التسجيل يدويًا • "+k(t.id.slice(0,8))+(i?" • اتعمل له رد أو تصحيح":"")+"</small>",(b("report")&&a.length?C("واتساب لولي الأمر",()=>no(t,a),"message-circle"):"")+(n.length?C("تصحيح أو رد",()=>ao(t,n),"rotate-ccw"):"")+(H!=null&&H.bluetooth()?C("طابعة حرارية",()=>Yo(t),"printer"):""))}function Lt(e={}){return f.require("finance"),D("entry").filter(t=>{var n;return b("finance",t.g,t.s)&&f.inScope(t)&&(!e.from||t.date>=e.from)&&(!e.to||t.date<=e.to)&&["s","g","box","method"].every(a=>!e[a]||t[a]===e[a])&&["branch","subject"].every(a=>{var i;return!e[a]||(((i=L("group",t.g))==null?void 0:i[a])||t[a])===e[a]})&&(!e.family||((n=L("student",t.s))==null?void 0:n.family)===e.family)})}function be(e,t,n=60){f.require("finance"),p(e.every(i=>f.inScope(i)),"خارج النطاق");let a=e.slice().reverse();return"<h2>"+k(t)+"</h2>"+(a.length?"":Q("مفيش حركات"))+ce(a.slice(0,n).map(i=>Ce(i,i.s?ee(i.s):i.label,[i.s&&(i.detail||i.label),W(i.date),i.method,i.box!=="الرئيسية"&&i.box].filter(Boolean).join(" • "),()=>i.receipt?M(Dn,i.receipt):wo(i),i.cash>0?"wallet":i.expense||i.cash<0?"arrow-up-right":"receipt",'<b class="amount">'+k(E(i.cash||i.fee||i.paid||i.wallet||i.due||i.cost||0))+"</b>")))+(a.length>n?C("عرض المزيد",()=>ge(be,e,t,n+100),"plus","soft full"):"")+(b("export")&&a.length?C("كشف Excel",()=>yt("الحركات",[["التاريخ","البند","الطالب","المجموعة","الرسوم","سداد","نقد","محفظة","الوسيلة","العملة"],...e.map(i=>[i.date,i.detail||i.label,i.s?ee(i.s):"",i.g?F(i.g):"",Xe(i.fee||0),Xe(i.paid||0),Xe(i.cash||0),Xe(i.wallet||0),i.method||"",i.currency])]),"download","soft full"):"")}function Oa(e=x().slice(0,7)){var c;let t=u=>D("receipt").slice(-60).filter(d=>d.items.every(h=>f.inScope(h)&&b("pay",h.g,h.s))).slice(-u).reverse().map(to);if(!b("finance"))return b("pay")?Ae("تحصيل",()=>dt(),"wallet")+re("آخر الإيصالات")+ce(t(10)):Q("غير مصرح");let n=Lt({from:e+"-01",to:it(e+"-01")}).filter(u=>!u.internal),a=n.filter(u=>u.cash&&!u.expense),i=n.filter(u=>u.expense),s=a.filter(u=>u.date===x()),r=new Map,o=Bn(),l=cs();for(let u of s){let d=u.method||((c=L("receipt",u.receipt))==null?void 0:c.method)||"نقد";r.set(d,(r.get(d)||0)+u.cash)}return Mn([["wallet","تحصيل",()=>dt()],["calendar-check","دفع الشهر",()=>M(Jt)],["arrow-up-right","مصروف",()=>Ei()],["receipt","رسوم",()=>hs()]])+Qn(e,u=>Pe.length?ge(Oa,u):M(Oa,u))+'<div class="grid three">'+ot("اتحصّل",E(U(a,"cash")),()=>M(be,a,"تحصيل "+lt(e)))+ot("المصروفات",E(U(i,"expense")),()=>M(be,i,"مصروفات "+lt(e)))+ot("الصافي",E(U(n,"cash")),()=>M(be,n.filter(u=>u.cash),"صافي "+lt(e)))+"</div>"+ce(Y("عليهم فلوس",o.length?o.length+" طالب • "+E(U(o,"total")):"كله مسدد",()=>M(ra),"hand-coins","",o.length?"gold":""),Y("تحصيل اليوم",[...r].map(([u,d])=>u+" "+E(d)).join(" • ")||"لسه مفيش تحصيل",()=>M(be,s,"تحصيل اليوم"),"wallet"),l.length&&Y("مصروفات شهرية",l.length+" لسه متسجلتش الشهر ده",()=>M(Di),"receipt","","gold"))+re("آخر الإيصالات")+(ce(t(6))||Q("لسه مفيش إيصالات"))+re("تفاصيل أكتر")+Xn([["refresh-cw","الاشتراكات",()=>M(bi)],["calendar-clock","الأقساط",()=>M(go)],["chart-no-axes-combined","ملخص الشهر",()=>M(Ti,e)],["wallet","الخزائن",()=>M(yo)],["school","الاتفاقات",()=>M(bo)],["chart-no-axes-combined","التوقعات",()=>M(ko)],["list-checks","كل الحركات",()=>M(be,Lt(),"دفتر الحركات")],["search","تقرير بفلتر",()=>fo({})]])}function wt(e=x(),t="أسبوع",n=""){let a=["أسبوع","شهر"],i=t==="شهر",s=e.slice(0,8)+"01",r=new Set(G().map(g=>g.id)),o=D("lesson").filter(g=>r.has(g.g)&&(!n||g.g===n)&&(!g.cancel||!Se()&&!g.archived&&!g.pausedBy)&&(!Se()||ve(g.g,g.date).length)).sort((g,v)=>(g.date+g.time).localeCompare(v.date+v.time)),l=g=>g.cancel?Ce(g,F(g.g),"اتلغت"+(g.cancelReason?" • "+g.cancelReason:""),()=>io(g),es(g.time),ke("ملغاة")).replace('class="tile"','class="tile faded"'):aa(g),c=g=>[...o.filter(v=>v.date===g).map(v=>({time:v.time,html:l(v)})),...Ha(g,g,n).map(v=>({time:v.time||"",html:or(v)}))],u=g=>ce(c(g).sort((v,j)=>v.time.localeCompare(j.time)).map(v=>v.html)),d=Array.from({length:i?1:7},(g,v)=>V(e,v)),h=g=>[W(g),W(g).includes("/")?"":We(g)].filter(Boolean).join(" ");function m(){let g=(Qt(s)+1)%7,v=+it(s).slice(8),j=Array.from({length:g},()=>"<span></span>");for(let y=1;y<=v;y++){let B=e.slice(0,8)+String(y).padStart(2,"0"),O=o.filter(N=>N.date===B&&!N.cancel).length+Ha(B,B,n).length;j.push('<button type="button" data-a="'+Bt(()=>ge(wt,B,t,n))+'" class="'+(B===e?"chosen ":"")+(B===x()?"now":"")+'" aria-label="'+B+" • "+O+'">'+y+(O?"<i>"+O+"</i>":"")+"</button>")}return'<section class="month"><div class="monthNames">'+[6,0,1,2,3,4,5].map(y=>"<b>"+jn()[y].replace(/^ال/,"").slice(0,te()?3:9)+"</b>").join("")+'</div><div class="monthDays">'+j.join("")+"</div></section>"}let w=g=>i?g<0?V(s,-1).slice(0,8)+"01":V(it(s),1):V(e,7*g),S=i?new Intl.DateTimeFormat(te()?"en-GB":"ar-EG",{month:"long",year:"numeric",timeZone:"UTC"}).format(new Date(s+"T12:00:00Z")):We(e)+" — "+We(V(e,6));return"<h2>الجدول</h2>"+Ft(a,a.indexOf(t),g=>ge(wt,e,a[g],n))+'<div class="stepper">'+we("arrow-right","السابق",()=>ge(wt,w(-1),t,n))+C(S,()=>T("تاريخ العرض",[["date","اليوم","date",e,!0],["g","المجموعة",[["","كل المجموعات"],...se(G())],n]],g=>ge(wt,g.date,t,g.g),"عرض"),"calendar-days","link")+we("chevron-left","التالي",()=>ge(wt,w(1),t,n))+"</div>"+(n?J(C(F(n)+" ✕",()=>ge(wt,e,t),"users")):"")+(i?m():"")+d.map(g=>{let v=u(g);return v||i||g===x()?'<div class="dayHead">'+k(h(g))+"</div>"+(v||Q("مفيش حصص")):""}).join("")+(!i&&!d.some(g=>c(g).length)?Q("مفيش حصص في الأسبوع ده"):"")+(b("teach")?J(C("إضافة موعد",()=>rn(n,null,e),"calendar-plus","primary"),C("إجازة",Ai,"calendar-off")):"")+(b("report")&&d.some(g=>u(g))&&!i?C("مشاركة جدول الأسبوع",()=>ro(d,n),"share-2","soft full"):"")}function rn(e,t,n=x()){p(G().length,"أنشئ مجموعة أولًا");let a=t!=null&&t.series?D("lesson").filter(i=>i.series===t.series&&!i.cancel&&i.date>=t.date):[];T(t?"تغيير الميعاد":"ميعاد جديد",[!t&&["g","المجموعة",se(G()),e,!0],["date","التاريخ","date",t&&t.date>=x()?t.date:n,!0],["time","الساعة","time",(t==null?void 0:t.time)||Kn(),!0],a.length>1&&["scope","التغيير يشمل",["هذه الحصة","هذه وما بعدها"]],["topic","عنوان الدرس • اختياري","text",t==null?void 0:t.topic],["more","تفاصيل إضافية","more"],["kind","نوع الموعد",["درس","مراجعة","امتحان"],t==null?void 0:t.kind],!t&&["n","عدد مرات التكرار الأسبوعي","int",1,!0],["address","عنوان زيارة منزلية","text",t==null?void 0:t.address],["fare","تكلفة الانتقال التقديرية","cash",Xe((t==null?void 0:t.fare)||0)]],i=>{let s=i.scope==="هذه وما بعدها",r=(t==null?void 0:t.series)||P(),o=t?s?a:[t]:Array(i.n<=104?i.n:0).fill(null);p(o.length&&!o.some(d=>d==null?void 0:d.closed),"راجع التكرار والحصص المغلقة");let l=o.filter(Boolean).map(d=>d.id),c=[];for(let[d,h]of o.entries()){p(!(h!=null&&h.started),"لا يمكن نقل حصة بدأت");let m=V(i.date,h?(Date.parse(h.date)-Date.parse(t.date))/864e5:d*7),w={...h||f.lesson(i.g,m,i.time),series:r,date:m,time:i.time,kind:i.kind,topic:i.topic,address:i.address,fare:i.fare,original:(h==null?void 0:h.original)||h||void 0};h!=null&&h.clash&&Object.assign(w,{cancel:!1,clash:!1,cancelReason:""}),s&&(h!=null&&h.slot)&&(w.slot={date:m,time:i.time}),c.push(f.schedule(w,c,l))}f.commit("teach",c,"موعد");let u=c[0];!t||!b("report")||(ue(),Gt(u.g,"ميعاد حصة "+F(u.g)+" اتغيّر من "+Ge(t.date)+" الساعة "+he(t.time)+" إلى "+Ge(u.date)+" الساعة "+he(u.time)+(s?"، وده الميعاد الثابت من هنا ورايح.":".")+`
`+q().name,"لو عايز تبلّغ الأهالي بالميعاد الجديد، راجع الرسالة وابعتها."))})}function ds(e){f.require("teach",e.g);let t=e.series?D("lesson").filter(s=>s.series===e.series&&!s.cancel&&!s.started&&s.date>=e.date):[],n=e.started?D("attendance","l",e.id):[],a=n.filter(s=>s.fee||s.units),i=a.filter(s=>{var r;return((r=s.policy)==null?void 0:r.retainOnCancel)&&!s.makeup});T("إلغاء الحصة",[["reason","سبب الإلغاء","text",e.date<x()&&!e.started?"لم تُعقد":"اعتذار",!0],!e.started&&t.length>1&&["scope","الإلغاء يشمل",["هذه الحصة","هذه وما بعدها"]],b("report")&&e.date>=x()&&["tell","جهّز رسالة للأهالي بعد الإلغاء","check"]],s=>{var r;if(e.started)f.mark(e.id,n,!0,s.reason);else if(s.scope==="هذه وما بعدها"){$n(t,s.reason);let o=D("lesson").filter(l=>l.series===e.series&&l.repeat);o.length&&f.commit("teach",o.map(l=>({...l,repeat:!1})),"إيقاف التكرار")}else $n([e],s.reason);pe("اتلغت"),((r=Pe.slice(-1)[0])==null?void 0:r.page)===et&&Pe.pop(),s.tell&&(ue(),Gt(e.g,"نعتذر، حصة "+F(e.g)+" "+Ge(e.date)+" الساعة "+he(e.time)+` اتلغت.
`+q().name))},"تأكيد الإلغاء","<p>"+k(F(e.g)+" • "+W(e.date)+" • "+he(e.time))+"</p>"+(e.started?"<p>حسب شروط كل اشتراك وقت التسجيل، ستُعكس الخصومات لعدد "+(a.length-i.length)+" وستبقى لعدد "+i.length+". تُعاد حقوق التعويض المستخدمة ولا تُسجَّل دفعة نقدية.</p>":""))}function io(e){Ue(F(e.g),W(e.date)+" • "+he(e.time)+" • ملغاة"+(e.cancelReason?" • "+e.cancelReason:""),[b("teach",e.g)&&!e.started&&["رجّع الحصة للجدول",()=>{f.commit("teach",[f.schedule({...e,cancel:!1,clash:!1,cancelReason:""})],"رجوع حصة ملغاة"),ue()},"rotate-ccw","primary full"],["صفحة المجموعة",()=>M(sn,e.g),"users"]])}function Ai(){f.require("teach"),T("إجازة",[["from","من يوم","date",x(),!0],["to","لحد يوم","date",x(),!0],["g","المجموعة",[["","كل المجموعات"],...se(G())]],["reason","السبب","text","إجازة",!0]],e=>{p(e.from<=e.to,"تاريخ النهاية قبل البداية");let t=Ve().filter(n=>!n.started&&!n.closed&&n.date>=e.from&&n.date<=e.to&&(!e.g||n.g===e.g)&&b("teach",n.g));p(t.length,"مفيش حصص في الفترة دي"),_("تأكيد الإجازة",t.length+" حصة هتتلغي في "+new Set(t.map(n=>n.g)).size+" مجموعة، والمواعيد الأسبوعية بعد الإجازة هتفضل زي ما هي.",()=>{$n(t,e.reason);let n=e.reason+(e.to===e.from?" يوم "+Ge(e.from):" من "+Ge(e.from)+" لحد "+Ge(e.to))+`، ومفيش حصص في الفترة دي.
`+q().name;pe("اتلغت "+t.length+" حصة"),b("report")&&(ue(),Gt(e.g,n))},"إلغاء الحصص")},"مراجعة")}function ro(e,t){let n=Ve().filter(i=>(!t||i.g===t)&&e.includes(i.date)),a=e.map(i=>{let s=n.filter(r=>r.date===i);return s.length?Ge(i)+`
`+s.map(r=>"• "+he(r.time)+" "+F(r.g)).join(`
`):""}).filter(Boolean).join(`

`);Gt(t,`جدول الحصص

`+a+`

`+q().name)}function oo(){return"<h2>زيارات منزلية</h2>"+X("الزيارة هي أي حصة متسجل لها عنوان. اضغط عليها علشان تفتح الخريطة.")+(ce(Ve().filter(e=>e.address&&!e.closed).map(e=>Y(F(e.g)+" • "+e.address,W(e.date)+" "+he(e.time)+" • تحرّك قبل "+(e.travel||0)+" د"+(b("finance")?" • صافي تقديري "+E(e.terms.price-e.fare):""),()=>Vt("","geo:0,0?q="+encodeURIComponent(e.address)),"map-pin")))||Q("أضف عنوان زيارة في موعد المجموعة"))}function ei(e,t=-1){var i;let n=e.parents||[],a=n[t]||{};T(t<0?"ولي أمر تاني":a.name,[["name","الاسم","text",a.name,!0],["phone","الهاتف","tel",a.phone,!0],["relation","صلة القرابة","text",a.relation],["pref","تفضيل التواصل",["واتساب","مشاركة","لا تواصل"],a.pref],["reports","تلقي التقارير","check",(i=a.reports)!=null?i:!0],["finance","المعلومات المالية","check",a.finance],t>=0&&["remove","إزالة ولي الأمر","check"]],s=>{let r=n.slice();t<0?r.push(s):s.remove?r.splice(t,1):r[t]=s,f.commit("roster",[{...e,parents:r}],"ولي أمر")})}function lo(e,t){T("العضوية",[["old","العضوية",[["","إضافة عضوية"],...t.map(n=>[n.id,F(n.g)])]],["g","المجموعة التالية",[["","إيقاف أو انسحاب"],...se(G())]],["date","تاريخ السريان","date",x(),!0],["returnOn","عودة تلقائية بعد الإيقاف المؤقت • اختياري","date"],["reason","السبب أو الحالة"]],n=>{let a=[],i=L("member",n.old);n.returnOn&&(p(i&&!n.g&&n.returnOn>n.date,"اختر عضوية للإيقاف وتاريخ عودة بعد تاريخ السريان"),p(!i.end||n.returnOn<i.end,"يجب أن تسبق العودة نهاية العضوية"),a.push({t:"member",id:P(),s:e.id,g:i.g,start:n.returnOn,end:i.end,resumedFrom:i.id})),i&&(p(i.start<=n.date&&!D("attendance","s",e.id).some(s=>s.g===i.g&&s.date>=n.date),"توجد سجلات لاحقة أو تاريخ غير صحيح"),a.push({...i,end:n.date,reason:n.reason})),n.g&&(f.capacity(n.g,n.date),p(!f.members(n.g,n.date).some(s=>s.s===e.id),"عضوية مكررة"),a.push({t:"member",id:P(),s:e.id,g:n.g,start:n.date})),p(a.length,"اختر عضوية"),f.commit("roster",a,"تغيير العضوية")})}function co(e){T("شروط الطالب",[["special","السعر الخاص • فارغ للإلغاء","text",e.special==null?"":Xe(e.special)],["from","يسري من","date",e.from||x(),!0],["pct","خصم ٪ • ١٠٠ للمنحة","int",e.pct||0],["off","خصم ثابت","cash",Xe(e.off||0)],["limit","حد الدين • فارغ لتعطيله","text",e.limit==null?"":Xe(e.limit)]],t=>{p(t.pct<=100,"النسبة بحد أقصى ١٠٠"),f.commit("finance",[{...e,...t,special:t.special?Gn(t.special):null,limit:t.limit?Gn(t.limit):null}],"شروط السعر")})}function uo(){f.require("book");let e=D("booking").filter(r=>{var o;return!((o=L("group",r.g))!=null&&o.archived)&&b("book",r.g)}),t=r=>["مؤكد","اعتذار"].includes(r.status),n=e.filter(r=>!t(r)).sort((r,o)=>(r.until||r.follow||"").localeCompare(o.until||o.follow||"")),a=e.filter(t).reverse(),i=r=>n.filter(o=>o.status==="انتظار"&&o.g===r).sort((o,l)=>o.at.localeCompare(l.at))[0],s=r=>{var o;return Ce(r,r.name,[r.status,F(r.g),W(r.until||r.follow)].filter(Boolean).join(" • "),()=>ho(r),"calendar-clock",r.status==="انتظار"&&((o=i(r.g))==null?void 0:o.id)===r.id?ke("أول الانتظار"):"")};return"<h2>الحجوزات</h2>"+Ae("استفسار جديد",()=>T("استفسار",[["name","الاسم","text","",!0],["phone","الهاتف","tel"],["g","المجموعة",se(G()),null,!0],["source","عرفنا منين؟"],["follow","المتابعة","date",x()]],r=>f.commit("book",[{...r,t:"booking",id:P(),status:"استفسار"}],"استفسار")))+G().map(r=>{let o=i(r.id),l=n.filter(c=>c.g===r.id&&c.status==="مؤقت"&&c.until>=x()).length;return!o||l+f.members(r.id).length>=r.capacity?"":Y("مقعد متاح • "+r.name,"أول الانتظار • "+o.name,()=>_("نقل لحجز مؤقت",o.name+" • يومان بدون عربون",()=>{f.capacity(r.id,x()),f.commit("book",[{...o,status:"مؤقت",until:V(x(),2)}],"نقل من الانتظار")}),"bell")}).join("")+(ce(n.map(s))||Q("مفيش حجوزات مفتوحة"))+(a.length?'<details class="more"><summary>حجوزات انتهت • '+a.length+"</summary>"+ce(a.map(s))+"</details>":"")}function ho(e){let t=(n,a={},i=[])=>f.commit("book",[{...e,...a,status:n},...i],"حجز • "+n);if(e.status==="مؤكد")return M(De,e.s);if(e.status==="اعتذار")return _("حجز مغلق",e.name+" • "+e.at.slice(0,10),()=>{},"إغلاق");T(e.name,[["until","مهلة الحجز","date",e.until||V(x(),2),!0],b("pay")&&e.status!=="مؤقت"&&["deposit","عربون نقدي","cash","0"]],n=>{f.capacity(e.g,x(),e.id),p(n.until>=x(),"انتهت المهلة");let a=[];if(n.deposit){let i=P(),s={t:"entry",id:P(),label:"عربون "+e.name,booking:e.id,g:e.g,cash:n.deposit,receipt:i};a.push(s,{t:"receipt",id:i,method:"نقد",ref:e.name,number:D("receipt").length+1,items:[s]})}t("مؤقت",n,a),a.length&&M(Dn,a[1].id)},"تثبيت حجز مؤقت","<p>العربون مسترد بالكامل عند الاعتذار، ويُنقل لمحفظة الطالب عند التأكيد.</p>"+J(e.status==="مؤقت"?C("تأكيد وتسجيل",()=>_("تسجيل الطالب",e.name,()=>M(De,f.student(e.name,e.g,{phone:e.phone},x(),e)))):C("انتظار",()=>{t("انتظار"),ue()}),C("اعتذار",()=>_("إلغاء الحجز","رد نقدي "+E(e.deposit),()=>{e.deposit&&f.require("refund",e.g),t("اعتذار",{},e.deposit?[{t:"entry",id:P(),g:e.g,booking:e.id,cash:-e.deposit,label:"رد عربون"}]:[])}),"","warn")))}function po(e,t){p(!D("pass","s",t).some(n=>n.origin===e.id),"تم المنح"),T("منح تعويض",[["until","صالح حتى","date",V(x(),14),!0],["max","الاستخدامات","int",1,!0],["paid","حسب التسعير العادي","check"]],n=>f.commit("attend",[{...n,t:"pass",id:P(),s:t,g:e.g,origin:e.id,uses:[]}],"حق تعويض"))}function mo(e){return Ee("pass",e).map(t=>Y(F(t.g),"متبقي "+(t.max-t.uses.length)+" • "+t.until,()=>{f.require("attend",t.g);let n=L("lesson",t.origin),a=Ve().filter(i=>!i.closed&&i.date>=x()&&i.date<=t.until&&i.id!==n.id&&!t.uses.includes(i.id)&&(!n.topic||i.topic===n.topic)&&i.terms.subject===n.terms.subject&&zt(i).length<i.terms.capacity&&!zt(i).some(s=>s.id===e));T("حجز تعويض",[["booked","الحصة",[["","إلغاء الحجز"],...a.map(i=>[i.id,F(i.g)+" "+i.date+" "+i.time])]]],i=>f.commit("attend",[{...t,...i}],"حجز تعويض"))},"refresh-cw",t.booked?ke("محجوز"):"")).join("")||Q("لا توجد حقوق تعويض")}function qi(e,t=!1){let n=L("lesson",e),a=n.g,i=zt(n),s=t?e:a,r=L("layout",s)||{t:"layout",id:s,g:a,cols:4,rows:Math.ceil(n.terms.capacity/4),map:{}},o=r.map,l=d=>{f.commit("attend",[{...r,...d}],"المقاعد"),ue()},c=(d,h)=>{let m={...o};if(h&&h!=="X")for(let w in m)m[w]===h&&(m[w]=m[d]||"");m[d]=h,l({map:m})};function u(d){T("مقعد "+(d+1),[["s","التخصيص",[["","شاغر"],["X","معطّل"],...se(i)],o[d]]],h=>c(d,h.s))}return setTimeout(()=>{document.querySelectorAll("[data-seat]").forEach(d=>{d.ondragstart=h=>h.dataTransfer.setData("text/plain",d.dataset.seat),d.ondragover=h=>h.preventDefault(),d.ondrop=h=>{h.preventDefault();let m=o[h.dataTransfer.getData("text/plain")];m&&m!=="X"&&c(+d.dataset.seat,m)}})}),"<h2>"+(t?"توزيع الامتحان":"خريطة الجلوس")+"</h2>"+J(C("الأبعاد",()=>T("المقاعد",[["rows","الصفوف","int",r.rows],["cols","الأعمدة","int",r.cols],["aisle","ممر بعد العمود","int",r.aisle]],d=>{p(d.cols*d.rows>0&&d.rows*d.cols<=500,"حتى ٥٠٠ مقعد"),l(d)})),C("امتحان عشوائي",()=>{let d=Tt(i),h=Array.from({length:r.rows*r.cols},(S,g)=>g),m=h.filter(S=>o[S]!=="X");p(m.length>=d.length,"راجع عدد المقاعد المتاحة");let w=Object.fromEntries(h.filter(S=>o[S]==="X").map(S=>[S,"X"]));d.forEach((S,g)=>w[m[g]]=S.id),f.commit("attend",[{...r,id:e,map:w}],"توزيع امتحان"),ge(qi,e,!0)}),C("طباعة",()=>M(()=>kt("كشف المقاعد",de(["المقعد","الطالب"],Array.from({length:r.rows*r.cols},(d,h)=>{var m;return[h+1,o[h]==="X"?"معطل":((m=i.find(w=>w.id===o[h]))==null?void 0:m.name)||"شاغر"]})))),"printer"))+'<div style="overflow:auto"><div class="seat" style="grid-template-columns:repeat('+r.cols+',minmax(74px,1fr))">'+Array.from({length:r.rows*r.cols},(d,h)=>{var w;let m=i.find(S=>S.id===o[h]);return'<section draggable="true" data-seat="'+h+'" style="padding:2px;margin:0;'+(h%r.cols+1===r.aisle?"margin-left:14px":"")+'">'+C(m?m.name:o[h]==="X"?"معطل":"شاغر",()=>m&&!t?St(e,m.id,1):u(h),"",m&&Le((w=_e(e,m.id))==null?void 0:w.state)?"primary full":"soft full")+C(String(h+1),()=>u(h),"pencil","link")+"</section>"}).join("")+"</div></div>"}function us(e,t){T("ملاحظة",[["text","نص الملاحظة","area"],["file","تسجيل صوتي من ملف","file"]],async n=>{var a;p(n.text||n.file,"اكتب ملاحظة أو اختر ملفًا"),n.file&&p(n.file.type.startsWith("audio/"),"اختر ملفًا صوتيًا"),n.file=await on(n.file),f.commit("attend",[{...n,t:"note",id:P(),s:e,l:t,g:(a=L("lesson",t))==null?void 0:a.g}],"ملاحظة")})}var oa=()=>["g","المجموعة",[["","غير موزع"],...se(G())]];function fo(e){T("فلاتر التقرير",[["from","من","date",e.from],["to","إلى","date",e.to],oa(),["s","الطالب",[["","الكل"],...se(ze())]],["more","فلاتر تانية","more"],["method","الدفع",["",...is]],["branch","الفرع"],["subject","المادة"],["family","الأسرة"],["box","الخزنة"]],t=>M(so,t),"عرض")}function go(){f.require("finance");let e=D("installment").filter(t=>f.inScope(t)&&b("finance",t.g,t.s)&&!t.cancel).sort((t,n)=>t.date.localeCompare(n.date));return"<h2>جدول الأقساط</h2>"+Ae("تقسيط رسوم جديدة",()=>T("تقسيط رسوم جديدة",[["s","الطالب",se(ze()),null,!0],oa(),["label","البند","text","قسط",!0],["total","إجمالي الرسوم","cash","",!0],["count","عدد الأقساط","int",3,!0],["date","أول استحقاق","date",x(),!0],["interval","الفاصل بالأيام","int",30,!0]],t=>{let n=xa(t.total,t.date,t.count,t.interval);T("اعتماد جدول "+ee(t.s),[],()=>f.installments(t.s,t.g,t.total,t.date,t.count,t.interval,t.label),"اعتماد","<p>يُضاف كل قسط للرسوم في موعده عند فتح الحساب. لا تكرر رسومًا مسجلة بالفعل.</p>"+de(["تاريخ الاستحقاق","القيمة"],n.map(a=>[a.date,E(a.amount)])))},"معاينة"))+(e.map(t=>{let n=L("entry",t.id);return Y(ee(t.s)+" • "+t.label,t.date+" • "+E(t.amount),()=>n?M(be,[n],t.label):T("قسط لم يُحتسب بعد",[["date","التاريخ الجديد","date",t.date,!0],["cancel","إلغاء القسط","check"],["reason","السبب","text","",!0]],a=>f.commit("finance",[{...t,...a}],"تعديل قسط")),"calendar-clock",ke(n?"احتُسب":t.date<=x()?"راجع حد الدين":"مجدول"))}).join("")||Q("لا توجد أقساط"))}function Ti(e){f.require("finance");let t=e+"-01",n=it(t),a=Lt({from:t,to:n}),i=$e(a),s=new Map;for(let l of a){let c=l.g||"";s.has(c)||s.set(c,[]),s.get(c).push(l)}let r=[["صافي النقد",i.cash],["الرسوم",i.fee],["المصروفات والتكلفة والاتفاقات",i.expense+i.cost+i.due],["صافي الربح",i.profit]],o=Math.max(1,...r.map(l=>Math.abs(l[1])));return"<h2>ملخص الشهر</h2>"+Qn(e,l=>ge(Ti,l))+"<section>"+r.map(([l,c])=>'<div class="row"><small class="grow">'+k(l)+"</small><b>"+k(E(c))+"</b></div>"+(Ne?"":bn(Math.abs(c)*100/o))).join("")+C("كل حركات الشهر",()=>M(be,a,"حركات "+lt(e)),"list-checks","soft full")+"</section>"+re("الربح حسب المجموعة")+(ce([...s].map(([l,c])=>Y(l?F(l):"غير موزع",c.length+" حركة",()=>M(be,c,l?F(l):"غير موزع"),"receipt",'<b class="amount">'+k(E($e(c).profit))+"</b>")))||Q("مفيش حركات في الشهر ده"))+"<small>الربح عند استحقاق الرسوم، بعد التكلفة والمصروفات ونصيب الشركاء. قيمة الباقة عند التفعيل.</small>"}function hs(e){T("رسوم على طالب",[$a(e),["label","البيان",["امتحان","مذكرة","حصة","قسط","رصيد سابق","أخرى"]],["fee","المبلغ","cash","",!0],["more","المجموعة والتاريخ","more"],oa(),["date","الاستحقاق","date",x(),!0]],n=>_("اعتماد الرسوم",ee(n.s)+" • "+n.label+" • "+E(n.fee),()=>f.commit("finance",[{...n,t:"entry",id:P()}],"رسوم")),"مراجعة");let t=()=>Be("g").value=Jr(Be("s").value)||"";Be("s").onchange=t,t()}function Ei(e){T("مصروف",[["label","الفئة",["طباعة","انتقال","إيجار","رواتب","أخرى"]],["expense","المبلغ","cash","",!0],["repeat","ذكّرني كل شهر","check"],["more","تاريخ أو ملاحظة أو مرفق","more"],["date","التاريخ","date",x(),!0],!e&&oa(),["ref","ملاحظة"],["file","مرفق اختياري","file"],["box","الخزنة","text","الرئيسية"]],async t=>{p(t.expense>0,"اكتب المبلغ"),p(t.date<=x(),"راجع تاريخ المصروف"),e&&(t.l=e.id,t.g=e.g),t.file=await on(t.file),_("اعتماد المصروف",t.label+" • "+E(t.expense),()=>f.commit("finance",[{...t,t:"entry",id:P(),cash:-t.expense}],"مصروف"))},"مراجعة")}function wo(e){let t=!e.source&&!e.receipt&&!e.item&&!e.sub&&!e.booking&&!e.partner&&!e.internal&&!e.reverse&&!D("entry").some(n=>n.reverse===e.id||n.appliedTo===e.id);T(e.label,[],()=>{},"إغلاق","<p>"+k([e.date,e.ref,e.box,E(e.cash||e.fee||e.due)].join(" • "))+"</p>"+J(e.file?C("حفظ المرفق",()=>wn(e.file)):"",t&&b("refund")?C("عكس القيد",()=>T("قيد تصحيح",[["reason","السبب","text","",!0]],n=>{let a={...e,id:P(),date:x(),label:"عكس • "+n.reason,reverse:e.id};for(let i of["expense","cash","fee","cost","wallet","paid"])a[i]=-(e[i]||0);f.commit("refund",[a],"عكس قيد",e.id+"-reverse")}),"rotate-ccw","warn"):""))}function yo(){let e=Lt(),t=[...new Set(["الرئيسية",...e.map(n=>n.box)])];return"<h2>الخزائن</h2>"+Ae("حركة خزنة",()=>T("تسجيل حركة",[["type","النوع",["افتتاحي","توريد داخلي","تسوية إضافة","تسوية خصم","إغلاق يومي"]],["box","الخزنة","text","الرئيسية",!0],["to","الخزنة المستلمة للتحويل"],["amount","المبلغ أو الجرد الفعلي","cash","",!0],["reason","البيان"]],n=>{let a={t:"entry",id:P(),box:n.box,internal:!0,label:n.type+" "+n.reason,cash:n.amount},i=[a];n.type==="توريد داخلي"&&(p(n.to&&n.to!==n.box,"اختر خزنة أخرى"),i.push({...a,id:P(),box:n.to}),a.cash*=-1),n.type==="تسوية خصم"&&(a.cash*=-1),n.type==="إغلاق يومي"&&(a.diff=n.amount-U(e.filter(s=>s.box===n.box),"cash"),a.label+=" • فرق "+E(a.diff),a.cash=0),_("تأكيد الحركة",a.label+" • "+E(n.amount),()=>f.commit("finance",i,a.label))}))+t.map(n=>{let a=e.filter(i=>i.box===n);return Y(n,E(U(a,"cash")),()=>M(be,a,n),"wallet")}).join("")}function bo(){return"<h2>السنتر والمساعدون</h2>"+Ae("اتفاق جديد",()=>T("اتفاق",[["name","الاسم","text","",!0],["g","المجموعة",se(G()),null,!0],["base","الأساس",["التحصيل","الاستحقاق","الحضور","الحصة","الساعة","ثابت","تسجيل"]],["rate","نسبة مئوية لأول اختيارين أو مبلغ","text","",!0],["items","احتساب المذكرات","check"]],e=>{e.rate=["التحصيل","الاستحقاق"].includes(e.base)?Number(ae(e.rate)):Gn(e.rate),p(e.rate>0,"راجع القيمة"),f.commit("finance",[{...e,t:"agreement",id:P()}],"اتفاق")},"حفظ","<small>النسب بعد الخصم والرد. الحضور يستبعد التجربة. الثابت مرة لكل فترة تعتمدها.</small>"))+D("agreement").filter(e=>b("finance",e.g)).map(e=>{let t=D("entry").filter(a=>a.partner===e.id),n=$e(t);return"<section><h3>"+k(e.name+" • "+e.base)+"</h3><p>المستحق "+E(n.due)+" • مدفوع "+E(n.settled)+" • متبقي "+E(n.outstanding)+"</p>"+J(C("احتساب فترة",()=>T("فترة الاتفاق",[["start","من","date",x().slice(0,8)+"01",!0],["end","حتى","date",x(),!0]],a=>{p(a.start<=a.end&&!t.some(s=>s.start&&s.start<=a.end&&s.end>=a.start),"فترة متداخلة أو غير صالحة");let i=As(f,e,a.start,a.end);_("إثبات الاستحقاق",E(i),()=>f.commit("finance",[{...a,t:"entry",id:P(),partner:e.id,g:e.g,due:i,label:e.name}],"اتفاق"))})),C("سداد",()=>T("سداد",[["settled","المبلغ","cash",Xe(Math.max(0,n.outstanding))]],a=>{p(a.settled>0&&a.settled<=n.outstanding,"راجع المتبقي"),f.commit("finance",[{...a,t:"entry",id:P(),partner:e.id,g:e.g,cash:-a.settled,label:"سداد "+e.name}],"سداد اتفاق")})))+"</section>"}).join("")}function ko(){let e=D("sub").filter(a=>a.end>=x()&&a.end<=V(x(),30)&&b("finance",a.g)),t=D("booking").filter(a=>a.status==="مؤقت"&&a.until>=x()&&b("finance",a.g)),n=[...e.filter(a=>!a.transferredTo&&!L("log","renew-"+a.id)&&!L("log","family-"+a.familyId)).map(a=>[ee(a.s),a.end,a.familyId?a.share:st(a.plan,L("student",a.s),V(a.end,1))]),...t.map(a=>[a.name,a.until,L("group",a.g).price])];return"<h2>توقعات ٣٠ يومًا</h2><small>بفرض تجديد كل اشتراك وتأكيد الحجوزات المؤقتة بسعر المجموعة.</small>"+de(["الاسم","الموعد","التقدير"],n.map(([a,i,s])=>[a,i,E(s)]))+"<h3>"+E(n.reduce((a,i)=>a+i[2],0))+"</h3>"}function Pi(e="الكل"){let t=["الكل","حجز","استلم ولم يدفع","مدفوع بانتظار التسليم","مكتمل","مجاني","مرتجع"];return"<h2>المذكرات والمخزون</h2>"+J(C("صنف جديد",()=>T("إضافة صنف",[["name","المذكرة","text","",!0],["branch","الفرع","text",f.user.branch||"الرئيسي"],["edition","الإصدار والدفعة"],["initial","الكمية","int",0],["min","إعادة الطلب عند","int",3],["cost","تكلفة النسخة","cash"],["price","سعر البيع","cash"]],n=>f.commit("finance",[{...n,t:"product",id:P()}],"صنف")),"plus"),C("تسليم أو حجز",()=>ps(),"package"))+un().map(n=>{let a=Tn(f,n.id),i=D("order").filter(s=>s.product===n.id&&!s.returned&&s.delivered);return Ce(n,n.name+" • "+n.branch,n.edition+" • هامش "+E(U(i,"price")-i.length*n.cost)+" • تكلفة المجاني "+E(i.filter(s=>!s.price).length*n.cost),()=>T("حركة مخزون",[["label","المعاملة",["توريد","تالف","جرد فعلي","نقل"]],["qty","عدد النسخ","int",1,!0],["to","إلى",[["","اختر للنقل"],...se(un().filter(s=>s.id!==n.id).map(s=>({...s,name:s.name+" • "+s.branch})))]]],s=>{let r=s.label==="جرد فعلي"?s.qty-a:s.label==="توريد"?s.qty:-s.qty;p(r+a>=0,"المخزون لا يكفي");let o=[{...s,t:"movement",product:n.id,id:P(),qty:r}];s.label==="نقل"&&(p(s.to,"حدد الوجهة"),o.push({...o[0],product:s.to,qty:-r,id:P()})),f.commit("finance",o,s.label)}),"package",ke(a+" نسخة"+(a<=n.min?" • اطلب":"")))}).join("")+Ft(t,t.indexOf(e),n=>ge(Pi,t[n]))+D("order").filter(n=>(e==="الكل"||n.status===e)&&un().some(a=>a.id===n.product)).map(n=>Y(ee(n.s),L("product",n.product).name+" • "+n.status,()=>{if(n.returned)return M(be,D("entry").filter(a=>a.item===n.id),"تسوية مرتجع");T("حركة النسخة",[["act","الإجراء",[...n.sold?[]:["تسليم آجل","تسليم ودفع","تسليم من المحفظة","مجاني","دفع"],...n.sold&&!n.delivered?["تسليم"]:[],...n.sold&&n.price&&!n.paid?["دفع","من المحفظة"]:[],...n.sold?["رد"]:[]]]],a=>_("تأكيد",a.act+" • "+ee(n.s),()=>La(f,n,a.act)))},"book-open")).join("")}function un(){return D("product").filter(e=>!f.user.branch||e.branch===f.user.branch)}function ps(e,t){p(un().length,"سجّل صنفًا من المذكرات أولًا"),T("نسخة مذكرة",[["s","الطالب",se(ze()),e,!0],["product","الصنف",se(un().map(n=>({...n,name:n.name+" • "+n.branch+" "+E(n.price)})))],["act","الإجراء",["حجز","تسليم آجل","تسليم ودفع","تسليم من المحفظة","دفع","مجاني"]]],n=>_("مراجعة النسخة",ee(n.s)+" • "+n.act,()=>{var a;return La(f,{...n,id:P(),l:t,g:(a=L("lesson",t))==null?void 0:a.g},n.act)}))}var Wn=["الاسم","الهاتف","الصف","الكود"];function yt(e,t,n="Excel"){f.require("export"),f.commit("export",[],"تصدير "+e),n==="Excel"?ln(e+".xlsx","application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",Fs(t)):ln(e+".csv","text/csv",Rs(t))}function vo(e=ze()){let t=n=>D("member","s",n.id).filter(a=>{var i;return Ye(a,x())&&b("read",a.g,n.id)&&!((i=L("group",a.g))!=null&&i.archived)}).map(a=>F(a.g)).join(" • ");T("تصدير الكشف",[["type","الصيغة",["Excel","CSV"]],["phone","تضمين أرقام الهواتف","check"]],n=>yt("الطلاب",[[...Wn,"المجموعة",...n.phone?["هاتف الطالب"]:[]],...e.map(a=>[a.name,n.phone?a.phone:"",a.grade,a.code,t(a),...n.phone?[a.studentPhone]:[]])],n.type),"تصدير",X(e.length+" طالب"))}function Ii(e){if(!G().length)return Qe();T("استيراد طلاب",[["g","المجموعة",se(G()),e,!0],["file","ملف CSV أو XLSX","file","",!0]],async t=>{p(t.file.size<=5e6,"الحد ٥ ميجا");let[n,...a]=Hs(new Uint8Array(await t.file.arrayBuffer()));p(n&&a.length,"لم يتم العثور على صفوف");let i=n.map((o,l)=>[l,o||"عمود "+(l+1)]),s=(o,l)=>{let c=n.findIndex(u=>o.test(K(u)));return c<0?l&&n.length<=l?"":l:c},r=[/اسم|name/,/هاتف|تليفون|موبايل|رقم|phone|mobile/,/صف|مرحله|grade|class/,/كود|code/];T("مطابقة الأعمدة",["name","phone","grade","code"].map((o,l)=>[o,Wn[l],l?[["","تجاهل"],...i]:i,s(r[l],l)]),o=>{let{accepted:l,errors:c}=Da(a,o,ze());T("مراجعة الاستيراد",[],()=>Oi(t.g,l,"استيراد"),"إضافة "+l.length+" طالب","<p>المرفوض "+c.length+" • تشابه الاسم أو الهاتف لا يدمج الطلاب</p>"+de(["الاسم","الهاتف","تنبيه"],l.slice(0,80).map(u=>[u.name,u.phone,u.similar?"تشابه":""]))+(c.length?de(["صف","الاسم","الهاتف","المشكلة"],c.slice(0,50))+(b("export")?C("تقرير المرفوض",()=>yt("المرفوض",c,"CSV")):""):""))},"معاينة")},"التالي",X("أول صف في الملف لازم يكون عناوين الأعمدة.")+(b("export")?C("قالب Excel",()=>yt("قالب",[Wn]),"download"):""))}function Oi(e,t,n){p(t.length,"لا توجد صفوف جديدة");let a=x(),i=D("booking","g",e).filter(c=>c.status==="مؤقت"&&c.until>=a),s=L("group",e),r=t.length+f.members(e).length+i.length,o=[];s.capacity<r&&(p($(),"عدّل السعة قبل الاستيراد"),o.push({...s,capacity:r}));let l=q().serial||0;for(let{similar:c,...u}of t){let d=P();o.push({...u,grade:u.grade||s.grade,t:"student",id:d,start:a,code:String(1e3+ ++l),token:P()},{t:"member",s:d,g:e,id:P(),start:a})}f.commit("roster",[...o,{...q(),serial:l}],n),pe("اتضاف "+t.length+" طالب")}function Co(e){return e.split(`
`).map(t=>{var s;let n=ae(t).replace(/[\u200e\u200f\u202a-\u202e\u2066-\u2069]/g,""),a=((s=n.match(/(\+|00)?\d[\d\s-]{5,17}\d/))==null?void 0:s[0])||"";return[n.replace(a," ").replace(/^\s*\d{1,3}\s*[-.)•–:\\/]*\s*/,"").replace(/[\t,،;|]+/g," ").replace(/^[\s•*–.-]+|[\s•–.:-]+$/g,"").replace(/\s+/g," "),a]}).filter(t=>t[0]||t[1])}function la(e){if(!G().length)return Qe();T("لصق قايمة أسماء",[["g","المجموعة",se(G()),e,!0],["names","اكتب كل طالب في سطر، ورقم ولي الأمر جنبه لو موجود","area","",!0]],t=>{let{accepted:n,errors:a}=Da(Co(t.names),{name:0,phone:1},ze()),i=n.map(({importKey:r,...o})=>o),s=L("group",t.g).capacity<i.length+f.members(t.g).length;T("مراجعة الأسماء",[],()=>Oi(t.g,i,"إضافة أسماء"),"إضافة "+i.length+" طالب",X(F(t.g)+(s?" • السعة هتزيد علشان تكفي العدد":""))+de(["الاسم","الهاتف","تنبيه"],i.map(r=>[r.name,r.phone,r.similar?"اسم أو رقم مشابه موجود":""]))+(a.length?"<p>سطور محتاجة مراجعة</p>"+de(["سطر","الاسم","الهاتف","المشكلة"],a.map(([r,...o])=>[r-1,...o])):""))},"مراجعة",X("مثال: أحمد محمد 01012345678 — تقدر تنسخ القايمة من واتساب أو إكسل وتلصقها هنا.")),Be("names").rows=8}async function on(e,t=!1){if(!e)return null;let n=H?H.attachmentLimit():2e6;p(e.size<=n,n<2e6?"ذاكرة محدودة • الحد ١٨٠ كيلوبايت للمرفق":"الحد ٢ ميجا للملف"),t&&p(["image/png","image/jpeg","image/webp"].includes(e.type),"اختر PNG أو JPEG أو WebP");let a=xt(new Uint8Array(await e.arrayBuffer()));return t?"data:"+e.type+";base64,"+a:{data:a,name:e.name,type:e.type}}function wn(e){ln(e.name,e.type||"application/octet-stream",Wt(e.data))}function za(e=!1){f.require("owner"),T("نسخة مشفّرة",[["pass","كلمة مرور • ٨ أحرف على الأقل","password","",!0],["repeat","التأكيد","password","",!0],["files","تضمين المرفقات والصور","check",!0]],async t=>{p(t.pass.length>=8&&t.pass===t.repeat,"راجع كلمة المرور والتأكيد");let n=f.rows();t.files||(n=n.filter(i=>i.t!=="pdf")),t.files||(n=JSON.parse(JSON.stringify(n,(i,s)=>["photo","file","logo","sign","image","audio"].includes(i)?void 0:s)));let a=await zs(n,t.pass);if(e===!0){p(H&&ye==="main"&&$()&&!He,"اختر الدفتر الأساسي"),H.driveBackup(xt(a)),f.commit("owner",[],"طلب حفظ نسخة مشفرة على Drive");return}ln("LessonBook-"+x()+".lbk","application/octet-stream",a),f.commit("owner",[{...q(),backupAttempt:x()}],"إنشاء نسخة")},e===!0?"فتح Google Drive":"اختيار مكان الحفظ",(e===!0?"<p>اختر حسابك ومجلدك ثم اضغط حفظ في Drive. راجع اكتمال الرفع قبل حذف أي بيانات.</p>":"")+"<p>فقدان كلمة المرور يمنع استعادة النسخة. احتفظ بها منفصلة واختبر الملف بعد الحفظ.</p>")}function zi(){f.require("owner"),T("استعادة نسخة",[["file","اختر ملف lbk","file","",!0],["pass","كلمة مرور النسخة","password","",!0]],async e=>{let t;try{t=await Ns(new Uint8Array(await e.file.arrayBuffer()),e.pass)}catch{throw Error("تعذّر التحقق من الملف أو كلمة المرور. البيانات لم تتغير.")}Ni(t)},"تحقق ومعاينة")}function Ni(e){let t=new $t(e);p(t.cfg.name,"لا توجد نسخة محفوظة"),_("استبدال الدفتر",t.cfg.name+" • "+t.cfg.currency+" • صافي النقد "+($e(t.all("entry")).cash/10**Zt(t.cfg.currency)).toFixed(Zt(t.cfg.currency))+" • "+t.all("student").length+" طالب • "+t.all("lesson").length+" حصة • "+t.all("entry").length+" حركة. ستحل النسخة محل البيانات الحالية.",()=>{!H&&ye==="main"&&Fn("safety",f.rows(),!0);let n=e.map(a=>a.t==="settings"?{...a,bio:!1,notify:!1,alerts:!1}:a);Fn(ye,n,!0),It(ye)},"تأكيد الاستعادة")}async function yn(e,t){return p(/^\d{4,12}$/.test(ae(e)),"اكتب من ٤ إلى ١٢ رقمًا"),xt(await In(ae(e),new TextEncoder().encode(t)))}var Z=(e,t)=>te()?t:e;function Ri(){return f.require("owner"),'<h2>الإعدادات</h2><div class="menuList">'+Y(Z("بيانات المدرّس","Teacher profile"),Z("الاسم والتواصل والشعار والتوقيع والكارنيه","Name, contact, logo, signature and card"),()=>pt("profile"),"user-round")+Y(Z("الأمان","Security"),Z("تسجيل الدخول والرمز والبصمة وصلاحيات المستخدمين","Sign-in, PIN, biometrics and permissions"),()=>M(Fi),"shield-check")+Y(Z("المظهر واللغة","Display and language"),Z("اللون والخط وحجمه ولغة التطبيق","Colors, font, text size and language"),()=>pt("display"),"sun")+Y(Z("النسخ والاستعادة","Backup and restore"),Z("حفظ الدفتر واسترجاعه وتذكير النسخ","Save, restore and schedule reminders"),()=>M(Na),"database")+(H&&ye==="main"?Y(Z("الإشعارات","Notifications"),Z("الحصص والامتحانات والزيارات","Lessons, exams and visits"),()=>pt("alerts"),"bell"):"")+Y(Z("تفضيلات الدفتر","Ledger preferences"),Z("العملة والتوقيت والأقسام الظاهرة","Currency, time zone and visible tools"),()=>pt("ledger"),"settings")+"</div>"+J(C("سياسة الخصوصية",Ms,"shield-check","link"),C("عن المطوّر",xs,"user-round","link"))}function Fi(){return f.require("owner"),"<h2>"+Z("الأمان","Security")+"</h2>"+$o()+'<div class="menuList">'+Y(Z("الرمز والبصمة","PIN and biometrics"),Z("تعيين رمز المالك ووقت القفل التلقائي","Owner PIN and automatic lock"),()=>pt("security"),"lock")+Y("المستخدمون",Z("الدعوات والأدوار وصلاحيات الوصول","Invitations, roles and access"),()=>M(Hi),"users")+Y("سجل التدقيق",Z("راجع من نفّذ كل عملية ووقت تنفيذها","Review who did what and when"),()=>M(Ho),"clipboard-list")+(q().pin?Y("قفل وتبديل",Z("اقفل الدفتر أو ادخل بحساب آخر","Lock or switch users"),ca,"lock"):"")+"</div>"}function Na(){return f.require("owner"),"<h2>"+Z("النسخ والاستعادة","Backup and restore")+'</h2><div class="menuList">'+Y("نسخة احتياطية",Z("حفظ ملف مشفّر بكلمة مرور","Save an encrypted file"),()=>za(),"download")+(H&&ye==="main"?Y("نسخة على Google Drive",Z("اختر الحساب والمجلد في Drive","Choose your Drive account and folder"),()=>za(!0),"upload"):"")+Y("استعادة نسخة",Z("اختيار ملف ومراجعة البيانات قبل الاستبدال","Review a file before restoring"),zi,"rotate-ccw")+Y(Z("تذكير النسخ","Backup reminders"),Z("تحديد عدد الأيام بين التذكيرات","Choose the interval in days"),()=>pt("backup"),"bell")+(ye==="main"?Y("العودة لنسخة الأمان",Z("مراجعة الدفتر السابق للاستعادة","Review the previous ledger"),()=>Ni(Ga("safety")),"database"):"")+"</div>"}function pt(e){var c;f.require("owner");let t=q(),n={profile:[Z("بيانات المدرّس","Teacher profile"),"name specialty center contact location logo clearLogo sign color"],display:[Z("المظهر واللغة","Display and language"),"mode language fontFace fontScale fontPreview theme"],security:[Z("الرمز والبصمة","PIN and biometrics"),"pin bio timeout"],ledger:[Z("تفضيلات الدفتر","Ledger preferences"),"currency tz scoring stock visits bookings"],backup:[Z("تذكير النسخ","Backup reminders"),"remind"],alerts:[Z("الإشعارات","Notifications"),"alerts lead notify"]},[a,i]=n[e],s=[["mode",te()?"Appearance":"المظهر",[!H&&["",te()?"Follow the device":"حسب الجهاز"],["light",te()?"Light":"فاتح"],["dark",te()?"Dark":"غامق"]].filter(Boolean),t.mode||(H?"light":"")],["language","لغة التطبيق • Language",[["ar","العربية"],["en","English"]],t.language||"ar"],["fontFace",te()?"App font":"خط التطبيق",[["noto",te()?"Noto (default)":"دفترينو • Noto"],["cairo","Cairo"],["phone",te()?"Follow phone font":"اتباع خط الهاتف"]],t.fontFace||"noto"],["fontScale",te()?"Text size":"حجم الخط",ya.map((u,d)=>[String(u),(te()?["Small","Default","Medium","Large","Extra large"]:["صغير","افتراضي","متوسط","كبير","كبير جدًا"])[d]+" • "+u+"%"]),t.fontScale||"100"],["fontPreview",'<div class="fontPreview"><small>'+(te()?"Preview":"معاينة الخط")+"</small><strong>"+(te()?"Today’s attendance":"كشف حضور اليوم")+"</strong><div>"+(te()?"Present 18 • Absent 2":"حاضر ١٨ • غائب ٢")+"</div></div>","html"],["theme","لون التطبيق",Object.entries(Yt).map(([u,d])=>[u,d[0]]),t.theme||"daftarino"],["name","اسم المدرس","text",t.name,!0],["specialty","المادة والتخصص","text",t.specialty],["center","اسم السنتر","text",t.center],["contact","هاتف التواصل المطبوع","tel",t.contact],["location","العنوان المختصر","text",t.location],["logo","الشعار من ملف","file"],t.logo&&["clearLogo","حذف الشعار","check"],["color","لون الكارنيه","color",t.color||"#503CE4"],["currency","العملة",["EGP","SAR","AED","KWD","BHD","OMR","JOD","QAR","TND","MAD","IQD","LYD","USD"],t.currency],["tz","المنطقة الزمنية",["Africa/Cairo","Asia/Riyadh","Asia/Dubai","Asia/Kuwait","Asia/Amman","Asia/Baghdad","Africa/Tunis","Africa/Casablanca","UTC"],t.tz],["sign","التوقيع من ملف","file"],(H==null?void 0:H.supportsBio())&&["bio","السماح لأي بصمة مسجلة بالجهاز بفتح حساب المالك","check",t.bio],["pin","تعيين رمز المالك أو تغييره","password"],["timeout","القفل بعد دقائق من الخمول","int",t.timeout||5],["remind","تذكير النسخ بالأيام","int",t.remind||7],H&&ye==="main"&&["notify","تنبيه التحرك للزيارات • توقيت تقريبي حسب النظام","check",t.notify],H&&ye==="main"&&["alerts","تذكير الحصص والمراجعات والامتحانات","check",t.alerts],H&&ye==="main"&&["lead","قبل الموعد بالدقائق","int",(c=t.lead)!=null?c:60],...["scoring","stock","visits","bookings"].map((u,d)=>[u,["إظهار أزرار التقييم في كشف الحصة","إظهار المخزون","إظهار الزيارات","إظهار الحجوزات"][d],"check",t[u]!==!1])];if(T(a,i.split(" ").map(u=>s.find(d=>d&&d[0]===u)),async u=>{if(e==="ledger")p(u.currency===t.currency||!D("entry").length&&!G().length,"لا تغيّر عملة دفتر له أسعار أو حركات");else if(e==="security"){p(u.timeout>=1,"حدّد دقيقة واحدة على الأقل للقفل"),p(!u.bio||u.pin||t.pin,"عيّن رمز المالك قبل تفعيل البصمة");let d=u.pin?P():t.salt;u.pin=u.pin?await yn(u.pin,d):t.pin,u.salt=d}else if(e==="profile"){u.logo=u.logo?await ga(u.logo):u.clearLogo?null:t.logo,delete u.clearLogo;for(let d of["specialty","center","contact","location"])p(u[d].length<=60,"اختصر بيانات الطباعة إلى ٦٠ حرفًا لكل سطر");u.sign=await on(u.sign,!0)||t.sign}else e==="backup"&&p(u.remind>=1,"حدّد يومًا واحدًا على الأقل");f.commit("owner",[{...q(),...u}],"إعدادات • "+a),(e==="alerts"||e==="ledger")&&Ea(!!(u.alerts||u.notify))},"حفظ",e==="profile"?'<section class="identity">'+(t.logo?'<img class="previewPic" src="'+k(t.logo)+'">':tt("user-round"))+"<strong>"+k(t.name)+"</strong>"+Cs()+"</section><small>تظهر هذه البيانات على المطبوعات. اترك البيانات الخاصة فارغة.</small>":e==="display"?'<div class="swatches">'+Object.entries(Yt).map(([u,d])=>'<button type="button" style="background:'+d[1]+'" aria-label="'+k(d[0])+'" data-a="'+Bt(()=>{R.querySelector("[name=theme]").value=u,R.querySelector(".fontPreview").style.borderColor=d[1]})+'"></button>').join("")+"</div>":e==="security"?"<small>اترك الرمز فارغًا للاحتفاظ بالرمز الحالي.</small>":""),e!=="display")return;let r=R.querySelector("[name=fontFace]"),o=R.querySelector("[name=fontScale]"),l=()=>ba(R.querySelector(".fontPreview"),r.value,o.value);r.onchange=o.onchange=l,l()}function ca(){if(!q().pin)return pe("عيّن رمز المالك من الإعدادات أولًا");en={},He=!0,Pe=[],an()}var ti=0;function Mo(){tn.innerHTML='<div class="welcome">'+Yn(!0)+"<h2>دفتر مقفول</h2>"+Ae("تسجيل الدخول",xo,"lock")+"</div>"}var Pt=null;function xo(){let e=q().bio&&(H==null?void 0:H.supportsBio());function t(){if(!(!He||!e||!R.open)){Pt=R.querySelector("form");try{H.bio()}catch{Pt=null,pe("تعذّر فتح البصمة، استخدم الرمز")}}}let n=q(),a=[{name:"المالك",id:"owner",role:"مالك",pin:n.pin,salt:n.salt},...D("user").filter(i=>!i.disabled&&!i.invite)];if(T("تسجيل الدخول",[["id","المستخدم",se(a)],["pin","الرمز","password","",!0]],async i=>{p(Date.now()>=ti,"انتظر قليلًا");let s=a.find(r=>r.id===i.id);if(await yn(i.pin,s.salt)!==s.pin)throw ti=Date.now()+2500,Error("رمز غير صحيح");f.user=s,He=!1,vn=Date.now(),Ne=!1,Ht()},"فتح",J(e?C("بصمة المالك",t,"lock"):"",C("استخدام دعوة",So))),e){let i=R.querySelector("[name=id]"),s=R.querySelector(".wrap button");i.onchange=()=>{Pt=null,s.style.display=i.value==="owner"?"":"none"},t()}}function Hi(){return f.require("owner"),"<h2>المستخدمين</h2>"+X("كل مستخدم له رمز وصلاحيات على قد شغله، ومن غير ما يشوف باقي الدفتر.")+Ae("دعوة مستخدم",()=>{p(q().pin,"عيّن رمز المالك أولًا"),T("دعوة محلية",[["name","الاسم","text","",!0],["role","الدور",Object.keys(ja).slice(1)],["branch","الفرع • إلزامي لمدير الفرع"],["g","نطاق المجموعة",[["","كل المجموعات"],...se(G())]],["ids","أكواد الأبناء مفصولة بمسافات"],["collect","السماح للمساعد بالتحصيل","check"],["box","الخزنة"]],async e=>{let t=["طالب","ولي أمر"].includes(e.role),n=t?ze().filter(s=>ae(e.ids).split(/[ ,،]+/).includes(s.code)).map(s=>s.id):null;p(!t||n.length&&(e.role!=="طالب"||n.length===1),"راجع الأكواد"),p(e.role!=="مدير فرع"||e.branch,"حدد الفرع"),p(e.role!=="مدرس"||e.g,"حدد مجموعة المدرس");let a=String(1e5+crypto.getRandomValues(new Uint32Array(1))[0]%9e5),i=P();f.commit("owner",[{...e,t:"user",id:P(),children:n,groups:e.g?[e.g]:[],collect:e.role==="مساعد"&&e.collect,salt:i,invite:await yn(a,i),expires:Date.now()+36e5}],"دعوة"),_("رمز الدعوة • ساعة واحدة",a+" • استخدمه على هذا الجهاز من شاشة القفل",()=>{})})},"user-plus")+D("user").map(e=>Ce(e,e.name,e.role+" • "+(e.disabled?"موقوف":e.invite?"دعوة":"نشط"),()=>_("تغيير الوصول",e.disabled?"إعادة تفعيل":"إيقاف وإلغاء الدعوة",()=>f.commit("owner",[{...e,disabled:!e.disabled,expires:0}],"وصول")),"shield-check")).join("")}function So(){T("تفعيل دعوة",[["code","رمز الدعوة","password","",!0],["pin","رمزك الجديد","password","",!0]],async e=>{for(let t of D("user").filter(n=>n.invite&&!n.disabled&&n.expires>Date.now()))if(await yn(e.code,t.salt)===t.invite){let n={...t,invite:null,pin:await yn(e.pin,t.salt)};f.commit("read",[n],"تفعيل محلي"),pe("تم التفعيل • سجّل الدخول");return}throw Error("دعوة غير صالحة")})}for(let e of["pointerdown","keydown","input"])document.addEventListener(e,()=>vn=Date.now());setInterval(()=>{!He&&q().pin&&Date.now()-vn>(q().timeout||5)*6e4&&ca()},1e4);window.pauseApp=()=>On=Date.now();window.resumeApp=()=>{On&&q().pin&&Date.now()-On>(q().timeout||5)*6e4&&ca(),On=null};var Aa=["A","B","C","D"];function Gi(){return f.require("grade"),"<h2>بنك الأسئلة</h2>"+Ae("سؤال جديد",()=>ni())+D("question").filter(e=>!e.g||b("grade",e.g)).map(e=>Ce(e,e.name,e.lesson+" • "+e.level+" • "+e.points,()=>ni(e),"book-open")).join("")}function ni(e={}){var t;T("السؤال",[["name","نص السؤال والمعادلة","area",e.name,!0],["type","النوع",["اختيار","صح أو خطأ","أكمل","مقالي"],e.type],["subject","المادة","text",e.subject],["grade","الصف","text",e.grade],["chapter","الباب","text",e.chapter],["lesson","الدرس","text",e.lesson],["level","الصعوبة",["سهل","متوسط","صعب"],e.level],["points","الدرجة","int",e.points||1,!0],["choices","البدائل • كل بديل في سطر","area",(t=e.options)==null?void 0:t.join(`
`)],["key","رقم الاختيار الصحيح أو الإجابة","text",e.key,!0],["explain","التفسير","area",e.explain],["mix","السماح بخلط الاختيارات","check",e.mix],["image","صورة من ملف","file"]],async n=>{n.options=n.type==="اختيار"?n.choices.split(`
`).filter(Boolean):n.type==="صح أو خطأ"?["صح","خطأ"]:[],n.key=ae(n.key),p(n.points>0&&(n.type!=="اختيار"||n.options.length>=2)&&(!n.options.length||n.options[+n.key-1]),"راجع الاختيارات والمفتاح والدرجة"),n.image=await on(n.image,!0)||e.image,f.commit("grade",[{...n,t:"question",id:e.id||P()}],"سؤال")})}function Vi(e){f.require("grade",e);let t=D("exam").filter(n=>(!e||n.g===e)&&b("grade",n.g)).sort((n,a)=>(a.date+(a.time||"")).localeCompare(n.date+(n.time||"")));return"<h2>الامتحانات</h2>"+(e?X(F(e)):"")+Ae("امتحان جديد",()=>jo(e),"plus")+J(e?C("كشف الدرجات",()=>M(pa,e),"clipboard-list"):"",C("بنك الأسئلة",()=>M(Gi),"book-open"))+(ce(t.map(n=>{let a=D("result","g",n.g).filter(i=>i.exam===n.id).length;return Ce(n,n.name,[!e&&F(n.g),W(n.date),a?"اترصد "+a:""].filter(Boolean).join(" • "),()=>M(da,n.id),"file-text",ke(n.published?"معتمد":a?"لسه متعتمدش":"من غير درجات"))}))||Q("لسه مفيش امتحانات"))}function jo(e){p(G().length,"أضف مجموعة أولًا");let t=D("question");T("إعداد الامتحان",[["g","المجموعة",se(G()),e,!0],["name","الاسم","text","",!0],["date","التاريخ","date",x(),!0],["time","الساعة","time","16:00",!0],["max","الدرجة الكلية","int",20],["more",t.length?"أسئلة من البنك والمدة":"المدة والتعليمات","more"],["duration","الدقائق","int",60,!0],["instructions","التعليمات","area"],...t.length?[["count","عدد أسئلة عشوائية • صفر للاختيار اليدوي","int",0],["lesson","قيد الدرس"],["subject","قيد المادة"],["grade","قيد الصف"],["level","قيد الصعوبة",["","سهل","متوسط","صعب"]],...t.map((n,a)=>["q"+a,n.name,"check"])]:[]],n=>{let a=n.count?Tt(t.filter(s=>["lesson","subject","level","grade"].every(r=>!n[r]||s[r]===n[r]))).slice(0,n.count):t.filter((s,r)=>n["q"+r]);p(a.length>=(n.count||0),"المتاح "+a.length+" أسئلة فقط"),p(n.duration&&(a.length||n.max),"راجع المدة والدرجة");let i={...n,t:"exam",id:P(),models:qs(a),max:a.length?U(a,"points"):n.max};_("تثبيت الامتحان",[n.name,a.length&&a.length+" سؤال",i.max+" درجة",Ge(n.date)+" "+he(n.time)].filter(Boolean).join(" • "),()=>{f.commit("grade",[i],"امتحان"),M(da,i.id)})},"مراجعة")}function da(e,t="A"){var c;let n=L("exam",e);f.require("grade",n.g);let a=n.models[t],i=ve(n.g,n.date),s=D("result","g",n.g).filter(u=>u.exam===e),r=Es(s),o={};for(let u of r)(c=u.scores)==null||c.forEach((d,h)=>{let m=n.models[u.code][h];d<m.points&&(o[m.name]=(o[m.name]||0)+1)});let l=[0,0,0,0];return r.forEach(u=>l[Math.min(3,Math.floor(u.total*4/n.max))]++),"<h2>"+k(n.name)+'</h2><div class="row">'+ke(n.published?"معتمد":"نتائج خاصة")+'<small class="grow">'+k([F(n.g),W(n.date),n.time&&he(n.time),"من "+n.max].filter(Boolean).join(" • "))+"</small></div>"+(n.published?J(b("report",n.g)?C("ابعت النتيجة للأسر",()=>vs(n.g,"نتيجة"),"message-circle","primary"):"",C("كشف الدرجات",()=>M(pa,n.g),"clipboard-list")):J(C("إدخال جماعي",()=>Bo(n,i,t),"layout-grid",r.length?"soft":"primary"),r.length?C("اعتماد",()=>_("نشر النتائج محليًا","تظهر الدرجات المرصودة للحسابات المرتبطة، ويُقفل التعديل.",()=>f.commit("grade",[{...n,published:!0}],"اعتماد النتائج")),"check","primary"):""))+(a.length?Ft(Aa,Aa.indexOf(t),u=>ge(da,e,Aa[u]))+J(C("الأسئلة",()=>M(ai,n,t,!1),"printer"),C("المفتاح",()=>M(ai,n,t,!0),"check"),C("ورقة تظليل",()=>M(()=>kt("تظليل "+t,'<img style="width:100%;max-height:230mm;object-fit:contain" src="'+Ba(n,t).toDataURL()+'">')),"scan-line"),n.published?"":C("تصحيح OMR",()=>Do(n,t),"scan-line")):"")+(r.length?'<section><div class="row"><span class="grow">نسبة النجاح</span><b>'+Math.round(r.filter(u=>u.total>=n.max/2).length/r.length*100)+"٪ من "+r.length+"</b></div>"+de(["أقل من ٢٥٪","٢٥–٤٩","٥٠–٧٤","٧٥ فأكثر"],[l])+(Object.keys(o).length?de(["السؤال","أخطاء"],Object.entries(o).sort((u,d)=>d[1]-u[1])):"")+"</section>":"")+re("الطلاب",C("المؤقت",()=>Lo(n),"timer","link"))+ce(i.map(u=>{var h;let d=L("result",e+u.id);return Y(u.name,d?d.status==="مرصود"?d.total+" / "+d.max+" • ترتيب "+((h=r.find(m=>m.s===u.id))==null?void 0:h.rank):d.status:"غير مرصود",()=>n.published?M(De,u.id,3):Yi(n,u,t),"graduation-cap")}))}function ai(e,t,n){return f.require("grade",e.g),kt(e.name+" • "+t+(n?" • نموذج الإجابة":""),"<p>الاسم ..................................   الكود ..................</p><p>"+k(e.instructions)+" • "+e.duration+" دقيقة • "+e.max+" درجة</p>"+e.models[t].map((a,i)=>'<section class="question"><b>'+k(i+1+". "+a.name+" ("+a.points+")")+"</b>"+(a.image?'<div><img src="'+k(a.image)+'"></div>':"")+"<p>"+k(n?a.key+" • "+a.explain:a.options.length?a.options.map((s,r)=>r+1+" ـ "+s).join("     "):"........................................................................")+"</p></section>").join(""))}function Lo(e){let t=Date.now()+e.duration*6e4;R.innerHTML='<div style="display:grid;place-items:center;height:85vh"><h2>'+k(e.name)+'</h2><h1 id="count" style="font-size:4rem"></h1>'+C("خروج",()=>R.close())+"</div>",R.showModal();let n=()=>{let i=Math.max(0,Math.ceil((t-Date.now())/1e3));le("#count").textContent=Math.floor(i/60)+":"+String(i%60).padStart(2,"0")};n();let a=setInterval(n,500);R.onclose=()=>{clearInterval(a),R.onclose=null,R.style=""},R.style="max-height:100%;height:100%;border-radius:0"}function Ui(e,t,n,a){return p(!L("exam",e.id).published,"تم الاعتماد"),{t:"result",id:e.id+t.id,s:t.id,g:e.g,exam:e.id,code:n,date:e.date,max:e.max,status:"مرصود",...a}}function Bo(e,t,n){T("الدرجات من "+e.max,t.map((a,i)=>{var s,r;return["s"+i,a.name+" • "+a.code,"text",(r=(s=L("result",e.id+a.id))==null?void 0:s.total)!=null?r:""]}),a=>{let i=[];t.forEach((s,r)=>{var c;let o=ae(a["s"+r]);if(!o)return;let l=+o;p(Number.isFinite(l)&&l>=0&&l<=e.max,"راجع "+s.name),((c=L("result",e.id+s.id))==null?void 0:c.total)!==l&&i.push(Ui(e,s,n,{total:l}))}),i.length&&f.commit("grade",i,"درجات")},"حفظ","<small>اترك الخانة فارغة لتظل النتيجة كما هي</small>")}function Yi(e,t,n,a){let i=e.models[n];T(t.name+" • "+n,[!a&&["status","الحالة",["مرصود","غائب","معفى"]],...i.flatMap((s,r)=>{var o;return[a&&["",'<img src="'+a[r].crop+'"><b class="error">'+k(a[r].reason)+"</b>","html"],["q"+r,r+1+" • "+s.name+(s.options.length?"":" من "+s.points),s.options.length?[["","راجع"],["0","بلا إجابة"],...s.options.map((l,c)=>[c+1,l])]:"text",(o=a==null?void 0:a[r].answer)!=null?o:"",!!a]]}),!i.length&&["total","الدرجة من "+e.max,"text"]],s=>{var o;let r={status:s.status||"مرصود"};r.status==="مرصود"&&(i.length?Object.assign(r,Ts(i,i.map((l,c)=>ae(s["q"+c])))):(p(s.total!==""&&+ae(s.total)>=0&&+ae(s.total)<=e.max,"راجع الدرجة"),r.total=+ae(s.total))),_("تأكيد الدرجة",t.name+" • "+n+" • "+((o=r.total)!=null?o:r.status)+" / "+e.max,()=>f.commit("grade",[Ui(e,t,n,r)],"درجة"))},"مراجعة")}function Do(e,t){Ba(e,t);let n=async i=>{let s=await createImageBitmap(i.file),r=document.createElement("canvas"),o=Math.min(1,1800/s.height);r.width=s.width*o,r.height=s.height*o,r.getContext("2d").drawImage(s,0,0,r.width,r.height),s.close();let l=Os(r,e,t);r.width=0,Yi(e,L("student",i.s),t,l)},a=H!=null&&H.hasCamera()?C("تصوير ورقة الإجابات",()=>{let i=R.querySelector("form"),s=i.elements.namedItem("s").value;p(s,"اختر طالبًا أولًا"),window.omrCapture=r=>{window.omrCapture=void 0,R.open&&i.isConnected&&!He&&n({s,file:new Blob([Wt(r)],{type:"image/jpeg"})}).catch(pn)},H.omr()},"scan-line"):"";T("تصحيح ورقة "+t,[["s","اختر الطالب يدويًا",se(ve(e.g,e.date)),null,!0],["file","صورة كاملة للورقة","file","",!0],["",a,"html"]],n,"قراءة محلية","<small>تجريبي لقالب التطبيق فقط. راجع كل إجابة قبل اعتمادها. لا تُحفظ الصورة في الدفتر.</small>")}function Ao(e){var o,l;let t=D("unit","g",e),n=t.filter(c=>c.completed),a=U(t,"weight"),i=a?Math.round(U(n,"weight")*100/a):0,s=Ve().filter(c=>c.g===e&&c.date>=x()&&!c.closed),r=a-U(n,"weight");return"<h2>المنهج • "+k(F(e))+"</h2><section>"+i+"٪ • آخر درس "+k(((o=n.sort((c,u)=>c.at.localeCompare(u.at)).slice(-1)[0])==null?void 0:o.name)||"—")+bn(i)+"المتاح "+s.length+" • المتبقي "+r+" • "+(r?((l=s[r-1])==null?void 0:l.date)||"المواعيد لا تكفي للخطة":"اكتملت الخطة")+"</section>"+Ae("درس جديد",()=>T("المنهج",[["term","الفترة","text","الترم الأول"],["chapter","الوحدة والباب"],["name","الدرس","text","",!0],["weight","الحصص المخططة","int",1,!0]],c=>{p(!t.some(u=>u.term===c.term&&u.chapter===c.chapter&&K(u.name)===K(c.name)),"الدرس مسجل"),f.commit("teach",[{...c,t:"unit",id:P(),g:e}],"منهج")}))+t.map(c=>Ce(c,c.name,c.term+" • "+c.chapter,()=>_("تحديث التقدم",c.completed?"إعادة الدرس للخطة":"إتمام الدرس",()=>f.commit("teach",[{...c,completed:!c.completed}],"تقدم")),"book-open",ke(c.completed?"اكتمل":"مخطط"))).join("")}var Nn=["لم يحِن موعده","مسلّم","متأخر","غير مسلّم","معفى"];function ua(e,t){let n=ve(e),a=L("lesson",t);return"<h2>الواجبات</h2>"+X(F(e))+(a?C(a.topic?"الدرس: "+a.topic:"تسجيل الدرس",()=>Mi(a),"book-open","soft full"):"")+Ae("واجب جديد",()=>{var i;p(n.length,"ضيف طلاب للمجموعة الأول"),T("واجب جديد",[["name","الوصف والصفحات","area","",!0],["due","آخر موعد","date",((i=Ci(e,t))==null?void 0:i.date)||V(x(),3),!0],["more","الدرجة والمرفق والطلاب","more"],["max","الدرجة","int",10],["file","مرفق","file"],...n.map((s,r)=>["s"+r,s.name,"check",!0])],async s=>{let r=n.filter((o,l)=>s["s"+l]).map(o=>o.id);p(r.length,"اختر الطلاب"),f.commit("teach",[{t:"hw",g:e,l:t,id:P(),targets:r,name:s.name,due:s.due,max:s.max,file:await on(s.file)}],"واجب")})})+(ce(D("hw","g",e).slice().sort((i,s)=>s.due.localeCompare(i.due)).map(i=>{let s=i.targets.filter(r=>[1,2].includes(ms(i,r).status)).length;return Ce(i,i.name,"آخر موعد "+W(i.due)+" • سلّم "+s+" من "+i.targets.length,()=>M(qo,i.id),"notebook-pen")}))||Q("لسه مفيش واجبات"))}function ms(e,t){let n=L("task",e.id+t)||{t:"task",id:e.id+t,g:e.g,s:t,hw:e.id,status:0};return!n.status&&e.due<x()?{...n,status:3}:n}function qo(e){let t=L("hw",e),n=t.targets.filter(r=>L("student",r)&&!L("student",r).trash).map(r=>ms(t,r)).sort((r,o)=>mt(L("student",r.s),L("student",o.s))),a=n.filter(r=>!L("task",r.id)),i=(r,o)=>{f.commit("teach",[{...r,...o}],"تسليم"),ue()},s=r=>T(ee(r.s),[["status","الحالة",Nn.map((o,l)=>[l,o]),r.status],["score","الدرجة من "+t.max,"text",r.score],["note","ملاحظة","area",r.note]],o=>{o.score=o.score===""?null:+ae(o.score),p(o.score==null||o.score>=0&&o.score<=t.max,"راجع الدرجة"),f.commit("teach",[{...r,...o,status:+o.status}],"تسليم")});return"<h2>"+k(t.name)+"</h2>"+X(F(t.g)+" • آخر موعد "+W(t.due))+J(a.length?C("تحديث الجميع",()=>T("إدخال جماعي",[["status","حالة غير المرصود",Nn.map((r,o)=>[o,r]),1]],r=>f.commit("teach",a.map(o=>({...o,status:+r.status})),"واجبات")),"list-checks","primary"):"",t.file?C("المرفق",()=>wn(t.file),"download"):"")+n.map(r=>{let o=L("task",r.id);return'<section class="roll"><div class="row"><div class="grow"><strong>'+k(ee(r.s))+"</strong><small>"+k([o?Nn[r.status]:r.status?"فات الميعاد":"",r.score!=null&&r.score+" / "+t.max,r.note].filter(Boolean).join(" • "))+"</small></div>"+we("pencil","درجة وملاحظة "+ee(r.s),()=>s(r))+'</div><div class="states">'+[[1,"سلّم"],[2,"متأخر"],[3,"مسلّمش"]].map(([l,c])=>C(c,()=>i(r,{status:l}),"",o&&r.status===l?"chosen state"+l:"")).join("")+"</div></section>"}).join("")}var bn=e=>'<div class="meter"><i style="width:'+Math.max(0,Math.min(100,e))+'%"></i></div>';function Nt(e,t="",n="9999-12-31"){let a=w=>w.date>=t&&w.date<=n,i=Ee("attendance",e).filter(w=>w.state&&a(w)&&!L("lesson",w.l).cancel).sort((w,S)=>w.date.localeCompare(S.date)),s=Ee("result",e).filter(w=>{var S;return((S=L("exam",w.exam))==null?void 0:S.published)&&a(w)}).sort((w,S)=>w.date.localeCompare(S.date)),r=s.filter(w=>w.status==="مرصود"),o=D("hw").filter(w=>w.targets.includes(e)&&b("read",w.g,e)&&w.due>=t&&w.due<=n).map(w=>({...ms(w,e),h:w})),l=i.filter(w=>Le(w.state)).length,c=i.filter(w=>w.state===2).length,u=Ee("participation",e).filter(a).length,d=r.map(w=>Math.round(w.total/w.max*100)),h=d.length>=2?d.slice(-1)[0]-d.slice(-2)[0]:null,m=new Map;return r.forEach(w=>{var S;return(S=w.scores)==null?void 0:S.forEach((g,v)=>{let j=L("exam",w.exam).models[w.code][v],y=j.lesson||"غير مصنف",B=m.get(y)||[0,0,0];B[0]+=g,B[1]+=j.points,B[2]++,m.set(y,B)})}),{a:i,exams:s,scores:r,hw:o,present:l,late:c,part:u,ratios:d,delta:h,lessons:m}}function $i(e,t,n,a){let i=Nt(e,n,a);if(t==="الواجبات")return i.hw.slice().sort((r,o)=>o.h.due.localeCompare(r.h.due)).map(r=>'<section><div class="row"><b class="grow">'+k(r.h.name)+"</b>"+ke(Nn[r.status])+"</div><small>"+k([r.h.due,r.score!=null&&r.score+" / "+r.h.max,r.note].filter(Boolean).join(" • "))+"</small>"+(r.h.file?C("المرفق",()=>wn(r.h.file),"download"):"")+"</section>").join("")||Q("لا واجبات");if(t==="الامتحانات")return i.exams.length?de(["الامتحان","التاريخ","النتيجة"],i.exams.slice().reverse().map(r=>[L("exam",r.exam).name,r.date,r.status==="مرصود"?r.total+" / "+r.max:r.status])):Q("لسه مفيش نتايج معتمدة");let s=i.hw.filter(r=>![0,4].includes(r.status));return"<section><h3>الحضور "+i.present+" من "+i.a.length+"</h3>"+bn(100*i.present/(i.a.length||1))+"<small>"+k([i.late&&"التأخير "+i.late,i.part&&"المشاركة "+i.part,s.length&&"واجبات مسلّمة "+i.hw.filter(r=>[1,2].includes(r.status)).length+" من "+s.length].filter(Boolean).join(" • "))+"</small></section>"+(i.scores.length?"<section><h3>الامتحانات</h3>"+i.scores.map((r,o)=>"<small>"+k(L("exam",r.exam).name+" • "+r.date+" • "+r.total+"/"+r.max)+"</small>"+bn(i.ratios[o])).join("")+(i.delta==null?"":"<small>التغير عن السابق • "+i.delta+" نقطة مئوية</small>")+"</section>":"")+(i.lessons.size?de(["الدرس","المكتسب","الأسئلة","المتابعة"],[...i.lessons].map(([r,[o,l,c]])=>[r,o+"/"+l,c,o/l>=.75?"نقطة قوة":"مراجعة"])):"")}function Zi(e=""){let t=Wi().filter(n=>!e||D("member","s",n.student.id).some(a=>a.g===e));return"<h2>محتاجين متابعة</h2>"+X(e?F(e):"التطبيق بيراجع الغياب والتأخير والواجبات والدرجات، والقرار ليك.")+t.map(({student:n,id:a,reasons:i})=>'<section class="bill" '+jt(n)+">"+re(n.name)+"<small>"+k(i.join(" • "))+"</small>"+J(b("report")&&Dt(n).length?C("رسالة",()=>Rt(n,"السلام عليكم، حابين نطمّن على "+n.name+`.
`+i.join("، ")+`.
`+q().name),"message-circle","primary"):"",C("تمت المتابعة",()=>T("متابعة "+n.name,[["plan","عملت إيه؟","area","تواصل مع الأسرة"],["until","فكّرني تاني يوم • اختياري","date"]],s=>f.commit("read",[{...s,id:a,s:n.id,t:"follow",until:s.until||"9999-12-31"}],"متابعة")),"check"),bs(n),we("user-round","ملف "+n.name,()=>M(De,n.id,4)))+"</section>").join("")+(t.length?"":Q("لا توجد مهام حالية"))+($()?C("ضبط القواعد",To,"settings","soft full"):"")}function Wi(){return Se()?[]:Cn("follow",()=>{let e=q().rules||_i,t=[];for(let n of ze()){let a=Nt(n.id),i=a.a[a.a.length-1],s=[],[r,o,l]=a.ratios.slice(-3),c=(m,w)=>s.push([m,w]);if(!D("member","s",n.id).some(m=>{var w;return Ye(m,x())&&!((w=L("group",m.g))!=null&&w.archived)}))continue;a.a.length>=e.absent&&a.a.slice(-e.absent).every(m=>m.state===3)&&c("غياب متتالٍ "+e.absent,"غاب آخر "+e.absent+" حصص"),a.late>=e.late&&c("تأخير "+a.late,"اتأخر "+a.late+" مرات");let u=a.hw.filter(m=>m.status===3).length;if(u>=e.hw&&c("واجبات غير مسلّمة",u+" واجبات متسلمتش"),a.ratios.length>=3&&l<o&&o<r&&c("انخفاض آخر ٣ نتائج","درجاته بتنزل في آخر ٣ امتحانات"),i&&i.date<V(x(),-e.days)&&c("انقطاع منذ "+i.date,"آخر حضور مسجل "+W(i.date)),!s.length)continue;let d=n.id+s.map(m=>m[0]).join()+((i==null?void 0:i.id)||""),h=L("follow",d);(!h||h.until<=x())&&t.push({student:n,id:d,reasons:s.map(m=>m[1])})}return t})}var _i={absent:3,late:3,hw:2,debt:1e4,days:21};function To(){let e={..._i,...q().rules};T("حدود المتابعة",[["absent","نبّهني بعد كام حصة غياب ورا بعض","int",e.absent,!0],["late","نبّهني بعد كام مرة تأخير","int",e.late,!0],["hw","نبّهني بعد كام واجب متسلمش","int",e.hw,!0],["days","نبّهني لو مفيش حضور من كام يوم","int",e.days,!0]],t=>{p(Object.values(t).every(n=>n>0),"القيم موجبة"),f.commit("owner",[{...q(),rules:{...e,...t}}],"قواعد")})}function fs(e){let t=q().weights||{attendance:1,hw:2,top:5,improved:3},n=ve(e).map(a=>{var s;let i=r=>{let o=Nt(a.id,r);return rr(a.id,r)+o.present*t.attendance+o.hw.filter(l=>l.status===1).length*t.hw+o.ratios.filter(l=>l>=90).length*t.top+o.ratios.filter((l,c)=>c&&l>o.ratios[c-1]).length*t.improved};return{...a,points:i("")-U(D("reward","s",a.id),"spent"),week:i(V(x(),-6)),delta:(s=Nt(a.id).delta)!=null?s:0}});return"<h2>المكافآت الخاصة</h2>"+J(C("تحديد المجموعة",()=>Ji(fs)),$()?C("النقاط",()=>T("النقاط",Object.entries(t).map(([a,i],s)=>[a,["حضور","واجب","تفوق","تحسن"][s],"int",i]),a=>f.commit("owner",[{...q(),weights:a}],"نقاط"))):"",C("شهادات",()=>Ki(n),"printer"))+n.sort((a,i)=>i.points-a.points).map(a=>Y(a.name,a.points+" نقطة",()=>T("استبدال",[["spent","النقاط","int",1,!0],["name","المكافأة","text","",!0]],i=>{p(i.spent<=a.points,"الرصيد غير كافٍ"),f.commit("teach",[{...i,s:a.id,t:"reward",id:P(),g:e}],"مكافأة")},"استبدال",de(["المكافأة","النقاط"],D("reward","s",a.id).map(i=>[i.name,i.spent]))),"trophy",a.week>0&&a.week===Math.max(...n.map(i=>i.week))?ke("طالب الأسبوع"):a.delta>0&&a.delta===Math.max(...n.map(i=>i.delta))?ke("الأكثر تحسنًا"):"")).join("")}function Ki(e){T("الشهادات",[["title","العنوان","text","شهادة تقدير"],["body","النص","area","تقديرًا لاجتهادك ومثابرتك"],...e.map((t,n)=>["s"+n,t.name,"check",!0])],t=>M(()=>kt(t.title,e.filter((n,a)=>t["s"+a]).map(n=>'<section style="text-align:center;border:5px double #b98d32;padding:40px;break-inside:avoid"><h2>'+k(t.title)+"</h2><h1>"+k(n.name)+"</h1><p>"+k(t.body)+"</p><br>"+k(q().name)+"</section>").join(""))))}function Ji(e){let t=G();p(t.length,"أضف مجموعة أولًا");let n=a=>e===ks?e(a):M(e,a);if(t.length===1)return n(t[0].id);Ue("اختر مجموعة","",t.slice().sort(mt).map(a=>[Ke(a),()=>n(a.id),"users"]))}function Xi(e){f.require("report",null,e),T("تقرير فردي",[["from","من","date",x().slice(0,8)+"01",!0],["to","حتى","date",x(),!0],["note","ملحوظة للأسرة","area"],["plan","خطة المتابعة","area"],b("finance")&&["finance","تضمين الرصيد المالي","check"]],t=>{p(t.from<=t.to,"راجع الفترة"),M(Eo,e,t)},"معاينة")}function Eo(e,t){f.require("report",null,e),Ee("member",e);let n=t.finance&&b("finance")?Me(e):0;return kt("تقرير الطالب • "+ee(e),"<p>"+k(t.from+" – "+t.to)+"</p>"+$i(e,"الأداء",t.from,t.to)+"<h3>خطة المتابعة</h3><p>"+k(t.plan||"مراجعة الدروس المحددة وإعادة حل التدريبات.")+"</p><p>"+k(t.note)+"</p>"+(t.finance&&b("finance")?"<p>"+(n?"الرصيد المستحق الآن • "+E(n):"لا توجد مبالغ مستحقة")+"</p>":"")+(q().sign?'<img class="photo" src="'+k(q().sign)+'">':""))}function Po(e){f.require("report",e),f.require("export",e),T("تقارير منفصلة داخل ZIP",[["from","من","date",x().slice(0,8)+"01",!0],["to","إلى","date",x(),!0],["plan","الخطة العامة","area"]],t=>{p(t.from<=t.to,"راجع الفترة");let n=ve(e).map(a=>{let i=Nt(a.id,t.from,t.to),s=[{text:t.from+" – "+t.to},{text:"الحضور "+i.present+" من "+i.a.length+" • متأخر "+i.late+" • مشاركة "+i.part,percent:Math.round(100*i.present/(i.a.length||1))},{text:"واجبات مسلّمة "+i.hw.filter(r=>[1,2].includes(r.status)).length+" من "+i.hw.filter(r=>![0,4].includes(r.status)).length},...i.scores.map((r,o)=>({text:L("exam",r.exam).name+" • "+r.total+" / "+r.max,percent:i.ratios[o]})),...[...i.lessons].map(([r,[o,l,c]])=>({text:r+" • "+o+" / "+l+" • عدد الأسئلة "+c+" • "+(o/l>=.75?"نقطة قوة":"مراجعة")})),{text:t.plan}];return{title:"تقرير الطالب • "+a.name,code:a.code,lines:s}});p(n.length,"لا يوجد طلاب"),f.commit("export",[],"تجهيز تقارير منفصلة"),H.reports(JSON.stringify({students:n,teacher:q().name,logo:q().logo}))},"حفظ الملفات","<p>الأرشيف للمدرّس فقط. أرسل لكل أسرة ملف ابنها منفردًا. لا يتضمن التقرير الجماعي معلومات مالية أو ملاحظات داخلية.</p>")}function Qi(e){f.require("report",e);let t=ve(e);return"<h2>تقارير "+k(F(e))+"</h2>"+Xn([["message-circle","رسائل للأسر",()=>vs(e)],["id-card","كارنيهات المجموعة",()=>er(t)],["trophy","شهادات",()=>Ki(t)],b("attend")&&["table-2","كشف الحضور",()=>M(ha,e)],b("grade")&&["clipboard-list","كشف الدرجات",()=>M(pa,e)],["star","مكافآت",()=>M(fs,e)],H&&b("export")&&["download","تقارير PDF منفصلة",()=>Po(e)]])+re("تقرير طالب")+X("اختر الطالب لمعاينة تقريره منفردًا قبل الطباعة.")+ce(t.map(n=>Y(n.name,n.code,()=>Xi(n.id),"file-text")))}var Io=["","✓","م","غ","ع"];function ha(e,t=x().slice(0,7)){f.require("attend",e);let n=t+"-01",a=it(n),i=D("lesson","g",e).filter(c=>!c.cancel&&c.date>=n&&c.date<=a&&(c.closed||D("attendance","l",c.id).some(u=>u.state))).sort((c,u)=>(c.date+c.time).localeCompare(u.date+u.time)),s=new Set(D("member","g",e).filter(c=>c.start!==c.end&&c.start<=a&&(!c.end||c.end>n)).map(c=>c.s)),r=[...s].map(c=>L("student",c)).filter(c=>c&&!c.trash&&b("read",e,c.id)).sort(mt),o=r.map(c=>{let u=i.map(d=>{var h;return((h=_e(d.id,c.id))==null?void 0:h.state)||0});return{s:c,marks:u,here:u.filter(Le).length,all:u.filter(Boolean).length}}),l="<h2>كشف الحضور</h2>"+Qn(t,c=>ge(ha,e,c));return i.length&&o.length?kt("كشف حضور "+F(e)+" • "+lt(t),'<div class="gridSheet">'+de(["الطالب",...i.map(c=>We(c.date)),"حضر"],o.map(c=>[c.s.name,...c.marks.map(u=>Io[u]),c.here+"/"+c.all]))+"</div><small>✓ حاضر • م متأخر • غ غائب • ع بعذر • الخانة الفاضية معناها لم يُسجّل</small>",b("export")?C("Excel",()=>yt("كشف حضور "+F(e)+" "+t,[["الكود","الاسم",...i.map(c=>c.date),"حضر","غاب","المسجل"],...o.map(c=>[c.s.code,c.s.name,...c.marks.map(u=>u?Ze[u]:""),c.here,c.marks.filter(u=>u>2).length,c.all])]),"download"):"",l):l+Q(o.length?"مفيش حضور متسجل في الشهر ده":"مفيش طلاب في الشهر ده")}function pa(e){f.require("grade",e);let t=D("exam").filter(s=>s.g===e&&!s.cancel&&D("result","g",e).some(r=>r.exam===s.id&&r.total!=null)).sort((s,r)=>s.date.localeCompare(r.date)).slice(-12),n=ve(e).map(s=>{let r=t.map(c=>L("result",c.id+s.id)),o=r.filter(c=>(c==null?void 0:c.status)==="مرصود"),l=o.length?Math.round(o.reduce((c,u)=>c+u.total/u.max,0)*100/o.length):null;return{s,cells:r,average:l}}),a=s=>s?s.status==="مرصود"?s.total:s.status:"",i="<h2>كشف الدرجات</h2>";return t.length&&n.length?kt("كشف درجات "+F(e),'<div class="gridSheet">'+de(["الطالب",...t.map(s=>s.name+" /"+s.max),"المتوسط"],n.map(s=>[s.s.name,...s.cells.map(a),s.average==null?"—":s.average+"٪"]))+"</div>"+(t.some(s=>!s.published)?"<small>فيه امتحانات لسه متعتمدتش.</small>":""),b("export")?C("Excel",()=>yt("كشف درجات "+F(e),[["الكود","الاسم",...t.map(s=>s.name+" / "+s.max),"المتوسط ٪"],...n.map(s=>{var r;return[s.s.code,s.s.name,...s.cells.map(a),(r=s.average)!=null?r:""]})]),"download"):"",i):i+Q("ارصد درجات امتحان واحد على الأقل علشان يظهر الكشف")}function Oo(e){let t=document.createElement("canvas");return JsBarcode(t,e.token.split("-").join("").slice(0,20),{format:"CODE128",height:55,width:3,displayValue:!1,margin:25}),'<img style="width:100%;height:12mm;border-radius:0" src="'+t.toDataURL()+'">'}function er(e){p(e.length,"لا يوجد طلاب"),T("تصميم الكارنيه",[["token","إظهار رمز عشوائي قابل للتبديل","check"],["subtitle","سطر إضافي"],e.length===1&&["photo","صورة اختيارية من ملف","file"]],async t=>{if(t.photo){let n={...e[0],photo:await ga(t.photo)};f.commit("roster",[n],"صورة كارنيه"),e=[n]}M(()=>kt("كارنيهات الطلاب",'<div class="cards">'+e.map(n=>'<div class="card" style="--cardcolor:'+(/^#[0-9a-f]{6}$/i.test(q().color)?q().color:"#503CE4")+'"><div class="row cardBrand" style="color:var(--cardcolor)">'+(q().logo?'<img style="height:35px" src="'+k(q().logo)+'">':tt("book-open"))+"<div><b>"+k(q().name)+"</b>"+Cs()+'</div></div><div class="row studentLine">'+(n.photo?'<img class="photo" src="'+k(n.photo)+'">':"")+"<div><h2>"+k(n.name)+"</h2><b>كود "+n.code+"</b><small>"+k(Ee("member",n.id).filter(a=>Ye(a,x())).map(a=>F(a.g)).join(" • "))+"</small></div></div>"+k(t.subtitle)+(t.token?Oo(n):"")+"</div>").join("")+"</div>"))},"معاينة",e.length===1&&b("roster")?C("إلغاء الرمز وإصدار بديل",()=>_("استبدال الرمز","لن يعمل الرمز القديم",()=>f.commit("roster",[{...e[0],token:P()}],"استبدال رمز"))):"")}var ma={حضور:`السلام عليكم، {الطالب} حضر حصة اليوم.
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
{المدرس}`};function Vt(e,t=""){return H?H.send(e,t):t?window.open(t,"_blank","noopener,noreferrer"):navigator.share?navigator.share({text:e}):navigator.clipboard.writeText(e).then(()=>pe("تم النسخ"))}function Dt(e){var n,a;let t=(e.parents||[]).filter(i=>i.pref!=="لا تواصل");return e.phone&&!(e.parents||[]).some(i=>i.phone===e.phone)&&t.unshift({name:"ولي الأمر",phone:e.phone,reports:(n=e.mainReports)!=null?n:!0,finance:(a=e.mainFinance)!=null?a:!0}),t.filter(i=>i.phone)}var Ra={اشتراك:"finance",دفعة:"finance",سداد:"finance",نتيجة:"reports"};function fa(e,t){var i;let n=((i=L("template",e))==null?void 0:i.text)||ma[e],a={الطالب:t.name,المدرس:q().name};if(n.includes("{الدرجة}")){let s=Nt(t.id).scores.slice(-1)[0];p(s,"لا توجد نتيجة معتمدة"),a.الدرجة=s.total+"/"+s.max}return n.includes("{المبلغ}")&&(f.require("finance"),p(!Ne,"أظهر المبالغ الأول"),p(Me(t.id),"مفيش عليه فلوس"),a.المبلغ=E(Me(t.id))),Object.entries(a).reduce((s,[r,o])=>s.split("{"+r+"}").join(o),n)}function Rt(e,t,n="",a){f.require("report",null,e.id),p(f.visible(e.id),"خارج النطاق"),n==="finance"&&f.require("finance");let i=Dt(e),s=i.filter(r=>!n||r[n]);p(i.length,"سجّل رقم ولي الأمر في ملف "+e.name),p(s.length,"ولي الأمر مش مسموح له بالمعلومة دي. راجع بيانات الطالب."),T("رسالة • "+e.name,[s.length>1&&["i","المستلم",s.map((r,o)=>[o,r.name+" • "+r.phone])],["text","نص الرسالة","area",t,!0]],r=>{gs(s[+r.i||0].phone,r.text),a==null||a()},"افتح واتساب",s.length>1?"":X(s[0].name+" • "+s[0].phone)),R.querySelector("form").insertAdjacentHTML("beforeend",C("مشاركة بتطبيق تاني",async()=>{await Vt(Be("text").value),f.commit("report",[],"طلب مشاركة فردية"),a==null||a(),R.close(),ue()},"share-2","link full")),Be("text").rows=6}function gs(e,t){let n=Ma(e,q().currency);return p(n,"راجع رقم الهاتف"),f.commit("report",[],"فتح مسودة واتساب"),Vt(t,"https://wa.me/"+n+"?text="+encodeURIComponent(t))}function Fa(e){let t=Ma(e,q().currency);return p(t,"راجع رقم الهاتف"),Vt("","tel:+"+t)}function tr(e){return Se()||!(b("roster")||b("report",null,e.id))?[]:[...Dt(e),...e.studentPhone?[{name:"الطالب",phone:e.studentPhone}]:[]]}var ws=e=>tr(e).length>0;function ys(e){let t=tr(e);if(p(t.length,"سجّل رقم ولي الأمر في ملف "+e.name),t.length===1)return Fa(t[0].phone);Ue("اتصال",e.name,t.map(n=>[n.name+" • "+n.phone,()=>Fa(n.phone),"phone"]))}var bs=e=>ws(e)?we("phone","اتصال بولي أمر "+e.name,()=>ys(e)):"";function ks(e){f.require("report",e);let t=b("finance",e)?Bn().filter(n=>ve(e).some(a=>a.id===n.s)).length:0;Ue("رسائل "+F(e),"",[["رسالة واحدة لجروب الأهالي",()=>Gt(e,`السلام عليكم،

`+q().name),"users"],["رسالة لكل ولي أمر لوحده",()=>vs(e),"message-circle"],t&&["تذكير بالمصاريف • "+t,()=>M(ra,e),"hand-coins"],$()&&["قوالب الرسائل",()=>M(nr),"pencil"]])}function vs(e,t){f.require("report",e);let n=ve(e).filter(a=>Dt(a).length);p(n.length,"لا توجد أرقام تواصل متاحة"),T("اختيار المستلمين",[["type","القالب",Object.keys(ma),t],["more","اختيار طلاب معينين","more"],...n.map((a,i)=>["s"+i,a.name+" • "+a.code,"check",!0])],a=>{let i=n.filter((s,r)=>a["s"+r]).map(s=>({s:s.id}));p(i.length,"اختر طالبًا على الأقل"),M(zo,e,a.type,i)},"مراجعة فردية",X("هتراجع رسالة كل طالب لوحدها وتبعتها بنفسك. لن يتم إرسال أي رسالة تلقائيًا."))}function zo(e,t,n){f.require("report",e);let a=Ra[t];return"<h2>رسائل • "+k(t)+"</h2>"+X("اضغط على اسم لمراجعة رسالته وفتح تطبيق المشاركة. فتح التطبيق لا يؤكد الإرسال أو التسليم.")+n.map(i=>{let s=L("student",i.s),r="";try{a==="finance"&&f.require("finance",e),p(Dt(s).some(o=>!a||o[a]),"ولي الأمر مش مسموح له بالمعلومة دي"),r=fa(t,s)}catch(o){return'<section class="faded"><strong>'+k(s.name)+"</strong><small>"+k(o.message)+"</small></section>"}return Y(s.name+" • "+s.code,r,()=>Rt(s,r,a,()=>{i.opened=!0}),"message-circle",ke(i.opened?"اتفتحت":"للمراجعة"))}).join("")}function No(e){f.require("report",null,e.id),p(Dt(e).length,"سجّل رقم ولي الأمر في ملف "+e.name),Ue("رسالة لولي أمر "+e.name,"اختار نوع الرسالة، وهتقدر تعدّلها قبل ما تبعتها.",Object.keys(ma).filter(t=>Ra[t]!=="finance"||b("finance")).map(t=>[t,()=>Rt(e,fa(t,e),Ra[t]),"message-circle"]).concat([["رسالة تانية",()=>Rt(e,"السلام عليكم، بخصوص "+e.name+`

`+q().name),"pencil"]]))}function nr(){return"<h2>قوالب الرسائل</h2>"+X("{الطالب} بيتبدل باسم الطالب، و{الدرجة} بآخر نتيجة، و{المبلغ} باللي عليه، و{المدرس} باسمك.")+ce(Object.entries(ma).map(([e,t])=>{var i;let n=(i=L("template",e))==null?void 0:i.text,a=n||t;return Y(e,a,()=>T(e,[["text","استخدم {الطالب} و{الدرجة} و{المبلغ} و{المدرس}","area",a,!0]],s=>f.commit("owner",[{...s,id:e,t:"template"}],"قالب"),"حفظ",n&&n!==t?C("رجوع للنص الأصلي",()=>{Be("text").value=t},"rotate-ccw","link"):""),"message-circle")}))}function Ro(){T("آلة حاسبة",[["x","العدد الأول","text","",!0],["op","العملية",["+","−","×","÷"]],["y","العدد الثاني","text","",!0]],e=>{let t=+ae(e.x),n=+ae(e.y),a={"+":t+n,"−":t-n,"×":t*n,"÷":t/n}[e.op];p(Number.isFinite(a),"راجع الأعداد والقسمة"),_("النتيجة",String(+a.toFixed(8)),()=>{})},"حساب")}function Fo(){T("اسأل دفترَك",[["q","اكتب سؤالك","area","مين غاب أكتر من مرتين الشهر ده؟",!0],["g","تحديد المجموعة",[["","كل المجموعات"],...se(G())]]],e=>{var d;let t=K(e.q),n=e.g,a=/النهارده|اليوم/.test(t)?x():x().slice(0,8)+"01",i=x(),s=G().filter(h=>t.includes(K(h.name))||t.includes(K(h.name.split("•")[0])));if(!n&&!s.length&&/ في /.test(t))throw Error("اختر المجموعة من القائمة للتأكد من نطاق السؤال");!n&&s.length===1&&(n=s[0].id),p(n||s.length<2,"حدد المجموعة");let r=a+" – "+i+" • "+(n?F(n):"كل المجموعات");if(/جمعت|تحصيل|ربح/.test(t)){f.require("finance",n);let h=Lt({from:a,to:i,g:n}),m=h.filter(w=>!w.internal&&w.cash>0);return M(()=>"<h3>"+k(r)+"</h3>"+Ya(ot("المقبوض",E(U(m,"cash")),()=>M(be,m,"المقبوض")),ot("صافي الربح",E($e(h).profit),()=>M(be,h,"حساب الربح")))+be(h,"السجلات"))}let o=/فلوس|دين|مديون/.test(t),l=/غاب|غياب/.test(t),c=/تحسن|نزل|تراجع/.test(t);p(o||l||c,"جرّب سؤالًا عن الغياب أو التحصيل أو الديون أو التحسن"),o&&f.require("finance",n);let u=+(((d=t.match(/\d+/))==null?void 0:d[0])||(/مرتين/.test(t)?2:0));M(()=>"<h3>"+k(o?"أرصدة حتى الآن":r)+"</h3>"+((n?ve(n):ze()).map(h=>{let m=Nt(h.id,a,i),w=m.a.filter(g=>g.state===3&&(!n||g.g===n)),S=o?f.balance(h.id,n).debt:l?w.length:m.delta;return(o?S<=0:l?S<=u:!S)?"":Y(h.name,o?E(S):l?w.map(g=>g.date).join(" • "):S+" نقطة مئوية",()=>M(De,h.id,o?5:l?1:4),"search")}).join("")||Q("لم أجد نتائج")))},"بحث محلي",(H!=null&&H.offlineVoice()?C("إملاء محلي",()=>H.voice(),"mic"):"")+"<small>جرّب «جمعت كام النهارده وصافي الربح كام؟» أو «مين عليه فلوس؟» أو «مين اتحسن؟»</small>")}function Ho(){return"<h2>سجل التدقيق</h2>"+de(["العملية","المستخدم","التوقيت"],D("log").slice().reverse().map(e=>{var t;return[e.label,e.by==="owner"?q().name:(t=L("user",e.by))==null?void 0:t.name,new Date(e.at).toLocaleString(te()?"en-GB":"ar-EG")]}))}function Go(){let e=[],t=(i,s)=>{let r=s.filter(Boolean);r.length&&e.push('<section class="toolGroup"><h3>'+k(i)+"</h3>"+Xn(r)+"</section>")},n=i=>()=>Ji(i);t("المواعيد والحجوزات",[["calendar-days","الجدول",()=>M(wt)],b("teach")&&["calendar-off","إجازة",Ai],b("book")&&q().bookings!==!1&&["calendar-clock","الحجوزات",()=>M(uo)],b("teach")&&q().visits!==!1&&["map-pin","زيارات منزلية",()=>M(oo)]]),t("الدروس والتقييم",[b("teach")&&["notebook-pen","الواجبات",n(ua)],b("grade")&&["timer","الامتحانات",()=>M(Vi)],b("grade")&&["book-open","بنك الأسئلة",()=>M(Gi)],b("grade")&&["file-text","أرشيف الامتحانات",()=>M(Rn)],b("teach")&&["library-big","المنهج",n(Ao)],b("teach")&&["trophy","لائحة الشرف",()=>M(_n)],b("teach")&&["star","المكافآت",n(fs)]]),t("الكشوف والتواصل",[b("attend")&&!Se()&&["table-2","كشف الحضور",n(ha)],b("grade")&&["clipboard-list","كشف الدرجات",n(pa)],b("report")&&["file-text","تقارير وكارنيهات",n(Qi)],!Se()&&["list-checks","المتابعة",()=>M(Zi)],b("report")&&["message-circle","رسائل للأهالي",n(ks)],$()&&["pencil","قوالب الرسائل",()=>M(nr)]]),t("إدارة الدفتر",[b("finance")&&q().stock!==!1&&["package","المذكرات",()=>M(Pi)],$()&&["settings","الإعدادات",()=>M(Ri)],$()&&["database","نسخة أمان",()=>M(Na)],$()&&["users","المستخدمين",()=>M(Hi)],$()&&["school","نهاية العام",()=>M(Uo)],$()&&["rotate-ccw","الأرشيف والسلة",()=>M(ar)]]),t("أدوات إضافية",[["search","اسأل دفترَك",Fo],["calculator","آلة حاسبة",Ro],["shield-check","سياسة الخصوصية",Ms],["user-round","عن المطوّر",xs]]);let a=$()?[["user-round","بيانات المدرّس","اسم شعار توقيع كارنيه هاتف profile logo",()=>pt("profile")],["shield-check","الأمان","رمز الرقم السري بصمة تسجيل دخول حساب جوجل مستخدمين المستخدمون صلاحيات قفل سجل التدقيق google pin security",()=>M(Fi)],["sun","المظهر واللغة","خط لون حجم ليلي غامق font color language display dark",()=>pt("display")],["database","النسخ والاستعادة","نسخة احتياطية استعادة درايف drive backup restore",()=>M(Na)],H&&ye==="main"&&["bell","الإشعارات","تنبيه تذكير notifications",()=>pt("alerts")],["settings","تفضيلات الدفتر","عملة توقيت إظهار أقسام ledger",()=>pt("ledger")]].filter(Boolean).map(([i,s,r,o])=>'<div data-hint="'+r+'">'+C(s,o,i,"toolAction")+"</div>").join(""):"";return'<div class="moreHead"><div class="grow"><strong>'+k($()?q().name:f.user.name)+"</strong><small>"+k(f.user.role)+"</small></div>"+(q().pin?C("قفل وتبديل",ca,"lock","soft"):"")+we(Wa()?"sun":"moon","الوضع الليلي",yr)+'</div><label class="search">'+tt("search")+'<input id="toolSearch" type="search" placeholder="'+Z("ابحث عن أداة أو إعداد","Find a tool or setting")+'"></label><div id="quickSettings" hidden>'+a+'</div><div id="toolGroups">'+e.join("")+'</div><small id="noTools" hidden>'+Z("لا توجد نتائج","No matches")+"</small>"+($()&&ye==="main"?C("فتح التجربة المنفصلة",ui,"circle-play","soft full"):"")+($()&&ye==="demo"?C("خروج من التجربة",()=>It("main"),"arrow-right","soft full")+C("مسح بيانات التجربة",()=>_("مسح التجربة","ستظل بيانات الدفتر الحقيقي كما هي",()=>{Fn("demo",[],!0),It("main")}),"x","warn full"):"")}function Vo(e){_("نقل للأرشيف",e.name+" • يتم إيقاف العضويات من الغد مع حفظ الحساب والسجل السابق",()=>{f.commit("owner",ci(e),"أرشفة"),xn()})}function ar(){return f.require("owner"),"<h2>الأرشيف والسلة</h2><small>تظل العمليات المعتمدة محفوظة. اضغط مطوّلًا لاسترجاع عدة عناصر من النوع نفسه. يمكن استرجاع العضويات المحفوظة عند حذف الطالب.</small>"+mr()+D("student").filter(e=>e.trash).map(e=>Ce(e,e.name,e.trash+" • "+e.code,()=>T("ملف مؤرشف",[["action","الإجراء",["استرجاع","محو بيانات الاتصال والصور"]]],t=>{if(t.action==="استرجاع")return Ua([e]);_("محو دائم","ستُحذف بيانات الاتصال والصور لهذا الملف من الدفتر الحالي. تظل النسخ السابقة منفصلة.",()=>f.commit("owner",[{...e,photo:null,phone:"",studentPhone:"",parents:[],address:"",note:"",school:"",importKey:null}],"محو بيانات"))}),"rotate-ccw")).join("")}function Uo(){return f.require("owner"),"<h2>نهاية العام</h2>"+Ae("إعداد ترحيل",()=>T("العام الجديد",[["g","المجموعة الحالية",se(G()),null,!0],["dest","المجموعة الجديدة",se(G()),null,!0],["grade","الصف الجديد","text","",!0],["date","السريان","date",x(),!0]],e=>{p(e.g!==e.dest,"أنشئ مجموعة مستقلة للعام الجديد");let t=ve(e.g,e.date),n=t.map(i=>f.transferable(i.id,e.g,e.date)),a=n.map(i=>i.reduce((s,r)=>s+f.remaining(r),0));T("معاينة الترحيل",[["wallet","إتاحة رصيد المحفظة في العام الجديد","check",!0],["debt","استمرار الدين في الحساب","check",!0],["passes","استمرار حقوق التعويض","check",!0],a.some(Boolean)&&["packages","نقل الحصص الباقية لباقة جديدة بنفس تاريخ الانتهاء دون رسوم • يلزم أن تكون المجموعة الجديدة بنظام الباقة","check",L("group",e.dest).plan==="باقة"],...t.map((i,s)=>["s"+s,i.name+" • دين "+E(f.balance(i.id).debt)+" • رصيد "+E(f.balance(i.id).wallet)+" • حصص "+a[s],"check",!0])],i=>{let s=P(),r=t.filter((l,c)=>i["s"+c]),o=[];p(r.length&&f.members(e.dest,e.date).length+r.length<=L("group",e.dest).capacity,"راجع السعة والاختيار");for(let l of r){let c=f.members(e.g,e.date).find(d=>d.s===l.id),u=f.balance(l.id);if(p(!f.members(e.dest,e.date).some(d=>d.s===l.id),"عضوية مكررة"),p(i.wallet||!u.wallet,"سوِّ رصيد المحفظة قبل إنهاء العام دون ترحيله"),p(i.debt||!u.debt,"سوِّ الديون قبل إنهاء العام دون ترحيلها"),o.push({...c,end:e.date},{t:"member",id:P(),g:e.dest,s:l.id,start:e.date},{...l,grade:e.grade}),i.packages)for(let d of n[t.indexOf(l)])o.push(...f.transferPackage(d,e.dest,e.date,s));i.passes||o.push(...D("pass","s",l.id).filter(d=>d.g===e.g&&d.until>=e.date).map(d=>({...d,until:V(e.date,-1),booked:""})))}o.push({t:"year",id:s,packages:!!i.packages,passes:i.passes,...e,previous:t.map(l=>[l.id,l.grade]),selected:r.map(l=>l.id)}),f.commit("owner",o,"ترحيل سنوي")},"اعتماد","<p>الطالب يحتفظ بنفس الحساب. الترحيل لا يُنشئ دفعة أو دينًا جديدًا. لإيقاف الترحيل سوِّ المبالغ أولًا. الحصص غير المنقولة تظل مرتبطة بالباقة القديمة.</p>")},"التالي"),"calendar-days")+D("year").map(e=>Y(F(e.g)+" ← "+F(e.dest),e.date+" • استمر "+e.selected.length+" من "+e.previous.length,()=>M(()=>{let[t,n]=f.compareYears(e),a=i=>i.count?Math.round(i.present*100/i.count)+"٪":"—";return"<h2>مقارنة العامين</h2><p>للطلاب المنقولين فقط، حسب السجلات المتاحة قبل تاريخ النقل وبعده. لا تشمل الحصص الملغاة أو نتائج غير منشورة.</p>"+de(["المؤشر",F(e.g),F(e.dest)],[["من",t.start,n.start],["إلى",t.end,n.end],["نسبة الحضور المسجّل",a(t),a(n)],["مرات الحضور",t.present,n.present],["درجات منشورة",t.exams,n.exams],["متوسط النسب",t.avg==null?"—":t.avg+"٪",n.avg==null?"—":n.avg+"٪"],["رسوم المجموعة",E(t.amounts.fee),E(n.amounts.fee)],["سداد مخصص للمجموعة",E(t.amounts.paid),E(n.amounts.paid)]])+re("استمر "+e.selected.length+" • لم يُنقل "+(e.previous.length-e.selected.length))+de(["الطالب","الصف السابق","الحالة"],e.previous.map(([i,s])=>[ee(i),s,e.selected.includes(i)?"استمر":"لم يُنقل"]))}),"calendar-clock")).join("")}window.voiceText=e=>{let t=le("dialog[open] [name=q]");t&&!He&&(t.value=e)};window.unlockOwner=()=>{!He||!q().bio||!H||!R.open||!(Pt!=null&&Pt.isConnected)||(Pt=null,Ne=!1,He=!1,f.user={id:"owner",role:"مالك"},vn=Date.now(),Ht())};function Yo(e){p(!Ne,"أظهر المبالغ أولًا"),T("طباعة حرارية",[["width","عرض الورق",[[384,"٥٨ مم"],[576,"٨٠ مم"]]]],async t=>{await document.fonts.ready;let n=document.createElement("canvas"),a=+t.width,i=[q().name,...[q().specialty,q().center,q().contact,q().location].filter(Boolean),"إيصال رقم "+e.number,e.at.slice(0,10)+" • "+e.method];for(let r of e.items){f.require("pay",r.g,r.s);let o=ee(r.s);for(let l=0;l<o.length;l+=24)i.push(o.slice(l,l+24));i.push((r.detail||r.label)+" "+E(r.cash||r.paid||r.fee),"متبقي "+E(r.after))}i.push("صافي المقبوض "+E(U(e.items,"cash"))),n.width=a,n.height=i.length*41+24,p(n.height<=6e3,"استخدم PDF للإيصالات الطويلة");let s=n.getContext("2d");s.fillStyle="white",s.fillRect(0,0,a,n.height),s.fillStyle="black",s.font="bold 24px Cairo",s.direction="rtl",s.textAlign="right",i.forEach((r,o)=>s.fillText(r,a-12,39+41*o,a-24)),H.thermal(n.toDataURL().split(",")[1])},"اختيار الطابعة","<small>طابعات ESC/POS المتوافقة المقترنة فقط. تأكد من اسم الطابعة قبل الإرسال.</small>")}var qa=new WeakMap;async function ga(e){if(qa.has(e))return qa.get(e);let t=(async()=>{p(e.size<=15e6&&["image/jpeg","image/png","image/webp"].includes(e.type),"اختر صورة JPG أو PNG أو WebP حتى ١٥ ميجابايت");let n=new Image,a=URL.createObjectURL(e);try{await new Promise((r,o)=>{n.onload=r,n.onerror=()=>o(Error("تعذّر قراءة الصورة")),n.src=a})}finally{URL.revokeObjectURL(a)}let i=document.createElement("canvas"),s=Math.min(1,480/Math.max(n.width,n.height));return i.width=Math.max(1,Math.round(n.width*s)),i.height=Math.max(1,Math.round(n.height*s)),i.getContext("2d").drawImage(n,0,0,i.width,i.height),i.toDataURL("image/webp",.86)})();return qa.set(e,t),t}function Cs(){let e=q();return'<div class="teacherDetails">'+[e.specialty,e.center,e.contact,e.location].filter(Boolean).map(t=>"<bdi>"+k(t)+"</bdi>").join(" · ")+"</div>"}function $o(){if(!H||ye!=="main"||!$())return"";let e=H.googleAccount();return'<section class="cloud">'+(e?"<bdi>"+k(e)+"</bdi>":"")+J(C(e?"تسجيل الخروج من جوجل":"تسجيل الدخول بجوجل",()=>H.googleLogin(!!e),"user-round"))+"<small>حساب جوجل اختياري. يظل رمز الدفتر مستقلًا.</small></section>"}window.accountChanged=e=>{He||ye!=="main"||!$()||(!q().name&&e?T("بيانات المدرس",[["name","اسم المدرس","text",e,!0]],t=>{_a(t.name),Qe()},"متابعة"):(ue(),pe(e?"تم تسجيل الدخول":"تم تسجيل الخروج")))};function Ms(){T("سياسة الخصوصية",[],()=>{},"إغلاق",Ls(te()))}function xs(){R.open&&R.close();let e=te(),t='<path fill="currentColor" stroke="none" d="M12 1a10.8 10.8 0 0 0-9.36 16.2L1.1 23l5.92-1.54A10.8 10.8 0 1 0 12 1zm0 2a8.8 8.8 0 1 1-4.7 16.23l-3.4.88.9-3.34A8.8 8.8 0 0 1 12 3zm-3.65 3.9c-.4 0-1.8 1.22-1.8 2.86 0 2.1 2.54 5.41 5.81 6.82 2.27.98 3.34.84 4.45-.08.5-.4.76-1.67.6-1.98-.1-.18-2.47-1.39-2.81-1.42-.42-.04-1.11 1.48-1.54 1.4-1.48-.4-3.04-1.88-3.65-3.09-.1-.34 1.16-1.05.94-1.69l-1-2.46c-.16-.42-.62-.36-1-.36Z"/>',n='<path fill="currentColor" stroke="none" d="M14 22V13h3l.5-3.5H14V7.3c0-1 .3-1.8 1.9-1.8H18V2.3c-.7-.1-1.7-.3-3-.3-3.2 0-5 1.9-5 5v2.5H7V13h3v9Z"/>',a=(i,s,r)=>`<button type="button" aria-label="${i}" data-a="${Bt(()=>Vt("",s))}"><svg aria-hidden="true" viewBox="0 0 24 24">${r}</svg></button>`;R.innerHTML=`<div class="devHandle"></div>
    <div class="bar devBar"><h2>عن المطوّر</h2>${we("x","إغلاق",()=>R.close())}</div>
    <div class="developer">
      <section class="devBio">
        <img src="developer.png" alt="م. أحمد حسن عبدالله" draggable="false">
        <span>${e?"Designed and developed by":"صمّمه وطوّره"}</span>
        <h2>م. أحمد حسن عبدالله</h2>
        <div>${e?"Designer and developer of Daftarino":"مطوّر ومصمّم تطبيق "+k(Oe.name)}</div>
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
    </div>`,R.showModal(),R.scrollTop=0}Bs();It();function sr(e,t,n){if(!b("report",t,e.id)||Se())return"";let a=Dt(e).filter(s=>!s.pref||s.pref==="واتساب");if(!a.length)return"";function i(s){var u;let r=Ee("attendance",e.id).filter(d=>{var h;return d.g===t&&d.state&&!((h=L("lesson",d.l))!=null&&h.cancel)&&d.date.slice(0,7)===((n==null?void 0:n.date)||x()).slice(0,7)}),o=n&&L("quick",n.id+"_"+e.id),l=n&&((u=_e(n.id,e.id))==null?void 0:u.state),c=["السلام عليكم، متابعة "+e.name+" • "+F(t),n?"حصة "+Ge(n.date)+(l?": "+Ze[l]:""):"",n!=null&&n.topic?"الدرس: "+n.topic:"",r.length?"حضور الشهر حتى الآن "+r.filter(d=>Le(d.state)).length+" من "+r.length:"",o&&kn(o)?"نقاط الحصة "+kn(o):"",(o==null?void 0:o.quiz)!=null?"الاختبار السريع "+o.quiz+" من "+o.max:"",q().name].filter(Boolean).join(`
`);return gs(s.phone,c)}return we("message-circle","واتساب ولي أمر "+e.name,()=>a.length===1?i(a[0]):Ue("ابعت لمين؟",e.name,a.map(s=>[s.name+" • "+s.phone,()=>i(s),"message-circle"])))}function kn(e){return(e.hw||0)+(e.focus||0)+(e.quiz||0)}function ir(e){return Ee("quick",e).filter(t=>{var n;return!((n=L("lesson",t.l))!=null&&n.cancel)})}function rr(e,t=""){return ir(e).reduce((n,a)=>n+(a.date>=t?kn(a):0),0)}function Zo(e){let t=ir(e);return t.length?re("نقاط الحصص",ke(rr(e)+" نقطة"))+de(["الحصة","واجب","تركيز","اختبار"],t.slice().sort((n,a)=>a.date.localeCompare(n.date)).map(n=>[F(n.g)+" • "+We(n.date),n.hw,n.focus,n.quiz==null?"—":n.quiz+"/"+n.max])):""}function Wo(e,t,n,a){let i=e.id+"_"+t.id,s=L("quick",i)||{id:i,t:"quick",s:t.id,g:e.g,l:e.id,date:e.date,hw:0,focus:0},r=!a&&Ln(ss(e,t.id));function o(c){p(!L("lesson",e.id).closed&&!L("lesson",e.id).cancel,"الحصة مغلقة"),f.commit("teach",[{...s,...c}],"تقييم في الحصة"),ue()}let l=()=>{var c;return T("تقييم "+t.name,[["hw","نقاط الواجب","int",s.hw],["focus","نقاط التركيز","int",s.focus],["quiz","درجة الاختبار • اتركها فارغة لو لم يُختبر","text",(c=s.quiz)!=null?c:""],["max","من","int",s.max||10,!0]],u=>{u.quiz=u.quiz===""?null:Number(ae(u.quiz)),p(u.max>0&&(u.quiz===null||Number.isSafeInteger(u.quiz)&&u.quiz>=0&&u.quiz<=u.max),"راجع درجة الاختبار"),o(u)},"حفظ التقييم","<small>كل درجة في الاختبار تساوي نقطة. يمكن تصحيح الأرقام هنا.</small>")};return"<section "+jt(t)+' class="roll st'+a+'"><div class="row"><div class="grow"><strong>'+k(t.name)+"</strong><small>"+k([t.code,a&&Ze[a],(n==null?void 0:n.exit)&&"انصرف",(n==null?void 0:n.trial)&&"تجربة",(n==null?void 0:n.free)&&"من غير خصم",(n==null?void 0:n.subscription)&&n.policy.plan==="باقة"&&"باقي "+f.remaining(f.unitAccount(L("sub",n.subscription)))].filter(Boolean).join(" • "))+(r?'<i class="chip stop">'+k(r)+"</i>":"")+"</small></div>"+sr(t,e.g,e)+we("ellipsis-vertical","خيارات "+t.name,()=>$r(e,t,n))+'</div><div class="states">'+[1,3,4,2].map(c=>C(c===4?"بعذر":Ze[c],()=>St(e.id,t.id,c),"",a===c?"chosen state"+c:"")).join("")+"</div>"+(b("teach",e.g)&&Ia()?'<div class="scores">'+C("واجب +"+s.hw,()=>o({hw:s.hw+1}),"","")+C("تركيز +"+s.focus,()=>o({focus:s.focus+1}),"","")+C(s.quiz==null?"اختبار":s.quiz+" / "+s.max,l,"pencil","")+"</div>":"")+"</section>"}function _n(e=""){f.require("teach");let t=G().filter(s=>ta(s)&&(!e||Fe(s)===e)),n=s=>{let r=new Map;for(let o of s)for(let l of ve(o.id)){let c=D("quick","s",l.id).filter(u=>{var d;return u.g===o.id&&!((d=L("lesson",u.l))!=null&&d.cancel)}).reduce((u,d)=>u+kn(d),0);c&&r.set(l.id,(r.get(l.id)||0)+c)}return[...r].sort((o,l)=>l[1]-o[1]||Hn.compare(ee(o[0]),ee(l[0])))},a=n(t),i=mn().filter(s=>G().some(r=>Fe(r)===s));return"<h2>لائحة الشرف</h2>"+X("نقاط الواجب والتركيز والاختبار السريع • قبل استبدال المكافآت")+(i.length>1?Za("الصف",[["","كل الصفوف"],...i],e,s=>ge(_n,s)):"")+re("أفضل ١٠ طلاب")+(ce(a.slice(0,10).map(([s,r])=>Y(ee(s),"المركز "+(a.findIndex(o=>o[1]===r)+1),()=>M(De,s,4),a.findIndex(o=>o[1]===r)<3?"trophy":"star",ke(r+" نقطة"),a.findIndex(o=>o[1]===r)<3?"gold":"")))||Q("ابدأ بإضافة نقاط من كشف الحصة"))+(!e&&i.length>1&&a.length?re("أوائل الصفوف")+ce(i.map(s=>{let r=n(t.filter(o=>Fe(o)===s));return r.length?Y(s,r.filter(o=>o[1]===r[0][1]).map(o=>ee(o[0])).join(" • "),()=>M(_n,s),"trophy",ke(r[0][1]+" نقطة"),"gold"):""})):"")}function Ha(e,t,n){return b("grade")?D("exam").filter(a=>{var i;return!((i=L("group",a.g))!=null&&i.archived)&&!a.cancel&&a.date>=e&&a.date<=t&&(!n||a.g===n)&&b("grade",a.g)}).sort((a,i)=>(a.date+(a.time||"")).localeCompare(i.date+(i.time||""))):[]}function or(e){return Ce(e,"امتحان • "+e.name,[e.date===x()?"":W(e.date),F(e.g)].filter(Boolean).join(" • "),()=>M(da,e.id),e.time?es(e.time):"timer")}function Rn(e=""){f.require("grade");let t=D("pdf").filter(i=>{var s;return((s=i.file)==null?void 0:s.data)&&b("grade",i.g)});function n(){p(G().length,"أنشئ مجموعة أولًا"),T("أرشفة امتحان",[["g","المجموعة والصف",G().map(i=>[i.id,Fe(i)+" • "+Ke(i)]),null,!0],["name","عنوان اختياري"],["file","ملف PDF","file","",!0]],async i=>{let s=await on(i.file);p(s.data.startsWith("JVBERi0"),"اختر ملف PDF صحيح");let r=Fe(L("group",i.g));f.commit("grade",[{t:"pdf",id:P(),name:i.name||s.name,g:i.g,grade:r,date:x(),file:{...s,type:"application/pdf"}}],"أرشفة امتحان"),ge(Rn,r)})}let a=[...new Set(t.map(i=>i.grade))];return"<h2>أرشيف الامتحانات</h2>"+Ae("إضافة PDF",n,"plus")+J(C("الكل",()=>ge(Rn)),...a.map(i=>C(i,()=>ge(Rn,i),"",i===e?"primary":"soft")))+(a.filter(i=>!e||i===e).map(i=>re(i)+t.filter(s=>s.grade===i).reverse().map(s=>{let r=o=>{if(f.require("grade",s.g),H)return H.pdfFile(s.file.data,o);wn(s.file)};return"<section "+jt(s)+"><strong>"+k(s.name)+"</strong><small>"+k(s.date+" • "+F(s.g))+"</small>"+J(C("فتح",()=>r(!1),"file-text"),C("مشاركة",()=>r(!0),"share-2"),C("حفظ",()=>wn(s.file),"download"),$()?C("حذف",()=>_("حذف الملف",s.name,()=>f.commit("owner",[{...s,deleted:!0}],"حذف ملف")),"","warn"):"")+"</section>"}).join("")).join("")||Q("احفظ امتحاناتك هنا للرجوع إليها في أي وقت"))}function Jt(e=(a=>(a=G()[0])==null?void 0:a.id)(),t=x().slice(0,7),n=0){if(!e)return"<h2>دفع الشهر</h2>"+Q("أضف مجموعة أولًا");f.require("finance",e);let{list:i,data:s}=_o(e,t),r=i.filter(d=>d.left>0),o=i.filter(d=>d.left<=0&&d.paid>0),l=[i,r,o][n],c=U(i,"paid"),u=c+U(r,"left");return"<h2>دفع الشهر</h2>"+(G().length>1?Za("المجموعة",se(G()),e,d=>ge(Jt,d,t,n)):"<small>"+k(F(e))+"</small>")+Qn(t,d=>ge(Jt,e,d,n))+'<section class="figure"><div class="row"><b class="grow">'+k(E(c))+"</b><small>"+k("من "+E(u))+'</small></div><div class="track"><i style="width:'+(u&&!Ne?Math.round(c*100/u):0)+'%"></i></div></section>'+Ft(["الكل • "+i.length,"عليهم باقي • "+r.length,"دفعوا • "+o.length],n,d=>ge(Jt,e,t,d))+Ot(l.map(d=>d.student),d=>{let h=s.get(d.id);return"<section "+jt(d)+' class="bill">'+re(d.name,ke(h.state))+"<small>"+k(["حضر "+h.count+" من "+h.total,"المطلوب "+E(h.fee),h.paid&&"دفع "+E(h.paid),(h.left<0?"زيادة ":"باقي ")+E(Math.abs(h.left))].filter(Boolean).join(" • "))+"</small>"+(h.left>0?J(C("تسجيل الدفع",()=>si(h),"wallet","primary"),b("report")?C(rs.has(x()+d.id)?"اتفتحت الرسالة":"تذكير",()=>os(d),"message-circle"):"",we("user-round","ملف "+d.name,()=>M(De,d.id))):J(C("تسوية",()=>si(h),"wallet","link"),C("الملف",()=>M(De,d.id),"user-round","link")))+"</section>"})+X("الحساب هنا لرسوم المجموعة بس، من غير المذكرات والعربون.")}function _o(e,t){let n=L("group",e),a=t+"-01",i=it(a),s=new Map,r=new Map,o=new Map;for(let c of D("entry","g",e))!c.s||c.item||c.booking||f.billedMonth(c)!==t||(s.has(c.s)||s.set(c.s,[]),s.get(c.s).push(c));let l=Ve().filter(c=>c.g===e&&c.date>=a&&c.date<=i&&(c.started||c.closed||D("attendance","l",c.id).length));for(let c of D("member","g",e))c.start>i||c.end&&c.end<=a||c.start===c.end||(r.has(c.s)||r.set(c.s,[]),r.get(c.s).push(c));for(let[c,u]of r){let d=L("student",c);if(!d||d.trash)continue;let h=l.filter(y=>u.some(B=>Ye(B,y.date))),m=u.map(y=>y.start).sort()[0],w=m>a?m:a,S=$e(s.get(c)||[]),g=n.plan==="شهري"&&!D("sub","s",c).some(y=>y.g===e&&y.start<=i&&y.end>=a)&&!S.fee,v=g?st(n,d,w):S.fee,j=v-S.paid;o.set(c,{s:c,g:e,month:t,student:d,from:w,end:i,dueNew:g,fee:v,left:j,paid:S.paid,state:j>0?S.paid>0?"جزئي":"لم يدفع":j<0?"رصيد دائن":v||S.paid?"دفع":g?"بدون رسوم":"لا مستحقات",count:h.filter(y=>{var B;return Le((B=_e(y.id,c))==null?void 0:B.state)}).length,total:h.length})}return{list:[...o.values()].sort((c,u)=>mt(c.student,u.student)),data:o}}function si(e){let t=P();T(e.student.name,[["amount","المدفوع فعليًا","cash",Un(Math.max(0,e.left)),!0],["discount","خصم من المتبقي","cash","0"],["method","طريقة الدفع",is],["more","الدفع كان في يوم تاني؟","more"],["date","تاريخ الدفع","date",x(),!0]],n=>{p(n.amount+n.discount>0||e.dueNew,"اكتب المبلغ"),p(n.discount<=Math.max(0,e.left),"الخصم أكبر من الباقي"),p(n.date<=x(),"راجع تاريخ الدفع");let a=e.left-n.discount-n.amount,i=[{s:e.s,value:n.amount,discount:n.discount,bill:e.dueNew?e:void 0}],s={g:e.g,month:e.month,method:n.method,ref:e.month,date:n.date===x()?void 0:n.date};_("مراجعة السداد",[e.student.name,lt(e.month),"تحصيل "+E(n.amount),n.discount&&"خصم "+E(n.discount),(a<0?"رصيد دائن ":"باقي ")+E(Math.abs(a))].filter(Boolean).join(" • "),()=>{f.settle(i,s,t)&&pe(n.amount?"تم الحفظ • إيصال "+L("receipt",t).number:"تم حفظ التسوية")},"اعتماد")},"مراجعة",X(lt(e.month)+" • حضر "+e.count+" من "+e.total+" • باقي "+E(e.left)))}
