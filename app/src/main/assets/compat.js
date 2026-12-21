var mt={daftarino:["دفترينو","#503CE4","#503CE4","#BBB1FF","#ECEAFF","#38335D"],jade:["زمردي","#00685c","#004239","#7fe9ce","#def4ed","#15463f"],ocean:["أزرق","#1656af","#122b61","#9aceff","#e4efff","#183552"],plum:["بنفسجي","#7040af","#331565","#d2b2ff","#f0e7ff","#3d2858"],berry:["توتي","#a32954","#5e1034","#ffacc7","#fce7f0","#501c34"],copper:["نحاسي","#964213","#532308","#ffc39b","#ffecdf","#522e21"],slate:["كحلي","#36506b","#122535","#b8d8ee","#e0edf5","#243849"]},ae=()=>document.documentElement.lang==="en",qn=[90,100,110,120,135];function Tn(e,t,n){let a=qn.includes(Number(n))?Number(n):100;e.style.setProperty("--text-scale",a+"%"),e.style.setProperty("--text-face",t==="phone"?"system-ui, sans-serif":t==="cairo"?"Cairo, sans-serif":"NotoSans, NotoArabic, sans-serif"),e.style.setProperty("--heading-face",t==="phone"||t==="cairo"?"var(--text-face)":"NotoSans, Kufi, sans-serif")}function pa(e,t){let[,n,a,i,r,s]=Object.prototype.hasOwnProperty.call(mt,e.theme)?mt[e.theme]:mt.daftarino,o=document.documentElement;Tn(o,e.fontFace,e.fontScale),o.lang=e.language==="en"?"en":"ar",document.title=ae()?"Daftarino":"دفترينو",o.dir=ae()?"ltr":"rtl";for(let[u,c]of Object.entries({"brand-primary":n,"brand-night":i,"brand-bg":a,mint:t?s:r}))o.style.setProperty("--"+u,c)}function ha(e){return"<small>14 December 2026</small>"+(e?[["Who controls the data?","Teachers decide what to collect. Only enter necessary details with permission, especially for minors. The developer cannot access your local ledger."],["On your device","Student and guardian details, attendance, photos, marks, payments, settings and files are stored in encrypted SQLite using Android Keystore. Photos are optional, selected from files and used for profiles and cards, never for identification or attendance."],["Google and backups","Google sign-in is optional. Google Play services manages your session. Your name can prefill the teacher field and the email identifies the account. Signing out does not erase the ledger. Drive opens separately only on request. Confirm the destination account. A password-encrypted copy can include attachments. Keep the password separately. Google policies apply to its services."],["Sharing and permissions","No advertising or analytics. You choose exports and communications. PDF, spreadsheets and shared copies may be unencrypted. A WhatsApp draft shares the number and message with WhatsApp. Device permissions support reminders, dictation, Bluetooth printing and system biometrics. Only the optional answer sheet tool can open an external camera app."],["Retention and deletion","Remove a photo from Edit. Archiving does not erase financial records. Clearing app storage deletes the local ledger and keys. Delete exports and Drive backups separately. Sign out or revoke Google access in your Google Account. Contact the developer via About without student information."]]:[["مسؤولية البيانات","المدرّس يحدد ما يجمعه وأسباب استخدامه. اكتفِ بالضروري واحصل على الموافقات اللازمة، خصوصًا لبيانات القاصرين وصورهم. لا يستطيع المطوّر الاطلاع على دفترك المحلي."],["ما يُحفظ على الجهاز","يحفظ التطبيق بيانات المدرّس والطلاب والأسر والحضور والدرجات والحسابات والإعدادات والمرفقات في SQLite مشفّرة بمفاتيح يحميها Android Keystore. صورة الطالب اختيارية من ملف، وتظهر في ملفه وكارنيهه دون تحليل الوجه أو إثبات الحضور بها."],["جوجل والنسخ الاحتياطي","تسجيل الدخول اختياري وتدير خدمات Google Play الجلسة. نعرض البريد لتحديد الحساب ويمكن استخدام الاسم لملء بيانات المدرّس. تسجيل الخروج لا يمسح الدفتر. لا يتم رفع نسخة تلقائيًا. عند طلب الحفظ يفتح Drive لاختيار الحساب والمجلد. راجع الحساب، فقد يختلف عن حساب الدخول. النسخة مشفّرة بكلمة مرور وقد تتضمن المرفقات والصور. احتفظ بالكلمة منفصلة. تخضع خدمات جوجل لسياستها."],["المشاركة والأذونات","لا توجد إعلانات أو أدوات تتبّع. تحدد بنفسك الملفات والمستلمين. قد تكون ملفات الطباعة والجداول والنسخ المؤقتة غير مشفّرة. فتح مسودة واتساب يمرّر الرقم والنص إلى الخدمة. الأذونات الاختيارية للتنبيهات والإملاء والطباعة بالبلوتوث وقفل النظام. أداة ورقة الإجابة وحدها قد تفتح تطبيق تصوير خارجي."],["الاحتفاظ والحذف","يمكن تغيير الصورة أو حذفها من تعديل الطالب. الأرشفة لا تمحو السجلات المالية. مسح بيانات التطبيق يحذف الدفتر المحلي ومفاتيحه. احذف النسخ الخارجية وملفات Drive بشكل منفصل. يمكنك تسجيل الخروج أو إلغاء الإذن من حساب جوجل. للتواصل افتح «عن المطوّر» ولا ترسل بيانات طلاب."]]).map(([n,a])=>"<h3>"+n+"</h3><p>"+a+"</p>").join("")}var Bn=new Map(`اليوم|Today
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
`).map(e=>e.split("|")));function ua(e){let t=e.trim();if(Bn.has(t))return e.replace(t,Bn.get(t));let n=t.match(/^(إيصال رقم|إيصال|كود|تركيز|واجب|حضور الباقي|أهلًا،|السعر|تقييم) (.+)$/);return n?{"إيصال رقم":"Receipt #",إيصال:"Receipt",كود:"Code",تركيز:"Focus",واجب:"Homework","حضور الباقي":"Mark remaining","أهلًا،":"Welcome,",السعر:"Price",تقييم:"Score"}[n[1]]+" "+n[2]:e.split(" • ").map(a=>Bn.get(a)||a).join(" • ")}function ma(){let e=t=>{if(t.nodeType===3){if(!t.parentElement||t.parentElement.closest("textarea,bdi,script,style,svg,[translate=no]"))return;let n=ua(t.data);n!==t.data&&(t.data=n)}else if(t.nodeType===1){for(let n of["aria-label","placeholder"])t.hasAttribute(n)&&t.setAttribute(n,ua(t.getAttribute(n)));for(let n of t.childNodes)e(n)}};new MutationObserver(t=>{if(ae())for(let n of t)for(let a of n.addedNodes)e(a)}).observe(document.body,{childList:!0,subtree:!0})}var fe={name:"دفترينو",primary:"#503CE4",night:"#BBB1FF",accent:"#45E6BC",background:"#503CE4",symbol:"M169 0 H502 C784.8 0 1014 229.2 1014 512 S784.8 1024 502 1024 H169 Q102 1024 102 957 V67 Q102 0 169 0 Z",rings:"M51.2 266.3 H163.8 a51.2 51.2 0 0 1 0 102.4 H51.2 a51.2 51.2 0 0 1 0 -102.4 Z M51.2 655.3 H163.8 a51.2 51.2 0 0 1 0 102.4 H51.2 a51.2 51.2 0 0 1 0 -102.4 Z",mark:"M337.92 522.24 L491.52 675.84 L798.72 348.16",ar:"M671.648,254.536L685.568,254.536C684.985,251.974 684.290,249.899 683.484,248.312C682.651,246.725 681.595,245.360 680.317,244.219C679.066,243.049 677.524,242.089 675.691,241.337L678.024,235.489C681.748,236.993 684.734,239.304 686.985,242.423C689.236,245.541 690.861,249.635 691.861,254.703L691.861,259.548L671.648,259.548L671.648,254.536M658.353,235.280C657.491,235.280 656.811,235.016 656.311,234.486C655.810,233.930 655.560,233.192 655.560,232.273C655.560,231.326 655.797,230.588 656.269,230.059C656.769,229.530 657.464,229.265 658.353,229.265C659.214,229.265 659.881,229.530 660.353,230.059C660.853,230.588 661.103,231.326 661.103,232.273C661.103,233.192 660.853,233.930 660.353,234.486C659.853,235.016 659.186,235.280 658.353,235.280M642.682,259.548C642.543,259.548 642.474,259.479 642.474,259.339L642.474,254.703C642.474,254.592 642.543,254.536 642.682,254.536L648.642,254.536C647.308,252.949 646.641,251.111 646.641,249.022C646.641,245.903 647.711,243.439 649.851,241.629C651.990,239.791 654.977,238.872 658.811,238.872L666.230,238.872L666.230,259.548L642.682,259.548M658.853,254.536L660.020,254.536L660.020,243.885L658.936,243.885C657.047,243.885 655.588,244.358 654.560,245.305C653.532,246.224 653.018,247.574 653.018,249.356C653.018,250.999 653.518,252.280 654.518,253.199C655.519,254.090 656.964,254.536 658.853,254.536M629.846,235.280C628.984,235.280 628.303,235.016 627.803,234.486C627.303,233.930 627.053,233.192 627.053,232.273C627.053,231.326 627.303,230.588 627.803,230.059C628.303,229.530 628.984,229.265 629.846,229.265C630.707,229.265 631.374,229.530 631.846,230.059C632.346,230.588 632.596,231.326 632.596,232.273C632.596,233.219 632.346,233.957 631.846,234.486C631.346,235.016 630.679,235.280 629.846,235.280M636.931,235.280C636.069,235.280 635.389,235.016 634.888,234.486C634.388,233.930 634.138,233.192 634.138,232.273C634.138,231.326 634.388,230.588 634.888,230.059C635.389,229.530 636.069,229.265 636.931,229.265C637.792,229.265 638.459,229.530 638.931,230.059C639.431,230.588 639.681,231.326 639.681,232.273C639.681,233.192 639.431,233.930 638.931,234.486C638.431,235.016 637.764,235.280 636.931,235.280M624.177,259.548C624.039,259.548 623.969,259.479 623.969,259.339L623.969,254.703C623.969,254.592 624.039,254.536 624.177,254.536L630.637,254.536L630.637,238.872L636.847,238.872L636.847,254.536L643.099,254.536C643.238,254.536 643.307,254.592 643.307,254.703L643.307,259.339C643.307,259.479 643.238,259.548 643.099,259.548L624.177,259.548M619.176,259.548L619.176,260.217C619.176,263.085 618.384,265.354 616.801,267.025C615.217,268.724 613.105,269.573 610.466,269.573C609.049,269.573 607.743,269.406 606.548,269.072C605.353,268.738 604.103,268.125 602.797,267.234L605.298,263.182C606.020,263.656 606.659,263.976 607.215,264.143C607.798,264.310 608.479,264.393 609.257,264.393C610.368,264.393 611.257,263.962 611.924,263.099C612.619,262.263 612.966,261.205 612.966,259.924L612.966,238.872L619.176,238.872L619.176,254.536L624.594,254.536C624.733,254.536 624.803,254.592 624.803,254.703L624.803,259.339C624.803,259.479 624.733,259.548 624.594,259.548L619.176,259.548M587.418,259.548C587.279,259.548 587.210,259.479 587.210,259.339L587.210,254.703C587.210,254.592 587.279,254.536 587.418,254.536L594.712,254.536L594.712,238.872L600.922,238.872L600.922,259.548L587.418,259.548M590.794,269.991C589.933,269.991 589.252,269.712 588.752,269.155C588.252,268.626 588.002,267.902 588.002,266.983C588.002,266.064 588.252,265.326 588.752,264.769C589.252,264.240 589.933,263.976 590.794,263.976C591.655,263.976 592.322,264.240 592.794,264.769C593.295,265.298 593.545,266.036 593.545,266.983C593.545,267.930 593.295,268.668 592.794,269.197C592.294,269.726 591.628,269.991 590.794,269.991M597.879,269.991C597.018,269.991 596.337,269.712 595.837,269.155C595.337,268.626 595.087,267.902 595.087,266.983C595.087,266.064 595.337,265.326 595.837,264.769C596.337,264.240 597.018,263.976 597.879,263.976C598.740,263.976 599.407,264.240 599.880,264.769C600.380,265.326 600.630,266.064 600.630,266.983C600.630,267.902 600.380,268.626 599.880,269.155C599.379,269.712 598.713,269.991 597.879,269.991M579.249,235.280C578.388,235.280 577.707,235.016 577.207,234.486C576.707,233.930 576.457,233.192 576.457,232.273C576.457,231.326 576.693,230.588 577.166,230.059C577.666,229.530 578.360,229.265 579.249,229.265C580.111,229.265 580.778,229.530 581.250,230.059C581.750,230.588 582.000,231.326 582.000,232.273C582.000,233.192 581.750,233.930 581.250,234.486C580.750,235.016 580.083,235.280 579.249,235.280M570.997,259.548C570.858,259.548 570.789,259.479 570.789,259.339L570.789,254.703C570.789,254.592 570.858,254.536 570.997,254.536L576.207,254.536L576.207,238.872L582.417,238.872L582.417,254.536L587.835,254.536C587.974,254.536 588.043,254.592 588.043,254.703L588.043,259.339C588.043,259.479 587.974,259.548 587.835,259.548L570.997,259.548M555.202,269.573C553.312,269.573 551.673,269.420 550.284,269.113C548.922,268.835 547.602,268.320 546.324,267.568L548.742,263.015C549.881,263.600 550.951,264.004 551.951,264.226C552.951,264.477 553.993,264.602 555.077,264.602C556.660,264.602 557.869,264.185 558.703,263.349C559.564,262.542 559.995,261.525 559.995,260.300L559.995,259.548L555.868,259.548C552.896,259.548 550.603,258.713 548.992,257.042C547.408,255.343 546.616,252.935 546.616,249.816C546.616,247.449 547.186,245.458 548.325,243.843C549.492,242.200 551.076,240.961 553.076,240.125C555.077,239.290 557.341,238.872 559.869,238.872L566.204,238.872L566.204,254.536L571.414,254.536C571.553,254.536 571.622,254.592 571.622,254.703L571.622,259.339C571.622,259.479 571.553,259.548 571.414,259.548L566.204,259.548L566.204,260.300C566.177,263.113 565.204,265.354 563.287,267.025C561.370,268.724 558.675,269.573 555.202,269.573L555.202,269.573M559.995,254.536L559.995,243.885L558.661,243.885C556.883,243.885 555.493,244.386 554.493,245.388C553.493,246.391 552.993,247.811 552.993,249.649C552.993,252.907 554.368,254.536 557.119,254.536L559.995,254.536",en:"M628.800,346.510C628.800,350.897 627.545,354.205 625.034,356.435C622.548,358.640 619.050,359.743 614.541,359.743L607.155,359.743L607.155,333.786L615.345,333.786C618.075,333.786 620.439,334.271 622.438,335.241C624.461,336.210 626.021,337.640 627.118,339.530C628.239,341.396 628.800,343.723 628.800,346.510L628.800,346.510M623.060,346.656C623.060,343.772 622.426,341.663 621.158,340.330C619.891,338.973 618.051,338.294 615.638,338.294L612.676,338.294L612.676,355.199L615.053,355.199C620.391,355.199 623.060,352.351 623.060,346.656L623.060,346.656M640.556,339.494C643.237,339.494 645.285,340.076 646.699,341.239C648.137,342.378 648.856,344.135 648.856,346.510L648.856,359.743L645.053,359.743L643.993,357.053L643.847,357.053C642.994,358.119 642.092,358.895 641.141,359.379C640.191,359.864 638.887,360.106 637.229,360.106C635.450,360.106 633.975,359.597 632.805,358.580C631.635,357.537 631.050,355.950 631.050,353.817C631.050,351.709 631.793,350.158 633.280,349.164C634.767,348.146 636.997,347.589 639.971,347.492L643.445,347.383L643.445,346.510C643.445,345.468 643.164,344.705 642.604,344.220C642.068,343.735 641.312,343.493 640.337,343.493C639.362,343.493 638.411,343.638 637.485,343.929C636.559,344.196 635.633,344.535 634.706,344.947L632.915,341.275C633.987,340.718 635.169,340.282 636.461,339.967C637.778,339.651 639.143,339.494 640.556,339.494L640.556,339.494M641.324,350.618C639.569,350.667 638.350,350.982 637.668,351.563C636.985,352.145 636.644,352.908 636.644,353.854C636.644,354.678 636.888,355.271 637.375,355.635C637.863,355.974 638.497,356.144 639.277,356.144C640.447,356.144 641.434,355.805 642.238,355.126C643.042,354.423 643.445,353.442 643.445,352.181L643.445,350.545L641.324,350.618M664.086,343.965L659.369,343.965L659.369,359.743L653.921,359.743L653.921,343.965L650.923,343.965L650.923,341.348L653.921,339.894L653.921,338.440C653.921,336.743 654.202,335.434 654.762,334.513C655.347,333.568 656.164,332.902 657.212,332.514C658.284,332.126 659.540,331.932 660.978,331.932C662.050,331.932 663.013,332.017 663.866,332.187C664.744,332.357 665.451,332.550 665.987,332.768L664.598,336.731C664.183,336.610 663.732,336.501 663.245,336.404C662.757,336.283 662.197,336.222 661.563,336.222C660.807,336.222 660.247,336.452 659.881,336.913C659.540,337.373 659.369,337.955 659.369,338.658L659.369,339.894L664.086,339.894L664.086,343.965M674.197,355.780C674.806,355.780 675.391,355.720 675.952,355.599C676.512,355.477 677.073,355.332 677.633,355.162L677.633,359.198C677.048,359.440 676.317,359.646 675.440,359.816C674.587,360.009 673.648,360.106 672.624,360.106C671.430,360.106 670.357,359.913 669.407,359.525C668.481,359.137 667.737,358.470 667.177,357.525C666.640,356.556 666.372,355.223 666.372,353.526L666.372,343.965L663.776,343.965L663.776,341.675L666.774,339.857L668.347,335.677L671.820,335.677L671.820,339.894L677.414,339.894L677.414,343.965L671.820,343.965L671.820,353.526C671.820,354.278 672.039,354.847 672.478,355.235C672.917,355.599 673.490,355.780 674.197,355.780L674.197,355.780M688.439,339.494C691.120,339.494 693.168,340.076 694.582,341.239C696.020,342.378 696.739,344.135 696.739,346.510L696.739,359.743L692.936,359.743L691.876,357.053L691.730,357.053C690.877,358.119 689.975,358.895 689.024,359.379C688.073,359.864 686.769,360.106 685.112,360.106C683.332,360.106 681.858,359.597 680.688,358.580C679.518,357.537 678.933,355.950 678.933,353.817C678.933,351.709 679.676,350.158 681.163,349.164C682.650,348.146 684.880,347.589 687.854,347.492L691.327,347.383L691.327,346.510C691.327,345.468 691.047,344.705 690.487,344.220C689.950,343.735 689.195,343.493 688.220,343.493C687.245,343.493 686.294,343.638 685.368,343.929C684.442,344.196 683.515,344.535 682.589,344.947L680.797,341.275C681.870,340.718 683.052,340.282 684.344,339.967C685.660,339.651 687.025,339.494 688.439,339.494L688.439,339.494M689.207,350.618C687.452,350.667 686.233,350.982 685.551,351.563C684.868,352.145 684.527,352.908 684.527,353.854C684.527,354.678 684.771,355.271 685.258,355.635C685.746,355.974 686.379,356.144 687.159,356.144C688.329,356.144 689.317,355.805 690.121,355.126C690.925,354.423 691.328,353.442 691.328,352.181L691.328,350.545L689.207,350.618M712.078,339.530C712.346,339.530 712.663,339.542 713.029,339.567C713.394,339.591 713.687,339.627 713.906,339.676L713.504,344.765C713.333,344.717 713.078,344.680 712.736,344.656C712.419,344.608 712.139,344.583 711.895,344.583C710.969,344.583 710.079,344.753 709.226,345.092C708.373,345.407 707.678,345.928 707.142,346.656C706.630,347.383 706.374,348.376 706.374,349.637L706.374,359.743L700.927,359.743L700.927,339.894L705.058,339.894L705.862,343.238L706.118,343.238C706.703,342.220 707.508,341.348 708.532,340.621C709.555,339.894 710.737,339.530 712.078,339.530M718.862,332.114C719.666,332.114 720.361,332.308 720.946,332.696C721.531,333.059 721.823,333.750 721.823,334.768C721.823,335.762 721.531,336.452 720.946,336.840C720.361,337.228 719.666,337.422 718.862,337.422C718.033,337.422 717.326,337.228 716.741,336.840C716.181,336.452 715.900,335.762 715.900,334.768C715.900,333.750 716.181,333.059 716.741,332.696C717.326,332.308 718.033,332.114 718.862,332.114M721.568,339.894L721.568,359.743L716.120,359.743L716.120,339.894L721.568,339.894M737.199,339.530C739.344,339.530 741.063,340.112 742.355,341.275C743.647,342.414 744.292,344.256 744.292,346.801L744.292,359.743L738.845,359.743L738.845,348.146C738.845,346.716 738.589,345.650 738.077,344.947C737.565,344.220 736.748,343.856 735.627,343.856C733.970,343.856 732.836,344.426 732.227,345.565C731.617,346.680 731.313,348.291 731.313,350.400L731.313,359.743L725.865,359.743L725.865,339.894L730.033,339.894L730.764,342.439L731.057,342.439C731.691,341.421 732.556,340.681 733.653,340.221C734.774,339.760 735.956,339.530 737.199,339.530L737.199,339.530M766.615,349.782C766.615,353.078 765.738,355.623 763.983,357.416C762.252,359.210 759.888,360.106 756.890,360.106C755.037,360.106 753.380,359.707 751.917,358.907C750.479,358.107 749.346,356.944 748.517,355.417C747.688,353.866 747.274,351.987 747.274,349.782C747.274,346.486 748.139,343.953 749.870,342.184C751.600,340.415 753.977,339.530 756.999,339.530C758.876,339.530 760.534,339.930 761.972,340.730C763.410,341.530 764.543,342.693 765.372,344.220C766.201,345.723 766.615,347.577 766.615,349.782L766.615,349.782M752.831,349.782C752.831,351.745 753.148,353.236 753.782,354.253C754.440,355.247 755.500,355.744 756.963,355.744C758.401,355.744 759.437,355.247 760.071,354.253C760.729,353.236 761.058,351.745 761.058,349.782C761.058,347.819 760.729,346.353 760.071,345.383C759.437,344.390 758.389,343.893 756.926,343.893C755.488,343.893 754.440,344.390 753.782,345.383C753.148,346.353 752.831,347.819 752.831,349.782L752.831,349.782",stroke:122.88};function P(){if(crypto.randomUUID)return crypto.randomUUID();let e=crypto.getRandomValues(new Uint8Array(16));return e[6]=64|e[6]&15,e[8]=128|e[8]&63,Array.from(e,(t,n)=>([4,6,8,10].includes(n)?"-":"")+t.toString(16).padStart(2,"0")).join("")}var K=e=>String(e!=null?e:"").replace(/[٠-٩۰-۹]/g,t=>t.charCodeAt(0)&15).replace("٫","."),J=e=>K(e).normalize("NFKD").replace(/[\u0640\u064B-\u065F]/g,"").replace(/ى/g,"ي").replace(/ة/g,"ه").toLowerCase().trim(),h=(e,t)=>{if(!e)throw Error(t)},gt=e=>["KWD","BHD","OMR","JOD","TND","IQD","LYD"].includes(e)?3:2;function fa(e,t="EGP"){let n=gt(t),a=K(e||0).trim();h(new RegExp("^\\d+(?:\\.\\d{1,"+n+"})?$").test(a),"راجع المبلغ وعدد المنازل العشرية");let[i,r=""]=a.split("."),s=Number(i+r.padEnd(n,"0"));return h(Number.isSafeInteger(s)&&s<=1e12,"المبلغ كبير جدًا"),s}var Z=(e,t)=>e.reduce((n,a)=>n+(+a[t]||0),0),$=(e,t)=>new Date(Date.parse(e+"T12:00:00Z")+t*864e5).toISOString().slice(0,10),En=new Map;function ji(e="Africa/Cairo"){return En.has(e)||En.set(e,new Intl.DateTimeFormat("sv-SE",{timeZone:e})),En.get(e).format(new Date)}function ft(e){return new Date(Date.UTC(+e.slice(0,4),+e.slice(5,7),0)).toISOString().slice(0,10)}function Jt(e,t){return h(Number.isSafeInteger(e)&&e>=0&&Number.isInteger(t)&&t>0&&t<=5e3,"راجع المبلغ وعدد الأنصبة"),Array.from({length:t},(n,a)=>Math.floor(e/t)+(a<e%t?1:0))}function On(e,t,n,a){return h(Number.isInteger(n)&&n>=1&&n<=120&&a>0&&a<=366,"راجع عدد الأقساط والفاصل"),Jt(e,n).map((i,r)=>({amount:i,date:$(t,r*a)}))}function Di(e){var t;return J([e.name,e.code,e.phone,e.studentPhone,...(e.parents||[]).map(n=>n.phone),e.token,(t=e.token)==null?void 0:t.split("-").join("")].join(" "))}var Pn=e=>new Set(Array.from({length:Math.max(e.length-2,0)},(t,n)=>e.slice(n,n+3))),Wt=e=>new Intl.DateTimeFormat("en-GB",{timeZone:e,hour:"2-digit",minute:"2-digit"}).format(new Date),Ee=e=>+e.slice(0,2)*60+ +e.slice(3,5),Pe=["لم يُسجّل","حاضر","متأخر","غائب","غياب بعذر"],zn=["بالحصة","بالساعة","باقة","شهري","فترة متجددة","ترم","سنة","درس خاص","مراجعة","كورس مكثف","عائلي"],Nn={مالك:"*",مدرس:"read roster attend teach grade report",سكرتير:"read roster book",مساعد:"read attend",محاسب:"read finance pay refund export",مصحح:"read grade","مدير فرع":"read roster attend teach grade report book finance pay refund export",طالب:"read self","ولي أمر":"read self"};function it(e,t,n,a){var i,r;return e.role==="مالك"?!0:n&&e.branch&&e.branch!==n.branch||n&&((i=e.groups)!=null&&i.length)&&!e.groups.includes(n.id)||e.children&&a&&!e.children.includes(a)?!1:((r=Nn[e.role])==null?void 0:r.split(" ").includes(t))||!!(t==="pay"&&e.collect)}var $e=(e,t)=>e.start<=t&&(!e.end||e.end>t),Se=e=>e===1||e===2,st=e=>{let t=e.slice();for(let n=t.length-1;n>0;n--){let a=Math.floor(Math.random()*(n+1));[t[n],t[a]]=[t[a],t[n]]}return t};function Ce(e){let t={};for(let n of["fee","paid","cash","wallet","cost","expense","units","due","settled"])t[n]=Z(e,n);return{...t,debt:t.fee-t.paid,profit:t.fee-t.cost-t.expense-t.due,outstanding:t.due-t.settled}}function Ze(e,t,n,a=e.duration){let i=e.price;if(t.special!=null&&t.from<=n&&(i=t.special),e.plan==="بالساعة"&&(i=Math.round(i*a/60)),e.plan==="شهري"&&e.prorate){let r=new Date(Date.UTC(+n.slice(0,4),+n.slice(5,7),0)).getUTCDate();i=Math.round(i*(r-Number(n.slice(-2))+1)/r)}return Math.max(0,Math.round(i*(100-(+t.pct||0))/100)-(t.off||0))}function In(e,t){let n=(Date.parse(t.date)-Date.parse(e.date))/864e5*1440+Ee(t.time)-Ee(e.time);return(n>=0?n-e.duration:-n-t.duration)<(e.branch===t.branch?0:Math.max(e.travel||0,t.travel||0))}var rt=class{constructor(t=[],n=()=>{}){this.save=n,this.data=Object.create(null),this.index=new Map,this.studentTerms=new Map,this.searchIndex=new Map,t.forEach(a=>this.apply(a)),this.user={role:"مالك",id:"owner"}}apply(t){var i;let n=this.data[t.t]||(this.data[t.t]=new Map),a=n.get(t.id);if(a)for(let r of["s","g","l"])a[r]&&((i=this.index.get(a.t+r+a[r]))==null||i.delete(t.id));if(t.t==="student"){for(let r of Pn(this.studentTerms.get(t.id)||"")){let s=this.searchIndex.get(r);s==null||s.delete(t.id),s!=null&&s.size||this.searchIndex.delete(r)}if(this.studentTerms.delete(t.id),!t.deleted){let r=Di(t);this.studentTerms.set(t.id,r);for(let s of Pn(r))this.searchIndex.has(s)||this.searchIndex.set(s,new Set),this.searchIndex.get(s).add(t.id)}}if(t.deleted){n.delete(t.id);return}n.set(t.id,t);for(let r of["s","g","l"])if(t[r]){let s=t.t+r+t[r];this.index.has(s)||this.index.set(s,new Map),this.index.get(s).set(t.id,t)}}all(t,n,a){var i;return[...((i=n?this.index.get(t+n+a):this.data[t])==null?void 0:i.values())||[]]}get(t,n){var a;return(a=this.data[t])==null?void 0:a.get(n)}rows(){return Object.values(this.data).flatMap(t=>[...t.values()])}get cfg(){return this.get("settings","config")||{currency:"EGP",tz:"Africa/Cairo"}}day(){return ji(this.cfg.tz)}require(t,n,a){h(it(this.user,t,n?this.get("group",n):null,a),"غير مصرح بهذا الإجراء")}checkMemberships(t){let n=t.filter(c=>c.t==="member");if(!n.length)return;let a=new Set(n.map(c=>c.id)),i=this.all("member").filter(c=>!a.has(c.id)),r=new Map(this.all("booking").map(c=>[c.id,c]));for(let c of t)c.t==="booking"&&r.set(c.id,c);let s=[...i,...n],o=this.day();for(let c of new Set(n.map(d=>d.g))){let d=s.filter(b=>b.g===c),l=this.get("group",c);if(!l)continue;let m=new Map,p=(b,S)=>m.set(b,(m.get(b)||0)+S);for(let b of d)p(b.start,1),b.end&&p(b.end,-1);for(let b of r.values())b.g===c&&b.status==="مؤقت"&&b.until>=o&&(p(o,1),p($(b.until,1),-1));p(o,0);let g=0;for(let b of[...m.keys()].sort())g+=m.get(b),b>=o&&h(g<=l.capacity,"تجاوز السعة في "+b)}let u=new Map;for(let c of s)u.has(c.s)||u.set(c.s,[]),u.get(c.s).push(c);for(let c of n)if(!(c.end&&c.end<=o))for(let d of u.get(c.s)){if(c.id===d.id||d.end&&d.end<=c.start||c.end&&c.end<=d.start)continue;h(c.g!==d.g,"توجد عضوية أخرى في نفس الفترة");let l=this.all("lesson","g",d.g).filter(m=>!m.cancel&&$e(d,m.date));for(let m of this.all("lesson","g",c.g))m.cancel||!$e(c,m.date)||h(!l.some(p=>In(p,m)),"تعارض الطالب مع حصة في "+m.date+" • "+m.time)}}checkGuest(t,n,a){let i=n.id,r=new Set([...this.members(n.g,n.date).map(s=>s.s),...this.all("attendance","l",i).filter(s=>s.state!==0).map(s=>s.s),...this.all("pass").filter(s=>s.booked===i&&s.id!==a).map(s=>s.s)]);h(r.has(t)||r.size<n.terms.capacity,"اكتمل عدد الحصة");for(let s of this.all("member","s",t))h(!this.all("lesson","g",s.g).some(o=>o.id!==i&&!o.cancel&&$e(s,o.date)&&In(o,n)),"تعارض مع موعد آخر للطالب");for(let s of this.all("pass","s",t)){let o=this.get("lesson",s.booked);o&&!o.cancel&&s.id!==a&&h(!In(n,o),"تعارض مع تعويض محجوز")}}inScope(t){var n;if(this.user.role==="مالك")return!0;if(t.g){let a=this.get("group",t.g);if(!a||!it(this.user,"read",a,t.s))return!1}else if((n=this.user.groups)!=null&&n.length&&["entry","installment"].includes(t.t)||this.user.branch&&["entry","installment"].includes(t.t)&&t.branch!==this.user.branch)return!1;return!t.s||this.visible(t.s)}validateBatch(t,n){var o,u,c,d;this.checkMemberships(t);let a=new Set,i=new Map,r=new Set;for(let l of t)a.add(l.t+"/"+l.id);let s=(l,m)=>!!this.get(l,m)||a.has(l+"/"+m);for(let l of t){if(this.user.role!=="مالك"){if(h((o={read:["follow","user"],roster:["group","student","member","booking","settings","entry","lesson"],attend:["lesson","attendance","layout","note","pass","participation","entry"],teach:["quick","unit","hw","task","lesson","reward","pass"],finance:["student","entry","receipt","order","product","movement","sub","agreement","installment"],grade:["pdf","question","exam","result"],pay:["entry","receipt","order"],book:["booking","entry","receipt"],refund:["entry","receipt"]}[n])==null?void 0:o.includes(l.t),"غير مصرح بتعديل هذا السجل"),l.t==="user"){let g=this.get("user",l.id);h((g==null?void 0:g.invite)&&!g.disabled&&g.expires>Date.now()&&l.invite===null&&l.pin&&Object.keys(g).every(b=>["invite","pin"].includes(b)||l[b]===g[b]),"دعوة غير صالحة")}l.t==="follow"&&h(!this.user.children,"غير مصرح"),l.t==="student"&&this.get("student",l.id)&&h(this.visible(l.id),"طالب خارج النطاق"),l.s&&l.t!=="user"&&!a.has("student/"+l.s)&&h(this.visible(l.s),"طالب خارج النطاق"),n==="pay"&&l.t==="order"&&(this.require("finance",l.g,l.s),h(t.some(g=>g.t==="entry"&&g.item===l.id&&g.paid===l.price&&g.s===l.s),"تسوية غير صحيحة")),l.t==="product"&&this.user.branch&&h(l.branch===this.user.branch,"صنف خارج الفرع"),["order","movement"].includes(l.t)&&this.user.branch&&h(((u=this.get("product",l.product))==null?void 0:u.branch)===this.user.branch,"صنف خارج الفرع"),["entry","installment"].includes(l.t)&&(h(!((c=this.user.groups)!=null&&c.length)||l.g,"اختر مجموعة ضمن نطاق حسابك"),this.user.branch&&!l.g&&(h(!l.branch||l.branch===this.user.branch,"خارج الفرع"),l.branch=this.user.branch));let p=this.get(l.t,l.id);p!=null&&p.g&&this.require(n,p.g,p.s)}for(let[m,p]of[["s","student"],["g","group"],["l","lesson"]])l[m]&&h(s(p,l[m]),"مرجع غير موجود • "+m);if(l.t==="layout"){let m=Object.values(l.map).filter(p=>p&&p!=="X");h(m.length===new Set(m).size,"الطالب مكرر في المقاعد"),h(!Object.keys(l.map).some(p=>l.map[p]&&+p>=l.cols*l.rows),"أفرغ المقاعد خارج الأبعاد الجديدة أولًا")}if(l.t==="pass"&&l.booked){let m=this.get("lesson",l.booked);h(m&&!m.closed&&!m.cancel&&l.until>=m.date&&l.uses.length<l.max,"التعويض غير متاح"),this.require("attend",m.g,l.s),this.checkGuest(l.s,m,l.id)}l.t==="lesson"&&n==="roster"&&this.require("teach",l.g),l.t==="lesson"&&l.cancel&&this.require("teach",l.g),l.t==="attendance"&&h(l.id===l.l+"_"+l.s&&Number.isInteger(l.state)&&l.state>=0&&l.state<=4,"بيانات الحضور غير صالحة"),l.t==="receipt"&&(h(l.number>0&&!r.has(l.number)&&!this.all("receipt").some(m=>m.number===l.number),"رقم إيصال مكرر"),r.add(l.number),this.require("pay")),l.t==="entry"&&(l.source&&n==="attend"?h(a.has("attendance/"+l.source)&&l.l&&l.s&&!l.paid&&!l.cash&&!l.wallet,"تسوية غير مرتبطة بحضور"):l.booking&&n==="roster"?h(a.has("booking/"+l.booking)&&l.wallet===((d=this.get("booking",l.booking))==null?void 0:d.deposit)&&!l.cash,"عربون غير مطابق"):n==="pay"||n==="book"?this.require("pay",l.g,l.s):this.require("finance",l.g,l.s),l.s&&(i.has(l.s)||i.set(l.s,[]),i.get(l.s).push(l)))}for(let[l,m]of i){let p=this.get("student",l),g=Ce(m);(p==null?void 0:p.limit)!=null&&g.debt>0&&m.some(b=>b.fee>0)&&h(this.balance(l).debt+g.debt<=p.limit,"تجاوز حد الدين"),g.wallet<0&&h(this.balance(l).wallet+g.wallet>=0,"رصيد المحفظة لا يكفي")}}commit(t,n,a,i=P()){var c;if(this.require(t),this.get("log",i))return!1;this.validateBatch(n,t);let r=new Date().toISOString(),s=this.user.id,o=new Set;for(let d of n){if(this.require(t,d.g,d.s),this.user.role!=="مالك"&&(d.t==="group"&&(h(!this.user.branch||this.user.branch===d.branch,"خارج الفرع"),this.require(t,d.id)),d.t==="user"&&h(d.id===this.user.id||((c=this.get("user",d.id))==null?void 0:c.invite)&&d.invite===null,"غير مصرح"),d.t==="settings"&&h(t==="roster"&&Object.keys(d).every(l=>l==="serial"||d[l]===this.cfg[l]),"إعدادات المالك فقط")),h(!o.has(d.t+d.id),"عملية مكررة"),o.add(d.t+d.id),["entry","receipt","log","movement"].includes(d.t)&&h(!this.get(d.t,d.id),"تم التسجيل من قبل"),d.t==="entry")for(let l of["cash","wallet","fee","cost","due","settled","expense","paid","units"])h(d[l]==null||Number.isSafeInteger(d[l]),"قيمة غير صالحة");d.t==="entry"&&Object.assign(d,{date:d.date||this.day(),currency:this.cfg.currency,box:d.box||this.user.box||"الرئيسية"}),Object.assign(d,{at:r,by:s,op:i})}let u=[...n,{t:"log",id:i,label:a,at:r,by:s,refs:n.map(d=>[d.t,d.id,d.s||"",d.g||""])}];return this.save(u),u.forEach(d=>this.apply(d)),!0}members(t,n=this.day()){return this.all("member","g",t).filter(a=>$e(a,n))}capacity(t,n,a=""){let i=this.get("group",t),r=this.all("booking","g",t).filter(s=>s.id!==a&&s.status==="مؤقت"&&s.until>=n).length;h(this.members(t,n).length+r<i.capacity,"اكتمل العدد • راجع الانتظار")}student(t,n,a={},i=this.day(),r){this.require("roster",n),this.capacity(n,i,r==null?void 0:r.id),h(t.trim(),"اكتب الاسم");let s=P(),o=String(1001+(this.cfg.serial||0)),u=[{...this.cfg,t:"settings",id:"config",serial:+o-1e3},{...a,t:"student",id:s,name:t.trim(),code:o,start:i,token:P()},{t:"member",id:P(),g:n,s,start:i}];return r&&(h(r.status==="مؤقت"&&r.until>=i,"راجع صلاحية الحجز"),u.push({...r,status:"مؤكد",s}),r.deposit&&u.push({t:"entry",id:r.id+"-link",s,g:n,wallet:r.deposit,booking:r.id,label:"تحويل العربون للمحفظة"})),this.commit("roster",u,"تسجيل "+o),s}visible(t){return this.user.role==="مالك"?!0:it(this.user,"read",null,t)&&this.all("member","s",t).some(n=>it(this.user,"read",this.get("group",n.g),t))}search(t,n){let a=J(t),i;for(let s of Pn(a)){let o=this.searchIndex.get(s);if(!o)return[];(!i||o.size<i.size)&&(i=o)}return(n||(i?Array.from(i,s=>this.get("student",s)):this.all("student"))).filter(s=>{var o;return s&&!s.trash&&(!i||i.has(s.id))&&this.visible(s.id)&&((o=this.studentTerms.get(s.id))==null?void 0:o.includes(a))})}schedule(t,n=[],a=[]){let i=new Set(this.members(t.g,t.date).map(r=>r.s));for(let r of[...this.all("lesson"),...n]){if(r.id===t.id||r.cancel||a.includes(r.id))continue;let s=(Date.parse(r.date)-Date.parse(t.date))/864e5*1440+Ee(r.time)-Ee(t.time),o=s>=0?s-t.duration:-s-r.duration,u=t.branch!==r.branch?Math.max(t.travel||0,r.travel||0):0;o>=u||(h(!(o<0&&t.branch===r.branch&&t.room&&t.room===r.room),"تعارض القاعة • "+r.date+" "+r.time),h(t.teacher!==r.teacher&&t.g!==r.g,"تعارض المدرس أو الانتقال • "+r.date+" "+r.time),h(!this.members(r.g,r.date).some(c=>i.has(c.s)),"تعارض طالب • "+r.date))}return t}lesson(t,n=this.day(),a=Wt(this.cfg.tz),i={}){let r=this.get("group",t);return{t:"lesson",id:P(),g:t,date:n,time:a,tz:this.cfg.tz,teacher:r.teacher||this.cfg.name,branch:r.branch,room:r.room,travel:r.travel,duration:r.duration,terms:{...r},...i}}balance(t,n){return h(this.visible(t),"طالب خارج النطاق"),Ce(this.all("entry","s",t).filter(a=>this.inScope(a)&&(!n||a.g===n)))}subscribe(t,n,a,i,r={}){this.require("finance",n,t);let s=this.get("group",n),o=this.get("student",t);h(a<=i,"تاريخ النهاية قبل البداية");let u=s.plan==="عائلي",c=u?[...new Set([t,...r.siblings||[]])]:[t];u&&h(c.length>1&&o.family,"اختر فردين على الأقل بنفس رمز الأسرة"),h(!r.auto||this.user.role==="مالك","التجديد التلقائي للمالك");let d=Ze(s,o,a),l=Jt(d,c.length),m=[],p=u?P():null;c.forEach((g,b)=>{let S=this.get("student",g);h(S&&(!u||S.family===o.family),"رمز الأسرة غير مطابق"),h(this.all("member","s",g).some(D=>D.g===n&&$e(D,a)),"راجع تاريخ العضوية • "+S.name),h(!this.all("sub","s",g).some(D=>D.g===n&&D.start<=i&&D.end>=a),"يوجد اشتراك متداخل • "+S.name);let E=P(),y=s.plan==="باقة"?s.count:0,A={s:g,g:n};m.push({...r,t:"sub",id:E,...A,start:a,end:i,familyId:p,share:l[b],plan:{...s}},{t:"entry",id:E,...A,fee:l[b],units:y,sub:E,label:"اشتراك "+s.plan,terms:s})}),this.commit("finance",m,"اشتراك")}installments(t,n,a,i,r,s,o){this.require("finance",n,t),h(a>=r,"قيمة القسط أقل من أصغر وحدة");let u=P(),c=On(a,i,r,s).map(({date:d,amount:l},m)=>({t:"installment",id:P(),g:n,s:t,amount:l,date:d,series:u,label:o+" • "+(m+1)+" / "+r}));this.commit("finance",c,"جدولة أقساط",u)}postDue(t=this.day()){this.require("finance");let n=this.all("installment").filter(a=>!a.cancel&&a.date<=t&&!this.get("entry",a.id)&&it(this.user,"finance",this.get("group",a.g),a.s)&&this.inScope(a));for(let a of n)try{this.commit("finance",[{t:"entry",id:a.id,series:a.series,fee:a.amount,s:a.s,g:a.g,label:a.label,date:a.date}],"استحقاق قسط","due-"+a.id)}catch(i){if(i.message!=="تجاوز حد الدين")throw i}}renew(t,n=!1){let a=this.get("sub",t);if(this.require("finance",a.g,a.s),h(!a.transferredTo,"نُقلت حقوق الباقة إلى مجموعة أخرى"),this.get("log","renew-"+t)||a.familyId&&this.get("log","family-"+a.familyId))return!1;if(a.familyId){let p=this.all("sub").filter(y=>y.familyId===a.familyId&&y.start===a.start),g=$(a.end,1),b=$(g,(Date.parse(a.end)-Date.parse(a.start))/864e5);h(!n||g<=this.day()&&p.every(y=>y.auto&&(!y.freeze||y.freeze<this.day())),"راجع تجميد الأسرة");let S=P(),E=[];for(let y of p){let A=y.s,D=y.g,I=P();h(this.members(D,g).some(v=>v.s===A)&&!this.all("sub","s",A).some(v=>v.g===D&&v.start>=g),"راجع عضويات واشتراكات الأسرة"),E.push({...y,id:I,familyId:S,start:g,end:b,due:g,previous:y.id,freeze:null},{t:"entry",id:I,s:A,g:D,sub:I,fee:y.share,terms:y.plan,label:"تجديد عائلي"})}return this.commit("finance",E,"تجديد الأسرة","family-"+a.familyId)}let i=$(a.end,1);h(!n||a.auto&&i<=this.day(),"لم يحن الموعد"),h(this.members(a.g,i).some(p=>p.s===a.s),"انتهت العضوية"),h(!this.all("sub","s",a.s).some(p=>p.g===a.g&&p.start>=i),"يوجد اشتراك أحدث");let r=(Date.parse(a.end)-Date.parse(a.start))/864e5,s=a.plan.plan==="شهري"?new Date(Date.UTC(+i.slice(0,4),+i.slice(5,7),0)).toISOString().slice(0,10):$(i,r),o=a.familyId?a.share:Ze(a.plan,this.get("student",a.s),i),u=P(),c=a.carry?Math.max(0,this.remaining(a)):0,d=a.plan.plan==="باقة"?a.plan.count:0,l={s:a.s,g:a.g},m=[{...a,id:u,previous:t,start:i,end:s,due:i,freeze:null},{...l,t:"entry",id:u,sub:u,fee:o,units:d+c,label:"تجديد "+a.plan.plan,terms:a.plan}];return c&&m.push({...l,t:"entry",id:P(),sub:t,units:-c,label:"ترحيل المتبقي",target:u}),this.commit("finance",m,"تجديد","renew-"+t)}remaining(t){return Z(this.all("entry","s",t.s).filter(n=>n.sub===t.id),"units")}unitAccount(t){if((t==null?void 0:t.plan.plan)!=="باقة")return t;let n=new Set;for(;t.transferredTo||t.carry&&this.get("log","renew-"+t.id);){h(!n.has(t.id),"ترحيل دائري"),n.add(t.id);let a=t.transferredTo?this.get("sub",t.transferredTo):this.all("sub","s",t.s).find(i=>i.previous===t.id);h(a&&a.s===t.s&&a.plan.plan==="باقة","تحقق من الاشتراك المرحّل"),t=a}return t}transferable(t,n,a){return this.require("owner"),this.all("sub","s",t).filter(i=>i.g===n&&i.plan.plan==="باقة"&&!i.transferredTo&&i.start<=a&&i.end>=a&&!this.get("log","renew-"+i.id)&&this.remaining(i)>0)}transferPackage(t,n,a,i){this.require("owner");let{s:r,g:s}=t,o=this.get("group",n);h(n!==s&&(o==null?void 0:o.plan)==="باقة","اختر مجموعة جديدة بخطة باقة لترحيل الحصص"),h(this.transferable(r,s,a).includes(t),"الباقة غير متاحة للترحيل"),h(!this.all("sub","s",r).some(l=>l.g===n&&l.start<=t.end&&l.end>=a),"يوجد اشتراك متداخل بالمجموعة الجديدة"),h(!this.all("attendance","s",r).some(l=>l.g===s&&l.date>=a&&l.state&&!this.get("lesson",l.l).cancel),"يوجد حضور بعد تاريخ الترحيل، راجع التاريخ");let u=P(),c=this.remaining(t),d={t:"entry",year:i,s:r,label:"نقل حصص العام السابق"};return[{...t,transferredTo:u,transferredOn:a,auto:!1},{t:"sub",id:u,s:r,g:n,start:a,end:t.end,due:a,plan:{...o},share:0,auto:!1,carry:t.carry,freeze:t.freeze,previous:t.id,year:i},{...d,id:P(),g:s,sub:t.id,units:-c,target:u},{...d,id:P(),g:n,sub:u,units:c,sourceSub:t.id}]}compareYears(t){this.require("owner");let n=t.date,a=s=>{let u=Number(n.slice(0,4))+s+n.slice(4,8)+"01";return u.slice(0,8)+(n.slice(8)<ft(u).slice(8)?n.slice(8):ft(u).slice(8))},i=new Set(t.selected),r=(s,o,u)=>{let c=m=>i.has(m.s)&&m.date>=o&&m.date<u,d=this.all("attendance","g",s).filter(m=>c(m)&&m.state&&!this.get("lesson",m.l).cancel),l=this.all("result","g",s).filter(m=>{var p;return c(m)&&m.status==="مرصود"&&m.max>0&&((p=this.get("exam",m.exam))==null?void 0:p.published)});return{start:o,end:$(u,-1),count:d.length,present:d.filter(m=>Se(m.state)).length,exams:l.length,avg:l.length?Math.round(l.reduce((m,p)=>m+p.total/p.max,0)*100/l.length):null,amounts:Ce(this.all("entry","g",s).filter(c))}};return[r(t.g,a(-1),n),r(t.dest,n,a(1))]}mark(t,n,a=!1,i=""){var l,m,p,g,b;let r=this.get("lesson",t),{g:s,date:o,terms:u}=r;this.require("attend",s),h(!r.closed&&!r.cancel,"الحصة مغلقة"),a&&(this.require("teach",s),n=this.all("attendance","l",t)),h(new Set(n.map(S=>S.s)).size===n.length,"الطالب مكرر في الحصة");let c=new Set(this.members(s,o).map(S=>S.s)),d=[];for(let{s:S,state:E,out:y,makeup:A,trial:D}of n){let I=t+"_"+S,v=this.get("attendance",I),R=this.get("student",S);if(A=A||(v==null?void 0:v.makeup),D=D||(v==null?void 0:v.trial),h(R&&(c.has(S)||A||D||v),"الطالب خارج المجموعة"),(v==null?void 0:v.state)===E&&!y&&!a)continue;!a&&(D||A)&&Se(E)&&!Se(v==null?void 0:v.state)&&this.checkGuest(S,r,A);let ie=new Date().toISOString(),ne=Se(E),le=Se(v==null?void 0:v.state),H=v!=null&&v.subscription?this.get("sub",v.subscription):this.all("sub","s",S).find(ee=>ee.g===s&&ee.start<=o&&ee.end>=o)||this.all("sub","s",S).find(ee=>ee.g===s&&ee.end<o&&ee.grace&&$(ee.end,ee.grace)>=o&&!this.get("log","renew-"+ee.id)),W=(v==null?void 0:v.policy)||(H==null?void 0:H.plan)||u,Q=this.unitAccount(H);Q&&Q.g!==s&&(this.require("attend",Q.g,S),h(!H.transferredOn||o<H.transferredOn||a,"الحصص نُقلت للمجموعة الجديدة"));let be=(l=v==null?void 0:v.rate)!=null?l:Ze(W,R,o,r.duration),Te=!(W.plan==="شهري"&&!H)&&!a&&!D&&!!((m=W.bill)!=null&&m.includes(E));if(A){let ee=this.get("pass",A);h((ee==null?void 0:ee.s)===S&&(a||!ee.booked||ee.booked===t),"تعويض غير صالح");let at=(ee.uses||[]).filter(ht=>ht!==t);ne&&!a&&(h(ee.until>=o&&at.length<ee.max,"انتهى حق التعويض"),at.push(t)),d.push({...ee,uses:at,booked:ee.booked===t?"":ee.booked}),ee.paid||(Te=!1)}let Ke=0,Re=0;if(Te)if(H){if(h(!H.freeze||o>H.freeze,"الاشتراك مجمد"),W.plan==="باقة"){if(Q.id!==H.id&&!(v!=null&&v.units)){let ee=(b=(p=this.get("entry",H.id))==null?void 0:p.units)!=null?b:(g=this.all("entry","s",S).find(ht=>ht.sub===H.id&&ht.sourceSub))==null?void 0:g.units,at=this.all("attendance","s",S).filter(ht=>ht.subscription===H.id);h(ee+Z(at,"units")>0,"انتهت حصص الدورة الأصلية")}h(this.remaining(Q)-((v==null?void 0:v.units)||0)>0,"انتهت الحصص • راجع الباقة"),Re=-1}}else h(!zn.slice(2,7).concat(["كورس مكثف","عائلي"]).includes(W.plan),"فعّل الاشتراك أولًا"),Ke=be;a&&W.retainOnCancel&&!A&&(Ke=v.fee||0,Re=v.units||0);let Xe=Ke-((v==null?void 0:v.fee)||0),_t=Re-((v==null?void 0:v.units)||0);Xe>0&&R.limit!=null&&h(this.balance(S).debt+Xe<=R.limit,"تجاوز حد الدين"),(Xe||_t)&&d.push({t:"entry",id:P(),s:S,l:t,g:(Q==null?void 0:Q.g)||s,sub:Q==null?void 0:Q.id,reason:a?i:void 0,fee:Xe,units:_t,label:a?"إلغاء حصة":v?"تسوية حضور":"حصة",terms:W,source:I}),d.push({t:"attendance",id:I,s:S,g:s,l:t,date:o,state:E,policy:W,rate:be,subscription:H==null?void 0:H.id,units:Re,fee:Ke,trial:D,makeup:A,enter:ne?le?v.enter:ie:null,exit:ne?y?v.exit||ie:v==null?void 0:v.exit:null,late:E===2?(v==null?void 0:v.state)===2?v.late:Math.max(0,Ee(Wt(r.tz))-Ee(r.time)):0})}if(a){for(let S of this.all("pass").filter(E=>E.booked===t&&!d.some(y=>y.t==="pass"&&E.id===y.id)))d.push({...S,booked:""});d.push({...r,cancel:!0,cancelReason:i})}d.length&&this.commit("attend",d,a?"إلغاء وتسوية":"الحضور")}openCharges(t){var s;this.require("pay",null,t),h(this.visible(t),"طالب خارج النطاق");let n=this.all("entry","s",t).filter(o=>this.inScope(o)),a=new Map,i=new Map,r=0;for(let o of n){if(o.item){let c=this.get("order",o.item);o.fee>0&&c&&!c.returned&&c.price>c.paid&&a.set(o.id,{...o,left:c.price-c.paid});continue}o.fee>0&&a.set(o.id,{...o,left:o.fee});let u=o.appliedTo||o.reverse&&((s=this.get("entry",o.reverse))==null?void 0:s.appliedTo);u?i.set(u,(i.get(u)||0)+(o.paid||0)):r+=o.paid||0,o.fee<0&&(r-=o.fee)}for(let o of a.values()){if(o.item)continue;o.left-=i.get(o.id)||0;let u=Math.max(0,Math.min(o.left,r));r-=u,o.left-=u}return[...a.values()].filter(o=>o.left>0)}refundable(t){if(t!=null&&t.item||!(t!=null&&t.receipt)||t.label!=="سداد"||!(t.cash>0))return 0;let n=this.all("entry","s",t.s).filter(a=>a.reverse===t.id);return t.cash+Z(n,"cash")}payment(t,n,a="",i=P(),r=[],s="تحصيل",o="pay"){var m;if(this.get("log",i))return;h(t.every(p=>this.get("student",p.s)),"طالب غير صالح");let u=[],c=[],d=new Set,l=new Map;for(let p of t){h(this.visible(p.s),"غير مصرح بالتحصيل للطالب");let{s:g,g:b,l:S,value:E,type:y="سداد"}=p,A=l.get(g)||this.balance(g);h(Number.isSafeInteger(E)&&E>0,"أدخل مبلغًا موجبًا");let D={t:"entry",id:P(),receipt:i,label:y,s:g,g:b,l:S,method:n,ref:a,item:p.item,box:p.box};if(p.appliedTo){h(["سداد","محفظة"].includes(y)&&!d.has(p.appliedTo),"توزيع غير صحيح");let v=this.openCharges(g).find(R=>R.id===p.appliedTo);if(h(v&&v.left>=E&&v.g===b,"راجع قيمة البند والمبلغ المتبقي"),d.add(v.id),D.appliedTo=v.id,D.detail=v.label,v.item){let R=this.get("order",v.item);this.require("finance",b,g),h(E===v.left,"سدّد المتبقي على النسخة بالكامل"),D.item=v.item,c.push({...R,paid:R.price,status:"مكتمل",walletPaid:y==="محفظة"})}}if(y==="إيداع")D.cash=E,D.wallet=E;else if(y==="استرداد محفظة")this.require("refund",b,g),h(A.wallet>=E,"الرصيد غير كافٍ"),D.wallet=-E,D.cash=-E;else if(y==="رد سداد"){this.require("refund",b,g);let v=this.get("entry",p.reverse);h(v&&v.s===g&&v.g===b&&((m=p.reason)==null?void 0:m.trim()),"حدد إيصال السداد والسبب"),this.require("refund",v.g,g),h(this.refundable(v)+Z(u.filter(R=>R.reverse===v.id),"cash")>=E&&A.paid>=E,"أكبر من المدفوع المتاح"),D.reverse=v.id,D.reason=p.reason,D.paid=-E,D.cash=-E}else y==="محفظة"?(h(A.wallet>=E&&A.debt>=E,"راجع الرصيد والمستحق"),D.paid=E,D.wallet=-E):y==="إعفاء"?(this.require("finance",b,g),h(A.debt>=E,"أكبر من الدين"),D.fee=-E):(h(y==="سداد","بند غير معروف"),D.cash=E,D.paid=E);let I=Ce([A,D]);l.set(g,I),u.push({...D,after:I.debt})}return h(u.length,"أدخل التوزيع"),u.every(p=>p.label==="محفظة")&&(n="من رصيد الدفتر"),u.every(p=>p.label==="إعفاء")&&(n="دون تحصيل"),this.commit(o,[...r,...c,...u,{t:"receipt",id:i,number:this.all("receipt").length+1,method:n,ref:a,label:s,items:u}],s,i),i}};function Kt(e,t){let n=e.get("product",t),a=e.all("movement").filter(i=>i.product===t);return n.initial+Z(a,"qty")}function Fn(e,t,n){var b;let{id:a,s:i,g:r,l:s,product:o}=t,u=e.get("product",o);h(u,"اختر صنفًا");let c=e.get("order",a);h(!c||c===t||c.op===t.op&&c.product===o&&c.s===i,"راجع حالة النسخة الحالية");let d=[],l={...t,t:"order"},m=(S,E)=>d.push({t:"entry",id:P(),s:i,g:r,l:s,item:a,label:S,...E}),p=S=>{h(Kt(e,o)+S>=0,"المخزون لا يكفي"),d.push({t:"movement",id:P(),product:o,qty:S,order:a,label:n})};if(h(!t.returned,"تم الرد"),n==="رد")e.require("refund",r,i),h(t.sold,"لم يتم البيع"),t.delivered&&p(1),m("مرتجع "+u.name,{cost:t.delivered?-u.cost:0,fee:-t.price,cash:t.walletPaid?0:-t.paid,wallet:t.walletPaid?t.paid:0,paid:-t.paid}),l.returned=!0;else{let S=["تسليم آجل","تسليم ودفع","مجاني","تسليم","تسليم من المحفظة"].includes(n),E=["تسليم من المحفظة","من المحفظة"].includes(n),y=E||["تسليم ودفع","دفع"].includes(n);S&&(h(!t.delivered,"سبق التسليم"),p(-1),l.delivered=!0),y&&h(!t.paid,"سبق السداد"),(S||y)&&(l.price=(b=t.price)!=null?b:n==="مجاني"?0:u.price,E&&(h(e.balance(i).wallet>=l.price,"الرصيد غير كافٍ"),l.walletPaid=!0),l.sold=!0,l.paid=y?l.price:t.paid||0,m(u.name+" • "+n,{fee:t.sold?0:l.price,cost:S?u.cost:0,cash:y&&!E?l.price:0,wallet:E?-l.price:0,paid:y?l.price:0}))}l.status=l.returned?"مرتجع":l.sold?l.delivered?l.price?l.paid?"مكتمل":"استلم ولم يدفع":"مجاني":"مدفوع بانتظار التسليم":"حجز";let g=d.find(S=>S.t==="entry");if(g&&l.returned){let S=e.all("entry","s",i).find(E=>E.item===a&&E.paid>0);S&&(g.reverse=S.id)}if(g&&(g.paid||g.cash)){let S=P();g.receipt=S,g.after=e.balance(i).debt+(g.fee||0)-(g.paid||0),d.push({t:"receipt",id:S,number:e.all("receipt").length+1,items:[g],method:l.walletPaid?"من رصيد الدفتر":"نقد",ref:u.name,label:n})}e.commit("finance",[l,...d],n,a+"-"+n)}function ga(e,t,n,a){let i=e.all("entry").filter(o=>o.g===t.g&&o.date>=n&&o.date<=a&&!o.partner&&!o.internal&&(!o.item||t.items)),r=e.all("lesson","g",t.g).filter(o=>o.closed&&!o.cancel&&o.date>=n&&o.date<=a),s={التحصيل:Z(i,"cash")/100,الاستحقاق:Z(i,"fee")/100,الحضور:r.reduce((o,u)=>o+e.all("attendance","l",u.id).filter(c=>Se(c.state)&&!c.trial).length,0),الحصة:r.length,الساعة:Z(r,"duration")/60,ثابت:1,تسجيل:e.all("member","g",t.g).filter(o=>o.start>=n&&o.start<=a).length}[t.base];return Math.round(s*t.rate)}function wa(e){return Object.fromEntries(["A","B","C","D"].map(t=>[t,(t==="A"?e:st(e)).map(n=>{let a=n.options.map((r,s)=>s),i=t==="A"||!n.mix?a:st(a);return{...n,options:i.map(r=>n.options[r]),key:n.options.length?String(i.indexOf(+n.key-1)+1):n.key}})]))}function ya(e,t){let n=e.map((a,i)=>{let r=t[i];return a.options.length?(h(String(r)==="0"||a.options[+r-1]!=null,"راجع الاختيارات"),a.key===String(r)?a.points:0):(h(r!==""&&r!=null&&+r>=0&&+r<=a.points,"راجع درجة السؤال "+(i+1)),+r)});return{scores:n,total:n.reduce((a,i)=>a+i,0),max:Z(e,"points")}}function ba(e){let t=e.filter(n=>n.total!=null&&n.status==="مرصود").sort((n,a)=>a.total-n.total);return t.map((n,a)=>({...n,rank:t.findIndex(i=>i.total===n.total)+1}))}function ka(e,t,n){let a=2166136261;for(let i of e+":"+t+":"+n)a=Math.imul(a^i.charCodeAt(0),16777619);return(a>>>0).toString(2).padStart(32,"0")}var va=[[50,50],[950,50],[950,1350],[50,1350]],Xt=(e,t)=>[260+155*t,230+45*e];function Rn(e,t){let n=e.models[t],a=n.length;h(a>0&&a<=24&&n.every(s=>s.options.length>=2&&s.options.length<=5),"القالب يدعم من ١ إلى ٢٤ سؤال اختيار، من ٢ إلى ٥ بدائل");let i=document.createElement("canvas");i.width=1e3,i.height=1400;let r=i.getContext("2d");r.fillStyle="#fff",r.fillRect(0,0,1e3,1400),r.fillStyle="#000";for(let[s,o]of va)r.fillRect(s-22,o-22,44,44);return r.textAlign="center",r.font="bold 27px Cairo",r.fillText("نموذج "+t+"   •   "+e.id.slice(0,8)+"   •   "+a+" أسئلة",500,74),[...ka(e.id,t,a)].forEach((s,o)=>{+s&&r.fillRect(110+o*25,110,16,16)}),r.font="22px Cairo",r.fillText("الاسم .....................................     ظلّل دائرة واحدة بالكامل لكل سؤال",500,170),n.forEach((s,o)=>{r.fillText(o+1,120,Xt(o,0)[1]+7),s.options.forEach((u,c)=>{let[d,l]=Xt(o,c);r.beginPath(),r.arc(d,l,14,0,Math.PI*2),r.lineWidth=2,r.stroke(),r.fillText(c+1,d-37,l+7)})}),i}function Ai([e,t,n,a]){let i=t[0]-n[0],r=t[1]-n[1],s=a[0]-n[0],o=a[1]-n[1],u=e[0]-t[0]+n[0]-a[0],c=e[1]-t[1]+n[1]-a[1],d=i*o-s*r;h(Math.abs(d)>1e3,"علامات غير واضحة");let l=(u*o-s*c)/d,m=(i*c-u*r)/d;return(p,g)=>{let b=(p-50)/900,S=(g-50)/1300,E=1+l*b+m*S;return[0,1].map(y=>Math.round((e[y]*(1-b-S)+t[y]*(1+l)*b+a[y]*(1+m)*S)/E))}}function Ca(e,t,n){let a=e.width,i=e.height,r=e.getContext("2d",{willReadFrequently:!0}),s=t.models[n];h(a>=500&&i>=680&&a<i&&a*i<=5e6,"صورة رأسية واضحة مطلوبة");let o=r.getImageData(0,0,a,i).data,u=new Uint8Array(a*i);for(let p=0;p<u.length;p++)u[p]=(o[4*p]+o[4*p+1]*2+o[4*p+2])/4;let c=va.map(([p,g])=>{let b=p<500?0:Math.floor(a*.75),S=g<700?0:Math.floor(i*.77),E=b+Math.floor(a*.25),y=S+Math.floor(i*.23),A=Math.max(6,Math.round(a*.013)),D=0,I;for(let ne=S+A*2;ne<y-A*2;ne+=2)for(let le=b+A*2;le<E-A*2;le+=2){let H=0,W=0;for(let be=-1;be<=1;be++)for(let Te=-1;Te<=1;Te++)H+=u[(ne+be*A)*a+le+Te*A],(be||Te)&&(W+=u[(ne+be*A*2)*a+le+Te*A*2]);let Q=W/8-H/9;Q>D&&(D=Q,I=[le,ne])}h(D>105,"تعذر تحديد المربعات الأربعة");let v=0,R=0,ie=0;for(let ne=I[1]-A*2;ne<=I[1]+A*2;ne++)for(let le=I[0]-A*2;le<=I[0]+A*2;le++)u[ne*a+le]<125&&(v+=le,R+=ne,ie++);return h(ie>6*A*A,"تعذر قراءة علامة المحاذاة"),[v/ie,R/ie]}),d=Ai(c);function l(p,g,b){let S=0,E=0;for(let y=-b;y<=b;y+=2)for(let A=-b;A<=b;A+=2){let[D,I]=d(p+y,g+A);E+=u[I*a+D],S++}return E/S}let m=Array.from({length:32},(p,g)=>l(118+g*25,118,4)<130?"1":"0").join("");return h(m===ka(t.id,n,s.length),"الورقة غير مقروءة أو النموذج غير مطابق"),s.map((p,g)=>{let b=p.options.map((I,v)=>{let[R,ie]=Xt(g,v);return l(R,ie,7)/Math.max(1,l(R+25,ie,4))}),S=b.map((I,v)=>I<.46?v+1:0).filter(Boolean),E=b.some(I=>I>=.46&&I<.79)?"ثقة منخفضة":S.length>1?"متعددة":S.length?"":"فارغة",y=document.createElement("canvas");y.width=780,y.height=42;let A=y.getContext("2d"),D=A.createImageData(780,42);for(let I=0;I<780*42;I++){let[v,R]=d(117+I%780,Xt(g,0)[1]-21+Math.floor(I/780));D.data.fill(u[R*a+v],4*I,4*I+3),D.data[4*I+3]=255}return A.putImageData(D,0,0),{reason:E,answer:E?"":S[0],crop:y.toDataURL()}})}var Qe=new TextEncoder,Qt=new TextDecoder;function et(e){let t="";for(let n=0;n<e.length;n+=16384)t+=String.fromCharCode(...e.slice(n,n+16384));return btoa(t)}var wt=e=>Uint8Array.from(atob(e),t=>t.charCodeAt(0));async function en(e,t,n=31e4){let a=await crypto.subtle.importKey("raw",Qe.encode(e),"PBKDF2",!1,["deriveBits"]);return new Uint8Array(await crypto.subtle.deriveBits({name:"PBKDF2",salt:t,iterations:n,hash:"SHA-256"},a,256))}async function xa(e,t){let n=crypto.getRandomValues(new Uint8Array(16)),a=crypto.getRandomValues(new Uint8Array(12)),i=await crypto.subtle.importKey("raw",await en(t,n),"AES-GCM",!1,["encrypt"]),r=await crypto.subtle.encrypt({name:"AES-GCM",iv:a},i,Qe.encode(JSON.stringify({schema:2,rows:e})));return Qe.encode(JSON.stringify({salt:et(n),iv:et(a),body:et(new Uint8Array(r))}))}async function Ma(e,t){var m;let n=JSON.parse(Qt.decode(e)),a=wt(n.iv),i=await crypto.subtle.importKey("raw",await en(t,wt(n.salt)),"AES-GCM",!1,["decrypt"]),{schema:r,rows:s}=JSON.parse(Qt.decode(await crypto.subtle.decrypt({name:"AES-GCM",iv:a},i,wt(n.body))));h([1,2].includes(r)&&Array.isArray(s)&&s.some(p=>p.t==="settings"&&p.id==="config"&&p.name),"نسخة غير متوافقة");let o=new Set;for(let p of s)h(/^[a-zA-Z]+$/.test(p.t)&&typeof p.id=="string"&&!o.has(p.t+"/"+p.id),"سجل غير صالح"),o.add(p.t+"/"+p.id);let u=new Set,c=new Set,d=new Set,l=s.find(p=>p.t==="settings"&&p.id==="config");h(l&&/^[A-Z]{3}$/.test(l.currency)&&l.tz,"إعدادات العملة أو التوقيت غير صالحة"),new Intl.DateTimeFormat("ar",{timeZone:l.tz}).format(new Date);for(let p of s){if(h(!p.deleted,"سجل محذوف غير متوقع"),p.t==="student"&&(h(/^\d+$/.test(p.code)&&!u.has(p.code)&&p.name,"كود طالب مكرر أو غير صالح"),u.add(p.code)),p.t==="entry"){h(p.currency===l.currency,"عملة مختلفة");for(let g of["fee","cash","wallet","units","due","cost","paid","expense","settled"])h(p[g]==null||Number.isSafeInteger(p[g]),"قيمة مالية غير سليمة");p.receipt&&h(o.has("receipt/"+p.receipt),"إيصال غير موجود")}if(p.t==="receipt"){h(Number.isInteger(p.number)&&p.number>0&&!c.has(p.number)&&((m=p.items)==null?void 0:m.length),"رقم إيصال مكرر أو غير صالح"),c.add(p.number);for(let g of p.items)h(o.has("entry/"+g.id)&&g.receipt===p.id,"عدم اتساق الإيصال مع الدفتر")}p.t==="attendance"&&(h(p.id===p.l+"_"+p.s&&!d.has(p.id)&&[0,1,2,3,4].includes(p.state),"بيانات حضور غير صالحة"),d.add(p.id)),p.l&&h(o.has("lesson/"+p.l),"حصة مفقودة"),p.s&&h(o.has("student/"+p.s),"طالب مفقود"),p.g&&h(o.has("group/"+p.g),"مجموعة مفقودة")}return s}function Pt(e,t,n){if(window.Device)return Device.exportFile(e,t,et(n));let a=document.createElement("a");a.download=e,a.href=URL.createObjectURL(new Blob([n],{type:t})),a.click(),setTimeout(()=>URL.revokeObjectURL(a.href),3e4)}function Sa(e){return Qe.encode("\uFEFF"+e.map(t=>t.map(n=>'"'+String(n!=null?n:"").replace(/^([\s]*[=+@-])/,"'$1").split('"').join('""')+'"').join(",")).join(`\r
`))}function Bi(e){let t=[],n=[],a="",i=!1,r=e.split(`
`)[0].includes(";")?";":",";e=e.replace(/^\uFEFF/,"")+`
`;for(let s=0;s<e.length;s++){let o=e[s];o==='"'?i&&e[s+1]==='"'?(a+='"',s++):i=!i:!i&&(o===r||o===`
`)?(n.push(a.trim()),a="",o===`
`&&(n.some(Boolean)&&t.push(n),n=[])):o!=="\r"&&(a+=o)}return h(!i,"علامات تنصيص غير مكتملة"),t}function La(e){let t=s=>String(s!=null?s:"").split("&").join("&amp;").split("<").join("&lt;").split(">").join("&gt;"),n="http://schemas.openxmlformats.org/",a=n+"spreadsheetml/2006/main",i=n+"officeDocument/2006/relationships",r=(s,o)=>Qe.encode('<Relationships xmlns="'+n+'package/2006/relationships"><Relationship Id="rId1" Type="'+i+"/"+s+'" Target="'+o+'"/></Relationships>');return fflate.zipSync({"[Content_Types].xml":Qe.encode('<Types xmlns="'+n+'package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/></Types>'),"_rels/.rels":r("officeDocument","xl/workbook.xml"),"xl/workbook.xml":Qe.encode('<workbook xmlns="'+a+'" xmlns:r="'+i+'"><sheets><sheet name="كشف" sheetId="1" r:id="rId1"/></sheets></workbook>'),"xl/_rels/workbook.xml.rels":r("worksheet","worksheets/sheet1.xml"),"xl/worksheets/sheet1.xml":Qe.encode('<worksheet xmlns="'+a+'"><sheetViews><sheetView workbookViewId="0" rightToLeft="1"/></sheetViews><sheetData>'+e.map((s,o)=>'<row r="'+(o+1)+'">'+s.map((u,c)=>'<c r="'+String.fromCharCode(65+c)+(o+1)+'" t="inlineStr"><is><t>'+t(u)+"</t></is></c>").join("")+"</row>").join("")+"</sheetData></worksheet>")})}function ja(e){if(e[0]!==80||e[1]!==75)return Bi(Qt.decode(e));let t=0,n=fflate.unzipSync(e,{filter:r=>(t+=r.originalSize,h(t<25e6,"الملف كبير"),/xl\/(sharedStrings|worksheets\/sheet1)\.xml$/.test(r.name))}),a=(r,s)=>[...new DOMParser().parseFromString(Qt.decode(n["xl/"+r+".xml"]||new Uint8Array),"application/xml").getElementsByTagName(s)],i=a("sharedStrings","si").map(r=>r.textContent);return a("worksheets/sheet1","row").map(r=>{let s=[];for(let o of r.children){let u=[...(o.getAttribute("r")||"").replace(/\d/g,"")].reduce((c,d)=>c*26+d.charCodeAt(0)-64,0)-1;h(u>=0&&u<200,"راجع عدد الأعمدة"),s[u]=o.getAttribute("t")==="s"?i[+o.textContent]:o.textContent}return s})}function Da(e,t,n){let a=new Set(n.map(u=>J(u.name))),i=new Set(n.map(u=>u.phone).filter(Boolean)),r=[],s=[],o=new Set(n.map(u=>u.importKey).filter(Boolean));return e.forEach((u,c)=>{var b;let d=(b=u[t.name])==null?void 0:b.trim(),l=K(u[t.phone]||"").replace(/[\s-]/g,""),m=u[t.grade]||"",p=JSON.stringify([d,l,m,u[t.code]||""]),g=d?l&&!/^\+?\d{7,15}$/.test(l)?"رقم غير صحيح":o.has(p)?"صف مستورد من قبل":"":"الاسم مطلوب";g?s.push([c+2,d,l,g]):(o.add(p),r.push({name:d,phone:l,grade:m,importKey:p,similar:a.has(J(d))||i.has(l)}),a.add(J(d)),l&&i.add(l))}),{accepted:r,errors:s}}var Aa={house:`<svg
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
`};document.title=fe.name;for(let[e,t]of Object.entries({primary:fe.primary,night:fe.night,accent:fe.accent,bg:fe.background}))document.documentElement.style.setProperty("--brand-"+e,t);var te=e=>document.querySelector(e),Dt=te("#app"),z=te("dialog"),O=window.Device,k=e=>String(e!=null?e:"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),Be=e=>Aa[e]||"",me=e=>'<div class="empty">'+k(e)+"</div>",ue=e=>'<span class="chip">'+k(e)+"</span>",$n=e=>JSON.parse(O?O.read(e):localStorage.getItem(e)||"[]");function sn(e,t,n=!1){if(O)h(O.save(e,JSON.stringify(t),n),"لم يتم الحفظ • تحقق من مساحة الجهاز");else{let a=new rt(n?[]:$n(e));t.forEach(i=>a.apply(i)),localStorage.setItem(e,JSON.stringify(a.rows()))}}var f,oe="main",De=[],Ve=!1,It=matchMedia("(prefers-color-scheme:dark)").matches,ve=!1,Vt=new Map,Ba=0,ot=0,za,qa,Ut=Date.now(),tn,B=(...e)=>{let t=f.all(...e);return["exam","unit","hw","question","pdf","booking","product","schoolgrade"].includes(e[0])?t.filter(n=>!n.archived):t},M=(...e)=>f.get(...e),q=()=>f.cfg,j=()=>f.day(),bn=()=>Wt(q().tz),L=(e,t,n)=>it(f.user,e,M("group",t),n),U=()=>f.user.role==="مالك",Oe=()=>!!f.user.children,F=()=>B("group").filter(e=>L("read",e.id)&&!e.archived&&(!Oe()||B("member","g",e.id).some(t=>L("read",e.id,t.s)))),we=(e,t=j())=>f.members(e,t).map(n=>M("student",n.s)).filter(n=>n&&!n.trash&&L("read",e,n.id)),Ae=()=>{let e=new Set(F().flatMap(t=>B("member","g",t.id).map(n=>n.s)));return B("student").filter(t=>!t.trash&&L("read",null,t.id)&&(U()||e.has(t.id)))},ge=(e,t)=>(f.require("read",null,t),h(U()||B("member","s",t).some(n=>L("read",n.g,t)),"خارج نطاق الحساب"),B(e,"s",t).filter(n=>f.inScope(n))),_=e=>M("group",e)?Ye(M("group",e)):"عام",se=e=>{var t;return((t=M("student",e))==null?void 0:t.name)||"عام"},on=e=>fa(e,q().currency),Le=e=>(e/10**gt(q().currency)).toFixed(gt(q().currency)),T=e=>Ve?"••••":Le(e||0).replace(/\.0+$/,"")+" "+(q().currency==="EGP"?"ج.م":q().currency),At=e=>(Vt.set(++Ba,e),Ba);function w(e,t,n="",a="soft"){return'<button type="button" class="'+a+'" data-a="'+At(t)+'">'+Be(n)+k(e)+"</button>"}var he=(e,t,n="plus")=>w(e,t,n,"primary full"),We=(e,t,n)=>'<button type="button" class="icon" aria-label="'+k(t)+'" data-a="'+At(n)+'">'+Be(e)+"</button>",N=(e,t,n,a="book-open",i="",r="")=>'<button type="button" class="tile" data-a="'+At(n)+'"><span class="ic '+r+'">'+Be(a)+'</span><span class="grow"><strong>'+k(e)+"</strong><small>"+k(t)+"</small></span>"+i+Be("chevron-left")+"</button>",Ie=new Set;function Na(){document.querySelectorAll("#pickBar [data-a]").forEach(e=>Vt.delete(+e.dataset.a))}var Rt,yt,Ct=0;function xt(e){return'data-kind="'+k(e.t)+'" data-record="'+k(e.id)+'"'}function ye(e,...t){return N(...t).replace("<button ",()=>"<button "+xt(e)+" ")}function kn(e){return ve||z.open||!Dt.contains(e)?null:e.closest("[data-record]")||e.closest("main .tile")}function bt(){var e;clearTimeout(Rt),yt=null;for(let t of Ie)t.classList.remove("picked");Ie.clear(),Na(),(e=te("#pickBar"))==null||e.remove(),document.body.classList.remove("picking")}function Fa(e){let t=[...Ie][0];if(t&&t.dataset.kind!==e.dataset.kind)return Fe("حدّد عناصر من نفس النوع");Ie.has(e)?(Ie.delete(e),e.classList.remove("picked")):(Ie.add(e),e.classList.add("picked")),Ra()}document.addEventListener("pointerdown",e=>{clearTimeout(Rt),Ct=0;let t=kn(e.target);!t||e.button!==0||!e.isPrimary||(yt=[e.clientX,e.clientY],Rt=setTimeout(()=>{!t.isConnected||ve||z.open||(Ct=1/0,Fa(t))},510))});document.addEventListener("pointermove",e=>{yt&&Math.hypot(e.clientX-yt[0],e.clientY-yt[1])>10&&clearTimeout(Rt)});for(let e of["pointerup","pointercancel","scroll"])document.addEventListener(e,()=>{clearTimeout(Rt),yt=null,Ct===1/0&&(Ct=Date.now()+650)},!0);document.addEventListener("contextmenu",e=>{kn(e.target)&&e.preventDefault()});document.addEventListener("click",e=>{let t=kn(e.target);!t||!Ie.size&&Date.now()>Ct||(e.preventDefault(),e.stopImmediatePropagation(),Date.now()>Ct&&Fa(t))},!0);function Ra(){var l;if(!Ie.size)return bt();let e=[...Ie],t=e[0],n=t.dataset.kind,a=[...new Set(e.map(m=>M(n,m.dataset.record)).filter(Boolean))],i=e.length===1,r=a[0],s=te("#pickBar")||document.createElement("aside");s.id="pickBar",s.setAttribute("aria-label","إجراءات التحديد"),document.body.classList.add("picking"),Na();let o=[];function u(m,p,g="soft"){o.push(w(m,()=>(bt(),p()),"",g))}let c=t.matches("[data-a]")?t:t.querySelector(".tile,[data-a]"),d=U()&&((l=De[De.length-1])==null?void 0:l.page)===vi&&a.length;d?u("استرجاع",()=>_n(a),"primary"):i&&n==="student"?u("الملف",()=>C(qe,r.id)):i&&c&&n!=="schoolgrade"&&u("فتح",()=>c.click()),U()&&a.length&&!d&&(n==="group"&&(i&&u("تعديل",()=>Je(r)),u("نقل لسنة أو ترم",()=>Ta(a,!1)),u("نسخ بدون طلاب",()=>Ta(a,!0))),n==="schoolgrade"&&i&&u("تعديل الاسم",()=>x("تعديل الصف",[["name","اسم الصف","text",r.name,!0]],m=>{h(!Mt().some(p=>p!==r.name&&J(p)===J(m.name)),"الصف موجود"),f.commit("owner",[{...r,name:m.name},...B("group").filter(p=>Me(p)===r.name).map(p=>({...p,grade:m.name}))],"تعديل الصف")})),n==="student"&&(i&&u("تعديل",()=>$t(null,r)),u("تصدير كشف",()=>ct("طلاب محددون",[mn,...a.map(m=>[m.name,m.phone||"",m.grade||"",m.code])]))),n==="lesson"&&i&&!r.started&&!r.closed&&u("تعديل الموعد",()=>hn(r.g,r,r.date)),Object.hasOwnProperty.call(ln,n)&&u("حذف",()=>qi(a),"warn")),n==="user"&&U()&&u("إيقاف الوصول",()=>G("إيقاف الوصول","سيتم إيقاف الحسابات المحددة وإلغاء الدعوات المعلقة.",()=>f.commit("owner",a.map(m=>({...m,disabled:!0,expires:0})),"إيقاف حسابات"))),n==="receipt"&&U()&&u("تصدير",()=>ct("إيصالات محددة",[["رقم الإيصال","الطريقة","المبلغ"],...a.map(m=>[m.number,m.method,T(Z(m.items,"cash"))])])),n==="entry"&&U()&&u("تصدير",()=>ct("عمليات محددة",[["التاريخ","البيان","القيمة"],...a.map(m=>[m.date,m.label,T(m.cash||m.fee||m.paid)])])),L("export")&&u("مشاركة العناوين",()=>Zt(e.map(m=>{var p;return((p=m.querySelector("strong,h3"))==null?void 0:p.textContent)||m.innerText.split(`
`)[0]}).join(`
`))),s.innerHTML=pe("تم تحديد "+e.length,Y(w("تحديد الكل",()=>{n==="student"&&(de!=null&&de.showAll)&&de.showAll();for(let m of Dt.querySelectorAll("main [data-record],main .tile")){let p=kn(m);p&&p.dataset.kind===n&&p.getClientRects().length&&(Ie.add(p),p.classList.add("picked"))}Ra()},"","link"),w("إلغاء",bt,"","link")))+Y(...o),s.isConnected||document.body.append(s)}var ln={booking:"حجز",product:"مذكرة",schoolgrade:"صف",group:"مجموعة",lesson:"حصة",question:"سؤال",hw:"واجب",exam:"امتحان",pdf:"ملف",unit:"درس",student:"طالب"},Zn=e=>e.t==="lesson"?_(e.g)+" • "+e.date+" "+e.time:e.t==="group"?Ye(e):e.name;function qi(e){f.require("owner");let t=e[0].t,n={student:"سيتم إيقاف عضويات الطالب في كل المجموعات من الغد، مع حفظ الحساب والحضور. يمكن استرجاع الملف وعضوياته من السلة.",group:"ستختفي المجموعات وتتوقف مواعيدها المقبلة. ستبقى ملفات الطلاب والحسابات والسجلات محفوظة.",lesson:"سيتم إلغاء المواعيد غير المبدوءة فقط.",exam:"لن يتم حذف امتحان معتمد أو له نتائج."};G("نقل إلى السلة",e.length+" • "+e.slice(0,4).map(Zn).join("، ")+(e.length>4?"…":"")+" — "+(n[t]||"يمكنك الاسترجاع من الأرشيف والسلة."),()=>{f.require("owner");let a=[];function i(r,s){h(!r.started&&!r.closed&&!B("attendance","l",r.id).length,"لا يمكن حذف حصة بدأت أو لها حضور"),h(!B("pass").some(o=>o.booked===r.id),"ألغِ حجز التعويض المرتبط بالحصة أولًا"),a.push({...r,cancel:!0,pausedBy:s,archived:j()})}for(let r of e){let s=M(r.t,r.id);if(h(s&&!s.archived&&!s.trash,"تغيّرت القائمة، أعد التحديد"),t==="student")a.push(...Ha(s));else if(t==="lesson")i(s,"single");else{if(t==="booking"&&h(!s.deposit&&!s.s&&!["مؤقت","مؤكد"].includes(s.status),"سوّ الوديعة وأغلق الحجز أولًا"),t==="product"&&h(!Kt(f,s.id)&&!B("order").some(o=>o.product===s.id&&!o.returned),"لا يمكن حذف صنف له مخزون أو طلبات"),t==="schoolgrade"&&h(!F().some(o=>Me(o)===s.name),"انقل مجموعات الصف أولًا"),t==="group"){h(!B("booking","g",s.id).some(o=>o.status==="مؤقت"&&(o.deposit||o.until>=j())),"راجع الحجوزات المؤقتة للمجموعة أولًا");for(let o of B("lesson","g",s.id).filter(u=>!u.closed&&!u.cancel))h(!o.started,"أنه الحصة الجارية أولًا"),o.date>=j()&&i(o,"group")}t==="exam"&&h(!s.published&&!B("result").some(o=>o.exam===s.id),"لا يمكن حذف امتحان معتمد أو له نتائج"),a.push({...s,archived:j()})}}f.commit("owner",a,"نقل إلى السلة • "+ln[t]),Fe("تم النقل إلى الأرشيف والسلة")},"تأكيد الحذف")}function Ha(e){let t=$(j(),1),n=B("member","s",e.id).filter(a=>!a.end||a.end>t);return[{...e,trash:j(),previousMemberships:n.map(a=>({id:a.id,start:a.start,g:a.g,end:a.end||null}))},...n.map(a=>({...a,end:a.start>t?a.start:t}))]}function _n(e){f.require("owner");let t=e.some(n=>{var a;return(a=n.previousMemberships)==null?void 0:a.length});x("استرجاع",[t&&["members","استرجاع عضويات المجموعات السابقة","check",!0]],n=>{var i;f.require("owner");let a=[];for(let r of e){let s=M(r.t,r.id);if(h(s&&(s.archived||s.trash),"تغيّرت القائمة، أعد التحديد"),s.t==="student"){if(n.members)for(let u of s.previousMemberships||[]){let c=M("member",u.id),d=$(s.trash,1);h(c&&c.s===s.id&&c.g===u.g&&c.start===u.start&&c.end===(c.start>d?c.start:d),"تغيرت العضوية، استرجع الملف فقط"),h(!((i=M("group",c.g))!=null&&i.archived),"استرجع المجموعة أولًا أو استرجع الملف فقط"),a.push({...c,end:u.end})}let o={...s,trash:null};delete o.previousMemberships,a.push(o);continue}if(s.t==="group"||s.t==="lesson"){let o=s.t==="group"?B("lesson","g",s.id).filter(u=>u.pausedBy==="group"):[s];s.t==="lesson"&&h(!M("group",s.g).archived,"استرجع المجموعة أولًا");for(let u of o){let c={...u,pausedBy:null,archived:null,cancel:!1};f.schedule(c,a.filter(d=>d.t==="lesson")),a.push(c)}}s.t==="schoolgrade"&&h(![...B("schoolgrade"),...a].some(o=>o.t==="schoolgrade"&&J(o.name)===J(s.name)),"يوجد صف بهذا الاسم"),s.t!=="lesson"&&a.push({...s,archived:null})}f.commit("owner",a,"استرجاع من السلة")},"استرجاع","<p>"+k(e.length+" • "+e.slice(0,4).map(Zn).join("، "))+"</p>")}function Ti(){return Object.keys(ln).flatMap(e=>f.all(e)).filter(e=>e.archived&&e.pausedBy!=="group").map(e=>ye(e,Zn(e),ln[e.t]+" • "+e.archived,()=>_n([e]),"rotate-ccw")).join("")}var pe=(e,t="")=>'<div class="bar"><h3>'+k(e)+"</h3>"+t+"</div>",Wn=(...e)=>'<div class="grid">'+e.join("")+"</div>",Y=(...e)=>'<div class="wrap">'+e.join("")+"</div>",cn=(e,t,n)=>'<button data-a="'+At(n)+'"><small>'+k(e)+"</small><b>"+k(t)+"</b></button>",re=(e,t)=>'<div style="overflow:auto"><table><thead><tr>'+e.map(n=>"<th>"+k(n)+"</th>").join("")+"</tr></thead><tbody>"+t.map(n=>"<tr>"+n.map(a=>"<td>"+k(a)+"</td>").join("")+"</tr>").join("")+"</tbody></table></div>",Bt=(e,t,n)=>'<div class="tabs">'+e.map((a,i)=>w(a,()=>n(i),"",i===t?"active":"")).join("")+"</div>",C=(e,...t)=>{var n;De.push({page:e,args:t,y:scrollY,query:(n=te("#q"))==null?void 0:n.value,limit:de==null?void 0:de.limit}),qt()},ce=(e,...t)=>{De.pop(),C(e,...t)},ut=(e=0)=>{De=[],ot=e,qt()};function vn(){if(!z.open&&Ie.size){bt();return}if(z.open){z.close();return}if(!ve)if(De.length){let e=De.pop();qt(e.y,e.query,e.limit)}else ot?ut():oe==="demo"?dt("main"):O==null||O.exit()}window.backApp=vn;function Fe(e){clearTimeout(qa),te("#toast").textContent=e,qa=setTimeout(()=>te("#toast").textContent="",3500)}function dn(e){let t=te("dialog .error");z.open&&t?(t.textContent=e.message,t.scrollIntoView({block:"center"})):Fe(e.message)}document.addEventListener("click",async e=>{var n;let t=e.target.closest("[data-a]");if(t)try{await((n=Vt.get(+t.dataset.a))==null?void 0:n(t))}catch(a){dn(a)}});var Yt=(e,t)=>e.map(n=>{let[a,i]=Array.isArray(n)?n:[n,n];return'<option value="'+k(a)+'" '+(String(t)===String(a)?"selected":"")+">"+k(i)+"</option>"}).join(""),X=e=>e.map(t=>[t.id,(t.t==="group"?Ye(t):t.name)+(t.code?" • "+t.code:"")]);function Vn([e,t,n="text",a="",i=!1]){let r=' name="'+e+'" '+(i?"required":"");if(n==="html")return t;if(n==="check")return'<label class="field check"><input type="checkbox" '+r+(a?" checked":"")+">"+k(t)+"</label>";let s=Array.isArray(n)?"<select "+r+">"+Yt(n,a)+"</select>":n==="area"?"<textarea "+r+">"+k(a)+"</textarea>":"<input "+r+' type="'+(["cash","int"].includes(n)?"text":n)+'" '+(n==="cash"?'inputmode="decimal" dir="ltr"':n==="int"?'inputmode="numeric" dir="ltr"':n==="tel"?'dir="ltr"':"")+' value="'+k(a)+'">';return'<label class="field">'+k(t)+s+"</label>"}function x(e,t,n,a="حفظ",i=""){var o;let r=t.filter(Boolean);z.open&&z.close(),z.innerHTML='<div class="bar"><h2>'+k(e)+"</h2>"+We("x","إغلاق",()=>z.close())+"</div>"+i+"<form>"+r.map(Vn).join("")+'<p class="error" role="alert"></p><button class="primary full">'+k(a)+"</button></form>";let s=z.querySelector("form");if(s.querySelectorAll("input[type=file][name=photo],input[type=file][name=logo]").forEach(u=>{u.accept="image/jpeg,image/png,image/webp",u.onchange=async()=>{var d;(d=u.parentNode.querySelector("img"))==null||d.remove();let c=u.files[0];if(c)try{let l=await An(c);if(u.files[0]!==c)return;let m=document.createElement("img");m.className="previewPic",m.src=l,u.after(m)}catch(l){u.value="",dn(l)}}}),s.elements.namedItem("retainOnCancel")){let u=document.createElement("datalist");u.id="grades",u.innerHTML=Yt(Mt().filter(l=>l!=="بدون صف")),s.elements.namedItem("grade").setAttribute("list","grades"),s.appendChild(u);let c=document.createElement("details");for(c.innerHTML="<summary>المواعيد والسعة وإعدادات الحساب</summary>",s.querySelector("[name=count]").closest("label").before(c);(o=c.nextElementSibling)!=null&&o.matches("label");)c.appendChild(c.nextElementSibling)}s.onsubmit=async u=>{u.preventDefault();let c=s.querySelector("button.primary");c.disabled=!0;try{let d={};for(let[m,p,g]of r){if(g==="html")continue;let b=s.elements.namedItem(m),S=b.value.trim();g==="int"&&S&&h(/^\d+$/.test(K(S))&&Number.isSafeInteger(+K(S)),"راجع "+p),d[m]=g==="check"?b.checked:g==="file"?b.files[0]:g==="int"?+K(S):g==="cash"?on(S):g==="tel"?K(S):S}let l=await n(d);s.isConnected&&l!==!1&&(z.close(),xe())}catch(d){dn(d)}finally{c.disabled=!1}},z.showModal(),z.scrollTop=0}var G=(e,t,n,a="تأكيد")=>x(e,[],n,a,"<p>"+k(t)+"</p>");function xe(){var e;z.open&&z.close(),qt(scrollY,(e=te("#q"))==null?void 0:e.value,de==null?void 0:de.limit)}function qt(e=0,t,n){if(bt(),clearInterval(za),Vt.clear(),z.open&&z.close(),z.textContent="",document.documentElement.classList.toggle("dark",It),pa(q(),It),ve){te("#toast").textContent="",de=null,_e=null,lr();return}if(!q().name){Ei();return}if(L("finance"))try{f.postDue()}catch(u){Fe(u.message)}let a=["اليوم","المجموعات","الطلاب","الحسابات","المزيد"],i=["house","users","graduation-cap","wallet","menu"],r=De.slice(-1)[0],s;try{s=r?r.page(...r.args):[Oi,zi,pn,Xa,Lr][ot]()}catch(u){s=me(u.message)}let o=a.map((u,c)=>c===3&&!L("finance")&&!L("pay")?"":w(u,()=>ut(c),i[c],ot===c?"active":"")).join("");Dt.innerHTML='<header><div class="row">'+(!r&&ot===0&&oe!=="demo"?un(!0):(r?We("arrow-right","رجوع",vn):un())+"<strong>"+k(oe==="demo"?"تجربة":r?fe.name:a[ot])+"</strong>")+'</div><div class="row">'+(L("pay")?We(Ve?"eye-off":"eye","إخفاء المبالغ",()=>{Ve=!Ve,xe()}):"")+(!r&&ot===0&&U()?We("settings","الإعدادات",()=>C(si)):"")+We("search","بحث شامل",()=>C(pn))+We(It?"sun":"moon","المظهر",()=>{It=!It,xe()})+"</div></header><main>"+s+"</main><nav>"+o+"</nav>",te("#schoolYear")&&(te("#schoolYear").onchange=u=>{ke=u.target.value,ke==="none"&&(ze=""),xe()}),te("#rosterFilter")&&(te("#rosterFilter").onchange=u=>ce(Ue,r.args[0],+u.target.value)),te("#toolSearch")&&(te("#toolSearch").oninput=u=>{let c=J(u.target.value.trim()),d=0;for(let l of document.querySelectorAll(".toolGroup")){let m=J(l.querySelector("summary").textContent).includes(c),p=!1;for(let g of l.querySelectorAll("button"))g.hidden=!m&&!J(g.textContent).includes(c),g.hidden||(p=!0);l.hidden=!p,l.open=!!c&&p,p&&d++}te("#quickSettings").hidden=!c;for(let l of document.querySelectorAll("#quickSettings [data-hint]"))l.hidden=!J(l.textContent+" "+l.dataset.hint).includes(c),l.hidden||d++;te("#noTools").hidden=!!d||!c}),Ni(t,n),window.scrollTo(0,e)}function Un(e=!1){var n,a;if(oe!=="main"||!O)return;let t=q().notify&&q().visits!==!1?B("lesson").filter(i=>i.address&&!i.closed&&!i.cancel&&!i.started&&i.date>=j()).map(({date:i,time:r,tz:s,travel:o})=>({date:i,time:r,tz:s,travel:o||0})):[];if(q().alerts)for(let i of[...B("lesson"),...B("exam")])!((n=M("group",i.g))!=null&&n.archived)&&!i.closed&&!i.cancel&&!i.started&&i.time&&i.date>=j()&&t.push({date:i.date,time:i.time,tz:i.tz||q().tz,travel:(a=q().lead)!=null?a:60});O.visits(JSON.stringify(t),!!e)}function dt(e="main"){St={},ke=ze="",_e=null,de=null,Ut=Date.now(),oe=e;let t=$n(e);if(!t){Dt.textContent="تعذر فتح البيانات المشفرة. لم يتم استبدالها.";return}f=new rt(t,n=>{sn(e,n),n.some(a=>["lesson","exam","group"].includes(a.t))&&queueMicrotask(()=>Un())}),Un(),ve=!!q().pin,Ve=!1,ut()}function Jn(e){f.commit("owner",[{...q(),name:e,t:"settings",id:"config"}],"تأسيس الدفتر")}function un(e=!1){let t=ae(),n=e?t?"248 108":"1480 560":"1024 1024",a=e?t?"translate(7 21) scale(.06445)":"translate(1052 80) scale(.390625)":"",r=e?`<path fill="currentColor" transform="${t?"translate(-493 -275) scale(.95)":"scale(6.62 6.62) translate(-546 -203.35)"}" d="${t?fe.en:fe.ar}"/>`:"";return`<svg class="daftarino${e?" logo wordmark":""}" role="img" aria-label="${t?"Daftarino":fe.name}" viewBox="0 0 ${n}">
    ${r}<g transform="${a}"><path class="cover" d="${fe.symbol}"/>
    <path fill="${fe.accent}" d="${fe.rings}"/>
    <path class="tick" fill="none" stroke-width="${fe.stroke}" stroke-linecap="round" stroke-linejoin="round" d="${fe.mark}"/></g></svg>`}function Ei(){Dt.innerHTML='<div class="welcome"><h1>'+un(!0)+'</h1><p class="muted">'+(ae()?"Everything a teacher needs, in one pocket.<br>Your data stays on your device.":"كل شغل المدرّس في جيبه.<br>بياناتك محفوظة على جهازك")+"</p>"+he("ابدأ على الجهاز",()=>x("أهلًا بك",[["name","اسم المدرّس","text","",!0]],e=>{Jn(e.name),Je()},"أنشئ أول مجموعة"),"arrow-right")+w("استعادة نسخة",()=>ii(),"upload","soft full")+(O?w("تسجيل الدخول بجوجل",()=>O.googleLogin(!1),"user-round","soft full"):"")+w("جرّب ببيانات تدريبية",Ga,"circle-play","link full")+Y(w("سياسة الخصوصية",la,"shield-check","link"),w("عن المطوّر",ca,"user-round","link"))+"</div>"}function Ga(){if(dt("demo"),!q().name){Jn("أ. مريم");let e=P(),t={t:"group",id:e,name:"تالتة إعدادي • السبت والثلاثاء",subject:"الرياضيات",grade:"الثالث الإعدادي",branch:"السنتر",room:"١",teacher:"مريم",duration:90,capacity:24,plan:"باقة",price:35e3,count:8,bill:[1,2]};f.commit("owner",[t],"مجموعة"),["نور أحمد علي","عمر أحمد علي","يوسف محمود","ملك خالد","هنا محمد","مالك كريم"].forEach((n,a)=>{let i=f.student(n,e,{phone:a<2?"01000000001":"0100000000"+a});f.subscribe(i,e,j(),$(j(),30)),a<3&&f.payment([{s:i,g:e,value:35e3}],"نقد")}),f.commit("owner",[f.lesson(e,j(),bn(),{topic:"نظرية فيثاغورس"})],"موعد")}ut()}var Va=()=>ae()?["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"]:["الأحد","الاثنين","الثلاثاء","الأربعاء","الخميس","الجمعة","السبت"],Ua=e=>new Date(e+"T12:00:00Z").getUTCDay();function kt(e){if(!e)return"";let t=+e.slice(0,2);return(t%12||12)+e.slice(2)+" "+(ae()?t<12?"AM":"PM":t<12?"ص":"م")}function Ya(e){let t=[6,0,1,2,3,4,5],n=Va(),a=new Map,i=[["weekly",'<div class="weekly"><strong>المواعيد الأسبوعية</strong><small>اختار أيام الحصص وحدد ساعة لكل يوم. تقدر تكتب الوقت بالدقيقة.</small><div class="days">'+t.map(p=>'<button type="button" aria-pressed="false" data-weekday="'+p+'">'+n[p]+"</button>").join("")+'</div><div class="weekConfig" hidden>'+Vn(["first","بداية الجدول","date",j()])+Vn(["weeks","عدد الأسابيع","int",4])+'<small>الوقت المشطوب محجوز في أسبوع واحد على الأقل.</small><div class="weekRows"></div><strong class="weekTotal" aria-live="polite"></strong></div></div>',"html"]],r,s,o=p=>{var g;return(g=s.elements.namedItem(p))==null?void 0:g.value.trim()};function u(){var y,A,D;let p=o("first"),g=+K(o("weeks")),b={teacher:o("teacher")||(e==null?void 0:e.teacher)||q().name,branch:(y=o("branch"))!=null?y:e==null?void 0:e.branch,room:(A=o("room"))!=null?A:e==null?void 0:e.room,duration:(e==null?void 0:e.duration)||+K(o("duration")),travel:(e==null?void 0:e.travel)||+K(o("travel")||0)};if(!p||!Number.isInteger(g)||g<1||g>104||!b.duration)return;let S=B("lesson").filter(I=>!I.cancel);for(let I of B("exam"))if(!((D=M("group",I.g))!=null&&D.archived)&&I.date&&I.time&&!I.cancel){let v=M("group",I.g);v&&S.push({...I,teacher:v.teacher||q().name,branch:v.branch,room:v.room,duration:I.duration||v.duration,travel:v.travel})}let E=[];for(let[I,v]of a){let R=(I-Ua(p)+7)%7,ie=Array.from({length:g},(H,W)=>$(p,R+W*7)),ne=[];for(let H of S){let W=(Date.parse(H.date)-Date.parse(ie[0]))/864e5,Q=H.branch===b.branch?0:Math.max(H.travel||0,b.travel),be=(e==null?void 0:e.id)===H.g||J(b.teacher)===J(H.teacher||q().name),Te=b.room&&b.room===H.room&&b.branch===H.branch;if(!be&&!e&&!Te)continue;let Ke=W*1440+Ee(H.time);for(let Re=Math.max(0,Math.floor((Ke-b.duration-Q)/10080));Re<g&&Re*10080<Ke+H.duration+Q;Re++){let Xe=Ke-Re*10080;if(Xe>=1440+b.duration+Q)continue;let _t=e&&!be&&f.members(e.id,ie[Re]).some(ee=>f.members(H.g,H.date).some(at=>at.s===ee.s));(be||Te||_t)&&ne.push({from:Xe-b.duration-Q,to:Xe+H.duration+Q,x:H})}}let le=H=>{var Q;let W=Ee(H);return(Q=ne.find(be=>W>be.from&&W<be.to))==null?void 0:Q.x};E.push({i:I,time:v,dates:ie,blocked:le})}return{meta:b,calendar:E}}function c(){let p=u(),g=0,b="",S=!!p;for(let[E,y]of a){let A=r.querySelector('[data-row="'+E+'"]'),D=p==null?void 0:p.calendar.find(R=>R.i===E),I=y&&(D==null?void 0:D.blocked(y)),v=A.querySelector("small");v.classList.toggle("busyTime",!!I),v.textContent=D?I?"محجوز • "+I.date+" • "+kt(I.time):y?kt(y)+" • أول حصة "+D.dates[0]:"حدّد وقت الحصة":"راجع البداية والمدة والأسابيع",(!y||I)&&(S=!1),D&&(g+=D.dates.length,b=[b,D.dates[D.dates.length-1]].sort()[1]);for(let R of A.querySelectorAll("[data-slot]"))R.disabled=!D||!!D.blocked(R.dataset.slot),R.setAttribute("aria-pressed",String(R.dataset.slot===y))}r.querySelector(".weekTotal").textContent=S&&g?g+" حصة • حتى "+b:""}function d(){r.querySelector(".weekConfig").hidden=!a.size,r.querySelector(".weekRows").innerHTML=t.filter(p=>a.has(p)).map(p=>'<div class="weekRow" data-row="'+p+'"><label>'+n[p]+'<input type="time" dir="ltr" value="'+a.get(p)+'"></label><small></small><div class="slots">'+Array.from({length:48},(g,b)=>{let S=(b+12)%48,E=String(Math.floor(S/2)).padStart(2,"0")+(S%2?":30":":00");return'<button type="button" data-slot="'+E+'">'+kt(E)+"</button>"}).join("")+"</div></div>").join(""),c()}function l(){r=z.querySelector(".weekly"),s=r.closest("form"),r.onclick=p=>{let g=p.target.closest("button");if(g){if(g.hasAttribute("data-weekday")){let b=+g.dataset.weekday;a.has(b)?a.delete(b):a.set(b,""),g.setAttribute("aria-pressed",String(a.has(b))),d()}else if(g.dataset.slot){let b=g.closest("[data-row]");b.querySelector("input").value=g.dataset.slot,a.set(+b.dataset.row,g.dataset.slot),c()}}},s.addEventListener("input",p=>{let g=p.target.closest("[data-row]");g&&a.set(+g.dataset.row,p.target.value),(g||["teacher","duration","first","weeks","travel","branch","room"].includes(p.target.name))&&c()})}function m(p){if(!a.size)return[];f.require("teach",e==null?void 0:e.id);let g=u();h(g,"راجع تاريخ البداية والمدة وعدد الأسابيع من ١ إلى ١٠٤");let b=[];for(let{i:S,time:E,dates:y,blocked:A}of g.calendar){h(E,"اختر توقيت "+n[S]);let D=A(E);h(!D,"الموعد محجوز • "+n[S]+" "+((D==null?void 0:D.date)||""));let I=P();for(let v of y)b.push(f.schedule({...g.meta,t:"lesson",id:P(),g:p.id,date:v,time:E,series:I,tz:q().tz,terms:{...p}},b))}return b}return{fields:i,attach:l,build:m}}function Pi(e){let t=Ya(e);x("إضافة مواعيد أسبوعية",t.fields,()=>{let n=t.build(e);h(n.length,"اختر يومًا واحدًا على الأقل"),f.commit("teach",n,"إضافة مواعيد أسبوعية")},"إضافة للجدول","<small>"+k(e.name)+" • "+e.duration+" دقيقة • المواعيد الحالية ستظل كما هي.</small>"),t.attach()}var ke="",ze="",zt={first:"الترم الأول",second:"الترم الثاني",both:"العام كامل"},Kn=()=>String(+j().slice(0,4)-(+j().slice(5,7)<8?1:0)),Xn=e=>e?e+"/"+(+e+1):"غير مصنّفة",Qn=e=>e.academicYear?Xn(e.academicYear)+" • "+zt[e.semester||"both"]:"غير مصنّفة",Ye=e=>e.name+(e.academicYear?" • "+Qn(e):"");function ea(){let e=+Kn();return[...new Set([...F().map(t=>t.academicYear),...q().schoolYears||[],ke,...[-2,-1,0,1,2].map(t=>String(e+t))])].filter(t=>/^\d{4}$/.test(t)).sort().reverse().map(t=>[t,Xn(t)])}function $a(e={},t=!1){let n=e.id?e.academicYear||"":ke&&ke!=="none"?ke:Kn();return[["academicYear","السنة الدراسية",[...t?[]:[["","غير مصنّفة"]],...ea()],n,t],["semester","الفصل الدراسي",[["both",zt.both],["first",zt.first],["second",zt.second]],e.semester||!e.id&&ze||"both",!0]]}function Cn(e){return(!ke||(e.academicYear||"none")===ke)&&(!ze||e.semester===ze||e.semester==="both")}function Ii(){let e=()=>x("سنة دراسية جديدة",[["startYear","سنة البداية مثل 2026","int",+Kn()+1,!0]],t=>{h(t.startYear>=1900&&t.startYear<=2199,"أدخل سنة البداية من ١٩٠٠ إلى ٢١٩٩");let n=String(t.startYear);(q().schoolYears||[]).includes(n)||f.commit("owner",[{...q(),schoolYears:[...q().schoolYears||[],n]}],"إضافة سنة دراسية"),ke=n,ze=""},"فتح السنة");return'<section class="period">'+pe("السنة الدراسية",U()?w("سنة جديدة",e,"plus","link"):"")+'<select id="schoolYear" aria-label="السنة الدراسية">'+Yt([["","كل السنوات"],...ea(),["none","غير مصنّفة"]],ke)+"</select>"+(ke==="none"?"":Bt(["الكل","الترم الأول","الترم الثاني"],["","first","second"].indexOf(ze),t=>{ze=["","first","second"][t],xe()}))+"<small>اضغط مطوّلًا على مجموعة للتحديد"+(U()?" أو النقل أو النسخ لسنة جديدة":"")+"</small></section>"}function Ta(e,t){f.require("owner"),x(t?"نسخ مجموعات فارغة":"تصنيف المجموعات",$a({},!0),n=>{let a=e.map(s=>({...s,...n,id:t?P():s.id})),i=new Set(e.map(s=>s.id)),r=F().filter(s=>t||!i.has(s.id));for(let s of a)h(![...r,...a].some(o=>o.id!==s.id&&J(o.name)===J(s.name)&&o.academicYear===s.academicYear&&o.semester===s.semester&&Me(o)===Me(s)&&o.subject===s.subject&&o.branch===s.branch),"توجد مجموعة مطابقة في نفس السنة والترم");f.commit("owner",a,t?"نسخ إعدادات المجموعات":"تصنيف المجموعات"),ke=n.academicYear,ze=n.semester==="both"?"":n.semester,ut(1)},t?"إنشاء نسخ فارغة":"نقل مع السجلات","<p>"+e.length+" مجموعة • "+(t?"هننسخ الاسم والتسعير والإعدادات فقط، بدون طلاب أو حصص أو مدفوعات.":"ستتغير السنة والترم مع الاحتفاظ بالطلاب وكل السجلات.")+"</p>")}function Je(e={}){let t=!e.id&&L("teach")?Ya():null;x(e.id?"تعديل المجموعة":"مجموعة جديدة",[["name","اسم المجموعة","text",e.name,!0],...$a(e),["subject","المادة","text",e.subject],["grade","المرحلة والصف","text",e.grade],["plan","التسعير",zn,e.plan||"شهري"],["price","السعر • "+q().currency,"cash",Le(e.price||0)],["duration","مدة الحصة بالدقائق","int",e.duration||60,!0],...(t==null?void 0:t.fields)||[],["count","عدد حصص الباقة","int",e.count||8,!0],["capacity","السعة • ١ للدرس الفردي","int",e.capacity||30,!0],["branch","الفرع","text",e.branch||f.user.branch||"الرئيسي"],["room","القاعة","text",e.room],["teacher","المدرس","text",e.teacher||q().name],["travel","مدة الانتقال بالدقائق","int",e.travel||0],["retainOnCancel","عند إلغاء حصة بدأت، أبقِ ما خُصم بالفعل بدل إعادته للطالب • باستثناء التعويض","check",e.retainOnCancel],["prorate","حساب نسبي لأول شهر","check",e.prorate],...Pe.slice(1).map((n,a)=>["b"+a,"احتساب • "+n,"check",(e.bill||[1,2]).includes(a+1)])],n=>{h(n.capacity&&n.duration&&n.count,"راجع السعة والمدة والعدد");let a=e.id||P();h(n.capacity>=f.members(a).length,"السعة أقل من المسجلين");let i={...e,...n,t:"group",id:a,bill:[1,2,3,4].filter(s=>n["b"+(s-1)])};i.academicYear?h(!F().some(s=>s.id!==a&&s.academicYear===i.academicYear&&s.semester===i.semester&&J(s.name)===J(i.name)&&Me(s)===Me(i)&&s.subject===i.subject&&s.branch===i.branch),"توجد مجموعة مطابقة في نفس السنة والترم"):(h(i.semester==="both","اختر سنة دراسية لتحديد الترم"),i.semester="");let r=(t==null?void 0:t.build(i))||[];f.commit("roster",[i,...r],"حفظ مجموعة"),Cn(i)||(ke=i.academicYear||"none",ze=i.semester==="both"?"":i.semester),e.id||C(xn,a)}),t==null||t.attach()}var Ne=()=>{let e=new Set(F().map(t=>t.id));return B("lesson").filter(t=>e.has(t.g)&&!t.cancel&&(!Oe()||we(t.g,t.date).length)).sort((t,n)=>(t.date+t.time).localeCompare(n.date+n.time))},ta=e=>ye(e,_(e.g),[e.date===j()?"":Va()[Ua(e.date)]+" "+e.date,kt(e.time),e.kind,e.topic,e.room&&"قاعة "+e.room].filter(Boolean).join(" • "),()=>Wa(e),"clock-3",ue(e.closed?"انتهت":e.started?"جارية":"موعد"));function Oi(){var o,u;if(U()){let c=j();for(let d of B("sub"))if(!((o=M("group",d.g))!=null&&o.archived)&&!((u=M("student",d.s))!=null&&u.trash)&&d.auto&&d.end<c&&!M("log","family-"+d.familyId)&&!M("log","renew-"+d.id)&&(!d.freeze||d.freeze<c))try{f.renew(d.id,!0)}catch(l){Fe("راجع التجديد • "+l.message)}}let e=Ne(),t=e.filter(c=>c.date===j()),n=Ee(bn()),a=t.find(c=>c.started&&!c.closed)||e.find(c=>!c.closed&&(c.date>j()||c.date===j()&&Ee(c.time)+c.duration>n)),i=Si(j(),j(),""),r=[...t.map(c=>({time:c.time,html:ta(c)})),...i.map(c=>({time:c.time||"",html:Li(c)}))].sort((c,d)=>c.time.localeCompare(d.time)),s="<small>"+k(new Intl.DateTimeFormat(ae()?"en-GB":"ar-EG",{timeZone:q().tz,weekday:"long",day:"numeric",month:"long"}).format(new Date))+"</small><h2>أهلًا، "+k(U()?q().name:f.user.name)+"</h2>";if(a?s+='<section class="hero"><div class="row">'+ue(a.started?"الحصة الجارية":"الحصة القادمة")+"<small>"+k(a.date===j()?"اليوم":a.date)+"</small></div><h1>"+k(_(a.g))+'</h1><div class="row">'+Be("clock-3")+k(kt(a.time)+" • "+a.duration+" دقيقة"+(a.room?" • قاعة "+a.room:""))+"</div>"+w(L("attend")?a.started?"كمّل الحصة":"ابدأ الحصة":"تفاصيل الحصة",()=>Wa(a),"circle-play")+"</section>":s+='<section class="hero"><small>جدولك</small><h1>لا توجد حصة قادمة</h1>'+(L("attend")?w(F().length?"ابدأ حصة":"أنشئ مجموعة",()=>F().length?aa():Je(),"plus"):"")+"</section>",Oe()||(s+='<div class="grid three">'+(L("roster")?w("طالب جديد",()=>$t(),"user-plus",""):"")+(L("pay")?w("تحصيل",()=>Ht(),"receipt",""):"")+w("الجدول",()=>C(tt),"calendar-days","")+"</div>"),s+=pe("جدول اليوم",w("التقويم",()=>C(tt),"chevron-left","link"))+"<section>"+(r.length?'<div class="todaySummary">'+(ae()?"Lessons":"الحصص")+" "+t.length+" • "+(ae()?"Exams":"الامتحانات")+" "+i.length+" • "+(ae()?"Completed":"حصص انتهت")+" "+t.filter(c=>c.closed).length+"</div>"+r.map(c=>c.html).join(""):me("لا توجد مواعيد اليوم"))+"</section>",L("finance")){let c=Tt({from:j(),to:j()});s+=Wn(...[["تحصيل اليوم","cash"],["مصروفات","expense"]].map(([d,l])=>{let m=c.filter(p=>l==="cash"?p.cash>0&&!p.internal:p.expense);return cn(d,T(Z(m,l)),()=>C(je,m,d))}))}return Oe()||(s+=N("مهام المتابعة","الغياب والتأخير والواجبات",()=>C(ra),"list-checks")),L("finance")&&(s+=N("اشتراكات قاربت على الانتهاء","خلال ٧ أيام أو بقيت حصة واحدة",()=>C(Hi),"bell","","gold")),Oe()&&(s+=Ae().map(na).join("")),U()&&(!q().backupAttempt||$(q().backupAttempt,q().remind||7)<=j())&&(s+=N("تذكير بالنسخ الاحتياطي","احفظ نسخة مشفّرة في مكان آمن",Yn,"database")),L("finance")&&(s+=jr()),oe==="demo"&&U()&&(s+=w("الخروج من التجربة",()=>dt("main"),"arrow-right","soft full")),s}var Me=e=>{var t;return((t=e.grade)==null?void 0:t.trim())||"بدون صف"};function Mt(){return[...new Set([...U()?B("schoolgrade").map(e=>e.name):[],...F().map(Me)])]}function zi(){let e=F().filter(Cn),t=new Map;for(let r of Ne())!r.closed&&r.date>=j()&&!t.has(r.g)&&t.set(r.g,r);let n=r=>{let s=U()&&B("schoolgrade").find(o=>o.name===r);return"<div "+(s?xt(s):"")+">"+pe(r,L("roster")?w("مجموعة",()=>Je({grade:r==="بدون صف"?"":r}),"plus","link"):"")+"</div>"},a=Mt().filter(r=>!ke&&!ze||e.some(s=>Me(s)===r)),i=()=>x("صف جديد",[["name","اسم الصف مثل أولى إعدادي","text","",!0]],r=>{h(!Mt().some(s=>J(s)===J(r.name)),"الصف موجود"),f.commit("owner",[{t:"schoolgrade",id:P(),name:r.name}],"صف جديد"),Je({grade:r.name})},"حفظ وإضافة مجموعة");return Ii()+Y(U()?w("صف جديد",i,"plus","primary"):"",L("roster")?w("مجموعة جديدة",()=>Je(),"users"):"",L("teach")?w("لائحة الشرف",()=>C(Ft),"trophy"):"")+(e.length?"":me("لا توجد مجموعات هنا بعد"))+a.map(r=>n(r)+e.filter(s=>Me(s)===r).map(s=>{let o=t.get(s.id);return'<section class="groupcard" '+xt(s)+">"+N(s.name,[Qn(s),s.subject,we(s.id).length+" طالب",L("finance")?s.plan+" "+T(s.price):""].filter(Boolean).join(" • "),()=>C(xn,s.id),"users")+(o?"<small>"+k(o.date+"  •  "+o.time)+"</small>":"")+(L("attend")?Y(w("حصة جديدة",()=>aa(s.id),"circle-play","primary"),L("finance")?w("دفع الشهر",()=>C(vt,s.id),"wallet"):""):"")+"</section>"}).join("")).join("")}function xn(e){f.require("read",e);let t=M("group",e),n=we(e);return t.archived?me("المجموعة في السلة"):"<h2>"+k(t.name)+"</h2><small>"+k([Qn(t),t.subject,t.grade,t.teacher,t.branch,t.room,t.duration+" د",L("finance")?t.plan+" "+T(t.price):""].filter(Boolean).join(" • "))+"</small>"+(L("attend")?he("ابدأ الحصة",()=>aa(e),"circle-play"):"")+(L("finance")?w("دفع الشهر",()=>C(vt,e),"wallet","soft full"):"")+Y(L("roster")?w("طالب جديد",()=>$t(e),"user-plus")+w("تعديل",()=>Je(t),"pencil"):"",L("teach")?w("مواعيد أسبوعية",()=>Pi(t),"calendar-days")+w("موعد",()=>hn(e),"calendar-days")+w("المنهج",()=>C(hi,e),"library-big")+w("واجب",()=>C(ia,e),"notebook-pen"):"",L("grade")?w("امتحان",()=>C(di,e),"timer"):"",L("report")?w("تقارير",()=>C(yi,e),"file-text"):"")+pe("الحصص",w("التقويم",()=>C(tt,j(),"شهر",e),"","link"))+Ne().filter(a=>a.g===e&&a.date>=j()).slice(0,4).map(ta).join("")+pe("الطلاب")+Mn(n,a=>'<div class="row"><div class="grow">'+na(a)+"</div>"+Ci(a,e)+"</div>")}var na=e=>ye(e,e.name,e.code+" • "+(e.grade||"طالب"),()=>C(qe,e.id),"user-round"),de;function Mn(e,t=na,n=!1){return de={arr:e,fn:t,extra:n},'<label class="search">'+Be("search")+'<input id="q" type="search" aria-label="البحث" placeholder="الاسم أو الكود أو الهاتف"></label><div id="results"></div>'}function Ni(e,t){var u;let n=te("#q");if(!n){de=null;return}let{arr:a,fn:i,extra:r}=de,s=t||(((u=De.slice(-1)[0])==null?void 0:u.page)===Ue?a.length:40);e&&(n.value=e),de.showAll=()=>{s<a.length&&(s=a.length,o())};function o(){bt(),de.limit=s,te("#results").querySelectorAll("[data-a]").forEach(m=>Vt.delete(+m.dataset.a));let d=f.search(n.value,a),l=r&&n.value?(Array.isArray(r)?r:F()).filter(m=>J(Ye(m)+" "+m.subject).includes(J(n.value))).map(m=>ye(m,Ye(m),m.subject,()=>C(xn,m.id),"users")).join(""):"";te("#results").innerHTML=l+(d.slice(0,s).map(m=>i(m)).join("")||(l?"":me("لا توجد نتائج")))+(d.length>s?w("عرض المزيد",()=>{s+=40,o()},"plus","soft full"):"")}n.oninput=o,n.onkeydown=c=>{if(c.key!=="Enter")return;let d=a.filter(m=>m.code===K(n.value.trim())||m.token===n.value.trim()||m.token.split("-").join("").slice(0,20)===n.value.trim()),l=De.slice(-1)[0];if((l==null?void 0:l.page)===Ue&&d.length===1){let m=l.args[0],p=d[0];G("تأكيد الحضور",p.name+" • "+p.code,()=>jt(m,p.id,1))}else(l==null?void 0:l.page)===Ue&&d.length===0&&G("راجع الكود","لا يوجد كود مطابق هنا. راجع المجموعة أو احجز تعويضًا من ملف الطالب.",()=>C(pn),"بحث بالطلاب")},o()}var St={year:"",term:"",group:""};function Za(e,t){return F().filter(n=>(!e||(n.academicYear||"none")===e)&&(!t||n.semester===t||n.semester==="both"))}function Fi(){let{year:e,term:t,group:n}=St;x("تصفية الطلاب",[["year","السنة الدراسية",[["","كل السنوات"],...ea(),["none","غير مصنّفة"]],e],["term","الفصل الدراسي",[["","الترمان"],["first","الترم الأول"],["second","الترم الثاني"]],t],["group","المجموعة",[["","كل المجموعات"],...X(F())],n]],o=>{St=o},"عرض الطلاب");let a=z.querySelector("[name=year]"),i=z.querySelector("[name=term]"),r=z.querySelector("[name=group]");function s(){a.value==="none"&&(i.value=""),i.disabled=a.value==="none";let o=Za(a.value,i.value);r.innerHTML=Yt([["","كل المجموعات"],...o.map(u=>[u.id,[Me(u),Ye(u)].join(" • ")])],r.value)}a.onchange=i.onchange=s,s()}function pn(){var m,p;let e=((m=De[De.length-1])==null?void 0:m.page)===pn,{year:t,term:n,group:a}=e?{}:St,i=!!(t||n||a),r=Za(t,n).filter(g=>!a||g.id===a),s=new Map;for(let g of r)for(let b of B("member","g",g.id))!L("read",g.id,b.s)||b.start===b.end||(s.has(b.s)||s.set(b.s,new Set),s.get(b.s).add(Ye(g)));let o=Ae().filter(g=>!i||s.has(g.id)),u=a?_(a):[t==="none"?"غير مصنّفة":t?Xn(t):"",zt[n]].filter(Boolean).join(" • "),c=e?"":pe("الطلاب • "+o.length,w("تصفية الطلاب",Fi,"search"))+(i?pe(k(u),w("مسح التصفية",()=>{St={},xe()},"x","link")):""),d=a||(i?(p=r[0])==null?void 0:p.id:void 0),l=g=>ye(g,g.name,[g.code,...s.get(g.id)||[]].join(" • "),()=>C(qe,g.id),"user-round");return c+(L("roster")?he("إضافة طالب",()=>$t(d),"user-plus")+Y(w("استيراد",()=>or(d),"upload"),L("export")?w("تصدير",()=>sr(f.search(te("#q").value,o)),"download"):""):"")+Mn(o,l,i?r:!0)}function $t(e,t){var a;if(!t&&!F().length)return Je();let n=t||{};x(t?"بيانات الطالب":"طالب جديد",[["name","اسم الطالب","text",n.name,!0],!t&&["g","المجموعة",X(F()),e||((a=F().find(Cn))==null?void 0:a.id),!0],["phone","هاتف ولي الأمر","tel",n.phone],["studentPhone","هاتف الطالب","tel",n.studentPhone],["photo","صورة الطالب من الملفات • اختياري","file"],n.photo&&["clearPortrait","إزالة الصورة من الملف والكارنيه","check"],t&&["grade","الصف","text",n.grade],t&&["school","المدرسة","text",n.school],t&&["address","العنوان","text",n.address],t&&["family","رمز الأسرة","text",n.family],t&&["note","ملاحظات داخلية","area",n.note]],async i=>{if(i.photo?i.photo=await An(i.photo):i.photo=i.clearPortrait?null:n.photo,delete i.clearPortrait,t)f.commit("roster",[{...t,...i}],"تعديل طالب");else{let{g:r,...s}=i,o=f.student(i.name,r,{...s,grade:M("group",r).grade});C(qe,o)}})}function qe(e,t=0){let n=M("student",e),a=ge("member",e),i=a.filter(d=>$e(d,j())),r=L("finance"),s=r?Ce(ge("entry",e)):null,o=["نظرة عامة","الحضور","الواجبات","الامتحانات","الأداء"];r&&o.push("الحساب"),Oe()||o.push("المذكرات","التعويضات","الملاحظات","التغييرات");let u="",c=o[t];return t||(u='<section class="pupil">'+(n.photo?'<img alt="صورة الطالب" class="portrait" src="'+k(n.photo)+'">':"")+"<h3>"+k([n.grade,n.school].filter(Boolean).join(" • "))+"</h3>"+(!Oe()&&L("roster")?"<bdi>"+k([n.phone&&"ولي الأمر "+n.phone,n.studentPhone&&"الطالب "+n.studentPhone].filter(Boolean).join(" • "))+"</bdi><p>"+k(n.address)+"</p>"+Y(w("تعديل",()=>$t(null,n),"pencil"),w("ولي أمر",()=>Ea(n),"user-plus"),w("نقل أو إيقاف",()=>Zi(n,i)),w("كارنيه",()=>bi([n]),"id-card"),U()?w("أرشفة",()=>Dr(n)):" "):"")+(!Oe()&&L("roster")?(n.parents||[]).map((d,l)=>N(d.name,d.relation+" • "+d.phone,()=>Ea(n,l),"user-round")).join(""):"")+a.map(d=>N(_(d.g),d.start+" • "+(d.end||"مستمر"),()=>C(xn,d.g),"users")).join("")+"</section>"+Y(L("report")?w("تقرير",()=>wi(e),"file-text")+w("رسالة",()=>ki(n),"message-circle"):"",L("pay")?w("تحصيل",()=>{var d;return Ht(e,(d=i[0])==null?void 0:d.g)},"wallet"):"",r?w("اشتراك",()=>Ri(e,i),"plus")+w("السعر والخصم",()=>_i(n)):"")+(r?"<section>المستحق المتبقي • "+T(s.debt)+"<br>المحفظة • "+T(s.wallet)+"</section>":"")+(r?ge("sub",e).map(_a).join(""):"")),c==="الحضور"&&(u=re(["التاريخ","الحالة","تأخير"],ge("attendance",e).filter(d=>{var l;return!((l=M("lesson",d.l))!=null&&l.cancel)}).map(d=>[d.date,Pe[d.state],d.late]))),c==="الحساب"&&(u=je(ge("entry",e),"كشف الطالب")),c==="الملاحظات"&&(u="<section>"+k(n.note)+"</section>"+ge("note",e).map(d=>"<section>"+k(d.text)+(d.file?'<audio controls style="max-width:100%" src="data:'+k(d.file.type)+";base64,"+k(d.file.data)+'"></audio>':"")+"</section>").join("")+he("ملاحظة",()=>ei(e))),c==="التغييرات"&&(u=re(["الحدث","التاريخ"],B("log").filter(d=>d.refs.some(l=>l.includes(e))).map(d=>[d.label,d.at.slice(0,10)]))),c==="التعويضات"&&(u=Xi(e)),c==="المذكرات"&&(u=re(["الصنف","الحالة"],ge("order",e).map(d=>[M("product",d.product).name,d.status]))),["الواجبات","الامتحانات","الأداء"].includes(c)&&(u=fi(e,c)),"<h2>"+k(n.name)+"</h2>"+ue("كود "+n.code)+Bt(o,t,d=>ce(qe,e,d))+(t?"":Tr(e))+u}function Ri(e,t){x("اشتراك جديد",[["g","المجموعة",t.map(n=>[n.g,_(n.g)]),null,!0],["start","البداية","date",j(),!0],["end","النهاية","date",$(j(),30),!0],["due","الاستحقاق","date",j()],["grace","السماح بالأيام","int",0],["carry","ترحيل حصص الباقة عند التجديد","check"],U()&&["auto","تجديد تلقائي عند فتح المالك للدفتر بعد انتهاء الدورة","check"]],n=>{let a=M("group",n.g);if(h(!["بالحصة","بالساعة","درس خاص","مراجعة"].includes(a.plan),"اختر خطة اشتراك في إعدادات المجموعة"),a.plan==="شهري"&&(n.end=ft(n.start)),a.plan==="عائلي"){let i=M("student",e),r=we(n.g,n.start).filter(s=>s.id!==e&&i.family&&s.family===i.family);return h(r.length,"حدّد نفس رمز الأسرة في بيانات الإخوة المسجلين بالمجموعة أولًا"),x("الأبناء المشمولون",r.map((s,o)=>["s"+o,s.name+" • "+s.code,"check",!0]),s=>{let o=[i,...r.filter((d,l)=>s["s"+l])];h(o.length>1,"اختر ابنًا آخر على الأقل");let u=Ze(a,i,n.start),c=Jt(u,o.length);n.siblings=o.slice(1).map(d=>d.id),x("اشتراك الأسرة",[],()=>f.subscribe(e,n.g,n.start,n.end,n),"اعتماد الاشتراك","<p>الإجمالي بعد شروط الطالب الأول • "+T(u)+"</p>"+re(["الاسم","النصيب"],o.map((d,l)=>[d.name,T(c[l])])))},"مراجعة")}G("اعتماد الاشتراك",se(e)+" • "+a.plan+" • "+T(Ze(a,M("student",e),n.start))+" • "+n.start+" — "+n.end,()=>f.subscribe(e,n.g,n.start,n.end,n))},"مراجعة")}function _a(e){return N(se(e.s),_(e.g)+(e.transferredTo?" • تم نقل الحصص في "+e.transferredOn:" • حتى "+e.end),()=>x("تجميد الاشتراك",[["freeze","مجمّد حتى • امسح للتفعيل","date",e.freeze]],t=>f.commit("finance",[{...e,...t}],"تجميد"),"حفظ",!e.transferredTo&&!M("log","renew-"+e.id)&&!M("log","family-"+e.familyId)?Y(w("تجديد بنفس الشروط",()=>G("تجديد",$(e.end,1)+" • "+(e.familyId?"كل الأسرة "+T(Z(B("sub").filter(t=>t.familyId===e.familyId),"share")):T(Ze(e.plan,M("student",e.s),$(e.end,1)))),()=>f.renew(e.id)),"refresh-cw"),U()&&e.auto?w("إلغاء التلقائي",()=>{f.commit("owner",[{...e,auto:!1}],"تعطيل تجديد"),xe()}):""):" "),"calendar-clock",ue(e.plan.plan==="باقة"?f.remaining(e)+" حصة":e.plan.plan))}function Hi(){return B("sub").filter(e=>L("finance",e.g)&&!e.transferredTo&&!M("log","renew-"+e.id)&&!M("log","family-"+e.familyId)&&e.end>=j()&&(e.end<=$(j(),7)||e.plan.plan==="باقة"&&f.remaining(e)<=1)).map(_a).join("")||me("لا اشتراكات قريبة الانتهاء")}function aa(e){let t=n=>{let a=Ne().find(s=>s.g===n&&s.started&&!s.closed);if(a)return C(Ue,a.id);let i=Ne().find(s=>s.g===n&&s.date===j()&&!s.closed);if(i)return f.commit("attend",[{...i,started:Date.now()}],"بدء حصة"),C(Ue,i.id);let r=f.schedule(f.lesson(n,j(),bn(),{started:Date.now()}));f.commit("attend",[r],"بدء حصة"),C(Ue,r.id)};e?t(e):x("بدء حصة",[["g","المجموعة",X(F()),null,!0]],n=>t(n.g),"بدء")}function Wa(e){if(Oe()||!L("attend"))return C(()=>"<h2>"+k(_(e.g))+"</h2><section>"+k([e.date,e.time,e.topic,e.branch,e.room].join(" • "))+"</section>");if(!e.started&&e.date===j())return f.commit("attend",[{...e,started:Date.now()}],"بدء حصة"),C(Ue,e.id);if(!e.started)return G("بدء الحصة",_(e.g)+" • "+e.date+" "+e.time,()=>{f.commit("attend",[{...e,started:Date.now()}],"بدء حصة"),C(Ue,e.id)},"ابدأ الحصة");C(Ue,e.id)}var _e;var He=(e,t)=>M("attendance",e+"_"+t);function Lt(e){return[...new Set([...we(e.g,e.date).map(n=>n.id),...B("attendance","l",e.id).map(n=>n.s),...B("pass").filter(n=>n.booked===e.id).map(n=>n.s)])].map(n=>M("student",n)).filter(Boolean)}function jt(e,t,n,a=!1,i={}){var o,u;let r=(o=te("#q"))==null?void 0:o.value,s=scrollY;f.mark(e,[{s:t,state:n,out:a,makeup:(u=B("pass","s",t).find(c=>c.booked===e))==null?void 0:u.id,...i}]),z.open&&z.close(),qt(s,r,de==null?void 0:de.limit)}function Ue(e,t=-1){let n=M("lesson",e);f.require("attend",n.g);let a=Lt(n),i=c=>{var d;return((d=He(e,c.id))==null?void 0:d.state)||0},r=a.filter(c=>!i(c)),s=a.filter(c=>Se(i(c))),o="<h2>"+k(_(n.g))+"</h2><small>"+k(n.date+" • "+n.time)+' <bdi id="timer"></bdi></small>';n.closed||(za=setInterval(()=>{let c=te("#timer");c&&(c.textContent=Math.floor((Date.now()-n.started)/6e4)+" دقيقة")},1e3));let u=["الكل",...Pe].map((c,d)=>[d-1,c+" • "+(d?a.filter(l=>i(l)===d-1).length:a.length)]);return o='<div class="rosterHead">'+o+'<div class="row"><div class="grow"><strong>'+s.length+" حاضر من "+a.length+'</strong><div class="track"><i style="width:'+Math.round(s.length*100/(a.length||1))+'%"></i></div></div><select aria-label="فلترة الحضور" id="rosterFilter">'+Yt(u,t)+"</select></div></div>",n.closed?o+Ja(n,a)+(U()?w("إعادة فتح",()=>x("إعادة فتح",[["reason","السبب","text","",!0]],c=>f.commit("owner",[{...n,closed:!1}],"إعادة فتح • "+c.reason)),"rotate-ccw","soft full"):""):(o+='<div class="classbar">'+w("إنهاء الحصة",()=>C(Yi,e),"","primary")+w("حضور الباقي ("+r.length+")",()=>{h(r.length,"تم تسجيل الجميع"),G("حضور جماعي","تسجيل "+r.length+" طالبًا دون تعديل الحالات الأخرى",()=>{f.mark(e,r.map(c=>{var d;return{s:c.id,state:1,makeup:(d=B("pass","s",c.id).find(l=>l.booked===e))==null?void 0:d.id}})),_e={id:e,items:r.map(c=>He(e,c.id))}})},"check")+w("أدوات",()=>{let c=te("#tools");c.hidden=!c.hidden},"","soft")+"</div>"+Y((_e==null?void 0:_e.id)===e?w("تراجع",()=>{f.mark(e,_e.items.filter(c=>{var d;return((d=He(e,c.s))==null?void 0:d.op)===c.op}).map(c=>({s:c.s,state:0}))),_e=null,xe()},"rotate-ccw"):"")+'<div id="tools" hidden>'+Y(w("تحديد طلاب",()=>x("تسجيل محدد",[["state","الحالة",Pe.slice(1).map((c,d)=>[d+1,c])],...r.map((c,d)=>["s"+d,c.name+" • "+c.code,"check"])],c=>{let d=r.filter((l,m)=>c["s"+m]);h(d.length,"اختر طالبًا لم يُسجّل بعد"),G("تأكيد "+Pe[+c.state],d.length+" • "+d.map(l=>l.name).join("، "),()=>{f.mark(e,d.map(l=>{var m;return{s:l.id,state:+c.state,makeup:(m=B("pass","s",l.id).find(p=>p.booked===e))==null?void 0:m.id}})),_e={id:e,items:d.map(l=>He(e,l.id))}})},"معاينة"),"users"),w("المقاعد",()=>C(Qa,e),"layout-grid"),w("اختيار عشوائي",()=>Vi(n,s),"star"),w("طالب زائر",()=>Ui(n),"user-plus"),L("teach")?w("الدرس والواجب",()=>C(ia,n.g,e),"notebook-pen"):"",L("finance")?w("مصروف",()=>ti(n),"banknote"):"")+"</div>",o+Mn(a.filter(c=>t<0||i(c)===t),c=>{let d=He(e,c.id),l=i(c);return Er(n,c,d,l)}))}function Gi(e,t,n){x(t.name,[["state","الحالة",Pe.map((a,i)=>[i,a]),(n==null?void 0:n.state)||0]],a=>jt(e.id,t.id,+a.state),"حفظ",Y(Se(n==null?void 0:n.state)?w("انصراف",()=>jt(e.id,t.id,n.state,!0),"clock-3"):"",w("ملاحظة",()=>ei(t.id,e.id)),L("pay")?w("تحصيل",()=>Ht(t.id,e.g,e.id),"receipt"):"",L("finance")?w("تسليم مذكرة",()=>ai(t.id,e.id)):"",(n==null?void 0:n.state)>=3?w("منح تعويض",()=>Ki(e,t.id)):"",w("مشاركة +١",()=>{f.commit("attend",[{t:"participation",id:P(),g:e.g,l:e.id,s:t.id,date:e.date}],"مشاركة"),xe()})))}function Vi(e,t){h(t.length,"سجّل الحضور أولًا");let n=e.picks||[],a=t.filter(r=>!n.includes(r.id));a.length||(n=[],a=t);let i=st(a)[0];f.commit("attend",[{...e,picks:[...n,i.id]}],"اختيار"),xe(),G("الاختيار العشوائي",i.name,()=>f.commit("attend",[{t:"participation",id:P(),g:e.g,l:e.id,s:i.id,date:e.date}],"مشاركة"),"تسجيل مشاركة")}function Ui(e){x("مراجعة طالب من خارج المجموعة",[["s","الطالب",X(Ae().filter(t=>!Lt(e).some(n=>n.id===t.id))),null,!0]],t=>G("تجربة مجانية",se(t.s)+" • لن يتغير تسجيل المجموعة",()=>jt(e.id,t.s,1,!1,{trial:!0}),"تأكيد الحضور"),"مراجعة")}function Ja(e,t){let n=B("entry","l",e.id),a=Ce(n);return re(["الطالب","الحالة","الدخول","الخروج"],t.map(i=>{let r=He(e.id,i.id),s=o=>o?new Date(o).toLocaleTimeString(ae()?"en-GB":"ar-EG",{timeZone:e.tz,hour:"2-digit",minute:"2-digit"}):"—";return[i.name,Pe[(r==null?void 0:r.state)||0],s(r==null?void 0:r.enter),s(r==null?void 0:r.exit)]}))+(L("finance")?pe("حساب الحصة")+re(["رسوم","مقبوض","مصروفات","تسويات حضور"],[[T(a.fee),T(Z(n.filter(i=>i.cash>0),"cash")),T(a.expense),T(Z(n.filter(i=>i.label==="تسوية حضور"),"fee"))]])+w("الحركات والتسويات",()=>C(je,n,"الحصة"),"receipt","soft full"):"")+w("المتابعة",()=>C(ra,e.g),"list-checks","soft full")}function Yi(e){let t=M("lesson",e),n=Lt(t),a=n.filter(i=>{var r;return!((r=He(e,i.id))!=null&&r.state)});return"<h2>مراجعة الحصة</h2>"+pe("لم يسجّل • "+a.length)+Ja(t,n)+he("تأكيد الإغلاق",()=>{let i=M("lesson",e);i.closed||f.commit("attend",[{...i,closed:!0,ended:Date.now()}],"إغلاق"),vn()},"check")}var Ka=["نقد","InstaPay","تحويل بنكي","محفظة إلكترونية"];function Ht(e,t,n){let a=Ae();h(a.length,"أضف طالبًا أولًا"),x("تسجيل دفعة",[["type","نوع الحركة",["سداد","إيداع","محفظة",...L("refund")?["رد سداد","استرداد محفظة","إعفاء"]:[]]],["s","الطالب",X(a),e,!0],["g","المجموعة",[["","عام"],...X(F())],t],["value","المبلغ","cash","",!0],["split","توزيع على أكثر من طالب","check"],L("finance")&&["allocate","تحديد بنود السداد أو نسخة آجلة","check"],["method","وسيلة الدفع",Ka],["ref","المرجع • تسجيل يدوي","text"],["box","الخزنة","text",f.user.box||"الرئيسية"]],i=>{let r=c=>{let d=P(),l=new Map,m=p=>{var S;let b=((S=l.get(p.s))!=null?S:f.balance(p.s).debt)+(["إيداع","استرداد محفظة"].includes(p.type)?0:p.type==="رد سداد"?p.value:-p.value);return l.set(p.s,b),T(b)};x("مراجعة الدفعة",[],()=>{let p=f.payment(c,i.method,i.ref,d);p&&C(Sn,p)},"تأكيد وإصدار إيصال",re(["الطالب","الحركة","المبلغ","الدين بعدها"],c.map(p=>[se(p.s),p.appliedTo?M("entry",p.appliedTo).label:p.type,T(p.value),m(p)]))+"<p>الإجمالي • "+T(i.value)+"</p>")},s={s:i.s,g:i.g,value:i.value,type:i.type,l:n,box:i.box};if(i.allocate){h(!i.split&&["سداد","محفظة"].includes(i.type),"حدّد طالبًا واحدًا واختر سداد أو محفظة");let c=f.openCharges(i.s);return h(c.length,"لا توجد رسوم مفتوحة على الطالب"),x("توزيع الدفعة على البنود",c.map((d,l)=>["c"+l,[d.date,_(d.g),d.label,"متبقي "+T(d.left)].join(" • "),"cash"]),d=>{let l=c.map((m,p)=>{let g=d["c"+p];return h(g<=m.left&&(!m.item||!g||g===m.left),"راجع المتبقي على كل بند وسدّد النسخة بالكامل"),{...s,g:m.g,appliedTo:m.id,value:g}}).filter(m=>m.value);h(l.length&&Z(l,"value")===i.value,"مجموع التوزيع لا يساوي الدفعة"),r(l)},"مراجعة","<p>يتم تسديد النسخة الآجلة بالكامل. السداد العام غير المخصّص يُوزّع على أقدم رسوم الدراسة عند عرض هذه القائمة.</p>")}if(i.type==="رد سداد"){let c=ge("entry",i.s).filter(d=>f.refundable(d)>0&&L("refund",d.g));return h(c.length,"لا توجد إيصالات سداد قابلة للرد"),x("الدفعة الأصلية",[["reverse","الإيصال والمتاح",c.map(d=>[d.id,"رقم "+M("receipt",d.receipt).number+" • "+T(f.refundable(d))]),null,!0],["reason","سبب الاسترداد","text","",!0]],d=>{let l=M("entry",d.reverse);h(f.refundable(l)>=i.value,"المبلغ أكبر من المتاح"),r([{...s,...d,g:l.g}])},"معاينة")}if(!i.split&&L("finance")&&["سداد","محفظة"].includes(i.type)){let c=f.openCharges(i.s).filter(d=>d.item);if(c.length)return x("على الطالب مذكرات آجلة",[],()=>r([s]),"متابعة كسداد عام","<p>لو الدفعة لمذكرة اختار النسخة لتحديث حالتها. السداد العام لا يغيّر حالة الطلب.</p>"+c.map(d=>N(d.label,T(d.left),()=>{h(i.value>=d.left,"سدد ثمن النسخة بالكامل أو اختر تحديد البنود");let l=[{...s,appliedTo:d.id,g:d.g,value:d.left}];i.value>d.left&&l.push({...s,value:i.value-d.left}),r(l)},"book-open")).join(""))}if(!i.split)return r([s]);h(i.type==="سداد","التوزيع للسداد فقط");let o=M("student",i.s),u=[o,...a.filter(c=>c.id!==i.s&&(o.phone&&c.phone===o.phone||o.family&&c.family===o.family))];u.length<2&&(u=a),x("توزيع "+T(i.value),u.map((c,d)=>["s"+d,c.name+" • "+c.code,"cash"]),c=>{let d=u.map((l,m)=>({...s,s:l.id,value:c["s"+m]})).filter(l=>l.value);h(Z(d,"value")===i.value,"التوزيع لا يساوي الدفعة"),r(d)},"معاينة")},"معاينة","<small>سجل يدوي، تأكد من وصول الدفعة بنفسك.</small>")}function pt(e,t,n=""){return Y(w("طباعة أو حفظ PDF",()=>{f.commit("read",[],"طباعة "+e),O?O.print(e):window.print()},"printer","primary"),n)+'<article class="sheet"><div class="row paperhead">'+(q().logo?'<img class="photo" src="'+k(q().logo)+'">':"")+"<div><h2>"+k(q().name)+"</h2>"+oa()+"<h3>"+k(e)+"</h3></div></div>"+t+"</article>"}function Sn(e){let t=M("receipt",e);for(let n of t.items)f.require("pay",n.g,n.s),h(f.inScope(n),"خارج النطاق");return pt("إيصال رقم "+t.number,"<p>"+k(new Date(t.at).toLocaleString(ae()?"en-GB":"ar-EG",{timeZone:q().tz})+" • "+t.method+" "+t.ref)+"</p>"+re(["الطالب","البند","القيمة","الباقي"],t.items.map(n=>[se(n.s),n.detail||n.label,T(n.cash||n.paid||n.fee),T(n.after)]))+"<h3>صافي المقبوض • "+T(Z(t.items,"cash"))+"</h3><small>تم التسجيل يدويًا • "+k(t.id.slice(0,8))+"</small>",O!=null&&O.bluetooth()?w("طابعة حرارية",()=>Br(t),"printer"):"")}function Tt(e={}){return f.require("finance"),B("entry").filter(t=>{var n;return L("finance",t.g,t.s)&&f.inScope(t)&&(!e.from||t.date>=e.from)&&(!e.to||t.date<=e.to)&&["s","g","box","method"].every(a=>!e[a]||t[a]===e[a])&&["branch","subject"].every(a=>{var i;return!e[a]||(((i=M("group",t.g))==null?void 0:i[a])||t[a])===e[a]})&&(!e.family||((n=M("student",t.s))==null?void 0:n.family)===e.family)})}function je(e,t){return f.require("finance"),h(e.every(n=>f.inScope(n)),"خارج النطاق"),"<h2>"+k(t)+"</h2>"+(L("export")?w("كشف Excel",()=>ct("الحركات",[["التاريخ","البند","الطالب","الرسوم","سداد","نقد","محفظة","العملة"],...e.map(n=>[n.date,n.label,se(n.s),Le(n.fee||0),Le(n.paid||0),Le(n.cash||0),Le(n.wallet||0),n.currency])]),"download","soft full"):"")+re(["البيان","الرسوم","سداد","نقد","رصيد"],e.map(n=>[n.date+" "+n.label,T(n.fee),T(n.paid),T(n.cash),T(n.wallet)]))+e.slice().reverse().map(n=>ye(n,n.label,se(n.s)+" • "+n.date+" • "+(n.box||""),()=>n.receipt?C(Sn,n.receipt):nr(n),"receipt",ue(T(n.cash||n.fee||n.due||0)))).join("")}function Xa(e={}){if(!L("finance"))return L("pay")?he("تسجيل دفعة",()=>Ht(),"receipt"):me("غير مصرح");let t=Tt(e),n=Ce(t),a=new Set(t.map(i=>i.receipt).filter(Boolean));return Y(w("دفع الشهر",()=>C(vt),"wallet","primary"),w("تحصيل",()=>Ht(),"plus","primary"),w("مصروف",()=>ti(),"arrow-up-right"),w("رسوم",()=>tr(),"receipt"),w("فلترة",()=>Qi(e),"search"))+Wn(...[["الرسوم","fee"],["صافي النقد","cash"],["ديون بعد السداد","debt"],["المحافظ","wallet"],["المصروفات","expense"],["صافي الربح","profit"]].map(([i,r])=>cn(i,T(n[r]),()=>C(je,t.filter(s=>r==="debt"?s.fee||s.paid:r==="profit"?s.fee||s.cost||s.expense||s.due:s[r]),i))))+Y(w("الأقساط",()=>C(er),"calendar-clock"),w("ملخص الشهر",()=>C(nn,j().slice(0,7)),"chart-no-axes-combined"),w("الخزائن",()=>C(ar),"wallet"),w("الاتفاقات",()=>C(ir),"school"),w("التوقعات",()=>C(rr),"chart-no-axes-combined"),w("الكل",()=>C(je,t,"دفتر الحركات"),"list-checks"))+"<small>الربح عند استحقاق الرسوم، بعد التكلفة والمصروفات ونصيب الشركاء. قيمة الباقة عند التفعيل.</small>"+pe("آخر الإيصالات")+B("receipt").filter(i=>a.has(i.id)&&i.items.every(r=>f.inScope(r)&&L("pay",r.g,r.s))).slice(-10).reverse().map(i=>ye(i,"إيصال "+i.number,i.method,()=>C(Sn,i.id),"receipt",ue(T(Z(i.items,"cash"))))).join("")}function tt(e=j(),t="يوم",n=""){let a=["يوم","أسبوع","شهر"],i=t==="شهر"?e.slice(0,8)+"01":e,r=t==="شهر"?e.slice(0,8)+"31":$(i,t==="أسبوع"?6:0),s=Ne().filter(o=>(!n||o.g===n)&&o.date>=i&&o.date<=r);return"<h2>التقويم</h2>"+Bt(a,a.indexOf(t),o=>ce(tt,e,a[o],n))+Y(w("السابق",()=>ce(tt,$(i,t==="أسبوع"?-7:-1),t,n)),w(e,()=>x("تاريخ العرض",[["date","اليوم","date",e,!0],["g","المجموعة",[["","الكل"],...X(F())],n]],o=>ce(tt,o.date,t,o.g)),"calendar-days"),w("التالي",()=>ce(tt,$(t==="شهر"?new Date(Date.UTC(+e.slice(0,4),+e.slice(5,7),0)).toISOString().slice(0,10):r,1),t,n)))+Pr(i,r,n)+(L("teach")?he("إضافة موعد",()=>hn(n,null,e)):"")+(s.map(o=>pe(o.date,L("teach")&&!o.closed?w("تعديل أو إلغاء",()=>hn(o.g,o),"pencil","link"):"")+ta(o)).join("")||me("لا توجد حصص"))}function hn(e,t,n=j()){h(F().length,"أنشئ مجموعة أولًا"),x("جدولة حصة",[!t&&["g","المجموعة",X(F()),e,!0],["kind","نوع الموعد",["درس","مراجعة","امتحان"],t==null?void 0:t.kind],["topic","الدرس أو المراجعة","text",t==null?void 0:t.topic],["date","التاريخ","date",(t==null?void 0:t.date)||n,!0],["time","الساعة","time",(t==null?void 0:t.time)||bn(),!0],!t&&["n","عدد مرات التكرار الأسبوعي","int",1,!0],t&&["scope","النطاق",["هذه الحصة","هذه وما بعدها"]],t&&["cancel","إلغاء أو إجازة","check"],["address","عنوان زيارة منزلية","text",t==null?void 0:t.address],["fare","تكلفة الانتقال التقديرية","cash",Le((t==null?void 0:t.fare)||0)]],a=>{let i=(t==null?void 0:t.series)||P(),r=t?a.scope==="هذه الحصة"||!t.series?[t]:Ne().filter(o=>o.series===i&&o.date>=t.date):Array(a.n<=104?a.n:0).fill(null);h(r.length&&!r.some(o=>o==null?void 0:o.closed),"راجع التكرار والحصص المغلقة");let s=[];for(let[o,u]of r.entries()){if(a.cancel){if(u.started){h(r.length===1,"ألغِ الجارية منفردة");let l=B("attendance","l",u.id),m=l.filter(g=>g.fee||g.units),p=m.filter(g=>{var b;return((b=g.policy)==null?void 0:b.retainOnCancel)&&!g.makeup});return x("تأكيد إلغاء الحصة",[["reason","سبب الإلغاء","text","",!0]],({reason:g})=>f.mark(u.id,l,!0,g),"إلغاء الحصة وتسوية الحقوق","<p>حسب شروط كل اشتراك وقت التسجيل، ستُعكس الخصومات لعدد "+(m.length-p.length)+" وستبقى لعدد "+p.length+". تُعاد حقوق التعويض المستخدمة ولا تُسجَّل دفعة نقدية.</p>")}s.push({...u,cancel:!0},...B("pass").filter(l=>l.booked===u.id).map(l=>({...l,booked:""})));continue}h(!(u!=null&&u.started),"لا يمكن نقل حصة بدأت");let c=$(a.date,u?(Date.parse(u.date)-Date.parse(t.date))/864e5:o*7),d={...u||f.lesson(a.g,c,a.time),series:i,date:c,time:a.time,kind:a.kind,topic:a.topic,address:a.address,fare:a.fare,original:(u==null?void 0:u.original)||u||void 0};s.push(f.schedule(d,s,r.filter(Boolean).map(l=>l.id)))}f.commit("teach",s,a.cancel?"إلغاء":"موعد")})}function $i(){return Ne().filter(e=>e.address&&!e.closed).map(e=>N(_(e.g)+" • "+e.address,e.date+" "+e.time+" • تحرّك قبل "+(e.travel||0)+" د • صافي تقديري "+T(e.terms.price-e.fare),()=>Zt("","geo:0,0?q="+encodeURIComponent(e.address)),"map-pin")).join("")||me("أضف عنوان زيارة في موعد المجموعة")}function Ea(e,t=-1){var i;let n=e.parents||[],a=n[t]||{};x("ولي أمر",[["name","الاسم","text",a.name,!0],["phone","الهاتف","tel",a.phone,!0],["relation","صلة القرابة","text",a.relation],["pref","تفضيل التواصل",["واتساب","مشاركة","لا تواصل"],a.pref],["reports","تلقي التقارير","check",(i=a.reports)!=null?i:!0],["finance","المعلومات المالية","check",a.finance],t>=0&&["remove","إزالة ولي الأمر","check"]],r=>{let s=n.slice();t<0?s.push(r):r.remove?s.splice(t,1):s[t]=r,f.commit("roster",[{...e,parents:s}],"ولي أمر")})}function Zi(e,t){x("العضوية",[["old","العضوية",[["","إضافة عضوية"],...t.map(n=>[n.id,_(n.g)])]],["g","المجموعة التالية",[["","إيقاف أو انسحاب"],...X(F())]],["date","تاريخ السريان","date",j(),!0],["returnOn","عودة تلقائية بعد الإيقاف المؤقت • اختياري","date"],["reason","السبب أو الحالة"]],n=>{let a=[],i=M("member",n.old);n.returnOn&&(h(i&&!n.g&&n.returnOn>n.date,"اختر عضوية للإيقاف وتاريخ عودة بعد تاريخ السريان"),h(!i.end||n.returnOn<i.end,"يجب أن تسبق العودة نهاية العضوية"),a.push({t:"member",id:P(),s:e.id,g:i.g,start:n.returnOn,end:i.end,resumedFrom:i.id})),i&&(h(i.start<=n.date&&!B("attendance","s",e.id).some(r=>r.g===i.g&&r.date>=n.date),"توجد سجلات لاحقة أو تاريخ غير صحيح"),a.push({...i,end:n.date,reason:n.reason})),n.g&&(f.capacity(n.g,n.date),h(!f.members(n.g,n.date).some(r=>r.s===e.id),"عضوية مكررة"),a.push({t:"member",id:P(),s:e.id,g:n.g,start:n.date})),h(a.length,"اختر عضوية"),f.commit("roster",a,"تغيير العضوية")})}function _i(e){x("شروط الطالب",[["special","السعر الخاص • فارغ للإلغاء","text",e.special==null?"":Le(e.special)],["from","يسري من","date",e.from||j(),!0],["pct","خصم ٪ • ١٠٠ للمنحة","int",e.pct||0],["off","خصم ثابت","cash",Le(e.off||0)],["limit","حد الدين • فارغ لتعطيله","text",e.limit==null?"":Le(e.limit)]],t=>{h(t.pct<=100,"النسبة بحد أقصى ١٠٠"),f.commit("finance",[{...e,...t,special:t.special?on(t.special):null,limit:t.limit?on(t.limit):null}],"شروط السعر")})}function Wi(){f.require("book");let e=B("booking").filter(t=>{var n;return!((n=M("group",t.g))!=null&&n.archived)&&L("book",t.g)});return he("استفسار جديد",()=>x("استفسار",[["name","الاسم","text","",!0],["phone","الهاتف","tel"],["g","المجموعة",X(F()),null,!0],["source","عرفنا منين؟"],["follow","المتابعة","date",j()]],t=>f.commit("book",[{...t,t:"booking",id:P(),status:"استفسار"}],"استفسار")))+F().map(t=>{let n=e.filter(i=>i.g===t.id&&i.status==="انتظار").sort((i,r)=>i.at.localeCompare(r.at))[0],a=e.filter(i=>i.g===t.id&&i.status==="مؤقت"&&i.until>=j()).length;return!n||a+f.members(t.id).length>=t.capacity?"":N("مقعد متاح • "+t.name,"أول الانتظار • "+n.name,()=>G("نقل لحجز مؤقت",n.name+" • يومان بدون عربون",()=>{f.capacity(t.id,j()),f.commit("book",[{...n,status:"مؤقت",until:$(j(),2)}],"نقل من الانتظار")}),"bell")}).join("")+e.map(t=>{var n;return ye(t,t.name,t.status+" • "+_(t.g)+" • "+(t.until||t.follow),()=>Ji(t),"calendar-clock",t.status==="انتظار"&&((n=e.filter(a=>a.status==="انتظار"&&a.g===t.g).sort((a,i)=>a.at.localeCompare(i.at))[0])==null?void 0:n.id)===t.id?ue("أول الانتظار"):"")}).join("")}function Ji(e){let t=(n,a={},i=[])=>f.commit("book",[{...e,...a,status:n},...i],"حجز • "+n);if(e.status==="مؤكد")return C(qe,e.s);if(e.status==="اعتذار")return G("حجز مغلق",e.name+" • "+e.at.slice(0,10),()=>{},"إغلاق");x(e.name,[["until","مهلة الحجز","date",e.until||$(j(),2),!0],L("pay")&&e.status!=="مؤقت"&&["deposit","عربون نقدي","cash","0"]],n=>{f.capacity(e.g,j(),e.id),h(n.until>=j(),"انتهت المهلة");let a=[];if(n.deposit){let i=P(),r={t:"entry",id:P(),label:"عربون "+e.name,booking:e.id,g:e.g,cash:n.deposit,receipt:i};a.push(r,{t:"receipt",id:i,method:"نقد",ref:e.name,number:B("receipt").length+1,items:[r]})}t("مؤقت",n,a),a.length&&C(Sn,a[1].id)},"تثبيت حجز مؤقت","<p>العربون مسترد بالكامل عند الاعتذار، ويُنقل لمحفظة الطالب عند التأكيد.</p>"+Y(e.status==="مؤقت"?w("تأكيد وتسجيل",()=>G("تسجيل الطالب",e.name,()=>C(qe,f.student(e.name,e.g,{phone:e.phone},j(),e)))):w("انتظار",()=>{t("انتظار"),xe()}),w("اعتذار",()=>G("إلغاء الحجز","رد نقدي "+T(e.deposit),()=>{e.deposit&&f.require("refund",e.g),t("اعتذار",{},e.deposit?[{t:"entry",id:P(),g:e.g,booking:e.id,cash:-e.deposit,label:"رد عربون"}]:[])}),"","warn")))}function Ki(e,t){h(!B("pass","s",t).some(n=>n.origin===e.id),"تم المنح"),x("منح تعويض",[["until","صالح حتى","date",$(j(),14),!0],["max","الاستخدامات","int",1,!0],["paid","حسب التسعير العادي","check"]],n=>f.commit("attend",[{...n,t:"pass",id:P(),s:t,g:e.g,origin:e.id,uses:[]}],"حق تعويض"))}function Xi(e){return ge("pass",e).map(t=>N(_(t.g),"متبقي "+(t.max-t.uses.length)+" • "+t.until,()=>{f.require("attend",t.g);let n=M("lesson",t.origin),a=Ne().filter(i=>!i.closed&&i.date>=j()&&i.date<=t.until&&i.id!==n.id&&!t.uses.includes(i.id)&&(!n.topic||i.topic===n.topic)&&i.terms.subject===n.terms.subject&&Lt(i).length<i.terms.capacity&&!Lt(i).some(r=>r.id===e));x("حجز تعويض",[["booked","الحصة",[["","إلغاء الحجز"],...a.map(i=>[i.id,_(i.g)+" "+i.date+" "+i.time])]]],i=>f.commit("attend",[{...t,...i}],"حجز تعويض"))},"refresh-cw",t.booked?ue("محجوز"):"")).join("")||me("لا توجد حقوق تعويض")}function Qa(e,t=!1){let n=M("lesson",e),a=n.g,i=Lt(n),r=t?e:a,s=M("layout",r)||{t:"layout",id:r,g:a,cols:4,rows:Math.ceil(n.terms.capacity/4),map:{}},o=s.map,u=l=>{f.commit("attend",[{...s,...l}],"المقاعد"),xe()},c=(l,m)=>{let p={...o};if(m&&m!=="X")for(let g in p)p[g]===m&&(p[g]=p[l]||"");p[l]=m,u({map:p})};function d(l){x("مقعد "+(l+1),[["s","التخصيص",[["","شاغر"],["X","معطّل"],...X(i)],o[l]]],m=>c(l,m.s))}return setTimeout(()=>{document.querySelectorAll("[data-seat]").forEach(l=>{l.ondragstart=m=>m.dataTransfer.setData("text/plain",l.dataset.seat),l.ondragover=m=>m.preventDefault(),l.ondrop=m=>{m.preventDefault();let p=o[m.dataTransfer.getData("text/plain")];p&&p!=="X"&&c(+l.dataset.seat,p)}})}),"<h2>"+(t?"توزيع الامتحان":"خريطة الجلوس")+"</h2>"+Y(w("الأبعاد",()=>x("المقاعد",[["rows","الصفوف","int",s.rows],["cols","الأعمدة","int",s.cols],["aisle","ممر بعد العمود","int",s.aisle]],l=>{h(l.cols*l.rows>0&&l.rows*l.cols<=500,"حتى ٥٠٠ مقعد"),u(l)})),w("امتحان عشوائي",()=>{let l=st(i),m=Array.from({length:s.rows*s.cols},(b,S)=>S),p=m.filter(b=>o[b]!=="X");h(p.length>=l.length,"راجع عدد المقاعد المتاحة");let g=Object.fromEntries(m.filter(b=>o[b]==="X").map(b=>[b,"X"]));l.forEach((b,S)=>g[p[S]]=b.id),f.commit("attend",[{...s,id:e,map:g}],"توزيع امتحان"),ce(Qa,e,!0)}),w("طباعة",()=>C(()=>pt("كشف المقاعد",re(["المقعد","الطالب"],Array.from({length:s.rows*s.cols},(l,m)=>{var p;return[m+1,o[m]==="X"?"معطل":((p=i.find(g=>g.id===o[m]))==null?void 0:p.name)||"شاغر"]})))),"printer"))+'<div style="overflow:auto"><div class="seat" style="grid-template-columns:repeat('+s.cols+',minmax(74px,1fr))">'+Array.from({length:s.rows*s.cols},(l,m)=>{var g;let p=i.find(b=>b.id===o[m]);return'<section draggable="true" data-seat="'+m+'" style="padding:2px;margin:0;'+(m%s.cols+1===s.aisle?"margin-left:14px":"")+'">'+w(p?p.name:o[m]==="X"?"معطل":"شاغر",()=>p&&!t?jt(e,p.id,1):d(m),"",p&&Se((g=He(e,p.id))==null?void 0:g.state)?"primary full":"soft full")+w(String(m+1),()=>d(m),"pencil","link")+"</section>"}).join("")+"</div></div>"}function ei(e,t){x("ملاحظة",[["text","نص الملاحظة","area"],["file","تسجيل صوتي من ملف","file"]],async n=>{var a;h(n.text||n.file,"اكتب ملاحظة أو اختر ملفًا"),n.file&&h(n.file.type.startsWith("audio/"),"اختر ملفًا صوتيًا"),n.file=await Et(n.file),f.commit("attend",[{...n,t:"note",id:P(),s:e,l:t,g:(a=M("lesson",t))==null?void 0:a.g}],"ملاحظة")})}var Ln=()=>["g","المجموعة",[["","غير موزع"],...X(F())]];function Qi(e){x("فلاتر التقرير",[["from","من","date",e.from],["to","إلى","date",e.to],Ln(),["s","الطالب",[["","الكل"],...X(Ae())]],["branch","الفرع"],["subject","المادة"],["family","الأسرة"],["box","الخزنة"],["method","الدفع",["",...Ka]]],t=>C(Xa,t),"عرض")}function er(){f.require("finance");let e=B("installment").filter(t=>f.inScope(t)&&L("finance",t.g,t.s)&&!t.cancel).sort((t,n)=>t.date.localeCompare(n.date));return"<h2>جدول الأقساط</h2>"+he("تقسيط رسوم جديدة",()=>x("تقسيط رسوم جديدة",[["s","الطالب",X(Ae()),null,!0],Ln(),["label","البند","text","قسط",!0],["total","إجمالي الرسوم","cash","",!0],["count","عدد الأقساط","int",3,!0],["date","أول استحقاق","date",j(),!0],["interval","الفاصل بالأيام","int",30,!0]],t=>{let n=On(t.total,t.date,t.count,t.interval);x("اعتماد جدول "+se(t.s),[],()=>f.installments(t.s,t.g,t.total,t.date,t.count,t.interval,t.label),"اعتماد","<p>يُضاف كل قسط للرسوم في موعده عند فتح الحساب. لا تكرر رسومًا مسجلة بالفعل.</p>"+re(["تاريخ الاستحقاق","القيمة"],n.map(a=>[a.date,T(a.amount)])))},"معاينة"))+(e.map(t=>{let n=M("entry",t.id);return N(se(t.s)+" • "+t.label,t.date+" • "+T(t.amount),()=>n?C(je,[n],t.label):x("قسط لم يُحتسب بعد",[["date","التاريخ الجديد","date",t.date,!0],["cancel","إلغاء القسط","check"],["reason","السبب","text","",!0]],a=>f.commit("finance",[{...t,...a}],"تعديل قسط")),"calendar-clock",ue(n?"احتُسب":t.date<=j()?"راجع حد الدين":"مجدول"))}).join("")||me("لا توجد أقساط"))}function nn(e){f.require("finance");let t=e+"-01",n=ft(t),a=Tt({from:t,to:n}),i=Ce(a),r=new Map;for(let u of a){let c=u.g||"";r.has(c)||r.set(c,[]),r.get(c).push(u)}let s=[["صافي النقد",i.cash],["الرسوم",i.fee],["المصروفات والتكلفة والاتفاقات",i.expense+i.cost+i.due],["صافي الربح",i.profit]],o=Math.max(1,...s.map(u=>Math.abs(u[1])));return"<h2>ملخص الشهر</h2>"+Y(w("السابق",()=>ce(nn,$(t,-1).slice(0,7))),w(e,()=>x("اختيار الشهر",[["m","الشهر","month",e,!0]],u=>ce(nn,u.m))),w("التالي",()=>ce(nn,$(n,1).slice(0,7))))+"<section>"+s.map(([u,c])=>w(u+" • "+T(c),()=>C(je,a,u),"","link")+(Ve?"":gn(Math.abs(c)*100/o))).join("")+"</section>"+pe("الربح حسب المجموعة")+[...r].map(([u,c])=>N(u?_(u):"غير موزع",T(Ce(c).profit),()=>C(je,c,u?_(u):"غير موزع"),"receipt")).join("")}function tr(){x("رسوم على طالب",[["s","الطالب",X(Ae()),null,!0],Ln(),["label","البيان",["امتحان","مذكرة","حصة","قسط","رصيد سابق","أخرى"]],["fee","المبلغ","cash","",!0],["date","الاستحقاق","date",j(),!0]],e=>G("اعتماد الرسوم",se(e.s)+" • "+T(e.fee),()=>f.commit("finance",[{...e,t:"entry",id:P()}],"رسوم")))}function ti(e){x("مصروف",[["label","الفئة",["طباعة","انتقال","إيجار","رواتب","أخرى"]],["expense","المبلغ","cash","",!0],!e&&Ln(),["box","الخزنة","text","الرئيسية"],["ref","ملاحظة"],["file","مرفق اختياري","file"],["repeat","ذكّرني كل شهر","check"]],async t=>{e&&(t.l=e.id,t.g=e.g),t.file=await Et(t.file),G("اعتماد المصروف",t.label+" • "+T(t.expense),()=>f.commit("finance",[{...t,t:"entry",id:P(),cash:-t.expense}],"مصروف"))})}function nr(e){let t=!e.source&&!e.receipt&&!e.item&&!e.sub&&!e.booking&&!e.partner&&!e.internal&&!e.reverse&&!B("entry").some(n=>n.reverse===e.id||n.appliedTo===e.id);x(e.label,[],()=>{},"إغلاق","<p>"+k([e.date,e.ref,e.box,T(e.cash||e.fee||e.due)].join(" • "))+"</p>"+Y(e.file?w("حفظ المرفق",()=>fn(e.file)):"",t&&L("refund")?w("عكس القيد",()=>x("قيد تصحيح",[["reason","السبب","text","",!0]],n=>{let a={...e,id:P(),date:j(),label:"عكس • "+n.reason,reverse:e.id};for(let i of["expense","cash","fee","cost","wallet","paid"])a[i]=-(e[i]||0);f.commit("refund",[a],"عكس قيد",e.id+"-reverse")}),"rotate-ccw","warn"):""))}function ar(){let e=Tt(),t=[...new Set(["الرئيسية",...e.map(n=>n.box)])];return"<h2>الخزائن</h2>"+he("حركة خزنة",()=>x("تسجيل حركة",[["type","النوع",["افتتاحي","توريد داخلي","تسوية إضافة","تسوية خصم","إغلاق يومي"]],["box","الخزنة","text","الرئيسية",!0],["to","الخزنة المستلمة للتحويل"],["amount","المبلغ أو الجرد الفعلي","cash","",!0],["reason","البيان"]],n=>{let a={t:"entry",id:P(),box:n.box,internal:!0,label:n.type+" "+n.reason,cash:n.amount},i=[a];n.type==="توريد داخلي"&&(h(n.to&&n.to!==n.box,"اختر خزنة أخرى"),i.push({...a,id:P(),box:n.to}),a.cash*=-1),n.type==="تسوية خصم"&&(a.cash*=-1),n.type==="إغلاق يومي"&&(a.diff=n.amount-Z(e.filter(r=>r.box===n.box),"cash"),a.label+=" • فرق "+T(a.diff),a.cash=0),G("تأكيد الحركة",a.label+" • "+T(n.amount),()=>f.commit("finance",i,a.label))}))+t.map(n=>{let a=e.filter(i=>i.box===n);return N(n,T(Z(a,"cash")),()=>C(je,a,n),"wallet")}).join("")}function ir(){return"<h2>السنتر والمساعدون</h2>"+he("اتفاق جديد",()=>x("اتفاق",[["name","الاسم","text","",!0],["g","المجموعة",X(F()),null,!0],["base","الأساس",["التحصيل","الاستحقاق","الحضور","الحصة","الساعة","ثابت","تسجيل"]],["rate","نسبة مئوية لأول اختيارين أو مبلغ","text","",!0],["items","احتساب المذكرات","check"]],e=>{e.rate=["التحصيل","الاستحقاق"].includes(e.base)?Number(K(e.rate)):on(e.rate),h(e.rate>0,"راجع القيمة"),f.commit("finance",[{...e,t:"agreement",id:P()}],"اتفاق")},"حفظ","<small>النسب بعد الخصم والرد. الحضور يستبعد التجربة. الثابت مرة لكل فترة تعتمدها.</small>"))+B("agreement").filter(e=>L("finance",e.g)).map(e=>{let t=B("entry").filter(a=>a.partner===e.id),n=Ce(t);return"<section><h3>"+k(e.name+" • "+e.base)+"</h3><p>المستحق "+T(n.due)+" • مدفوع "+T(n.settled)+" • متبقي "+T(n.outstanding)+"</p>"+Y(w("احتساب فترة",()=>x("فترة الاتفاق",[["start","من","date",j().slice(0,8)+"01",!0],["end","حتى","date",j(),!0]],a=>{h(a.start<=a.end&&!t.some(r=>r.start&&r.start<=a.end&&r.end>=a.start),"فترة متداخلة أو غير صالحة");let i=ga(f,e,a.start,a.end);G("إثبات الاستحقاق",T(i),()=>f.commit("finance",[{...a,t:"entry",id:P(),partner:e.id,g:e.g,due:i,label:e.name}],"اتفاق"))})),w("سداد",()=>x("سداد",[["settled","المبلغ","cash",Le(Math.max(0,n.outstanding))]],a=>{h(a.settled>0&&a.settled<=n.outstanding,"راجع المتبقي"),f.commit("finance",[{...a,t:"entry",id:P(),partner:e.id,g:e.g,cash:-a.settled,label:"سداد "+e.name}],"سداد اتفاق")})))+"</section>"}).join("")}function rr(){let e=B("sub").filter(a=>a.end>=j()&&a.end<=$(j(),30)&&L("finance",a.g)),t=B("booking").filter(a=>a.status==="مؤقت"&&a.until>=j()&&L("finance",a.g)),n=[...e.filter(a=>!a.transferredTo&&!M("log","renew-"+a.id)&&!M("log","family-"+a.familyId)).map(a=>[se(a.s),a.end,a.familyId?a.share:Ze(a.plan,M("student",a.s),$(a.end,1))]),...t.map(a=>[a.name,a.until,M("group",a.g).price])];return"<h2>توقعات ٣٠ يومًا</h2><small>بفرض تجديد كل اشتراك وتأكيد الحجوزات المؤقتة بسعر المجموعة.</small>"+re(["الاسم","الموعد","التقدير"],n.map(([a,i,r])=>[a,i,T(r)]))+"<h3>"+T(n.reduce((a,i)=>a+i[2],0))+"</h3>"}function ni(e="الكل"){let t=["الكل","حجز","استلم ولم يدفع","مدفوع بانتظار التسليم","مكتمل","مجاني","مرتجع"];return"<h2>المذكرات والمخزون</h2>"+Y(w("صنف جديد",()=>x("إضافة صنف",[["name","المذكرة","text","",!0],["branch","الفرع","text",f.user.branch||"الرئيسي"],["edition","الإصدار والدفعة"],["initial","الكمية","int",0],["min","إعادة الطلب عند","int",3],["cost","تكلفة النسخة","cash"],["price","سعر البيع","cash"]],n=>f.commit("finance",[{...n,t:"product",id:P()}],"صنف")),"plus"),w("تسليم أو حجز",()=>ai(),"package"))+Nt().map(n=>{let a=Kt(f,n.id),i=B("order").filter(r=>r.product===n.id&&!r.returned&&r.delivered);return ye(n,n.name+" • "+n.branch,n.edition+" • هامش "+T(Z(i,"price")-i.length*n.cost)+" • تكلفة المجاني "+T(i.filter(r=>!r.price).length*n.cost),()=>x("حركة مخزون",[["label","المعاملة",["توريد","تالف","جرد فعلي","نقل"]],["qty","عدد النسخ","int",1,!0],["to","إلى",[["","اختر للنقل"],...X(Nt().filter(r=>r.id!==n.id).map(r=>({...r,name:r.name+" • "+r.branch})))]]],r=>{let s=r.label==="جرد فعلي"?r.qty-a:r.label==="توريد"?r.qty:-r.qty;h(s+a>=0,"المخزون لا يكفي");let o=[{...r,t:"movement",product:n.id,id:P(),qty:s}];r.label==="نقل"&&(h(r.to,"حدد الوجهة"),o.push({...o[0],product:r.to,qty:-s,id:P()})),f.commit("finance",o,r.label)}),"package",ue(a+" نسخة"+(a<=n.min?" • اطلب":"")))}).join("")+Bt(t,t.indexOf(e),n=>ce(ni,t[n]))+B("order").filter(n=>(e==="الكل"||n.status===e)&&Nt().some(a=>a.id===n.product)).map(n=>N(se(n.s),M("product",n.product).name+" • "+n.status,()=>{if(n.returned)return C(je,B("entry").filter(a=>a.item===n.id),"تسوية مرتجع");x("حركة النسخة",[["act","الإجراء",[...n.sold?[]:["تسليم آجل","تسليم ودفع","تسليم من المحفظة","مجاني","دفع"],...n.sold&&!n.delivered?["تسليم"]:[],...n.sold&&n.price&&!n.paid?["دفع","من المحفظة"]:[],...n.sold?["رد"]:[]]]],a=>G("تأكيد",a.act+" • "+se(n.s),()=>Fn(f,n,a.act)))},"book-open")).join("")}function Nt(){return B("product").filter(e=>!f.user.branch||e.branch===f.user.branch)}function ai(e,t){h(Nt().length,"سجّل صنفًا من المذكرات أولًا"),x("نسخة مذكرة",[["s","الطالب",X(Ae()),e,!0],["product","الصنف",X(Nt().map(n=>({...n,name:n.name+" • "+n.branch+" "+T(n.price)})))],["act","الإجراء",["حجز","تسليم آجل","تسليم ودفع","تسليم من المحفظة","دفع","مجاني"]]],n=>G("مراجعة النسخة",se(n.s)+" • "+n.act,()=>{var a;return Fn(f,{...n,id:P(),l:t,g:(a=M("lesson",t))==null?void 0:a.g},n.act)}))}var mn=["الاسم","الهاتف","الصف","الكود"];function ct(e,t,n="Excel"){f.require("export"),f.commit("export",[],"تصدير "+e),n==="Excel"?Pt(e+".xlsx","application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",La(t)):Pt(e+".csv","text/csv",Sa(t))}function sr(e=Ae()){x("تصدير الكشف",[["type","الصيغة",["Excel","CSV"]],["phone","تضمين الهاتف","check"]],t=>ct("الطلاب",[mn,...e.map(n=>[n.name,t.phone?n.phone:"",n.grade,n.code])],t.type))}function or(e){x("استيراد طلاب",[["g","المجموعة",X(F()),e,!0],["file","ملف CSV أو XLSX","file","",!0]],async t=>{h(t.file.size<=5e6,"الحد ٥ ميجا");let[n,...a]=ja(new Uint8Array(await t.file.arrayBuffer()));h(n&&a.length,"لم يتم العثور على صفوف");let i=n.map((r,s)=>[s,r]);x("مطابقة الأعمدة",["name","phone","grade","code"].map((r,s)=>[r,mn[s],s?[["","تجاهل"],...i]:i,s]),r=>{let{accepted:s,errors:o}=Da(a,r,Ae());x("مراجعة الاستيراد",[],()=>{h(s.length,"لا توجد صفوف جديدة");let u=t.g,c=j(),d=B("booking","g",u).filter(p=>p.status==="مؤقت"&&p.until>=c);h(M("group",u).capacity>=s.length+f.members(u).length+d.length,"عدّل السعة قبل الاستيراد");let l=q().serial||0,m=[];for(let p of s){let g=P();m.push({...p,t:"student",id:g,start:c,code:String(1e3+ ++l),token:P()},{t:"member",s:g,g:u,id:P(),start:c})}f.commit("roster",[...m,{...q(),serial:l}],"استيراد")},"إضافة "+s.length+" طالب","<p>المرفوض "+o.length+" • تشابه الاسم أو الهاتف لا يدمج الطلاب</p>"+re(["الاسم","الهاتف","تنبيه"],s.slice(0,80).map(u=>[u.name,u.phone,u.similar?"تشابه":""]))+(o.length?re(["صف","الاسم","الهاتف","المشكلة"],o.slice(0,50))+(L("export")?w("تقرير المرفوض",()=>ct("المرفوض",o,"CSV")):""):""))},"معاينة")},"التالي",L("export")?w("قالب Excel",()=>ct("قالب",[mn]),"download"):"")}async function Et(e,t=!1){if(!e)return null;let n=O?O.attachmentLimit():2e6;h(e.size<=n,n<2e6?"ذاكرة محدودة • الحد ١٨٠ كيلوبايت للمرفق":"الحد ٢ ميجا للملف"),t&&h(["image/png","image/jpeg","image/webp"].includes(e.type),"اختر PNG أو JPEG أو WebP");let a=et(new Uint8Array(await e.arrayBuffer()));return t?"data:"+e.type+";base64,"+a:{data:a,name:e.name,type:e.type}}function fn(e){Pt(e.name,e.type||"application/octet-stream",wt(e.data))}function Yn(e=!1){f.require("owner"),x("نسخة مشفّرة",[["pass","كلمة مرور • ٨ أحرف على الأقل","password","",!0],["repeat","التأكيد","password","",!0],["files","تضمين المرفقات والصور","check",!0]],async t=>{h(t.pass.length>=8&&t.pass===t.repeat,"راجع كلمة المرور والتأكيد");let n=f.rows();t.files||(n=n.filter(i=>i.t!=="pdf")),t.files||(n=JSON.parse(JSON.stringify(n,(i,r)=>["photo","file","logo","sign","image","audio"].includes(i)?void 0:r)));let a=await xa(n,t.pass);if(e===!0){h(O&&oe==="main"&&U()&&!ve,"اختر الدفتر الأساسي"),O.driveBackup(et(a)),f.commit("owner",[],"طلب حفظ نسخة مشفرة على Drive");return}Pt("LessonBook-"+j()+".lbk","application/octet-stream",a),f.commit("owner",[{...q(),backupAttempt:j()}],"إنشاء نسخة")},e===!0?"فتح Google Drive":"اختيار مكان الحفظ",(e===!0?"<p>اختر حسابك ومجلدك ثم اضغط حفظ في Drive. راجع اكتمال الرفع قبل حذف أي بيانات.</p>":"")+"<p>فقدان كلمة المرور يمنع استعادة النسخة. احتفظ بها منفصلة واختبر الملف بعد الحفظ.</p>")}function ii(){f.require("owner"),x("استعادة نسخة",[["file","اختر ملف lbk","file","",!0],["pass","كلمة مرور النسخة","password","",!0]],async e=>{let t;try{t=await Ma(new Uint8Array(await e.file.arrayBuffer()),e.pass)}catch{throw Error("تعذّر التحقق من الملف أو كلمة المرور. البيانات لم تتغير.")}ri(t)},"تحقق ومعاينة")}function ri(e){let t=new rt(e);h(t.cfg.name,"لا توجد نسخة محفوظة"),G("استبدال الدفتر",t.cfg.name+" • "+t.cfg.currency+" • صافي النقد "+(Ce(t.all("entry")).cash/10**gt(t.cfg.currency)).toFixed(gt(t.cfg.currency))+" • "+t.all("student").length+" طالب • "+t.all("lesson").length+" حصة • "+t.all("entry").length+" حركة. ستحل النسخة محل البيانات الحالية.",()=>{!O&&oe==="main"&&sn("safety",f.rows(),!0);let n=e.map(a=>a.t==="settings"?{...a,bio:!1,notify:!1,alerts:!1}:a);sn(oe,n,!0),dt(oe)},"تأكيد الاستعادة")}async function Gt(e,t){return h(/^\d{4,12}$/.test(K(e)),"اكتب من ٤ إلى ١٢ رقمًا"),et(await en(K(e),new TextEncoder().encode(t)))}var V=(e,t)=>ae()?t:e;function si(){return f.require("owner"),'<h2>الإعدادات</h2><div class="menuList">'+N(V("بيانات المدرّس","Teacher profile"),V("الاسم والتواصل والشعار والتوقيع والكارنيه","Name, contact, logo, signature and card"),()=>Ge("profile"),"user-round")+N(V("الأمان","Security"),V("تسجيل الدخول والرمز والبصمة وصلاحيات المستخدمين","Sign-in, PIN, biometrics and permissions"),()=>C(oi),"shield-check")+N(V("المظهر واللغة","Display and language"),V("اللون والخط وحجمه ولغة التطبيق","Colors, font, text size and language"),()=>Ge("display"),"sun")+N(V("النسخ والاستعادة","Backup and restore"),V("حفظ الدفتر واسترجاعه وتذكير النسخ","Save, restore and schedule reminders"),()=>C(li),"database")+(O&&oe==="main"?N(V("الإشعارات","Notifications"),V("الحصص والامتحانات والزيارات","Lessons, exams and visits"),()=>Ge("alerts"),"bell"):"")+N(V("تفضيلات الدفتر","Ledger preferences"),V("العملة والتوقيت والأقسام الظاهرة","Currency, time zone and visible tools"),()=>Ge("ledger"),"settings")+"</div>"+Y(w("سياسة الخصوصية",la,"shield-check","link"),w("عن المطوّر",ca,"user-round","link"))}function oi(){return f.require("owner"),"<h2>"+V("الأمان","Security")+"</h2>"+qr()+'<div class="menuList">'+N(V("الرمز والبصمة","PIN and biometrics"),V("تعيين رمز المالك ووقت القفل التلقائي","Owner PIN and automatic lock"),()=>Ge("security"),"lock")+N("المستخدمون",V("الدعوات والأدوار وصلاحيات الوصول","Invitations, roles and access"),()=>C(dr),"users")+N("سجل التدقيق",V("راجع من نفّذ كل عملية ووقت تنفيذها","Review who did what and when"),()=>C(Sr),"clipboard-list")+(q().pin?N("قفل وتبديل",V("اقفل الدفتر أو ادخل بحساب آخر","Lock or switch users"),jn,"lock"):"")+"</div>"}function li(){return f.require("owner"),"<h2>"+V("النسخ والاستعادة","Backup and restore")+'</h2><div class="menuList">'+N("نسخة احتياطية",V("حفظ ملف مشفّر بكلمة مرور","Save an encrypted file"),()=>Yn(),"download")+(O&&oe==="main"?N("نسخة على Google Drive",V("اختر الحساب والمجلد في Drive","Choose your Drive account and folder"),()=>Yn(!0),"upload"):"")+N("استعادة نسخة",V("اختيار ملف ومراجعة البيانات قبل الاستبدال","Review a file before restoring"),ii,"rotate-ccw")+N(V("تذكير النسخ","Backup reminders"),V("تحديد عدد الأيام بين التذكيرات","Choose the interval in days"),()=>Ge("backup"),"bell")+(oe==="main"?N("العودة لنسخة الأمان",V("مراجعة الدفتر السابق للاستعادة","Review the previous ledger"),()=>ri($n("safety")),"database"):"")+"</div>"}function Ge(e){var c;f.require("owner");let t=q(),n={profile:[V("بيانات المدرّس","Teacher profile"),"name specialty center contact location logo clearLogo sign color"],display:[V("المظهر واللغة","Display and language"),"language fontFace fontScale fontPreview theme"],security:[V("الرمز والبصمة","PIN and biometrics"),"pin bio timeout"],ledger:[V("تفضيلات الدفتر","Ledger preferences"),"currency tz stock visits bookings"],backup:[V("تذكير النسخ","Backup reminders"),"remind"],alerts:[V("الإشعارات","Notifications"),"alerts lead notify"]},[a,i]=n[e],r=[["language","لغة التطبيق • Language",[["ar","العربية"],["en","English"]],t.language||"ar"],["fontFace",ae()?"App font":"خط التطبيق",[["noto",ae()?"Noto (default)":"دفترينو • Noto"],["cairo","Cairo"],["phone",ae()?"Follow phone font":"اتباع خط الهاتف"]],t.fontFace||"noto"],["fontScale",ae()?"Text size":"حجم الخط",qn.map((d,l)=>[String(d),(ae()?["Small","Default","Medium","Large","Extra large"]:["صغير","افتراضي","متوسط","كبير","كبير جدًا"])[l]+" • "+d+"%"]),t.fontScale||"100"],["fontPreview",'<div class="fontPreview"><small>'+(ae()?"Preview":"معاينة الخط")+"</small><strong>"+(ae()?"Today’s attendance":"كشف حضور اليوم")+"</strong><div>"+(ae()?"Present 18 • Absent 2":"حاضر ١٨ • غائب ٢")+"</div></div>","html"],["theme","لون التطبيق",Object.entries(mt).map(([d,l])=>[d,l[0]]),t.theme||"daftarino"],["name","اسم المدرس","text",t.name,!0],["specialty","المادة والتخصص","text",t.specialty],["center","اسم السنتر","text",t.center],["contact","هاتف التواصل المطبوع","tel",t.contact],["location","العنوان المختصر","text",t.location],["logo","الشعار من ملف","file"],t.logo&&["clearLogo","حذف الشعار","check"],["color","لون الكارنيه","color",t.color||"#503CE4"],["currency","العملة",["EGP","SAR","AED","KWD","BHD","OMR","JOD","QAR","TND","MAD","IQD","LYD","USD"],t.currency],["tz","المنطقة الزمنية",["Africa/Cairo","Asia/Riyadh","Asia/Dubai","Asia/Kuwait","Asia/Amman","Asia/Baghdad","Africa/Tunis","Africa/Casablanca","UTC"],t.tz],["sign","التوقيع من ملف","file"],(O==null?void 0:O.supportsBio())&&["bio","السماح لأي بصمة مسجلة بالجهاز بفتح حساب المالك","check",t.bio],["pin","تعيين رمز المالك أو تغييره","password"],["timeout","القفل بعد دقائق من الخمول","int",t.timeout||5],["remind","تذكير النسخ بالأيام","int",t.remind||7],O&&oe==="main"&&["notify","تنبيه التحرك للزيارات • توقيت تقريبي حسب النظام","check",t.notify],O&&oe==="main"&&["alerts","تذكير الحصص والمراجعات والامتحانات","check",t.alerts],O&&oe==="main"&&["lead","قبل الموعد بالدقائق","int",(c=t.lead)!=null?c:60],...["stock","visits","bookings"].map((d,l)=>[d,["إظهار المخزون","إظهار الزيارات","إظهار الحجوزات"][l],"check",t[d]!==!1])];if(x(a,i.split(" ").map(d=>r.find(l=>l&&l[0]===d)),async d=>{if(e==="ledger")h(d.currency===t.currency||!B("entry").length&&!F().length,"لا تغيّر عملة دفتر له أسعار أو حركات");else if(e==="security"){h(d.timeout>=1,"حدّد دقيقة واحدة على الأقل للقفل"),h(!d.bio||d.pin||t.pin,"عيّن رمز المالك قبل تفعيل البصمة");let l=d.pin?P():t.salt;d.pin=d.pin?await Gt(d.pin,l):t.pin,d.salt=l}else if(e==="profile"){d.logo=d.logo?await An(d.logo):d.clearLogo?null:t.logo,delete d.clearLogo;for(let l of["specialty","center","contact","location"])h(d[l].length<=60,"اختصر بيانات الطباعة إلى ٦٠ حرفًا لكل سطر");d.sign=await Et(d.sign,!0)||t.sign}else e==="backup"&&h(d.remind>=1,"حدّد يومًا واحدًا على الأقل");f.commit("owner",[{...q(),...d}],"إعدادات • "+a),(e==="alerts"||e==="ledger")&&Un(!!(d.alerts||d.notify))},"حفظ",e==="profile"?'<section class="identity">'+(t.logo?'<img class="previewPic" src="'+k(t.logo)+'">':Be("user-round"))+"<strong>"+k(t.name)+"</strong>"+oa()+"</section><small>تظهر هذه البيانات على المطبوعات. اترك البيانات الخاصة فارغة.</small>":e==="display"?'<div class="swatches">'+Object.entries(mt).map(([d,l])=>'<button type="button" style="background:'+l[1]+'" aria-label="'+k(l[0])+'" data-a="'+At(()=>{z.querySelector("[name=theme]").value=d,z.querySelector(".fontPreview").style.borderColor=l[1]})+'"></button>').join("")+"</div>":e==="security"?"<small>اترك الرمز فارغًا للاحتفاظ بالرمز الحالي.</small>":""),e!=="display")return;let s=z.querySelector("[name=fontFace]"),o=z.querySelector("[name=fontScale]"),u=()=>Tn(z.querySelector(".fontPreview"),s.value,o.value);s.onchange=o.onchange=u,u()}function jn(){if(!q().pin)return Fe("عيّن رمز المالك من الإعدادات أولًا");St={},ve=!0,De=[],qt()}var Pa=0;function lr(){Dt.innerHTML='<div class="welcome">'+un(!0)+"<h2>دفتر مقفول</h2>"+he("تسجيل الدخول",cr,"lock")+"</div>"}var lt=null;function cr(){let e=q().bio&&(O==null?void 0:O.supportsBio());function t(){if(!(!ve||!e||!z.open)){lt=z.querySelector("form");try{O.bio()}catch{lt=null,Fe("تعذّر فتح البصمة، استخدم الرمز")}}}let n=q(),a=[{name:"المالك",id:"owner",role:"مالك",pin:n.pin,salt:n.salt},...B("user").filter(i=>!i.disabled&&!i.invite)];if(x("تسجيل الدخول",[["id","المستخدم",X(a)],["pin","الرمز","password","",!0]],async i=>{h(Date.now()>=Pa,"انتظر قليلًا");let r=a.find(s=>s.id===i.id);if(await Gt(i.pin,r.salt)!==r.pin)throw Pa=Date.now()+2500,Error("رمز غير صحيح");f.user=r,ve=!1,Ut=Date.now(),Ve=!1,ut()},"فتح",Y(e?w("بصمة المالك",t,"lock"):"",w("استخدام دعوة",ur))),e){let i=z.querySelector("[name=id]"),r=z.querySelector(".wrap button");i.onchange=()=>{lt=null,r.style.display=i.value==="owner"?"":"none"},t()}}function dr(){return f.require("owner"),he("دعوة مستخدم",()=>{h(q().pin,"عيّن رمز المالك أولًا"),x("دعوة محلية",[["name","الاسم","text","",!0],["role","الدور",Object.keys(Nn).slice(1)],["branch","الفرع • إلزامي لمدير الفرع"],["g","نطاق المجموعة",[["","كل المجموعات"],...X(F())]],["ids","أكواد الأبناء مفصولة بمسافات"],["collect","السماح للمساعد بالتحصيل","check"],["box","الخزنة"]],async e=>{let t=["طالب","ولي أمر"].includes(e.role),n=t?Ae().filter(r=>K(e.ids).split(/[ ,،]+/).includes(r.code)).map(r=>r.id):null;h(!t||n.length&&(e.role!=="طالب"||n.length===1),"راجع الأكواد"),h(e.role!=="مدير فرع"||e.branch,"حدد الفرع"),h(e.role!=="مدرس"||e.g,"حدد مجموعة المدرس");let a=String(1e5+crypto.getRandomValues(new Uint32Array(1))[0]%9e5),i=P();f.commit("owner",[{...e,t:"user",id:P(),children:n,groups:e.g?[e.g]:[],collect:e.role==="مساعد"&&e.collect,salt:i,invite:await Gt(a,i),expires:Date.now()+36e5}],"دعوة"),G("رمز الدعوة • ساعة واحدة",a+" • استخدمه على هذا الجهاز من شاشة القفل",()=>{})})},"user-plus")+B("user").map(e=>ye(e,e.name,e.role+" • "+(e.disabled?"موقوف":e.invite?"دعوة":"نشط"),()=>G("تغيير الوصول",e.disabled?"إعادة تفعيل":"إيقاف وإلغاء الدعوة",()=>f.commit("owner",[{...e,disabled:!e.disabled,expires:0}],"وصول")),"shield-check")).join("")}function ur(){x("تفعيل دعوة",[["code","رمز الدعوة","password","",!0],["pin","رمزك الجديد","password","",!0]],async e=>{for(let t of B("user").filter(n=>n.invite&&!n.disabled&&n.expires>Date.now()))if(await Gt(e.code,t.salt)===t.invite){let n={...t,invite:null,pin:await Gt(e.pin,t.salt)};f.commit("read",[n],"تفعيل محلي"),Fe("تم التفعيل • سجّل الدخول");return}throw Error("دعوة غير صالحة")})}for(let e of["pointerdown","keydown","input"])document.addEventListener(e,()=>Ut=Date.now());setInterval(()=>{!ve&&q().pin&&Date.now()-Ut>(q().timeout||5)*6e4&&jn()},1e4);window.pauseApp=()=>tn=Date.now();window.resumeApp=()=>{tn&&q().pin&&Date.now()-tn>(q().timeout||5)*6e4&&jn(),tn=null};var Hn=["A","B","C","D"];function ci(){return f.require("grade"),"<h2>بنك الأسئلة</h2>"+he("سؤال جديد",()=>Ia())+B("question").filter(e=>!e.g||L("grade",e.g)).map(e=>ye(e,e.name,e.lesson+" • "+e.level+" • "+e.points,()=>Ia(e),"book-open")).join("")}function Ia(e={}){var t;x("السؤال",[["name","نص السؤال والمعادلة","area",e.name,!0],["type","النوع",["اختيار","صح أو خطأ","أكمل","مقالي"],e.type],["subject","المادة","text",e.subject],["grade","الصف","text",e.grade],["chapter","الباب","text",e.chapter],["lesson","الدرس","text",e.lesson],["level","الصعوبة",["سهل","متوسط","صعب"],e.level],["points","الدرجة","int",e.points||1,!0],["choices","البدائل • كل بديل في سطر","area",(t=e.options)==null?void 0:t.join(`
`)],["key","رقم الاختيار الصحيح أو الإجابة","text",e.key,!0],["explain","التفسير","area",e.explain],["mix","السماح بخلط الاختيارات","check",e.mix],["image","صورة من ملف","file"]],async n=>{n.options=n.type==="اختيار"?n.choices.split(`
`).filter(Boolean):n.type==="صح أو خطأ"?["صح","خطأ"]:[],n.key=K(n.key),h(n.points>0&&(n.type!=="اختيار"||n.options.length>=2)&&(!n.options.length||n.options[+n.key-1]),"راجع الاختيارات والمفتاح والدرجة"),n.image=await Et(n.image,!0)||e.image,f.commit("grade",[{...n,t:"question",id:e.id||P()}],"سؤال")})}function di(e){return f.require("grade",e),"<h2>الامتحانات</h2>"+Y(w("بنك الأسئلة",()=>C(ci),"book-open"),w("امتحان جديد",()=>pr(e),"plus","primary"))+B("exam").filter(t=>(!e||t.g===e)&&L("grade",t.g)).map(t=>ye(t,t.name,_(t.g)+" • "+t.date,()=>C(Dn,t.id),"file-text",ue(t.published?"معتمد":"خاص"))).join("")}function pr(e){let t=B("question");x("إعداد الامتحان",[["g","المجموعة",X(F()),e,!0],["name","الاسم","text","",!0],["date","التاريخ","date",j(),!0],["time","الساعة","time","16:00",!0],["duration","الدقائق","int",60,!0],["instructions","التعليمات","area"],["max","الدرجة الكلية عند الإدخال اليدوي","int",20],["count","عدد أسئلة عشوائية • صفر للاختيار اليدوي","int",0],["lesson","قيد الدرس"],["subject","قيد المادة"],["grade","قيد الصف"],["level","قيد الصعوبة",["","سهل","متوسط","صعب"]],...t.map((n,a)=>["q"+a,n.name,"check"])],n=>{let a=n.count?st(t.filter(r=>["lesson","subject","level","grade"].every(s=>!n[s]||r[s]===n[s]))).slice(0,n.count):t.filter((r,s)=>n["q"+s]);h(a.length>=n.count,"المتاح "+a.length+" أسئلة فقط"),h(n.duration&&(a.length||n.max),"راجع المدة والدرجة");let i={...n,t:"exam",id:P(),models:wa(a),max:a.length?Z(a,"points"):n.max};G("تثبيت الامتحان",n.name+" • "+a.length+" سؤال • "+i.max+" درجة",()=>{f.commit("grade",[i],"امتحان"),C(Dn,i.id)})})}function Dn(e,t="A"){var c;let n=M("exam",e);f.require("grade",n.g);let a=n.models[t],i=we(n.g,n.date),r=B("result").filter(d=>d.exam===e),s=ba(r),o={};for(let d of s)(c=d.scores)==null||c.forEach((l,m)=>{let p=n.models[d.code][m];l<p.points&&(o[p.name]=(o[p.name]||0)+1)});let u=[0,0,0,0];return s.forEach(d=>u[Math.min(3,Math.floor(d.total*4/n.max))]++),"<h2>"+k(n.name)+"</h2>"+ue(n.published?"معتمد":"نتائج خاصة")+Bt(Hn,Hn.indexOf(t),d=>ce(Dn,e,Hn[d]))+Y(a.length?w("الأسئلة",()=>C(Oa,n,t,!1),"printer")+w("المفتاح",()=>C(Oa,n,t,!0),"check")+w("ورقة تظليل",()=>C(()=>pt("تظليل "+t,'<img style="width:100%;max-height:230mm;object-fit:contain" src="'+Rn(n,t).toDataURL()+'">')),"scan-line")+(n.published?"":w("تصحيح OMR",()=>fr(n,t),"scan-line")):"",w("المؤقت",()=>hr(n),"timer"),n.published?"":w("إدخال جماعي",()=>mr(n,i,t),"layout-grid"),s.length&&!n.published?w("اعتماد",()=>G("نشر النتائج محليًا","تظهر الدرجات المرصودة للحسابات المرتبطة، ويُقفل التعديل.",()=>f.commit("grade",[{...n,published:!0}],"اعتماد النتائج")),"check","primary"):"")+(s.length?"<section>نسبة النجاح "+Math.round(s.filter(d=>d.total>=n.max/2).length/s.length*100)+"٪ من "+s.length+re(["أقل من ٢٥٪","٢٥–٤٩","٥٠–٧٤","٧٥ فأكثر"],[u])+re(["السؤال","أخطاء"],Object.entries(o).sort((d,l)=>l[1]-d[1]))+"</section>":"")+i.map(d=>{var m;let l=M("result",e+d.id);return N(d.name,l?l.status==="مرصود"?l.total+" / "+l.max+" • ترتيب "+((m=s.find(p=>p.s===d.id))==null?void 0:m.rank):l.status:"غير مرصود",()=>n.published?C(qe,d.id,3):pi(n,d,t),"graduation-cap")}).join("")}function Oa(e,t,n){return f.require("grade",e.g),pt(e.name+" • "+t+(n?" • نموذج الإجابة":""),"<p>الاسم ..................................   الكود ..................</p><p>"+k(e.instructions)+" • "+e.duration+" دقيقة • "+e.max+" درجة</p>"+e.models[t].map((a,i)=>'<section class="question"><b>'+k(i+1+". "+a.name+" ("+a.points+")")+"</b>"+(a.image?'<div><img src="'+k(a.image)+'"></div>':"")+"<p>"+k(n?a.key+" • "+a.explain:a.options.length?a.options.map((r,s)=>s+1+" ـ "+r).join("     "):"........................................................................")+"</p></section>").join(""))}function hr(e){let t=Date.now()+e.duration*6e4;z.innerHTML='<div style="display:grid;place-items:center;height:85vh"><h2>'+k(e.name)+'</h2><h1 id="count" style="font-size:4rem"></h1>'+w("خروج",()=>z.close())+"</div>",z.showModal();let n=()=>{let i=Math.max(0,Math.ceil((t-Date.now())/1e3));te("#count").textContent=Math.floor(i/60)+":"+String(i%60).padStart(2,"0")};n();let a=setInterval(n,500);z.onclose=()=>{clearInterval(a),z.onclose=null,z.style=""},z.style="max-height:100%;height:100%;border-radius:0"}function ui(e,t,n,a){return h(!M("exam",e.id).published,"تم الاعتماد"),{t:"result",id:e.id+t.id,s:t.id,g:e.g,exam:e.id,code:n,date:e.date,max:e.max,status:"مرصود",...a}}function mr(e,t,n){x("الدرجات من "+e.max,t.map((a,i)=>{var r,s;return["s"+i,a.name+" • "+a.code,"text",(s=(r=M("result",e.id+a.id))==null?void 0:r.total)!=null?s:""]}),a=>{let i=[];t.forEach((r,s)=>{var c;let o=K(a["s"+s]);if(!o)return;let u=+o;h(Number.isFinite(u)&&u>=0&&u<=e.max,"راجع "+r.name),((c=M("result",e.id+r.id))==null?void 0:c.total)!==u&&i.push(ui(e,r,n,{total:u}))}),i.length&&f.commit("grade",i,"درجات")},"حفظ","<small>اترك الخانة فارغة لتظل النتيجة كما هي</small>")}function pi(e,t,n,a){let i=e.models[n];x(t.name+" • "+n,[!a&&["status","الحالة",["مرصود","غائب","معفى"]],...i.flatMap((r,s)=>{var o;return[a&&["",'<img src="'+a[s].crop+'"><b class="error">'+k(a[s].reason)+"</b>","html"],["q"+s,s+1+" • "+r.name+(r.options.length?"":" من "+r.points),r.options.length?[["","راجع"],["0","بلا إجابة"],...r.options.map((u,c)=>[c+1,u])]:"text",(o=a==null?void 0:a[s].answer)!=null?o:"",!!a]]}),!i.length&&["total","الدرجة من "+e.max,"text"]],r=>{var o;let s={status:r.status||"مرصود"};s.status==="مرصود"&&(i.length?Object.assign(s,ya(i,i.map((u,c)=>K(r["q"+c])))):(h(r.total!==""&&+K(r.total)>=0&&+K(r.total)<=e.max,"راجع الدرجة"),s.total=+K(r.total))),G("تأكيد الدرجة",t.name+" • "+n+" • "+((o=s.total)!=null?o:s.status)+" / "+e.max,()=>f.commit("grade",[ui(e,t,n,s)],"درجة"))},"مراجعة")}function fr(e,t){Rn(e,t);let n=async i=>{let r=await createImageBitmap(i.file),s=document.createElement("canvas"),o=Math.min(1,1800/r.height);s.width=r.width*o,s.height=r.height*o,s.getContext("2d").drawImage(r,0,0,s.width,s.height),r.close();let u=Ca(s,e,t);s.width=0,pi(e,M("student",i.s),t,u)},a=O!=null&&O.hasCamera()?w("تصوير ورقة الإجابات",()=>{let i=z.querySelector("form"),r=i.elements.namedItem("s").value;h(r,"اختر طالبًا أولًا"),window.omrCapture=s=>{window.omrCapture=void 0,z.open&&i.isConnected&&!ve&&n({s:r,file:new Blob([wt(s)],{type:"image/jpeg"})}).catch(dn)},O.omr()},"scan-line"):"";x("تصحيح ورقة "+t,[["s","اختر الطالب يدويًا",X(we(e.g,e.date)),null,!0],["file","صورة كاملة للورقة","file","",!0],["",a,"html"]],n,"قراءة محلية","<small>تجريبي لقالب التطبيق فقط. راجع كل إجابة قبل اعتمادها. لا تُحفظ الصورة في الدفتر.</small>")}function hi(e){var o,u;let t=B("unit","g",e),n=t.filter(c=>c.completed),a=Z(t,"weight"),i=a?Math.round(Z(n,"weight")*100/a):0,r=Ne().filter(c=>c.g===e&&c.date>=j()&&!c.closed),s=a-Z(n,"weight");return"<h2>المنهج • "+k(_(e))+"</h2><section>"+i+"٪ • آخر درس "+k(((o=n.sort((c,d)=>c.at.localeCompare(d.at)).slice(-1)[0])==null?void 0:o.name)||"—")+gn(i)+"المتاح "+r.length+" • المتبقي "+s+" • "+(s?((u=r[s-1])==null?void 0:u.date)||"المواعيد لا تكفي للخطة":"اكتملت الخطة")+"</section>"+he("درس جديد",()=>x("المنهج",[["term","الفترة","text","الترم الأول"],["chapter","الوحدة والباب"],["name","الدرس","text","",!0],["weight","الحصص المخططة","int",1,!0]],c=>{h(!t.some(d=>d.term===c.term&&d.chapter===c.chapter&&J(d.name)===J(c.name)),"الدرس مسجل"),f.commit("teach",[{...c,t:"unit",id:P(),g:e}],"منهج")}))+t.map(c=>ye(c,c.name,c.term+" • "+c.chapter,()=>G("تحديث التقدم",c.completed?"إعادة الدرس للخطة":"إتمام الدرس",()=>f.commit("teach",[{...c,completed:!c.completed}],"تقدم")),"book-open",ue(c.completed?"اكتمل":"مخطط"))).join("")}var an=["لم يحِن موعده","مسلّم","متأخر","غير مسلّم","معفى"];function ia(e,t){let n=we(e),a=M("lesson",t);return"<h2>الواجبات</h2>"+(a?w("تسجيل الدرس",()=>x("موضوع الحصة",[["topic","الدرس","text",a.topic]],i=>f.commit("teach",[{...a,...i}],"درس")),"book-open","soft full"):"")+he("واجب جديد",()=>x("تكليف",[["name","الوصف والصفحات","area","",!0],["due","آخر موعد","date",$(j(),3),!0],["max","الدرجة","int",10],["file","مرفق","file"],...n.map((i,r)=>["s"+r,i.name,"check",!0])],async i=>{let r=n.filter((s,o)=>i["s"+o]).map(s=>s.id);h(r.length,"اختر الطلاب"),f.commit("teach",[{t:"hw",g:e,l:t,id:P(),targets:r,name:i.name,due:i.due,max:i.max,file:await Et(i.file)}],"واجب")}))+B("hw","g",e).map(i=>ye(i,i.name,i.due,()=>C(gr,i.id),"notebook-pen")).join("")}function mi(e,t){let n=M("task",e.id+t)||{t:"task",id:e.id+t,g:e.g,s:t,hw:e.id,status:0};return!n.status&&e.due<j()?{...n,status:3}:n}function gr(e){let t=M("hw",e),n=t.targets.map(a=>mi(t,a));return"<h2>"+k(t.name)+"</h2>"+he("تحديث الجميع",()=>x("إدخال جماعي",[["status","حالة غير المرصود",an.map((a,i)=>[i,a]),1]],a=>f.commit("teach",n.filter(i=>!M("task",i.id)).map(i=>({...i,status:+a.status})),"واجبات")))+n.map(a=>{var i;return N(se(a.s),an[a.status]+" • "+((i=a.score)!=null?i:"—"),()=>x("تسليم",[["status","الحالة",an.map((r,s)=>[s,r]),a.status],["score","الدرجة من "+t.max,"text",a.score],["note","ملاحظة","area",a.note]],r=>{r.score=r.score===""?null:+K(r.score),h(r.score==null||r.score>=0&&r.score<=t.max,"راجع الدرجة"),f.commit("teach",[{...a,...r,status:+r.status}],"تسليم")}),"list-checks")}).join("")}var gn=e=>'<div class="meter"><i style="width:'+Math.max(0,Math.min(100,e))+'%"></i></div>';function nt(e,t="",n="9999-12-31"){let a=g=>g.date>=t&&g.date<=n,i=ge("attendance",e).filter(g=>g.state&&a(g)&&!M("lesson",g.l).cancel).sort((g,b)=>g.date.localeCompare(b.date)),r=ge("result",e).filter(g=>{var b;return((b=M("exam",g.exam))==null?void 0:b.published)&&a(g)}).sort((g,b)=>g.date.localeCompare(b.date)),s=r.filter(g=>g.status==="مرصود"),o=B("hw").filter(g=>g.targets.includes(e)&&L("read",g.g,e)&&g.due>=t&&g.due<=n).map(g=>({...mi(g,e),h:g})),u=i.filter(g=>Se(g.state)).length,c=i.filter(g=>g.state===2).length,d=ge("participation",e).filter(a).length,l=s.map(g=>Math.round(g.total/g.max*100)),m=l.length>=2?l.slice(-1)[0]-l.slice(-2)[0]:null,p=new Map;return s.forEach(g=>{var b;return(b=g.scores)==null?void 0:b.forEach((S,E)=>{let y=M("exam",g.exam).models[g.code][E],A=y.lesson||"غير مصنف",D=p.get(A)||[0,0,0];D[0]+=S,D[1]+=y.points,D[2]++,p.set(A,D)})}),{a:i,exams:r,scores:s,hw:o,present:u,late:c,part:d,ratios:l,delta:m,lessons:p}}function fi(e,t,n,a){let i=nt(e,n,a);return t==="الواجبات"?i.hw.map(r=>{var s;return"<section><b>"+k(r.h.name)+"</b><p>"+k(r.h.due+" • "+an[r.status]+" • "+((s=r.score)!=null?s:"—"))+"</p>"+k(r.note)+(r.h.file?w("المرفق",()=>fn(r.h.file),"download"):"")+"</section>"}).join("")||me("لا واجبات"):t==="الامتحانات"?re(["الامتحان","النتيجة"],i.exams.map(r=>[M("exam",r.exam).name,r.status==="مرصود"?r.total+" / "+r.max:r.status])):"<section><h3>الحضور "+i.present+" من "+i.a.length+"</h3>"+gn(100*i.present/(i.a.length||1))+"التأخير "+i.late+" • المشاركة "+i.part+" • واجبات مسلّمة "+i.hw.filter(r=>[1,2].includes(r.status)).length+" من "+i.hw.filter(r=>![0,4].includes(r.status)).length+"</section><section><h3>الامتحانات</h3>"+i.scores.map((r,s)=>"<small>"+k(M("exam",r.exam).name+" • "+r.date+" • "+r.total+"/"+r.max)+"</small>"+gn(i.ratios[s])).join("")+"التغير عن السابق • "+(i.delta==null?"—":i.delta+" نقطة مئوية")+"</section>"+re(["الدرس","المكتسب","الأسئلة","المتابعة"],[...i.lessons].map(([r,[s,o,u]])=>[r,s+"/"+o,u,s/o>=.75?"نقطة قوة":"مراجعة"]))}function ra(e){var i;let t=e?we(e):Ae(),n=q().rules||{absent:3,late:3,hw:2,debt:1e4,days:21},a=[];for(let r of t){let s=nt(r.id),o=[];s.a.length>=n.absent&&s.a.slice(-n.absent).every(d=>d.state===3)&&o.push("غياب متتالٍ "+n.absent),s.late>=n.late&&o.push("تأخير "+s.late),s.hw.filter(d=>d.status===3).length>=n.hw&&o.push("واجبات غير مسلّمة"),s.ratios.length>=3&&s.ratios.slice(-1)[0]<s.ratios.slice(-2)[0]&&s.ratios.slice(-2)[0]<s.ratios.slice(-3)[0]&&o.push("انخفاض آخر ٣ نتائج"),s.a.length&&s.a.slice(-1)[0].date<$(j(),-n.days)&&o.push("انقطاع منذ "+s.a.slice(-1)[0].date),L("finance")&&!Ve&&f.balance(r.id).debt>=n.debt&&o.push("مراجعة السداد");let u=r.id+o.join()+(((i=s.a.slice(-1)[0])==null?void 0:i.id)||""),c=M("follow",u);o.length&&(!c||c.until<=j())&&a.push(N(r.name,o.join(" • "),()=>x("خطة المتابعة",[["until","تأجيل حتى • فارغ للإغلاق","date"],["plan","الإجراء","area","مراجعة السجل والتواصل الفردي"]],d=>f.commit("read",[{...d,id:u,s:r.id,t:"follow",until:d.until||"9999-12-31"}],"متابعة"),"تحديث",w("عرض الأدلة",()=>C(qe,r.id,4))),"bell"))}return"<h2>مهام المتابعة</h2>"+(U()?w("ضبط القواعد",()=>x("حدود المتابعة",Object.entries(n).map(([r,s],o)=>[r,["غياب متتالٍ","تأخير","واجبات","دين","انقطاع بالأيام"][o],r==="debt"?"cash":"int",r==="debt"?Le(s):s,!0]),r=>{h(Object.values(r).every(s=>s>0),"القيم موجبة"),f.commit("owner",[{...q(),rules:r}],"قواعد")}),"settings","soft full"):"")+(a.join("")||me("لا توجد مهام حالية"))}function sa(e){let t=q().weights||{attendance:1,hw:2,top:5,improved:3},n=we(e).map(a=>{var r;let i=s=>{let o=nt(a.id,s);return Mi(a.id,s)+o.present*t.attendance+o.hw.filter(u=>u.status===1).length*t.hw+o.ratios.filter(u=>u>=90).length*t.top+o.ratios.filter((u,c)=>c&&u>o.ratios[c-1]).length*t.improved};return{...a,points:i("")-Z(B("reward","s",a.id),"spent"),week:i($(j(),-6)),delta:(r=nt(a.id).delta)!=null?r:0}});return"<h2>المكافآت الخاصة</h2>"+Y(w("تحديد المجموعة",()=>Ot(sa)),U()?w("النقاط",()=>x("النقاط",Object.entries(t).map(([a,i],r)=>[a,["حضور","واجب","تفوق","تحسن"][r],"int",i]),a=>f.commit("owner",[{...q(),weights:a}],"نقاط"))):"",w("شهادات",()=>gi(n),"printer"))+n.sort((a,i)=>i.points-a.points).map(a=>N(a.name,a.points+" نقطة",()=>x("استبدال",[["spent","النقاط","int",1,!0],["name","المكافأة","text","",!0]],i=>{h(i.spent<=a.points,"الرصيد غير كافٍ"),f.commit("teach",[{...i,s:a.id,t:"reward",id:P(),g:e}],"مكافأة")},"استبدال",re(["المكافأة","النقاط"],B("reward","s",a.id).map(i=>[i.name,i.spent]))),"trophy",a.week>0&&a.week===Math.max(...n.map(i=>i.week))?ue("طالب الأسبوع"):a.delta>0&&a.delta===Math.max(...n.map(i=>i.delta))?ue("الأكثر تحسنًا"):"")).join("")}function gi(e){x("الشهادات",[["title","العنوان","text","شهادة تقدير"],["body","النص","area","تقديرًا لاجتهادك ومثابرتك"],...e.map((t,n)=>["s"+n,t.name,"check",!0])],t=>C(()=>pt(t.title,e.filter((n,a)=>t["s"+a]).map(n=>'<section style="text-align:center;border:5px double #b98d32;padding:40px;break-inside:avoid"><h2>'+k(t.title)+"</h2><h1>"+k(n.name)+"</h1><p>"+k(t.body)+"</p><br>"+k(q().name)+"</section>").join(""))))}function Ot(e){x("اختر مجموعة",[["g","المجموعة",X(F()),null,!0]],t=>C(e,t.g),"عرض")}function wi(e){f.require("report",null,e),x("تقرير فردي",[["from","من","date",j().slice(0,8)+"01",!0],["to","حتى","date",j(),!0],["note","ملحوظة للأسرة","area"],["plan","خطة المتابعة","area"],L("finance")&&["finance","تضمين الرصيد المالي","check"]],t=>{h(t.from<=t.to,"راجع الفترة"),C(wr,e,t)},"معاينة")}function wr(e,t){return f.require("report",null,e),ge("member",e),pt("تقرير الطالب • "+se(e),"<p>"+k(t.from+" – "+t.to)+"</p>"+fi(e,"الأداء",t.from,t.to)+"<h3>خطة المتابعة</h3><p>"+k(t.plan||"مراجعة الدروس المحددة وإعادة حل التدريبات.")+"</p><p>"+k(t.note)+"</p>"+(t.finance&&L("finance")?"<p>الرصيد المستحق الآن • "+T(f.balance(e).debt)+"</p>":"")+(q().sign?'<img class="photo" src="'+k(q().sign)+'">':""))}function yr(e){f.require("report",e),f.require("export",e),x("تقارير منفصلة داخل ZIP",[["from","من","date",j().slice(0,8)+"01",!0],["to","إلى","date",j(),!0],["plan","الخطة العامة","area"]],t=>{h(t.from<=t.to,"راجع الفترة");let n=we(e).map(a=>{let i=nt(a.id,t.from,t.to),r=[{text:t.from+" – "+t.to},{text:"الحضور "+i.present+" من "+i.a.length+" • متأخر "+i.late+" • مشاركة "+i.part,percent:Math.round(100*i.present/(i.a.length||1))},{text:"واجبات مسلّمة "+i.hw.filter(s=>[1,2].includes(s.status)).length+" من "+i.hw.filter(s=>![0,4].includes(s.status)).length},...i.scores.map((s,o)=>({text:M("exam",s.exam).name+" • "+s.total+" / "+s.max,percent:i.ratios[o]})),...[...i.lessons].map(([s,[o,u,c]])=>({text:s+" • "+o+" / "+u+" • عدد الأسئلة "+c+" • "+(o/u>=.75?"نقطة قوة":"مراجعة")})),{text:t.plan}];return{title:"تقرير الطالب • "+a.name,code:a.code,lines:r}});h(n.length,"لا يوجد طلاب"),f.commit("export",[],"تجهيز تقارير منفصلة"),O.reports(JSON.stringify({students:n,teacher:q().name,logo:q().logo}))},"حفظ الملفات","<p>الأرشيف للمدرّس فقط. أرسل لكل أسرة ملف ابنها منفردًا. لا يتضمن التقرير الجماعي معلومات مالية أو ملاحظات داخلية.</p>")}function yi(e){f.require("report",e);let t=we(e);return"<h2>تقارير "+k(_(e))+"</h2>"+Y(O&&L("export")?w("تقارير PDF منفصلة",()=>yr(e),"download"):"",w("رسائل للأسر",()=>kr(e),"message-circle"),w("كارنيهات المجموعة",()=>bi(t),"id-card"),w("شهادات",()=>gi(t),"trophy"),w("مكافآت",()=>C(sa,e),"star"))+"<small>اختر الطالب لمعاينة تقريره منفردًا قبل الطباعة.</small>"+t.map(n=>N(n.name,n.code,()=>wi(n.id),"file-text")).join("")}function br(e){let t=document.createElement("canvas");return JsBarcode(t,e.token.split("-").join("").slice(0,20),{format:"CODE128",height:55,width:3,displayValue:!1,margin:25}),'<img style="width:100%;height:12mm;border-radius:0" src="'+t.toDataURL()+'">'}function bi(e){h(e.length,"لا يوجد طلاب"),x("تصميم الكارنيه",[["token","إظهار رمز عشوائي قابل للتبديل","check"],["subtitle","سطر إضافي"],e.length===1&&["photo","صورة اختيارية من ملف","file"]],async t=>{if(t.photo){let n={...e[0],photo:await An(t.photo)};f.commit("roster",[n],"صورة كارنيه"),e=[n]}C(()=>pt("كارنيهات الطلاب",'<div class="cards">'+e.map(n=>'<div class="card" style="--cardcolor:'+(/^#[0-9a-f]{6}$/i.test(q().color)?q().color:"#503CE4")+'"><div class="row cardBrand" style="color:var(--cardcolor)">'+(q().logo?'<img style="height:35px" src="'+k(q().logo)+'">':Be("book-open"))+"<div><b>"+k(q().name)+"</b>"+oa()+'</div></div><div class="row studentLine">'+(n.photo?'<img class="photo" src="'+k(n.photo)+'">':"")+"<div><h2>"+k(n.name)+"</h2><b>كود "+n.code+"</b><small>"+k(ge("member",n.id).filter(a=>$e(a,j())).map(a=>_(a.g)).join(" • "))+"</small></div></div>"+k(t.subtitle)+(t.token?br(n):"")+"</div>").join("")+"</div>"))},"معاينة",e.length===1&&L("roster")?w("إلغاء الرمز وإصدار بديل",()=>G("استبدال الرمز","لن يعمل الرمز القديم",()=>f.commit("roster",[{...e[0],token:P()}],"استبدال رمز"))):"")}var wn={حضور:"تم تسجيل حضور {الطالب} اليوم.",غياب:"لم يحضر {الطالب} حصة اليوم. برجاء الاطمئنان عليه.",تأخير:"وصل {الطالب} متأخرًا.",واجب:"برجاء مراجعة واجب {الطالب}.",نتيجة:"النتيجة المعتمدة الأخيرة للطالب {الطالب} هي {الدرجة}.",اشتراك:"نرجو مراجعة تجديد اشتراك {الطالب}.",دفعة:"تم تسجيل دفعة لحساب {الطالب}.",موعد:"تغيّر موعد حصة {الطالب}.",إجازة:"إجازة لمجموعة {الطالب}.",مراجعة:"موعد مراجعة {الطالب}.",حجز:"نرجو تأكيد حجز {الطالب}."};function Zt(e,t=""){return O?O.send(e,t):t?window.open(t,"_blank","noopener,noreferrer"):navigator.share?navigator.share({text:e}):navigator.clipboard.writeText(e).then(()=>Fe("تم النسخ"))}function yn(e){let t=[...e.parents||[]].filter(n=>n.pref!=="لا تواصل");return e.phone&&!(e.parents||[]).some(n=>n.phone===e.phone)&&t.unshift({name:"ولي الأمر",phone:e.phone}),t.filter(n=>n.phone)}function kr(e){f.require("report",e);let t=we(e).filter(n=>yn(n).length);h(t.length,"لا توجد أرقام تواصل متاحة"),x("اختيار المستلمين",[["type","القالب",Object.keys(wn)],...t.map((n,a)=>["s"+a,n.name+" • "+n.code,"check",!0])],n=>{let a=t.flatMap((i,r)=>n["s"+r]?yn(i).map(s=>({s:i,p:s})):[]);h(a.length,"اختر طالبًا على الأقل"),C(vr,e,n.type,a)},"مراجعة فردية","<small>تظهر كل وسيلة تواصل مسموح بها في مراجعة مستقلة. لن يتم إرسال أي رسالة تلقائيًا.</small>")}function vr(e,t,n){return f.require("report",e),"<h2>مراجعة رسائل • "+k(t)+"</h2><p>اضغط على اسم لمراجعة رسالته وفتح تطبيق المشاركة. فتح التطبيق لا يؤكد الإرسال أو التسليم.</p>"+n.map(a=>{let{s:i,p:r}=a;return(!["دفعة","اشتراك"].includes(t)||L("finance",e)&&r.finance)&&(t!=="نتيجة"||r.reports&&nt(i.id).scores.length)?N(i.name+" • "+i.code,r.name+" • "+r.phone,()=>ki(i,a,t),"message-circle",ue(a.opened?"طُلب فتح المشاركة":"للمراجعة")):me(i.name+" • لا توجد صلاحية أو نتيجة معتمدة")}).join("")}function ki(e,t,n){f.require("report",null,e.id),h(f.visible(e.id),"خارج النطاق");let a=t?[t.p]:yn(e);h(a.length,"سجّل ولي أمر أولًا"),x("رسالة خاصة",[["i","المستلم",a.map((i,r)=>[r,i.name+" • "+i.phone])],["type","القالب",n?[n]:Object.keys(wn)]],i=>{var c;let r=a[i.i],s=["اشتراك","دفعة"].includes(i.type);h(!s||L("finance")&&r.finance,"لا توجد صلاحية مالية للمستلم"),h(i.type!=="نتيجة"||r.reports,"غير مصرح بتلقي النتيجة");let o=i.type==="نتيجة"?nt(e.id).scores.slice(-1)[0]:null;h(i.type!=="نتيجة"||o,"لا توجد نتيجة معتمدة");let u=((c=M("template",i.type))==null?void 0:c.text)||wn[i.type];x("معاينة • "+e.name,[["text","محتوى الرسالة","area",u.split("{الطالب}").join(e.name).split("{الدرجة}").join(o?o.total+"/"+o.max:""),!0],["channel","التطبيق",["واتساب","مشاركة"]]],d=>{let l=K(r.phone).replace(/\D/g,"").replace(/^0/,"20");return f.commit("report",[],"طلب مشاركة فردية"),t&&(t.opened=!0),Zt(d.text,d.channel==="واتساب"?"https://wa.me/"+l+"?text="+encodeURIComponent(d.text):"")},"فتح التطبيق","<p>"+k(r.name)+" • <bdi>"+k(r.phone)+"</bdi></p><small>لن تُرسل الرسالة تلقائيًا.</small>")},"التالي")}function Cr(){return Object.entries(wn).map(([e,t])=>{var a;let n=((a=M("template",e))==null?void 0:a.text)||t;return N(e,n,()=>x(e,[["text","استخدم {الطالب} و{الدرجة}","area",n,!0]],i=>f.commit("owner",[{...i,id:e,t:"template"}],"قالب")),"message-circle")}).join("")}function xr(){x("آلة حاسبة",[["x","العدد الأول","text","",!0],["op","العملية",["+","−","×","÷"]],["y","العدد الثاني","text","",!0]],e=>{let t=+K(e.x),n=+K(e.y),a={"+":t+n,"−":t-n,"×":t*n,"÷":t/n}[e.op];h(Number.isFinite(a),"راجع الأعداد والقسمة"),G("النتيجة",String(+a.toFixed(8)),()=>{})},"حساب")}function Mr(){x("اسأل دفترَك",[["q","اكتب سؤالك","area","مين غاب أكتر من مرتين الشهر ده؟",!0],["g","تحديد المجموعة",[["","كل المجموعات"],...X(F())]]],e=>{var l;let t=J(e.q),n=e.g,a=/النهارده|اليوم/.test(t)?j():j().slice(0,8)+"01",i=j(),r=F().filter(m=>t.includes(J(m.name))||t.includes(J(m.name.split("•")[0])));if(!n&&!r.length&&/ في /.test(t))throw Error("اختر المجموعة من القائمة للتأكد من نطاق السؤال");!n&&r.length===1&&(n=r[0].id),h(n||r.length<2,"حدد المجموعة");let s=a+" – "+i+" • "+(n?_(n):"كل المجموعات");if(/جمعت|تحصيل|ربح/.test(t)){f.require("finance",n);let m=Tt({from:a,to:i,g:n}),p=m.filter(g=>!g.internal&&g.cash>0);return C(()=>"<h3>"+k(s)+"</h3>"+Wn(cn("المقبوض",T(Z(p,"cash")),()=>C(je,p,"المقبوض")),cn("صافي الربح",T(Ce(m).profit),()=>C(je,m,"حساب الربح")))+je(m,"السجلات"))}let o=/فلوس|دين|مديون/.test(t),u=/غاب|غياب/.test(t),c=/تحسن|نزل|تراجع/.test(t);h(o||u||c,"جرّب سؤالًا عن الغياب أو التحصيل أو الديون أو التحسن"),o&&f.require("finance",n);let d=+(((l=t.match(/\d+/))==null?void 0:l[0])||(/مرتين/.test(t)?2:0));C(()=>"<h3>"+k(o?"أرصدة حتى الآن":s)+"</h3>"+((n?we(n):Ae()).map(m=>{let p=nt(m.id,a,i),g=p.a.filter(S=>S.state===3&&(!n||S.g===n)),b=o?f.balance(m.id,n).debt:u?g.length:p.delta;return(o?b<=0:u?b<=d:!b)?"":N(m.name,o?T(b):u?g.map(S=>S.date).join(" • "):b+" نقطة مئوية",()=>C(qe,m.id,o?5:u?1:4),"search")}).join("")||me("لم أجد نتائج")))},"بحث محلي",(O!=null&&O.offlineVoice()?w("إملاء محلي",()=>O.voice(),"mic"):"")+"<small>جرّب «جمعت كام النهارده وصافي الربح كام؟» أو «مين عليه فلوس؟» أو «مين اتحسن؟»</small>")}function Sr(){return"<h2>سجل التدقيق</h2>"+re(["العملية","المستخدم","التوقيت"],B("log").slice().reverse().map(e=>{var t;return[e.label,e.by==="owner"?q().name:(t=M("user",e.by))==null?void 0:t.name,new Date(e.at).toLocaleString(ae()?"en-GB":"ar-EG")]}))}function Lr(){let e=[];function t(a,i,r,s){let o=s.filter(Boolean);o.length&&e.push('<details class="toolGroup"><summary><span class="ic">'+Be(r)+"</span><strong>"+V(a,i)+"</strong>"+Be("chevron-left")+'</summary><div class="toolRows">'+o.map(([u,c,d])=>w(c,d,u,"toolAction")).join("")+"</div></details>")}t("المواعيد والحجوزات","Schedule and bookings","calendar-days",[["calendar-days","الجدول",()=>C(tt)],L("book")&&q().bookings!==!1&&["calendar-clock","الحجوزات",()=>C(Wi)],L("teach")&&q().visits!==!1&&["map-pin","زيارات منزلية",()=>C($i)]]),t("الدروس والتقييم","Teaching and assessment","book-open",[L("teach")&&["library-big","المنهج",()=>Ot(hi)],L("teach")&&["notebook-pen","الواجبات",()=>Ot(ia)],L("grade")&&["timer","الامتحانات",()=>C(di)],L("grade")&&["book-open","بنك الأسئلة",()=>C(ci)],L("grade")&&["file-text","أرشيف الامتحانات",()=>C(rn)],L("teach")&&["trophy","لائحة الشرف",()=>C(Ft)],L("teach")&&["star","المكافآت",()=>Ot(sa)]]),t("الطلاب والتواصل","Students and communication","users",[!Oe()&&["list-checks","المتابعة",()=>C(ra)],L("report")&&["file-text","تقارير وكارنيهات",()=>Ot(yi)],U()&&["message-circle","قوالب الرسائل",()=>C(Cr)]]),t("إدارة الدفتر","Ledger management","school",[L("finance")&&q().stock!==!1&&["package","المذكرات",()=>C(ni)],U()&&["calendar-days","نهاية العام",()=>C(Ar)],U()&&["rotate-ccw","الأرشيف والسلة",()=>C(vi)]]),t("أدوات مساعدة","Utilities","calculator",[["calculator","آلة حاسبة",xr],["search","اسأل دفترَك",Mr]]);let n=U()?N("الإعدادات",V("بيانات المدرّس • الأمان • المظهر • النسخ","Profile • Security • Display • Backup"),()=>C(si),"settings"):"";return'<div class="moreHead"><div><h2>'+k(U()?q().name:f.user.name)+"</h2><small>"+k(f.user.role)+"</small></div>"+(q().pin?w("قفل وتبديل",jn,"lock","soft"):"")+"</div>"+n+'<label class="search"><span>'+Be("search")+'</span><input id="toolSearch" placeholder="'+V("ابحث عن أداة أو إعداد","Find a tool or setting")+'"></label><div id="toolGroups">'+e.join("")+'</div><div id="quickSettings" hidden>'+(U()?[["user-round","بيانات المدرّس","اسم شعار توقيع كارنيه هاتف profile logo",()=>Ge("profile")],["shield-check","الأمان","رمز الرقم السري بصمة تسجيل دخول حساب جوجل مستخدمين المستخدمون صلاحيات قفل سجل التدقيق google pin security",()=>C(oi)],["sun","المظهر واللغة","خط لون حجم font color language display",()=>Ge("display")],["database","النسخ والاستعادة","نسخة احتياطية استعادة درايف drive backup restore",()=>C(li)],O&&oe==="main"&&["bell","الإشعارات","تنبيه تذكير notifications",()=>Ge("alerts")],["settings","تفضيلات الدفتر","عملة توقيت إظهار أقسام ledger",()=>Ge("ledger")]].filter(Boolean).map(([a,i,r,s])=>'<div data-hint="'+r+'">'+w(i,s,a,"toolAction")+"</div>").join(""):"")+'</div><small id="noTools" hidden>'+V("لا توجد نتائج","No matches")+"</small>"+Y(w("سياسة الخصوصية",la,"shield-check","link"),w("عن المطوّر",ca,"user-round","link"))+(U()&&oe==="main"?w("فتح التجربة المنفصلة",Ga,"circle-play","soft full"):"")+(U()&&oe==="demo"?w("خروج من التجربة",()=>dt("main"),"arrow-right","soft full")+w("مسح بيانات التجربة",()=>G("مسح التجربة","ستظل بيانات الدفتر الحقيقي كما هي",()=>{sn("demo",[],!0),dt("main")}),"x","warn full"):"")}function jr(){let e=j().slice(0,7);return Tt().filter(t=>t.repeat&&t.expense>0&&t.date.slice(0,7)<e&&!M("log",e+t.id)&&!B("entry").some(n=>n.reverse===t.id)).map(t=>N("تذكير شهري • "+t.label,T(t.expense),()=>G("تسجيل مصروف هذا الشهر",T(t.expense),()=>f.commit("finance",[{...t,id:P(),date:j(),repeat:!1,source:t.id}],"مصروف شهري",e+t.id)),"bell")).join("")}function Dr(e){G("نقل للأرشيف",e.name+" • يتم إيقاف العضويات من الغد مع حفظ الحساب والسجل السابق",()=>{f.commit("owner",Ha(e),"أرشفة"),vn()})}function vi(){return f.require("owner"),"<h2>الأرشيف والسلة</h2><small>تظل العمليات المعتمدة محفوظة. اضغط مطوّلًا لاسترجاع عدة عناصر من النوع نفسه. يمكن استرجاع العضويات المحفوظة عند حذف الطالب.</small>"+Ti()+B("student").filter(e=>e.trash).map(e=>ye(e,e.name,e.trash+" • "+e.code,()=>x("ملف مؤرشف",[["action","الإجراء",["استرجاع","محو بيانات الاتصال والصور"]]],t=>{if(t.action==="استرجاع")return _n([e]);G("محو دائم","ستُحذف بيانات الاتصال والصور لهذا الملف من الدفتر الحالي. تظل النسخ السابقة منفصلة.",()=>f.commit("owner",[{...e,photo:null,phone:"",studentPhone:"",parents:[],address:"",note:"",school:"",importKey:null}],"محو بيانات"))}),"rotate-ccw")).join("")}function Ar(){return f.require("owner"),"<h2>نهاية العام</h2>"+he("إعداد ترحيل",()=>x("العام الجديد",[["g","المجموعة الحالية",X(F()),null,!0],["dest","المجموعة الجديدة",X(F()),null,!0],["grade","الصف الجديد","text","",!0],["date","السريان","date",j(),!0]],e=>{h(e.g!==e.dest,"أنشئ مجموعة مستقلة للعام الجديد");let t=we(e.g,e.date),n=t.map(i=>f.transferable(i.id,e.g,e.date)),a=n.map(i=>i.reduce((r,s)=>r+f.remaining(s),0));x("معاينة الترحيل",[["wallet","إتاحة رصيد المحفظة في العام الجديد","check",!0],["debt","استمرار الدين في الحساب","check",!0],["passes","استمرار حقوق التعويض","check",!0],a.some(Boolean)&&["packages","نقل الحصص الباقية لباقة جديدة بنفس تاريخ الانتهاء دون رسوم • يلزم أن تكون المجموعة الجديدة بنظام الباقة","check",M("group",e.dest).plan==="باقة"],...t.map((i,r)=>["s"+r,i.name+" • دين "+T(f.balance(i.id).debt)+" • رصيد "+T(f.balance(i.id).wallet)+" • حصص "+a[r],"check",!0])],i=>{let r=P(),s=t.filter((u,c)=>i["s"+c]),o=[];h(s.length&&f.members(e.dest,e.date).length+s.length<=M("group",e.dest).capacity,"راجع السعة والاختيار");for(let u of s){let c=f.members(e.g,e.date).find(l=>l.s===u.id),d=f.balance(u.id);if(h(!f.members(e.dest,e.date).some(l=>l.s===u.id),"عضوية مكررة"),h(i.wallet||!d.wallet,"سوِّ رصيد المحفظة قبل إنهاء العام دون ترحيله"),h(i.debt||!d.debt,"سوِّ الديون قبل إنهاء العام دون ترحيلها"),o.push({...c,end:e.date},{t:"member",id:P(),g:e.dest,s:u.id,start:e.date},{...u,grade:e.grade}),i.packages)for(let l of n[t.indexOf(u)])o.push(...f.transferPackage(l,e.dest,e.date,r));i.passes||o.push(...B("pass","s",u.id).filter(l=>l.g===e.g&&l.until>=e.date).map(l=>({...l,until:$(e.date,-1),booked:""})))}o.push({t:"year",id:r,packages:!!i.packages,passes:i.passes,...e,previous:t.map(u=>[u.id,u.grade]),selected:s.map(u=>u.id)}),f.commit("owner",o,"ترحيل سنوي")},"اعتماد","<p>الطالب يحتفظ بنفس الحساب. الترحيل لا يُنشئ دفعة أو دينًا جديدًا. لإيقاف الترحيل سوِّ المبالغ أولًا. الحصص غير المنقولة تظل مرتبطة بالباقة القديمة.</p>")},"التالي"),"calendar-days")+B("year").map(e=>N(_(e.g)+" ← "+_(e.dest),e.date+" • استمر "+e.selected.length+" من "+e.previous.length,()=>C(()=>{let[t,n]=f.compareYears(e),a=i=>i.count?Math.round(i.present*100/i.count)+"٪":"—";return"<h2>مقارنة العامين</h2><p>للطلاب المنقولين فقط، حسب السجلات المتاحة قبل تاريخ النقل وبعده. لا تشمل الحصص الملغاة أو نتائج غير منشورة.</p>"+re(["المؤشر",_(e.g),_(e.dest)],[["من",t.start,n.start],["إلى",t.end,n.end],["نسبة الحضور المسجّل",a(t),a(n)],["مرات الحضور",t.present,n.present],["درجات منشورة",t.exams,n.exams],["متوسط النسب",t.avg==null?"—":t.avg+"٪",n.avg==null?"—":n.avg+"٪"],["رسوم المجموعة",T(t.amounts.fee),T(n.amounts.fee)],["سداد مخصص للمجموعة",T(t.amounts.paid),T(n.amounts.paid)]])+pe("استمر "+e.selected.length+" • لم يُنقل "+(e.previous.length-e.selected.length))+re(["الطالب","الصف السابق","الحالة"],e.previous.map(([i,r])=>[se(i),r,e.selected.includes(i)?"استمر":"لم يُنقل"]))}),"calendar-clock")).join("")}window.voiceText=e=>{let t=te("dialog[open] [name=q]");t&&!ve&&(t.value=e)};window.unlockOwner=()=>{!ve||!q().bio||!O||!z.open||!(lt!=null&&lt.isConnected)||(lt=null,Ve=!1,ve=!1,f.user={id:"owner",role:"مالك"},Ut=Date.now(),ut())};function Br(e){h(!Ve,"أظهر المبالغ أولًا"),x("طباعة حرارية",[["width","عرض الورق",[[384,"٥٨ مم"],[576,"٨٠ مم"]]]],async t=>{await document.fonts.ready;let n=document.createElement("canvas"),a=+t.width,i=[q().name,...[q().specialty,q().center,q().contact,q().location].filter(Boolean),"إيصال رقم "+e.number,e.at.slice(0,10)+" • "+e.method];for(let s of e.items){f.require("pay",s.g,s.s);let o=se(s.s);for(let u=0;u<o.length;u+=24)i.push(o.slice(u,u+24));i.push((s.detail||s.label)+" "+T(s.cash||s.paid||s.fee),"متبقي "+T(s.after))}i.push("صافي المقبوض "+T(Z(e.items,"cash"))),n.width=a,n.height=i.length*41+24,h(n.height<=6e3,"استخدم PDF للإيصالات الطويلة");let r=n.getContext("2d");r.fillStyle="white",r.fillRect(0,0,a,n.height),r.fillStyle="black",r.font="bold 24px Cairo",r.direction="rtl",r.textAlign="right",i.forEach((s,o)=>r.fillText(s,a-12,39+41*o,a-24)),O.thermal(n.toDataURL().split(",")[1])},"اختيار الطابعة","<small>طابعات ESC/POS المتوافقة المقترنة فقط. تأكد من اسم الطابعة قبل الإرسال.</small>")}var Gn=new WeakMap;async function An(e){if(Gn.has(e))return Gn.get(e);let t=(async()=>{h(e.size<=15e6&&["image/jpeg","image/png","image/webp"].includes(e.type),"اختر صورة JPG أو PNG أو WebP حتى ١٥ ميجابايت");let n=new Image,a=URL.createObjectURL(e);try{await new Promise((s,o)=>{n.onload=s,n.onerror=()=>o(Error("تعذّر قراءة الصورة")),n.src=a})}finally{URL.revokeObjectURL(a)}let i=document.createElement("canvas"),r=Math.min(1,480/Math.max(n.width,n.height));return i.width=Math.max(1,Math.round(n.width*r)),i.height=Math.max(1,Math.round(n.height*r)),i.getContext("2d").drawImage(n,0,0,i.width,i.height),i.toDataURL("image/webp",.86)})();return Gn.set(e,t),t}function oa(){let e=q();return'<div class="teacherDetails">'+[e.specialty,e.center,e.contact,e.location].filter(Boolean).map(t=>"<bdi>"+k(t)+"</bdi>").join(" · ")+"</div>"}function qr(){if(!O||oe!=="main"||!U())return"";let e=O.googleAccount();return'<section class="cloud">'+(e?"<bdi>"+k(e)+"</bdi>":"")+Y(w(e?"تسجيل الخروج من جوجل":"تسجيل الدخول بجوجل",()=>O.googleLogin(!!e),"user-round"))+"<small>حساب جوجل اختياري. يظل رمز الدفتر مستقلًا.</small></section>"}window.accountChanged=e=>{ve||oe!=="main"||!U()||(!q().name&&e?x("بيانات المدرس",[["name","اسم المدرس","text",e,!0]],t=>{Jn(t.name),Je()},"متابعة"):(xe(),Fe(e?"تم تسجيل الدخول":"تم تسجيل الخروج")))};function la(){x("سياسة الخصوصية",[],()=>{},"إغلاق",ha(ae()))}function ca(){z.open&&z.close();let e=ae(),t='<path fill="currentColor" stroke="none" d="M12 1a10.8 10.8 0 0 0-9.36 16.2L1.1 23l5.92-1.54A10.8 10.8 0 1 0 12 1zm0 2a8.8 8.8 0 1 1-4.7 16.23l-3.4.88.9-3.34A8.8 8.8 0 0 1 12 3zm-3.65 3.9c-.4 0-1.8 1.22-1.8 2.86 0 2.1 2.54 5.41 5.81 6.82 2.27.98 3.34.84 4.45-.08.5-.4.76-1.67.6-1.98-.1-.18-2.47-1.39-2.81-1.42-.42-.04-1.11 1.48-1.54 1.4-1.48-.4-3.04-1.88-3.65-3.09-.1-.34 1.16-1.05.94-1.69l-1-2.46c-.16-.42-.62-.36-1-.36Z"/>',n='<path fill="currentColor" stroke="none" d="M14 22V13h3l.5-3.5H14V7.3c0-1 .3-1.8 1.9-1.8H18V2.3c-.7-.1-1.7-.3-3-.3-3.2 0-5 1.9-5 5v2.5H7V13h3v9Z"/>',a=(i,r,s)=>`<button type="button" aria-label="${i}" data-a="${At(()=>Zt("",r))}"><svg aria-hidden="true" viewBox="0 0 24 24">${s}</svg></button>`;z.innerHTML=`<div class="devHandle"></div>
    <div class="bar devBar"><h2>عن المطوّر</h2>${We("x","إغلاق",()=>z.close())}</div>
    <div class="developer">
      <section class="devBio">
        <img src="developer.png" alt="م. أحمد حسن عبدالله" draggable="false">
        <span>${e?"Designed and developed by":"صمّمه وطوّره"}</span>
        <h2>م. أحمد حسن عبدالله</h2>
        <div>${e?"Designer and developer of Daftarino":"مطوّر ومصمّم تطبيق "+k(fe.name)}</div>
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
    </div>`,z.showModal(),z.scrollTop=0}ma();dt();function Ci(e,t,n){if(!L("report",t,e.id)||Oe())return"";let a=yn(e).filter(r=>!r.pref||r.pref==="واتساب");if(!a.length)return"";function i(r){var d;let s=ge("attendance",e.id).filter(l=>{var m;return l.g===t&&l.state&&!((m=M("lesson",l.l))!=null&&m.cancel)&&l.date.slice(0,7)===((n==null?void 0:n.date)||j()).slice(0,7)}),o=n&&M("quick",n.id+"_"+e.id),u=["السلام عليكم، متابعة "+e.name+" • "+_(t),n?n.date+" • "+Pe[((d=He(n.id,e.id))==null?void 0:d.state)||0]:"","حضور الشهر حتى الآن "+s.filter(l=>Se(l.state)).length+" من "+s.length+" حصص مسجلة",o?"نقاط الحصة "+da(o):"",(o==null?void 0:o.quiz)!=null?"الاختبار السريع "+o.quiz+" من "+o.max:"",q().name].filter(Boolean).join(`
`),c=K(r.phone).replace(/\D/g,"").replace(/^00/,"").replace(/^0/,"20");return h(/^\d{8,15}$/.test(c),"راجع هاتف ولي الأمر"),f.commit("report",[],"فتح مسودة واتساب"),Zt(u,"https://wa.me/"+c+"?text="+encodeURIComponent(u))}return We("message-circle","واتساب ولي أمر "+e.name,()=>a.length===1?i(a[0]):x("ولي الأمر",[["contact","المستلم",a.map((r,s)=>[s,r.name+" • "+r.phone])]],r=>i(a[r.contact]),"فتح واتساب"))}function da(e){return(e.hw||0)+(e.focus||0)+(e.quiz||0)}function xi(e){return ge("quick",e).filter(t=>{var n;return!((n=M("lesson",t.l))!=null&&n.cancel)})}function Mi(e,t=""){return xi(e).reduce((n,a)=>n+(a.date>=t?da(a):0),0)}function Tr(e){let t=xi(e);return t.length?"<section>"+pe("نقاط الحصص",ue(Mi(e)+" نقطة"))+re(["الحصة","واجب","تركيز","اختبار"],t.sort((n,a)=>a.date.localeCompare(n.date)).map(n=>[_(n.g)+" • "+n.date,n.hw,n.focus,n.quiz==null?"—":n.quiz+"/"+n.max]))+"</section>":""}function Er(e,t,n,a){let i=e.id+"_"+t.id,r=M("quick",i)||{id:i,t:"quick",s:t.id,g:e.g,l:e.id,date:e.date,hw:0,focus:0};function s(u){h(!M("lesson",e.id).closed&&!M("lesson",e.id).cancel,"الحصة مغلقة"),f.commit("teach",[{...r,...u}],"تقييم في الحصة"),xe()}let o=()=>{var u;return x("تقييم "+t.name,[["hw","نقاط الواجب","int",r.hw],["focus","نقاط التركيز","int",r.focus],["quiz","درجة الاختبار • اتركها فارغة لو لم يُختبر","text",(u=r.quiz)!=null?u:""],["max","من","int",r.max||10,!0]],c=>{c.quiz=c.quiz===""?null:Number(K(c.quiz)),h(c.max>0&&(c.quiz===null||Number.isSafeInteger(c.quiz)&&c.quiz>=0&&c.quiz<=c.max),"راجع درجة الاختبار"),s(c)},"حفظ التقييم","<small>كل درجة في الاختبار تساوي نقطة. يمكن تصحيح الأرقام هنا.</small>")};return"<section "+xt(t)+' class="roll st'+a+'"><div class="row"><div class="grow"><strong>'+k(t.name)+"</strong><small>"+k(t.code)+" • "+Pe[a]+(n!=null&&n.exit?" • انصرف":"")+(n!=null&&n.subscription&&n.policy.plan==="باقة"?" • باقي "+f.remaining(f.unitAccount(M("sub",n.subscription))):"")+"</small></div>"+Ci(t,e.g,e)+We("menu","خيارات "+t.name,()=>Gi(e,t,n))+'</div><div class="states">'+[1,3,4,2].map(u=>w(u===4?"بعذر":Pe[u],()=>jt(e.id,t.id,u),"",a===u?"chosen state"+u:"")).join("")+"</div>"+(L("teach",e.g)?'<div class="scores">'+w("واجب +"+r.hw,()=>s({hw:r.hw+1}),"","")+w("تركيز +"+r.focus,()=>s({focus:r.focus+1}),"","")+w(r.quiz==null?"اختبار":r.quiz+" / "+r.max,o,"pencil","")+"</div>":"")+"</section>"}function Ft(e=""){f.require("teach");let t=F().filter(i=>Cn(i)&&(!e||Me(i)===e)),n=i=>{let r=new Map;for(let s of i)for(let o of we(s.id)){let u=B("quick","s",o.id).filter(c=>{var d;return c.g===s.id&&!((d=M("lesson",c.l))!=null&&d.cancel)}).reduce((c,d)=>c+da(d),0);u&&r.set(o.id,(r.get(o.id)||0)+u)}return[...r].sort((s,o)=>o[1]-s[1]||se(s[0]).localeCompare(se(o[0]),"ar"))},a=n(t);return'<section class="hero">'+Be("trophy")+"<h1>لائحة الشرف</h1><small>نقاط الواجب والتركيز والاختبار السريع • قبل استبدال المكافآت</small></section>"+Y(w("كل الصفوف",()=>ce(Ft),"",e?"soft":"primary"),...Mt().map(i=>w(i,()=>ce(Ft,i),"",e===i?"primary":"soft")))+(e?"":pe("أوائل الصفوف")+Mt().map(i=>{let r=n(t.filter(s=>Me(s)===i));return r.length?N(i,r.filter(s=>s[1]===r[0][1]).map(s=>se(s[0])).join(" • "),()=>C(Ft,i),"trophy",ue(r[0][1]+" نقطة"),"gold"):""}).join(""))+pe("أفضل ١٠ طلاب")+(a.slice(0,10).map(([i,r],s)=>N(se(i),"المركز "+(a.findIndex(o=>o[1]===r)+1),()=>C(qe,i),"star",ue(r+" نقطة"),s<3?"gold":"")).join("")||me("ابدأ بإضافة نقاط من كشف الحصة"))}function Si(e,t,n){return L("grade")?B("exam").filter(a=>{var i;return!((i=M("group",a.g))!=null&&i.archived)&&!a.cancel&&a.date>=e&&a.date<=t&&(!n||a.g===n)&&L("grade",a.g)}).sort((a,i)=>(a.date+(a.time||"")).localeCompare(i.date+(i.time||""))):[]}function Li(e){return ye(e,"امتحان • "+e.name,_(e.g)+" • "+e.date+" "+(e.time?kt(e.time):""),()=>C(Dn,e.id),"timer")}function Pr(e,t,n){return Si(e,t,n).map(Li).join("")}function rn(e=""){f.require("grade");let t=B("pdf").filter(i=>{var r;return((r=i.file)==null?void 0:r.data)&&L("grade",i.g)});function n(){h(F().length,"أنشئ مجموعة أولًا"),x("أرشفة امتحان",[["g","المجموعة والصف",F().map(i=>[i.id,Me(i)+" • "+Ye(i)]),null,!0],["name","عنوان اختياري"],["file","ملف PDF","file","",!0]],async i=>{let r=await Et(i.file);h(r.data.startsWith("JVBERi0"),"اختر ملف PDF صحيح");let s=Me(M("group",i.g));f.commit("grade",[{t:"pdf",id:P(),name:i.name||r.name,g:i.g,grade:s,date:j(),file:{...r,type:"application/pdf"}}],"أرشفة امتحان"),ce(rn,s)})}let a=[...new Set(t.map(i=>i.grade))];return"<h2>أرشيف الامتحانات</h2>"+he("إضافة PDF",n,"plus")+Y(w("الكل",()=>ce(rn)),...a.map(i=>w(i,()=>ce(rn,i),"",i===e?"primary":"soft")))+(a.filter(i=>!e||i===e).map(i=>pe(i)+t.filter(r=>r.grade===i).reverse().map(r=>{let s=o=>{if(f.require("grade",r.g),O)return O.pdfFile(r.file.data,o);fn(r.file)};return"<section "+xt(r)+"><strong>"+k(r.name)+"</strong><small>"+k(r.date+" • "+_(r.g))+"</small>"+Y(w("فتح",()=>s(!1),"file-text"),w("مشاركة",()=>s(!0),"share-2"),w("حفظ",()=>fn(r.file),"download"),U()?w("حذف",()=>G("حذف الملف",r.name,()=>f.commit("owner",[{...r,deleted:!0}],"حذف ملف")),"","warn"):"")+"</section>"}).join("")).join("")||me("احفظ امتحاناتك هنا للرجوع إليها في أي وقت"))}function vt(e=(a=>(a=F()[0])==null?void 0:a.id)(),t=j().slice(0,7),n=0){if(f.require("finance",e),!e)return me("أضف مجموعة أولًا");let i=M("group",e),r=t+"-01",s=ft(r),o=B("member","g",e).filter(y=>y.start<=s&&(!y.end||y.end>r)&&y.start!==y.end),u=B("entry","g",e).filter(y=>y.s&&!y.item&&!y.booking),c=y=>{var A,D;return y.billMonth?y.billMonth:y.sub?(A=M("sub",y.sub))==null?void 0:A.start.slice(0,7):y.l?(D=M("lesson",y.l))==null?void 0:D.date.slice(0,7):y.date.slice(0,7)},d=new Map;for(let y of u){let A=M("entry",y.reverse)||y;c(M("entry",A.appliedTo)||A)===t&&(d.has(y.s)||d.set(y.s,[]),d.get(y.s).push(y))}let l=Ne().filter(y=>y.g===e&&y.date>=r&&y.date<=s&&(y.started||y.closed||B("attendance","l",y.id).length)),m=new Map;for(let y of o)m.has(y.s)||m.set(y.s,[]),m.get(y.s).push(y);let p=new Map;for(let[y,A]of m){let D=M("student",y);if(!D||D.trash)continue;let I=l.filter(W=>A.some(Q=>$e(Q,W.date))),v=A.map(W=>W.start).sort()[0]>r?A.map(W=>W.start).sort()[0]:r,R=Ce(d.get(y)||[]),ie=i.plan==="شهري"&&!B("sub","s",y).some(W=>W.g===e&&W.start<=s&&W.end>=r)&&!R.fee,ne=ie?Ze(i,D,v):R.fee,le=ne-R.paid,H=le>0?R.paid>0?"جزئي":"لم يدفع":le<0?"رصيد دائن":ne||R.paid?"دفع":ie?"بدون رسوم":"لا مستحقات";p.set(y,{student:D,from:v,dueNew:ie,fee:ne,left:le,state:H,paid:R.paid,count:I.filter(W=>{var Q;return Se((Q=He(W.id,y))==null?void 0:Q.state)}).length,total:I.length})}let g=[...p.values()],b=g.filter(y=>y.left>0);function S(y){let A=y.student.id,D=P();x(y.student.name,[["amount","المدفوع فعليًا","cash",Le(Math.max(0,y.left)),!0],["discount","خصم من المتبقي","cash","0"],["method","طريقة الدفع",["نقد","InstaPay","تحويل بنكي","محفظة إلكترونية"]]],I=>{h(I.amount+I.discount>0||y.dueNew,"اكتب المبلغ"),h(I.discount<=Math.max(0,y.left),"الخصم أكبر من الباقي");let v=y.left-I.discount-I.amount;G("مراجعة السداد",y.student.name+" • "+t+" • تحصيل "+T(I.amount)+" • خصم "+T(I.discount)+(v<0?" • رصيد دائن ":" • باقي ")+T(Math.abs(v))+(y.dueNew?" • تفعيل اشتراك الشهر":""),()=>{if(M("log",D))return;let R=[],ie=new rt(f.rows(),ne=>R.push(...ne.filter(le=>le.t!=="log")));ie.user=f.user,y.dueNew&&ie.subscribe(A,e,y.from,s,{due:y.from}),I.discount&&ie.commit("finance",[{t:"entry",id:P(),s:A,g:e,fee:-I.discount,billMonth:t,label:"خصم "+t}],"خصم"),I.amount&&ie.payment([{s:A,g:e,value:I.amount}],I.method,t,D);for(let ne of R)ne.t==="entry"&&(ne.billMonth=t);f.commit("finance",R,"دفع الشهر "+t,D),Fe(I.amount?"تم الحفظ • إيصال "+M("receipt",D).number:"تم حفظ التسوية")},"اعتماد")},"مراجعة","<p>"+k(t+" • حضر "+y.count+" من "+y.total+" • باقي "+T(y.left))+"</p>"+(y.dueNew?"<small>الاشتراك غير مفعّل. سيتم تسجيل رسوم هذا الشهر مرة واحدة عند الاعتماد.</small>":""))}let E=g.filter(y=>!n||(n===1?y.left>0:y.left<=0&&y.paid>0));return pe("دفع الشهر",w(t,()=>x("الشهر والمجموعة",[["g","المجموعة",X(F()),e,!0],["month","الشهر","month",t,!0]],y=>ce(vt,y.g,y.month),"عرض"),"calendar-days"))+'<section class="hero"><small>'+k(Ye(i))+"</small><h2>"+k(T(Z(g,"paid")))+"</h2><small>سداد الشهر • "+b.length+" عليهم باقي</small></section>"+(F().length>1?'<div class="tabs">'+F().map(y=>w(Ye(y),()=>ce(vt,y.id,t),"",y.id===e?"active":"")).join("")+"</div>":"")+"<small>للمجموعة فقط، دون المذكرات والعربون. السداد العام يُحسب في شهر الدفع. الرسوم التقديرية لا تدخل الدفتر قبل اعتمادها.</small>"+Bt(["الكل","عليهم باقي","دفعوا"],n,y=>ce(vt,e,t,y))+Mn(E.map(y=>y.student),y=>{let A=p.get(y.id);return"<section "+xt(y)+' class="bill">'+pe(y.name,ue(A.state))+"<small>حضر "+A.count+" من "+A.total+" • "+k(A.dueNew?"رسوم متوقعة ":"رسوم ")+k(T(A.fee))+"</small><strong>"+k("دفع "+T(A.paid)+(A.left<0?" • زيادة ":" • باقي ")+T(Math.abs(A.left)))+"</strong>"+Y(w(A.left>0?"تسجيل الدفع":"تسوية",()=>S(A),"wallet","primary"),w("الملف",()=>C(qe,y.id)))+"</section>"})}
