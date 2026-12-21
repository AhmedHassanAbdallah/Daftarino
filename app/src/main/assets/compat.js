var mt={daftarino:["دفترينو","#503CE4","#503CE4","#BBB1FF","#ECEAFF","#38335D"],jade:["زمردي","#00685c","#004239","#7fe9ce","#def4ed","#15463f"],ocean:["أزرق","#1656af","#122b61","#9aceff","#e4efff","#183552"],plum:["بنفسجي","#7040af","#331565","#d2b2ff","#f0e7ff","#3d2858"],berry:["توتي","#a32954","#5e1034","#ffacc7","#fce7f0","#501c34"],copper:["نحاسي","#964213","#532308","#ffc39b","#ffecdf","#522e21"],slate:["كحلي","#36506b","#122535","#b8d8ee","#e0edf5","#243849"]},ne=()=>document.documentElement.lang==="en",Bn=[90,100,110,120,135];function qn(e,t,n){let a=Bn.includes(Number(n))?Number(n):100;e.style.setProperty("--text-scale",a+"%"),e.style.setProperty("--text-face",t==="phone"?"system-ui, sans-serif":t==="cairo"?"Cairo, sans-serif":"NotoSans, NotoArabic, sans-serif"),e.style.setProperty("--heading-face",t==="phone"||t==="cairo"?"var(--text-face)":"NotoSans, Kufi, sans-serif")}function la(e,t){let[,n,a,i,r,s]=Object.prototype.hasOwnProperty.call(mt,e.theme)?mt[e.theme]:mt.daftarino,o=document.documentElement;qn(o,e.fontFace,e.fontScale),o.lang=e.language==="en"?"en":"ar",document.title=ne()?"Daftarino":"دفترينو",o.dir=ne()?"ltr":"rtl";for(let[u,d]of Object.entries({"brand-primary":n,"brand-night":i,"brand-bg":a,mint:t?s:r}))o.style.setProperty("--"+u,d)}function ca(e){return"<small>14 December 2026</small>"+(e?[["Who controls the data?","Teachers decide what to collect. Only enter necessary details with permission, especially for minors. The developer cannot access your local ledger."],["On your device","Student and guardian details, attendance, photos, marks, payments, settings and files are stored in encrypted SQLite using Android Keystore. Photos are optional, selected from files and used for profiles and cards, never for identification or attendance."],["Google and backups","Google sign-in is optional. Google Play services manages your session. Your name can prefill the teacher field and the email identifies the account. Signing out does not erase the ledger. Drive opens separately only on request. Confirm the destination account. A password-encrypted copy can include attachments. Keep the password separately. Google policies apply to its services."],["Sharing and permissions","No advertising or analytics. You choose exports and communications. PDF, spreadsheets and shared copies may be unencrypted. A WhatsApp draft shares the number and message with WhatsApp. Device permissions support reminders, dictation, Bluetooth printing and system biometrics. Only the optional answer sheet tool can open an external camera app."],["Retention and deletion","Remove a photo from Edit. Archiving does not erase financial records. Clearing app storage deletes the local ledger and keys. Delete exports and Drive backups separately. Sign out or revoke Google access in your Google Account. Contact the developer via About without student information."]]:[["مسؤولية البيانات","المدرّس يحدد ما يجمعه وأسباب استخدامه. اكتفِ بالضروري واحصل على الموافقات اللازمة، خصوصًا لبيانات القاصرين وصورهم. لا يستطيع المطوّر الاطلاع على دفترك المحلي."],["ما يُحفظ على الجهاز","يحفظ التطبيق بيانات المدرّس والطلاب والأسر والحضور والدرجات والحسابات والإعدادات والمرفقات في SQLite مشفّرة بمفاتيح يحميها Android Keystore. صورة الطالب اختيارية من ملف، وتظهر في ملفه وكارنيهه دون تحليل الوجه أو إثبات الحضور بها."],["جوجل والنسخ الاحتياطي","تسجيل الدخول اختياري وتدير خدمات Google Play الجلسة. نعرض البريد لتحديد الحساب ويمكن استخدام الاسم لملء بيانات المدرّس. تسجيل الخروج لا يمسح الدفتر. لا يتم رفع نسخة تلقائيًا. عند طلب الحفظ يفتح Drive لاختيار الحساب والمجلد. راجع الحساب، فقد يختلف عن حساب الدخول. النسخة مشفّرة بكلمة مرور وقد تتضمن المرفقات والصور. احتفظ بالكلمة منفصلة. تخضع خدمات جوجل لسياستها."],["المشاركة والأذونات","لا توجد إعلانات أو أدوات تتبّع. تحدد بنفسك الملفات والمستلمين. قد تكون ملفات الطباعة والجداول والنسخ المؤقتة غير مشفّرة. فتح مسودة واتساب يمرّر الرقم والنص إلى الخدمة. الأذونات الاختيارية للتنبيهات والإملاء والطباعة بالبلوتوث وقفل النظام. أداة ورقة الإجابة وحدها قد تفتح تطبيق تصوير خارجي."],["الاحتفاظ والحذف","يمكن تغيير الصورة أو حذفها من تعديل الطالب. الأرشفة لا تمحو السجلات المالية. مسح بيانات التطبيق يحذف الدفتر المحلي ومفاتيحه. احذف النسخ الخارجية وملفات Drive بشكل منفصل. يمكنك تسجيل الخروج أو إلغاء الإذن من حساب جوجل. للتواصل افتح «عن المطوّر» ولا ترسل بيانات طلاب."]]).map(([n,a])=>"<h3>"+n+"</h3><p>"+a+"</p>").join("")}var An=new Map(`اليوم|Today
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
تجربة دفترينو|Daftarino demo`.split(`
`).map(e=>e.split("|")));function oa(e){let t=e.trim();if(An.has(t))return e.replace(t,An.get(t));let n=t.match(/^(إيصال رقم|إيصال|كود|تركيز|واجب|حضور الباقي|أهلًا،|السعر|تقييم) (.+)$/);return n?{"إيصال رقم":"Receipt #",إيصال:"Receipt",كود:"Code",تركيز:"Focus",واجب:"Homework","حضور الباقي":"Mark remaining","أهلًا،":"Welcome,",السعر:"Price",تقييم:"Score"}[n[1]]+" "+n[2]:e.split(" • ").map(a=>An.get(a)||a).join(" • ")}function da(){let e=t=>{if(t.nodeType===3){if(!t.parentElement||t.parentElement.closest("textarea,bdi,script,style,svg,[translate=no]"))return;let n=oa(t.data);n!==t.data&&(t.data=n)}else if(t.nodeType===1){for(let n of["aria-label","placeholder"])t.hasAttribute(n)&&t.setAttribute(n,oa(t.getAttribute(n)));for(let n of t.childNodes)e(n)}};new MutationObserver(t=>{if(ne())for(let n of t)for(let a of n.addedNodes)e(a)}).observe(document.body,{childList:!0,subtree:!0})}var fe={name:"دفترينو",primary:"#503CE4",night:"#BBB1FF",accent:"#45E6BC",background:"#503CE4",symbol:"M169 0 H502 C784.8 0 1014 229.2 1014 512 S784.8 1024 502 1024 H169 Q102 1024 102 957 V67 Q102 0 169 0 Z",rings:"M51.2 266.3 H163.8 a51.2 51.2 0 0 1 0 102.4 H51.2 a51.2 51.2 0 0 1 0 -102.4 Z M51.2 655.3 H163.8 a51.2 51.2 0 0 1 0 102.4 H51.2 a51.2 51.2 0 0 1 0 -102.4 Z",mark:"M337.92 522.24 L491.52 675.84 L798.72 348.16",ar:"M671.648,254.536L685.568,254.536C684.985,251.974 684.290,249.899 683.484,248.312C682.651,246.725 681.595,245.360 680.317,244.219C679.066,243.049 677.524,242.089 675.691,241.337L678.024,235.489C681.748,236.993 684.734,239.304 686.985,242.423C689.236,245.541 690.861,249.635 691.861,254.703L691.861,259.548L671.648,259.548L671.648,254.536M658.353,235.280C657.491,235.280 656.811,235.016 656.311,234.486C655.810,233.930 655.560,233.192 655.560,232.273C655.560,231.326 655.797,230.588 656.269,230.059C656.769,229.530 657.464,229.265 658.353,229.265C659.214,229.265 659.881,229.530 660.353,230.059C660.853,230.588 661.103,231.326 661.103,232.273C661.103,233.192 660.853,233.930 660.353,234.486C659.853,235.016 659.186,235.280 658.353,235.280M642.682,259.548C642.543,259.548 642.474,259.479 642.474,259.339L642.474,254.703C642.474,254.592 642.543,254.536 642.682,254.536L648.642,254.536C647.308,252.949 646.641,251.111 646.641,249.022C646.641,245.903 647.711,243.439 649.851,241.629C651.990,239.791 654.977,238.872 658.811,238.872L666.230,238.872L666.230,259.548L642.682,259.548M658.853,254.536L660.020,254.536L660.020,243.885L658.936,243.885C657.047,243.885 655.588,244.358 654.560,245.305C653.532,246.224 653.018,247.574 653.018,249.356C653.018,250.999 653.518,252.280 654.518,253.199C655.519,254.090 656.964,254.536 658.853,254.536M629.846,235.280C628.984,235.280 628.303,235.016 627.803,234.486C627.303,233.930 627.053,233.192 627.053,232.273C627.053,231.326 627.303,230.588 627.803,230.059C628.303,229.530 628.984,229.265 629.846,229.265C630.707,229.265 631.374,229.530 631.846,230.059C632.346,230.588 632.596,231.326 632.596,232.273C632.596,233.219 632.346,233.957 631.846,234.486C631.346,235.016 630.679,235.280 629.846,235.280M636.931,235.280C636.069,235.280 635.389,235.016 634.888,234.486C634.388,233.930 634.138,233.192 634.138,232.273C634.138,231.326 634.388,230.588 634.888,230.059C635.389,229.530 636.069,229.265 636.931,229.265C637.792,229.265 638.459,229.530 638.931,230.059C639.431,230.588 639.681,231.326 639.681,232.273C639.681,233.192 639.431,233.930 638.931,234.486C638.431,235.016 637.764,235.280 636.931,235.280M624.177,259.548C624.039,259.548 623.969,259.479 623.969,259.339L623.969,254.703C623.969,254.592 624.039,254.536 624.177,254.536L630.637,254.536L630.637,238.872L636.847,238.872L636.847,254.536L643.099,254.536C643.238,254.536 643.307,254.592 643.307,254.703L643.307,259.339C643.307,259.479 643.238,259.548 643.099,259.548L624.177,259.548M619.176,259.548L619.176,260.217C619.176,263.085 618.384,265.354 616.801,267.025C615.217,268.724 613.105,269.573 610.466,269.573C609.049,269.573 607.743,269.406 606.548,269.072C605.353,268.738 604.103,268.125 602.797,267.234L605.298,263.182C606.020,263.656 606.659,263.976 607.215,264.143C607.798,264.310 608.479,264.393 609.257,264.393C610.368,264.393 611.257,263.962 611.924,263.099C612.619,262.263 612.966,261.205 612.966,259.924L612.966,238.872L619.176,238.872L619.176,254.536L624.594,254.536C624.733,254.536 624.803,254.592 624.803,254.703L624.803,259.339C624.803,259.479 624.733,259.548 624.594,259.548L619.176,259.548M587.418,259.548C587.279,259.548 587.210,259.479 587.210,259.339L587.210,254.703C587.210,254.592 587.279,254.536 587.418,254.536L594.712,254.536L594.712,238.872L600.922,238.872L600.922,259.548L587.418,259.548M590.794,269.991C589.933,269.991 589.252,269.712 588.752,269.155C588.252,268.626 588.002,267.902 588.002,266.983C588.002,266.064 588.252,265.326 588.752,264.769C589.252,264.240 589.933,263.976 590.794,263.976C591.655,263.976 592.322,264.240 592.794,264.769C593.295,265.298 593.545,266.036 593.545,266.983C593.545,267.930 593.295,268.668 592.794,269.197C592.294,269.726 591.628,269.991 590.794,269.991M597.879,269.991C597.018,269.991 596.337,269.712 595.837,269.155C595.337,268.626 595.087,267.902 595.087,266.983C595.087,266.064 595.337,265.326 595.837,264.769C596.337,264.240 597.018,263.976 597.879,263.976C598.740,263.976 599.407,264.240 599.880,264.769C600.380,265.326 600.630,266.064 600.630,266.983C600.630,267.902 600.380,268.626 599.880,269.155C599.379,269.712 598.713,269.991 597.879,269.991M579.249,235.280C578.388,235.280 577.707,235.016 577.207,234.486C576.707,233.930 576.457,233.192 576.457,232.273C576.457,231.326 576.693,230.588 577.166,230.059C577.666,229.530 578.360,229.265 579.249,229.265C580.111,229.265 580.778,229.530 581.250,230.059C581.750,230.588 582.000,231.326 582.000,232.273C582.000,233.192 581.750,233.930 581.250,234.486C580.750,235.016 580.083,235.280 579.249,235.280M570.997,259.548C570.858,259.548 570.789,259.479 570.789,259.339L570.789,254.703C570.789,254.592 570.858,254.536 570.997,254.536L576.207,254.536L576.207,238.872L582.417,238.872L582.417,254.536L587.835,254.536C587.974,254.536 588.043,254.592 588.043,254.703L588.043,259.339C588.043,259.479 587.974,259.548 587.835,259.548L570.997,259.548M555.202,269.573C553.312,269.573 551.673,269.420 550.284,269.113C548.922,268.835 547.602,268.320 546.324,267.568L548.742,263.015C549.881,263.600 550.951,264.004 551.951,264.226C552.951,264.477 553.993,264.602 555.077,264.602C556.660,264.602 557.869,264.185 558.703,263.349C559.564,262.542 559.995,261.525 559.995,260.300L559.995,259.548L555.868,259.548C552.896,259.548 550.603,258.713 548.992,257.042C547.408,255.343 546.616,252.935 546.616,249.816C546.616,247.449 547.186,245.458 548.325,243.843C549.492,242.200 551.076,240.961 553.076,240.125C555.077,239.290 557.341,238.872 559.869,238.872L566.204,238.872L566.204,254.536L571.414,254.536C571.553,254.536 571.622,254.592 571.622,254.703L571.622,259.339C571.622,259.479 571.553,259.548 571.414,259.548L566.204,259.548L566.204,260.300C566.177,263.113 565.204,265.354 563.287,267.025C561.370,268.724 558.675,269.573 555.202,269.573L555.202,269.573M559.995,254.536L559.995,243.885L558.661,243.885C556.883,243.885 555.493,244.386 554.493,245.388C553.493,246.391 552.993,247.811 552.993,249.649C552.993,252.907 554.368,254.536 557.119,254.536L559.995,254.536",en:"M628.800,346.510C628.800,350.897 627.545,354.205 625.034,356.435C622.548,358.640 619.050,359.743 614.541,359.743L607.155,359.743L607.155,333.786L615.345,333.786C618.075,333.786 620.439,334.271 622.438,335.241C624.461,336.210 626.021,337.640 627.118,339.530C628.239,341.396 628.800,343.723 628.800,346.510L628.800,346.510M623.060,346.656C623.060,343.772 622.426,341.663 621.158,340.330C619.891,338.973 618.051,338.294 615.638,338.294L612.676,338.294L612.676,355.199L615.053,355.199C620.391,355.199 623.060,352.351 623.060,346.656L623.060,346.656M640.556,339.494C643.237,339.494 645.285,340.076 646.699,341.239C648.137,342.378 648.856,344.135 648.856,346.510L648.856,359.743L645.053,359.743L643.993,357.053L643.847,357.053C642.994,358.119 642.092,358.895 641.141,359.379C640.191,359.864 638.887,360.106 637.229,360.106C635.450,360.106 633.975,359.597 632.805,358.580C631.635,357.537 631.050,355.950 631.050,353.817C631.050,351.709 631.793,350.158 633.280,349.164C634.767,348.146 636.997,347.589 639.971,347.492L643.445,347.383L643.445,346.510C643.445,345.468 643.164,344.705 642.604,344.220C642.068,343.735 641.312,343.493 640.337,343.493C639.362,343.493 638.411,343.638 637.485,343.929C636.559,344.196 635.633,344.535 634.706,344.947L632.915,341.275C633.987,340.718 635.169,340.282 636.461,339.967C637.778,339.651 639.143,339.494 640.556,339.494L640.556,339.494M641.324,350.618C639.569,350.667 638.350,350.982 637.668,351.563C636.985,352.145 636.644,352.908 636.644,353.854C636.644,354.678 636.888,355.271 637.375,355.635C637.863,355.974 638.497,356.144 639.277,356.144C640.447,356.144 641.434,355.805 642.238,355.126C643.042,354.423 643.445,353.442 643.445,352.181L643.445,350.545L641.324,350.618M664.086,343.965L659.369,343.965L659.369,359.743L653.921,359.743L653.921,343.965L650.923,343.965L650.923,341.348L653.921,339.894L653.921,338.440C653.921,336.743 654.202,335.434 654.762,334.513C655.347,333.568 656.164,332.902 657.212,332.514C658.284,332.126 659.540,331.932 660.978,331.932C662.050,331.932 663.013,332.017 663.866,332.187C664.744,332.357 665.451,332.550 665.987,332.768L664.598,336.731C664.183,336.610 663.732,336.501 663.245,336.404C662.757,336.283 662.197,336.222 661.563,336.222C660.807,336.222 660.247,336.452 659.881,336.913C659.540,337.373 659.369,337.955 659.369,338.658L659.369,339.894L664.086,339.894L664.086,343.965M674.197,355.780C674.806,355.780 675.391,355.720 675.952,355.599C676.512,355.477 677.073,355.332 677.633,355.162L677.633,359.198C677.048,359.440 676.317,359.646 675.440,359.816C674.587,360.009 673.648,360.106 672.624,360.106C671.430,360.106 670.357,359.913 669.407,359.525C668.481,359.137 667.737,358.470 667.177,357.525C666.640,356.556 666.372,355.223 666.372,353.526L666.372,343.965L663.776,343.965L663.776,341.675L666.774,339.857L668.347,335.677L671.820,335.677L671.820,339.894L677.414,339.894L677.414,343.965L671.820,343.965L671.820,353.526C671.820,354.278 672.039,354.847 672.478,355.235C672.917,355.599 673.490,355.780 674.197,355.780L674.197,355.780M688.439,339.494C691.120,339.494 693.168,340.076 694.582,341.239C696.020,342.378 696.739,344.135 696.739,346.510L696.739,359.743L692.936,359.743L691.876,357.053L691.730,357.053C690.877,358.119 689.975,358.895 689.024,359.379C688.073,359.864 686.769,360.106 685.112,360.106C683.332,360.106 681.858,359.597 680.688,358.580C679.518,357.537 678.933,355.950 678.933,353.817C678.933,351.709 679.676,350.158 681.163,349.164C682.650,348.146 684.880,347.589 687.854,347.492L691.327,347.383L691.327,346.510C691.327,345.468 691.047,344.705 690.487,344.220C689.950,343.735 689.195,343.493 688.220,343.493C687.245,343.493 686.294,343.638 685.368,343.929C684.442,344.196 683.515,344.535 682.589,344.947L680.797,341.275C681.870,340.718 683.052,340.282 684.344,339.967C685.660,339.651 687.025,339.494 688.439,339.494L688.439,339.494M689.207,350.618C687.452,350.667 686.233,350.982 685.551,351.563C684.868,352.145 684.527,352.908 684.527,353.854C684.527,354.678 684.771,355.271 685.258,355.635C685.746,355.974 686.379,356.144 687.159,356.144C688.329,356.144 689.317,355.805 690.121,355.126C690.925,354.423 691.328,353.442 691.328,352.181L691.328,350.545L689.207,350.618M712.078,339.530C712.346,339.530 712.663,339.542 713.029,339.567C713.394,339.591 713.687,339.627 713.906,339.676L713.504,344.765C713.333,344.717 713.078,344.680 712.736,344.656C712.419,344.608 712.139,344.583 711.895,344.583C710.969,344.583 710.079,344.753 709.226,345.092C708.373,345.407 707.678,345.928 707.142,346.656C706.630,347.383 706.374,348.376 706.374,349.637L706.374,359.743L700.927,359.743L700.927,339.894L705.058,339.894L705.862,343.238L706.118,343.238C706.703,342.220 707.508,341.348 708.532,340.621C709.555,339.894 710.737,339.530 712.078,339.530M718.862,332.114C719.666,332.114 720.361,332.308 720.946,332.696C721.531,333.059 721.823,333.750 721.823,334.768C721.823,335.762 721.531,336.452 720.946,336.840C720.361,337.228 719.666,337.422 718.862,337.422C718.033,337.422 717.326,337.228 716.741,336.840C716.181,336.452 715.900,335.762 715.900,334.768C715.900,333.750 716.181,333.059 716.741,332.696C717.326,332.308 718.033,332.114 718.862,332.114M721.568,339.894L721.568,359.743L716.120,359.743L716.120,339.894L721.568,339.894M737.199,339.530C739.344,339.530 741.063,340.112 742.355,341.275C743.647,342.414 744.292,344.256 744.292,346.801L744.292,359.743L738.845,359.743L738.845,348.146C738.845,346.716 738.589,345.650 738.077,344.947C737.565,344.220 736.748,343.856 735.627,343.856C733.970,343.856 732.836,344.426 732.227,345.565C731.617,346.680 731.313,348.291 731.313,350.400L731.313,359.743L725.865,359.743L725.865,339.894L730.033,339.894L730.764,342.439L731.057,342.439C731.691,341.421 732.556,340.681 733.653,340.221C734.774,339.760 735.956,339.530 737.199,339.530L737.199,339.530M766.615,349.782C766.615,353.078 765.738,355.623 763.983,357.416C762.252,359.210 759.888,360.106 756.890,360.106C755.037,360.106 753.380,359.707 751.917,358.907C750.479,358.107 749.346,356.944 748.517,355.417C747.688,353.866 747.274,351.987 747.274,349.782C747.274,346.486 748.139,343.953 749.870,342.184C751.600,340.415 753.977,339.530 756.999,339.530C758.876,339.530 760.534,339.930 761.972,340.730C763.410,341.530 764.543,342.693 765.372,344.220C766.201,345.723 766.615,347.577 766.615,349.782L766.615,349.782M752.831,349.782C752.831,351.745 753.148,353.236 753.782,354.253C754.440,355.247 755.500,355.744 756.963,355.744C758.401,355.744 759.437,355.247 760.071,354.253C760.729,353.236 761.058,351.745 761.058,349.782C761.058,347.819 760.729,346.353 760.071,345.383C759.437,344.390 758.389,343.893 756.926,343.893C755.488,343.893 754.440,344.390 753.782,345.383C753.148,346.353 752.831,347.819 752.831,349.782L752.831,349.782",stroke:122.88};function P(){if(crypto.randomUUID)return crypto.randomUUID();let e=crypto.getRandomValues(new Uint8Array(16));return e[6]=64|e[6]&15,e[8]=128|e[8]&63,Array.from(e,(t,n)=>([4,6,8,10].includes(n)?"-":"")+t.toString(16).padStart(2,"0")).join("")}var K=e=>String(e!=null?e:"").replace(/[٠-٩۰-۹]/g,t=>t.charCodeAt(0)&15).replace("٫","."),W=e=>K(e).normalize("NFKD").replace(/[\u0640\u064B-\u065F]/g,"").replace(/ى/g,"ي").replace(/ة/g,"ه").toLowerCase().trim(),p=(e,t)=>{if(!e)throw Error(t)},gt=e=>["KWD","BHD","OMR","JOD","TND","IQD","LYD"].includes(e)?3:2;function ua(e,t="EGP"){let n=gt(t),a=K(e||0).trim();p(new RegExp("^\\d+(?:\\.\\d{1,"+n+"})?$").test(a),"راجع المبلغ وعدد المنازل العشرية");let[i,r=""]=a.split("."),s=Number(i+r.padEnd(n,"0"));return p(Number.isSafeInteger(s)&&s<=1e12,"المبلغ كبير جدًا"),s}var Z=(e,t)=>e.reduce((n,a)=>n+(+a[t]||0),0),$=(e,t)=>new Date(Date.parse(e+"T12:00:00Z")+t*864e5).toISOString().slice(0,10),Tn=new Map;function Ci(e="Africa/Cairo"){return Tn.has(e)||Tn.set(e,new Intl.DateTimeFormat("sv-SE",{timeZone:e})),Tn.get(e).format(new Date)}function ft(e){return new Date(Date.UTC(+e.slice(0,4),+e.slice(5,7),0)).toISOString().slice(0,10)}function Zt(e,t){return p(Number.isSafeInteger(e)&&e>=0&&Number.isInteger(t)&&t>0&&t<=5e3,"راجع المبلغ وعدد الأنصبة"),Array.from({length:t},(n,a)=>Math.floor(e/t)+(a<e%t?1:0))}function In(e,t,n,a){return p(Number.isInteger(n)&&n>=1&&n<=120&&a>0&&a<=366,"راجع عدد الأقساط والفاصل"),Zt(e,n).map((i,r)=>({amount:i,date:$(t,r*a)}))}function xi(e){var t;return W([e.name,e.code,e.phone,e.studentPhone,...(e.parents||[]).map(n=>n.phone),e.token,(t=e.token)==null?void 0:t.split("-").join("")].join(" "))}var En=e=>new Set(Array.from({length:Math.max(e.length-2,0)},(t,n)=>e.slice(n,n+3))),$t=e=>new Intl.DateTimeFormat("en-GB",{timeZone:e,hour:"2-digit",minute:"2-digit"}).format(new Date),qe=e=>+e.slice(0,2)*60+ +e.slice(3,5),Te=["لم يُسجّل","حاضر","متأخر","غائب","غياب بعذر"],On=["بالحصة","بالساعة","باقة","شهري","فترة متجددة","ترم","سنة","درس خاص","مراجعة","كورس مكثف","عائلي"],zn={مالك:"*",مدرس:"read roster attend teach grade report",سكرتير:"read roster book",مساعد:"read attend",محاسب:"read finance pay refund export",مصحح:"read grade","مدير فرع":"read roster attend teach grade report book finance pay refund export",طالب:"read self","ولي أمر":"read self"};function it(e,t,n,a){var i,r;return e.role==="مالك"?!0:n&&e.branch&&e.branch!==n.branch||n&&((i=e.groups)!=null&&i.length)&&!e.groups.includes(n.id)||e.children&&a&&!e.children.includes(a)?!1:((r=zn[e.role])==null?void 0:r.split(" ").includes(t))||!!(t==="pay"&&e.collect)}var Re=(e,t)=>e.start<=t&&(!e.end||e.end>t),Ce=e=>e===1||e===2,st=e=>{let t=e.slice();for(let n=t.length-1;n>0;n--){let a=Math.floor(Math.random()*(n+1));[t[n],t[a]]=[t[a],t[n]]}return t};function ve(e){let t={};for(let n of["fee","paid","cash","wallet","cost","expense","units","due","settled"])t[n]=Z(e,n);return{...t,debt:t.fee-t.paid,profit:t.fee-t.cost-t.expense-t.due,outstanding:t.due-t.settled}}function Ye(e,t,n,a=e.duration){let i=e.price;if(t.special!=null&&t.from<=n&&(i=t.special),e.plan==="بالساعة"&&(i=Math.round(i*a/60)),e.plan==="شهري"&&e.prorate){let r=new Date(Date.UTC(+n.slice(0,4),+n.slice(5,7),0)).getUTCDate();i=Math.round(i*(r-Number(n.slice(-2))+1)/r)}return Math.max(0,Math.round(i*(100-(+t.pct||0))/100)-(t.off||0))}function Pn(e,t){let n=(Date.parse(t.date)-Date.parse(e.date))/864e5*1440+qe(t.time)-qe(e.time);return(n>=0?n-e.duration:-n-t.duration)<(e.branch===t.branch?0:Math.max(e.travel||0,t.travel||0))}var rt=class{constructor(t=[],n=()=>{}){this.save=n,this.data=Object.create(null),this.index=new Map,this.studentTerms=new Map,this.searchIndex=new Map,t.forEach(a=>this.apply(a)),this.user={role:"مالك",id:"owner"}}apply(t){var i;let n=this.data[t.t]||(this.data[t.t]=new Map),a=n.get(t.id);if(a)for(let r of["s","g","l"])a[r]&&((i=this.index.get(a.t+r+a[r]))==null||i.delete(t.id));if(t.t==="student"){for(let r of En(this.studentTerms.get(t.id)||"")){let s=this.searchIndex.get(r);s==null||s.delete(t.id),s!=null&&s.size||this.searchIndex.delete(r)}if(this.studentTerms.delete(t.id),!t.deleted){let r=xi(t);this.studentTerms.set(t.id,r);for(let s of En(r))this.searchIndex.has(s)||this.searchIndex.set(s,new Set),this.searchIndex.get(s).add(t.id)}}if(t.deleted){n.delete(t.id);return}n.set(t.id,t);for(let r of["s","g","l"])if(t[r]){let s=t.t+r+t[r];this.index.has(s)||this.index.set(s,new Map),this.index.get(s).set(t.id,t)}}all(t,n,a){var i;return[...((i=n?this.index.get(t+n+a):this.data[t])==null?void 0:i.values())||[]]}get(t,n){var a;return(a=this.data[t])==null?void 0:a.get(n)}rows(){return Object.values(this.data).flatMap(t=>[...t.values()])}get cfg(){return this.get("settings","config")||{currency:"EGP",tz:"Africa/Cairo"}}day(){return Ci(this.cfg.tz)}require(t,n,a){p(it(this.user,t,n?this.get("group",n):null,a),"غير مصرح بهذا الإجراء")}checkMemberships(t){let n=t.filter(d=>d.t==="member");if(!n.length)return;let a=new Set(n.map(d=>d.id)),i=this.all("member").filter(d=>!a.has(d.id)),r=new Map(this.all("booking").map(d=>[d.id,d]));for(let d of t)d.t==="booking"&&r.set(d.id,d);let s=[...i,...n],o=this.day();for(let d of new Set(n.map(c=>c.g))){let c=s.filter(b=>b.g===d),l=this.get("group",d);if(!l)continue;let f=new Map,h=(b,M)=>f.set(b,(f.get(b)||0)+M);for(let b of c)h(b.start,1),b.end&&h(b.end,-1);for(let b of r.values())b.g===d&&b.status==="مؤقت"&&b.until>=o&&(h(o,1),h($(b.until,1),-1));h(o,0);let g=0;for(let b of[...f.keys()].sort())g+=f.get(b),b>=o&&p(g<=l.capacity,"تجاوز السعة في "+b)}let u=new Map;for(let d of s)u.has(d.s)||u.set(d.s,[]),u.get(d.s).push(d);for(let d of n)if(!(d.end&&d.end<=o))for(let c of u.get(d.s)){if(d.id===c.id||c.end&&c.end<=d.start||d.end&&d.end<=c.start)continue;p(d.g!==c.g,"توجد عضوية أخرى في نفس الفترة");let l=this.all("lesson","g",c.g).filter(f=>!f.cancel&&Re(c,f.date));for(let f of this.all("lesson","g",d.g))f.cancel||!Re(d,f.date)||p(!l.some(h=>Pn(h,f)),"تعارض الطالب مع حصة في "+f.date+" • "+f.time)}}checkGuest(t,n,a){let i=n.id,r=new Set([...this.members(n.g,n.date).map(s=>s.s),...this.all("attendance","l",i).filter(s=>s.state!==0).map(s=>s.s),...this.all("pass").filter(s=>s.booked===i&&s.id!==a).map(s=>s.s)]);p(r.has(t)||r.size<n.terms.capacity,"اكتمل عدد الحصة");for(let s of this.all("member","s",t))p(!this.all("lesson","g",s.g).some(o=>o.id!==i&&!o.cancel&&Re(s,o.date)&&Pn(o,n)),"تعارض مع موعد آخر للطالب");for(let s of this.all("pass","s",t)){let o=this.get("lesson",s.booked);o&&!o.cancel&&s.id!==a&&p(!Pn(n,o),"تعارض مع تعويض محجوز")}}inScope(t){var n;if(this.user.role==="مالك")return!0;if(t.g){let a=this.get("group",t.g);if(!a||!it(this.user,"read",a,t.s))return!1}else if((n=this.user.groups)!=null&&n.length&&["entry","installment"].includes(t.t)||this.user.branch&&["entry","installment"].includes(t.t)&&t.branch!==this.user.branch)return!1;return!t.s||this.visible(t.s)}validateBatch(t,n){var o,u,d,c;this.checkMemberships(t);let a=new Set,i=new Map,r=new Set;for(let l of t)a.add(l.t+"/"+l.id);let s=(l,f)=>!!this.get(l,f)||a.has(l+"/"+f);for(let l of t){if(this.user.role!=="مالك"){if(p((o={read:["follow","user"],roster:["group","student","member","booking","settings","entry","lesson"],attend:["lesson","attendance","layout","note","pass","participation","entry"],teach:["quick","unit","hw","task","lesson","reward","pass"],finance:["student","entry","receipt","order","product","movement","sub","agreement","installment"],grade:["pdf","question","exam","result"],pay:["entry","receipt","order"],book:["booking","entry","receipt"],refund:["entry","receipt"]}[n])==null?void 0:o.includes(l.t),"غير مصرح بتعديل هذا السجل"),l.t==="user"){let g=this.get("user",l.id);p((g==null?void 0:g.invite)&&!g.disabled&&g.expires>Date.now()&&l.invite===null&&l.pin&&Object.keys(g).every(b=>["invite","pin"].includes(b)||l[b]===g[b]),"دعوة غير صالحة")}l.t==="follow"&&p(!this.user.children,"غير مصرح"),l.t==="student"&&this.get("student",l.id)&&p(this.visible(l.id),"طالب خارج النطاق"),l.s&&l.t!=="user"&&!a.has("student/"+l.s)&&p(this.visible(l.s),"طالب خارج النطاق"),n==="pay"&&l.t==="order"&&(this.require("finance",l.g,l.s),p(t.some(g=>g.t==="entry"&&g.item===l.id&&g.paid===l.price&&g.s===l.s),"تسوية غير صحيحة")),l.t==="product"&&this.user.branch&&p(l.branch===this.user.branch,"صنف خارج الفرع"),["order","movement"].includes(l.t)&&this.user.branch&&p(((u=this.get("product",l.product))==null?void 0:u.branch)===this.user.branch,"صنف خارج الفرع"),["entry","installment"].includes(l.t)&&(p(!((d=this.user.groups)!=null&&d.length)||l.g,"اختر مجموعة ضمن نطاق حسابك"),this.user.branch&&!l.g&&(p(!l.branch||l.branch===this.user.branch,"خارج الفرع"),l.branch=this.user.branch));let h=this.get(l.t,l.id);h!=null&&h.g&&this.require(n,h.g,h.s)}for(let[f,h]of[["s","student"],["g","group"],["l","lesson"]])l[f]&&p(s(h,l[f]),"مرجع غير موجود • "+f);if(l.t==="layout"){let f=Object.values(l.map).filter(h=>h&&h!=="X");p(f.length===new Set(f).size,"الطالب مكرر في المقاعد"),p(!Object.keys(l.map).some(h=>l.map[h]&&+h>=l.cols*l.rows),"أفرغ المقاعد خارج الأبعاد الجديدة أولًا")}if(l.t==="pass"&&l.booked){let f=this.get("lesson",l.booked);p(f&&!f.closed&&!f.cancel&&l.until>=f.date&&l.uses.length<l.max,"التعويض غير متاح"),this.require("attend",f.g,l.s),this.checkGuest(l.s,f,l.id)}l.t==="lesson"&&n==="roster"&&this.require("teach",l.g),l.t==="lesson"&&l.cancel&&this.require("teach",l.g),l.t==="attendance"&&p(l.id===l.l+"_"+l.s&&Number.isInteger(l.state)&&l.state>=0&&l.state<=4,"بيانات الحضور غير صالحة"),l.t==="receipt"&&(p(l.number>0&&!r.has(l.number)&&!this.all("receipt").some(f=>f.number===l.number),"رقم إيصال مكرر"),r.add(l.number),this.require("pay")),l.t==="entry"&&(l.source&&n==="attend"?p(a.has("attendance/"+l.source)&&l.l&&l.s&&!l.paid&&!l.cash&&!l.wallet,"تسوية غير مرتبطة بحضور"):l.booking&&n==="roster"?p(a.has("booking/"+l.booking)&&l.wallet===((c=this.get("booking",l.booking))==null?void 0:c.deposit)&&!l.cash,"عربون غير مطابق"):n==="pay"||n==="book"?this.require("pay",l.g,l.s):this.require("finance",l.g,l.s),l.s&&(i.has(l.s)||i.set(l.s,[]),i.get(l.s).push(l)))}for(let[l,f]of i){let h=this.get("student",l),g=ve(f);(h==null?void 0:h.limit)!=null&&g.debt>0&&f.some(b=>b.fee>0)&&p(this.balance(l).debt+g.debt<=h.limit,"تجاوز حد الدين"),g.wallet<0&&p(this.balance(l).wallet+g.wallet>=0,"رصيد المحفظة لا يكفي")}}commit(t,n,a,i=P()){var d;if(this.require(t),this.get("log",i))return!1;this.validateBatch(n,t);let r=new Date().toISOString(),s=this.user.id,o=new Set;for(let c of n){if(this.require(t,c.g,c.s),this.user.role!=="مالك"&&(c.t==="group"&&(p(!this.user.branch||this.user.branch===c.branch,"خارج الفرع"),this.require(t,c.id)),c.t==="user"&&p(c.id===this.user.id||((d=this.get("user",c.id))==null?void 0:d.invite)&&c.invite===null,"غير مصرح"),c.t==="settings"&&p(t==="roster"&&Object.keys(c).every(l=>l==="serial"||c[l]===this.cfg[l]),"إعدادات المالك فقط")),p(!o.has(c.t+c.id),"عملية مكررة"),o.add(c.t+c.id),["entry","receipt","log","movement"].includes(c.t)&&p(!this.get(c.t,c.id),"تم التسجيل من قبل"),c.t==="entry")for(let l of["cash","wallet","fee","cost","due","settled","expense","paid","units"])p(c[l]==null||Number.isSafeInteger(c[l]),"قيمة غير صالحة");c.t==="entry"&&Object.assign(c,{date:c.date||this.day(),currency:this.cfg.currency,box:c.box||this.user.box||"الرئيسية"}),Object.assign(c,{at:r,by:s,op:i})}let u=[...n,{t:"log",id:i,label:a,at:r,by:s,refs:n.map(c=>[c.t,c.id,c.s||"",c.g||""])}];return this.save(u),u.forEach(c=>this.apply(c)),!0}members(t,n=this.day()){return this.all("member","g",t).filter(a=>Re(a,n))}capacity(t,n,a=""){let i=this.get("group",t),r=this.all("booking","g",t).filter(s=>s.id!==a&&s.status==="مؤقت"&&s.until>=n).length;p(this.members(t,n).length+r<i.capacity,"اكتمل العدد • راجع الانتظار")}student(t,n,a={},i=this.day(),r){this.require("roster",n),this.capacity(n,i,r==null?void 0:r.id),p(t.trim(),"اكتب الاسم");let s=P(),o=String(1001+(this.cfg.serial||0)),u=[{...this.cfg,t:"settings",id:"config",serial:+o-1e3},{...a,t:"student",id:s,name:t.trim(),code:o,start:i,token:P()},{t:"member",id:P(),g:n,s,start:i}];return r&&(p(r.status==="مؤقت"&&r.until>=i,"راجع صلاحية الحجز"),u.push({...r,status:"مؤكد",s}),r.deposit&&u.push({t:"entry",id:r.id+"-link",s,g:n,wallet:r.deposit,booking:r.id,label:"تحويل العربون للمحفظة"})),this.commit("roster",u,"تسجيل "+o),s}visible(t){return this.user.role==="مالك"?!0:it(this.user,"read",null,t)&&this.all("member","s",t).some(n=>it(this.user,"read",this.get("group",n.g),t))}search(t,n){let a=W(t),i;for(let s of En(a)){let o=this.searchIndex.get(s);if(!o)return[];(!i||o.size<i.size)&&(i=o)}return(n||(i?Array.from(i,s=>this.get("student",s)):this.all("student"))).filter(s=>{var o;return s&&!s.trash&&(!i||i.has(s.id))&&this.visible(s.id)&&((o=this.studentTerms.get(s.id))==null?void 0:o.includes(a))})}schedule(t,n=[],a=[]){let i=new Set(this.members(t.g,t.date).map(r=>r.s));for(let r of[...this.all("lesson"),...n]){if(r.id===t.id||r.cancel||a.includes(r.id))continue;let s=(Date.parse(r.date)-Date.parse(t.date))/864e5*1440+qe(r.time)-qe(t.time),o=s>=0?s-t.duration:-s-r.duration,u=t.branch!==r.branch?Math.max(t.travel||0,r.travel||0):0;o>=u||(p(!(o<0&&t.branch===r.branch&&t.room&&t.room===r.room),"تعارض القاعة • "+r.date+" "+r.time),p(t.teacher!==r.teacher&&t.g!==r.g,"تعارض المدرس أو الانتقال • "+r.date+" "+r.time),p(!this.members(r.g,r.date).some(d=>i.has(d.s)),"تعارض طالب • "+r.date))}return t}lesson(t,n=this.day(),a=$t(this.cfg.tz),i={}){let r=this.get("group",t);return{t:"lesson",id:P(),g:t,date:n,time:a,tz:this.cfg.tz,teacher:r.teacher||this.cfg.name,branch:r.branch,room:r.room,travel:r.travel,duration:r.duration,terms:{...r},...i}}balance(t,n){return p(this.visible(t),"طالب خارج النطاق"),ve(this.all("entry","s",t).filter(a=>this.inScope(a)&&(!n||a.g===n)))}subscribe(t,n,a,i,r={}){this.require("finance",n,t);let s=this.get("group",n),o=this.get("student",t);p(a<=i,"تاريخ النهاية قبل البداية");let u=s.plan==="عائلي",d=u?[...new Set([t,...r.siblings||[]])]:[t];u&&p(d.length>1&&o.family,"اختر فردين على الأقل بنفس رمز الأسرة"),p(!r.auto||this.user.role==="مالك","التجديد التلقائي للمالك");let c=Ye(s,o,a),l=Zt(c,d.length),f=[],h=u?P():null;d.forEach((g,b)=>{let M=this.get("student",g);p(M&&(!u||M.family===o.family),"رمز الأسرة غير مطابق"),p(this.all("member","s",g).some(D=>D.g===n&&Re(D,a)),"راجع تاريخ العضوية • "+M.name),p(!this.all("sub","s",g).some(D=>D.g===n&&D.start<=i&&D.end>=a),"يوجد اشتراك متداخل • "+M.name);let E=P(),y=s.plan==="باقة"?s.count:0,A={s:g,g:n};f.push({...r,t:"sub",id:E,...A,start:a,end:i,familyId:h,share:l[b],plan:{...s}},{t:"entry",id:E,...A,fee:l[b],units:y,sub:E,label:"اشتراك "+s.plan,terms:s})}),this.commit("finance",f,"اشتراك")}installments(t,n,a,i,r,s,o){this.require("finance",n,t),p(a>=r,"قيمة القسط أقل من أصغر وحدة");let u=P(),d=In(a,i,r,s).map(({date:c,amount:l},f)=>({t:"installment",id:P(),g:n,s:t,amount:l,date:c,series:u,label:o+" • "+(f+1)+" / "+r}));this.commit("finance",d,"جدولة أقساط",u)}postDue(t=this.day()){this.require("finance");let n=this.all("installment").filter(a=>!a.cancel&&a.date<=t&&!this.get("entry",a.id)&&it(this.user,"finance",this.get("group",a.g),a.s)&&this.inScope(a));for(let a of n)try{this.commit("finance",[{t:"entry",id:a.id,series:a.series,fee:a.amount,s:a.s,g:a.g,label:a.label,date:a.date}],"استحقاق قسط","due-"+a.id)}catch(i){if(i.message!=="تجاوز حد الدين")throw i}}renew(t,n=!1){let a=this.get("sub",t);if(this.require("finance",a.g,a.s),p(!a.transferredTo,"نُقلت حقوق الباقة إلى مجموعة أخرى"),this.get("log","renew-"+t)||a.familyId&&this.get("log","family-"+a.familyId))return!1;if(a.familyId){let h=this.all("sub").filter(y=>y.familyId===a.familyId&&y.start===a.start),g=$(a.end,1),b=$(g,(Date.parse(a.end)-Date.parse(a.start))/864e5);p(!n||g<=this.day()&&h.every(y=>y.auto&&(!y.freeze||y.freeze<this.day())),"راجع تجميد الأسرة");let M=P(),E=[];for(let y of h){let A=y.s,D=y.g,I=P();p(this.members(D,g).some(v=>v.s===A)&&!this.all("sub","s",A).some(v=>v.g===D&&v.start>=g),"راجع عضويات واشتراكات الأسرة"),E.push({...y,id:I,familyId:M,start:g,end:b,due:g,previous:y.id,freeze:null},{t:"entry",id:I,s:A,g:D,sub:I,fee:y.share,terms:y.plan,label:"تجديد عائلي"})}return this.commit("finance",E,"تجديد الأسرة","family-"+a.familyId)}let i=$(a.end,1);p(!n||a.auto&&i<=this.day(),"لم يحن الموعد"),p(this.members(a.g,i).some(h=>h.s===a.s),"انتهت العضوية"),p(!this.all("sub","s",a.s).some(h=>h.g===a.g&&h.start>=i),"يوجد اشتراك أحدث");let r=(Date.parse(a.end)-Date.parse(a.start))/864e5,s=a.plan.plan==="شهري"?new Date(Date.UTC(+i.slice(0,4),+i.slice(5,7),0)).toISOString().slice(0,10):$(i,r),o=a.familyId?a.share:Ye(a.plan,this.get("student",a.s),i),u=P(),d=a.carry?Math.max(0,this.remaining(a)):0,c=a.plan.plan==="باقة"?a.plan.count:0,l={s:a.s,g:a.g},f=[{...a,id:u,previous:t,start:i,end:s,due:i,freeze:null},{...l,t:"entry",id:u,sub:u,fee:o,units:c+d,label:"تجديد "+a.plan.plan,terms:a.plan}];return d&&f.push({...l,t:"entry",id:P(),sub:t,units:-d,label:"ترحيل المتبقي",target:u}),this.commit("finance",f,"تجديد","renew-"+t)}remaining(t){return Z(this.all("entry","s",t.s).filter(n=>n.sub===t.id),"units")}unitAccount(t){if((t==null?void 0:t.plan.plan)!=="باقة")return t;let n=new Set;for(;t.transferredTo||t.carry&&this.get("log","renew-"+t.id);){p(!n.has(t.id),"ترحيل دائري"),n.add(t.id);let a=t.transferredTo?this.get("sub",t.transferredTo):this.all("sub","s",t.s).find(i=>i.previous===t.id);p(a&&a.s===t.s&&a.plan.plan==="باقة","تحقق من الاشتراك المرحّل"),t=a}return t}transferable(t,n,a){return this.require("owner"),this.all("sub","s",t).filter(i=>i.g===n&&i.plan.plan==="باقة"&&!i.transferredTo&&i.start<=a&&i.end>=a&&!this.get("log","renew-"+i.id)&&this.remaining(i)>0)}transferPackage(t,n,a,i){this.require("owner");let{s:r,g:s}=t,o=this.get("group",n);p(n!==s&&(o==null?void 0:o.plan)==="باقة","اختر مجموعة جديدة بخطة باقة لترحيل الحصص"),p(this.transferable(r,s,a).includes(t),"الباقة غير متاحة للترحيل"),p(!this.all("sub","s",r).some(l=>l.g===n&&l.start<=t.end&&l.end>=a),"يوجد اشتراك متداخل بالمجموعة الجديدة"),p(!this.all("attendance","s",r).some(l=>l.g===s&&l.date>=a&&l.state&&!this.get("lesson",l.l).cancel),"يوجد حضور بعد تاريخ الترحيل، راجع التاريخ");let u=P(),d=this.remaining(t),c={t:"entry",year:i,s:r,label:"نقل حصص العام السابق"};return[{...t,transferredTo:u,transferredOn:a,auto:!1},{t:"sub",id:u,s:r,g:n,start:a,end:t.end,due:a,plan:{...o},share:0,auto:!1,carry:t.carry,freeze:t.freeze,previous:t.id,year:i},{...c,id:P(),g:s,sub:t.id,units:-d,target:u},{...c,id:P(),g:n,sub:u,units:d,sourceSub:t.id}]}compareYears(t){this.require("owner");let n=t.date,a=s=>{let u=Number(n.slice(0,4))+s+n.slice(4,8)+"01";return u.slice(0,8)+(n.slice(8)<ft(u).slice(8)?n.slice(8):ft(u).slice(8))},i=new Set(t.selected),r=(s,o,u)=>{let d=f=>i.has(f.s)&&f.date>=o&&f.date<u,c=this.all("attendance","g",s).filter(f=>d(f)&&f.state&&!this.get("lesson",f.l).cancel),l=this.all("result","g",s).filter(f=>{var h;return d(f)&&f.status==="مرصود"&&f.max>0&&((h=this.get("exam",f.exam))==null?void 0:h.published)});return{start:o,end:$(u,-1),count:c.length,present:c.filter(f=>Ce(f.state)).length,exams:l.length,avg:l.length?Math.round(l.reduce((f,h)=>f+h.total/h.max,0)*100/l.length):null,amounts:ve(this.all("entry","g",s).filter(d))}};return[r(t.g,a(-1),n),r(t.dest,n,a(1))]}mark(t,n,a=!1,i=""){var l,f,h,g,b;let r=this.get("lesson",t),{g:s,date:o,terms:u}=r;this.require("attend",s),p(!r.closed&&!r.cancel,"الحصة مغلقة"),a&&(this.require("teach",s),n=this.all("attendance","l",t)),p(new Set(n.map(M=>M.s)).size===n.length,"الطالب مكرر في الحصة");let d=new Set(this.members(s,o).map(M=>M.s)),c=[];for(let{s:M,state:E,out:y,makeup:A,trial:D}of n){let I=t+"_"+M,v=this.get("attendance",I),R=this.get("student",M);if(A=A||(v==null?void 0:v.makeup),D=D||(v==null?void 0:v.trial),p(R&&(d.has(M)||A||D||v),"الطالب خارج المجموعة"),(v==null?void 0:v.state)===E&&!y&&!a)continue;!a&&(D||A)&&Ce(E)&&!Ce(v==null?void 0:v.state)&&this.checkGuest(M,r,A);let ie=new Date().toISOString(),te=Ce(E),le=Ce(v==null?void 0:v.state),H=v!=null&&v.subscription?this.get("sub",v.subscription):this.all("sub","s",M).find(ee=>ee.g===s&&ee.start<=o&&ee.end>=o)||this.all("sub","s",M).find(ee=>ee.g===s&&ee.end<o&&ee.grace&&$(ee.end,ee.grace)>=o&&!this.get("log","renew-"+ee.id)),_=(v==null?void 0:v.policy)||(H==null?void 0:H.plan)||u,X=this.unitAccount(H);X&&X.g!==s&&(this.require("attend",X.g,M),p(!H.transferredOn||o<H.transferredOn||a,"الحصص نُقلت للمجموعة الجديدة"));let ye=(l=v==null?void 0:v.rate)!=null?l:Ye(_,R,o,r.duration),Be=!(_.plan==="شهري"&&!H)&&!a&&!D&&!!((f=_.bill)!=null&&f.includes(E));if(A){let ee=this.get("pass",A);p((ee==null?void 0:ee.s)===M&&(a||!ee.booked||ee.booked===t),"تعويض غير صالح");let at=(ee.uses||[]).filter(ht=>ht!==t);te&&!a&&(p(ee.until>=o&&at.length<ee.max,"انتهى حق التعويض"),at.push(t)),c.push({...ee,uses:at,booked:ee.booked===t?"":ee.booked}),ee.paid||(Be=!1)}let Je=0,Fe=0;if(Be)if(H){if(p(!H.freeze||o>H.freeze,"الاشتراك مجمد"),_.plan==="باقة"){if(X.id!==H.id&&!(v!=null&&v.units)){let ee=(b=(h=this.get("entry",H.id))==null?void 0:h.units)!=null?b:(g=this.all("entry","s",M).find(ht=>ht.sub===H.id&&ht.sourceSub))==null?void 0:g.units,at=this.all("attendance","s",M).filter(ht=>ht.subscription===H.id);p(ee+Z(at,"units")>0,"انتهت حصص الدورة الأصلية")}p(this.remaining(X)-((v==null?void 0:v.units)||0)>0,"انتهت الحصص • راجع الباقة"),Fe=-1}}else p(!On.slice(2,7).concat(["كورس مكثف","عائلي"]).includes(_.plan),"فعّل الاشتراك أولًا"),Je=ye;a&&_.retainOnCancel&&!A&&(Je=v.fee||0,Fe=v.units||0);let Ke=Je-((v==null?void 0:v.fee)||0),Yt=Fe-((v==null?void 0:v.units)||0);Ke>0&&R.limit!=null&&p(this.balance(M).debt+Ke<=R.limit,"تجاوز حد الدين"),(Ke||Yt)&&c.push({t:"entry",id:P(),s:M,l:t,g:(X==null?void 0:X.g)||s,sub:X==null?void 0:X.id,reason:a?i:void 0,fee:Ke,units:Yt,label:a?"إلغاء حصة":v?"تسوية حضور":"حصة",terms:_,source:I}),c.push({t:"attendance",id:I,s:M,g:s,l:t,date:o,state:E,policy:_,rate:ye,subscription:H==null?void 0:H.id,units:Fe,fee:Je,trial:D,makeup:A,enter:te?le?v.enter:ie:null,exit:te?y?v.exit||ie:v==null?void 0:v.exit:null,late:E===2?(v==null?void 0:v.state)===2?v.late:Math.max(0,qe($t(r.tz))-qe(r.time)):0})}if(a){for(let M of this.all("pass").filter(E=>E.booked===t&&!c.some(y=>y.t==="pass"&&E.id===y.id)))c.push({...M,booked:""});c.push({...r,cancel:!0,cancelReason:i})}c.length&&this.commit("attend",c,a?"إلغاء وتسوية":"الحضور")}openCharges(t){var s;this.require("pay",null,t),p(this.visible(t),"طالب خارج النطاق");let n=this.all("entry","s",t).filter(o=>this.inScope(o)),a=new Map,i=new Map,r=0;for(let o of n){if(o.item){let d=this.get("order",o.item);o.fee>0&&d&&!d.returned&&d.price>d.paid&&a.set(o.id,{...o,left:d.price-d.paid});continue}o.fee>0&&a.set(o.id,{...o,left:o.fee});let u=o.appliedTo||o.reverse&&((s=this.get("entry",o.reverse))==null?void 0:s.appliedTo);u?i.set(u,(i.get(u)||0)+(o.paid||0)):r+=o.paid||0,o.fee<0&&(r-=o.fee)}for(let o of a.values()){if(o.item)continue;o.left-=i.get(o.id)||0;let u=Math.max(0,Math.min(o.left,r));r-=u,o.left-=u}return[...a.values()].filter(o=>o.left>0)}refundable(t){if(t!=null&&t.item||!(t!=null&&t.receipt)||t.label!=="سداد"||!(t.cash>0))return 0;let n=this.all("entry","s",t.s).filter(a=>a.reverse===t.id);return t.cash+Z(n,"cash")}payment(t,n,a="",i=P(),r=[],s="تحصيل",o="pay"){var f;if(this.get("log",i))return;p(t.every(h=>this.get("student",h.s)),"طالب غير صالح");let u=[],d=[],c=new Set,l=new Map;for(let h of t){p(this.visible(h.s),"غير مصرح بالتحصيل للطالب");let{s:g,g:b,l:M,value:E,type:y="سداد"}=h,A=l.get(g)||this.balance(g);p(Number.isSafeInteger(E)&&E>0,"أدخل مبلغًا موجبًا");let D={t:"entry",id:P(),receipt:i,label:y,s:g,g:b,l:M,method:n,ref:a,item:h.item,box:h.box};if(h.appliedTo){p(["سداد","محفظة"].includes(y)&&!c.has(h.appliedTo),"توزيع غير صحيح");let v=this.openCharges(g).find(R=>R.id===h.appliedTo);if(p(v&&v.left>=E&&v.g===b,"راجع قيمة البند والمبلغ المتبقي"),c.add(v.id),D.appliedTo=v.id,D.detail=v.label,v.item){let R=this.get("order",v.item);this.require("finance",b,g),p(E===v.left,"سدّد المتبقي على النسخة بالكامل"),D.item=v.item,d.push({...R,paid:R.price,status:"مكتمل",walletPaid:y==="محفظة"})}}if(y==="إيداع")D.cash=E,D.wallet=E;else if(y==="استرداد محفظة")this.require("refund",b,g),p(A.wallet>=E,"الرصيد غير كافٍ"),D.wallet=-E,D.cash=-E;else if(y==="رد سداد"){this.require("refund",b,g);let v=this.get("entry",h.reverse);p(v&&v.s===g&&v.g===b&&((f=h.reason)==null?void 0:f.trim()),"حدد إيصال السداد والسبب"),this.require("refund",v.g,g),p(this.refundable(v)+Z(u.filter(R=>R.reverse===v.id),"cash")>=E&&A.paid>=E,"أكبر من المدفوع المتاح"),D.reverse=v.id,D.reason=h.reason,D.paid=-E,D.cash=-E}else y==="محفظة"?(p(A.wallet>=E&&A.debt>=E,"راجع الرصيد والمستحق"),D.paid=E,D.wallet=-E):y==="إعفاء"?(this.require("finance",b,g),p(A.debt>=E,"أكبر من الدين"),D.fee=-E):(p(y==="سداد","بند غير معروف"),D.cash=E,D.paid=E);let I=ve([A,D]);l.set(g,I),u.push({...D,after:I.debt})}return p(u.length,"أدخل التوزيع"),u.every(h=>h.label==="محفظة")&&(n="من رصيد الدفتر"),u.every(h=>h.label==="إعفاء")&&(n="دون تحصيل"),this.commit(o,[...r,...d,...u,{t:"receipt",id:i,number:this.all("receipt").length+1,method:n,ref:a,label:s,items:u}],s,i),i}};function _t(e,t){let n=e.get("product",t),a=e.all("movement").filter(i=>i.product===t);return n.initial+Z(a,"qty")}function Nn(e,t,n){var b;let{id:a,s:i,g:r,l:s,product:o}=t,u=e.get("product",o);p(u,"اختر صنفًا");let d=e.get("order",a);p(!d||d===t||d.op===t.op&&d.product===o&&d.s===i,"راجع حالة النسخة الحالية");let c=[],l={...t,t:"order"},f=(M,E)=>c.push({t:"entry",id:P(),s:i,g:r,l:s,item:a,label:M,...E}),h=M=>{p(_t(e,o)+M>=0,"المخزون لا يكفي"),c.push({t:"movement",id:P(),product:o,qty:M,order:a,label:n})};if(p(!t.returned,"تم الرد"),n==="رد")e.require("refund",r,i),p(t.sold,"لم يتم البيع"),t.delivered&&h(1),f("مرتجع "+u.name,{cost:t.delivered?-u.cost:0,fee:-t.price,cash:t.walletPaid?0:-t.paid,wallet:t.walletPaid?t.paid:0,paid:-t.paid}),l.returned=!0;else{let M=["تسليم آجل","تسليم ودفع","مجاني","تسليم","تسليم من المحفظة"].includes(n),E=["تسليم من المحفظة","من المحفظة"].includes(n),y=E||["تسليم ودفع","دفع"].includes(n);M&&(p(!t.delivered,"سبق التسليم"),h(-1),l.delivered=!0),y&&p(!t.paid,"سبق السداد"),(M||y)&&(l.price=(b=t.price)!=null?b:n==="مجاني"?0:u.price,E&&(p(e.balance(i).wallet>=l.price,"الرصيد غير كافٍ"),l.walletPaid=!0),l.sold=!0,l.paid=y?l.price:t.paid||0,f(u.name+" • "+n,{fee:t.sold?0:l.price,cost:M?u.cost:0,cash:y&&!E?l.price:0,wallet:E?-l.price:0,paid:y?l.price:0}))}l.status=l.returned?"مرتجع":l.sold?l.delivered?l.price?l.paid?"مكتمل":"استلم ولم يدفع":"مجاني":"مدفوع بانتظار التسليم":"حجز";let g=c.find(M=>M.t==="entry");if(g&&l.returned){let M=e.all("entry","s",i).find(E=>E.item===a&&E.paid>0);M&&(g.reverse=M.id)}if(g&&(g.paid||g.cash)){let M=P();g.receipt=M,g.after=e.balance(i).debt+(g.fee||0)-(g.paid||0),c.push({t:"receipt",id:M,number:e.all("receipt").length+1,items:[g],method:l.walletPaid?"من رصيد الدفتر":"نقد",ref:u.name,label:n})}e.commit("finance",[l,...c],n,a+"-"+n)}function pa(e,t,n,a){let i=e.all("entry").filter(o=>o.g===t.g&&o.date>=n&&o.date<=a&&!o.partner&&!o.internal&&(!o.item||t.items)),r=e.all("lesson","g",t.g).filter(o=>o.closed&&!o.cancel&&o.date>=n&&o.date<=a),s={التحصيل:Z(i,"cash")/100,الاستحقاق:Z(i,"fee")/100,الحضور:r.reduce((o,u)=>o+e.all("attendance","l",u.id).filter(d=>Ce(d.state)&&!d.trial).length,0),الحصة:r.length,الساعة:Z(r,"duration")/60,ثابت:1,تسجيل:e.all("member","g",t.g).filter(o=>o.start>=n&&o.start<=a).length}[t.base];return Math.round(s*t.rate)}function ha(e){return Object.fromEntries(["A","B","C","D"].map(t=>[t,(t==="A"?e:st(e)).map(n=>{let a=n.options.map((r,s)=>s),i=t==="A"||!n.mix?a:st(a);return{...n,options:i.map(r=>n.options[r]),key:n.options.length?String(i.indexOf(+n.key-1)+1):n.key}})]))}function ma(e,t){let n=e.map((a,i)=>{let r=t[i];return a.options.length?(p(String(r)==="0"||a.options[+r-1]!=null,"راجع الاختيارات"),a.key===String(r)?a.points:0):(p(r!==""&&r!=null&&+r>=0&&+r<=a.points,"راجع درجة السؤال "+(i+1)),+r)});return{scores:n,total:n.reduce((a,i)=>a+i,0),max:Z(e,"points")}}function fa(e){let t=e.filter(n=>n.total!=null&&n.status==="مرصود").sort((n,a)=>a.total-n.total);return t.map((n,a)=>({...n,rank:t.findIndex(i=>i.total===n.total)+1}))}function ga(e,t,n){let a=2166136261;for(let i of e+":"+t+":"+n)a=Math.imul(a^i.charCodeAt(0),16777619);return(a>>>0).toString(2).padStart(32,"0")}var wa=[[50,50],[950,50],[950,1350],[50,1350]],Wt=(e,t)=>[260+155*t,230+45*e];function Fn(e,t){let n=e.models[t],a=n.length;p(a>0&&a<=24&&n.every(s=>s.options.length>=2&&s.options.length<=5),"القالب يدعم من ١ إلى ٢٤ سؤال اختيار، من ٢ إلى ٥ بدائل");let i=document.createElement("canvas");i.width=1e3,i.height=1400;let r=i.getContext("2d");r.fillStyle="#fff",r.fillRect(0,0,1e3,1400),r.fillStyle="#000";for(let[s,o]of wa)r.fillRect(s-22,o-22,44,44);return r.textAlign="center",r.font="bold 27px Cairo",r.fillText("نموذج "+t+"   •   "+e.id.slice(0,8)+"   •   "+a+" أسئلة",500,74),[...ga(e.id,t,a)].forEach((s,o)=>{+s&&r.fillRect(110+o*25,110,16,16)}),r.font="22px Cairo",r.fillText("الاسم .....................................     ظلّل دائرة واحدة بالكامل لكل سؤال",500,170),n.forEach((s,o)=>{r.fillText(o+1,120,Wt(o,0)[1]+7),s.options.forEach((u,d)=>{let[c,l]=Wt(o,d);r.beginPath(),r.arc(c,l,14,0,Math.PI*2),r.lineWidth=2,r.stroke(),r.fillText(d+1,c-37,l+7)})}),i}function Mi([e,t,n,a]){let i=t[0]-n[0],r=t[1]-n[1],s=a[0]-n[0],o=a[1]-n[1],u=e[0]-t[0]+n[0]-a[0],d=e[1]-t[1]+n[1]-a[1],c=i*o-s*r;p(Math.abs(c)>1e3,"علامات غير واضحة");let l=(u*o-s*d)/c,f=(i*d-u*r)/c;return(h,g)=>{let b=(h-50)/900,M=(g-50)/1300,E=1+l*b+f*M;return[0,1].map(y=>Math.round((e[y]*(1-b-M)+t[y]*(1+l)*b+a[y]*(1+f)*M)/E))}}function ya(e,t,n){let a=e.width,i=e.height,r=e.getContext("2d",{willReadFrequently:!0}),s=t.models[n];p(a>=500&&i>=680&&a<i&&a*i<=5e6,"صورة رأسية واضحة مطلوبة");let o=r.getImageData(0,0,a,i).data,u=new Uint8Array(a*i);for(let h=0;h<u.length;h++)u[h]=(o[4*h]+o[4*h+1]*2+o[4*h+2])/4;let d=wa.map(([h,g])=>{let b=h<500?0:Math.floor(a*.75),M=g<700?0:Math.floor(i*.77),E=b+Math.floor(a*.25),y=M+Math.floor(i*.23),A=Math.max(6,Math.round(a*.013)),D=0,I;for(let te=M+A*2;te<y-A*2;te+=2)for(let le=b+A*2;le<E-A*2;le+=2){let H=0,_=0;for(let ye=-1;ye<=1;ye++)for(let Be=-1;Be<=1;Be++)H+=u[(te+ye*A)*a+le+Be*A],(ye||Be)&&(_+=u[(te+ye*A*2)*a+le+Be*A*2]);let X=_/8-H/9;X>D&&(D=X,I=[le,te])}p(D>105,"تعذر تحديد المربعات الأربعة");let v=0,R=0,ie=0;for(let te=I[1]-A*2;te<=I[1]+A*2;te++)for(let le=I[0]-A*2;le<=I[0]+A*2;le++)u[te*a+le]<125&&(v+=le,R+=te,ie++);return p(ie>6*A*A,"تعذر قراءة علامة المحاذاة"),[v/ie,R/ie]}),c=Mi(d);function l(h,g,b){let M=0,E=0;for(let y=-b;y<=b;y+=2)for(let A=-b;A<=b;A+=2){let[D,I]=c(h+y,g+A);E+=u[I*a+D],M++}return E/M}let f=Array.from({length:32},(h,g)=>l(118+g*25,118,4)<130?"1":"0").join("");return p(f===ga(t.id,n,s.length),"الورقة غير مقروءة أو النموذج غير مطابق"),s.map((h,g)=>{let b=h.options.map((I,v)=>{let[R,ie]=Wt(g,v);return l(R,ie,7)/Math.max(1,l(R+25,ie,4))}),M=b.map((I,v)=>I<.46?v+1:0).filter(Boolean),E=b.some(I=>I>=.46&&I<.79)?"ثقة منخفضة":M.length>1?"متعددة":M.length?"":"فارغة",y=document.createElement("canvas");y.width=780,y.height=42;let A=y.getContext("2d"),D=A.createImageData(780,42);for(let I=0;I<780*42;I++){let[v,R]=c(117+I%780,Wt(g,0)[1]-21+Math.floor(I/780));D.data.fill(u[R*a+v],4*I,4*I+3),D.data[4*I+3]=255}return A.putImageData(D,0,0),{reason:E,answer:E?"":M[0],crop:y.toDataURL()}})}var Xe=new TextEncoder,Jt=new TextDecoder;function Qe(e){let t="";for(let n=0;n<e.length;n+=16384)t+=String.fromCharCode(...e.slice(n,n+16384));return btoa(t)}var wt=e=>Uint8Array.from(atob(e),t=>t.charCodeAt(0));async function Kt(e,t,n=31e4){let a=await crypto.subtle.importKey("raw",Xe.encode(e),"PBKDF2",!1,["deriveBits"]);return new Uint8Array(await crypto.subtle.deriveBits({name:"PBKDF2",salt:t,iterations:n,hash:"SHA-256"},a,256))}async function ba(e,t){let n=crypto.getRandomValues(new Uint8Array(16)),a=crypto.getRandomValues(new Uint8Array(12)),i=await crypto.subtle.importKey("raw",await Kt(t,n),"AES-GCM",!1,["encrypt"]),r=await crypto.subtle.encrypt({name:"AES-GCM",iv:a},i,Xe.encode(JSON.stringify({schema:2,rows:e})));return Xe.encode(JSON.stringify({salt:Qe(n),iv:Qe(a),body:Qe(new Uint8Array(r))}))}async function ka(e,t){var f;let n=JSON.parse(Jt.decode(e)),a=wt(n.iv),i=await crypto.subtle.importKey("raw",await Kt(t,wt(n.salt)),"AES-GCM",!1,["decrypt"]),{schema:r,rows:s}=JSON.parse(Jt.decode(await crypto.subtle.decrypt({name:"AES-GCM",iv:a},i,wt(n.body))));p([1,2].includes(r)&&Array.isArray(s)&&s.some(h=>h.t==="settings"&&h.id==="config"&&h.name),"نسخة غير متوافقة");let o=new Set;for(let h of s)p(/^[a-zA-Z]+$/.test(h.t)&&typeof h.id=="string"&&!o.has(h.t+"/"+h.id),"سجل غير صالح"),o.add(h.t+"/"+h.id);let u=new Set,d=new Set,c=new Set,l=s.find(h=>h.t==="settings"&&h.id==="config");p(l&&/^[A-Z]{3}$/.test(l.currency)&&l.tz,"إعدادات العملة أو التوقيت غير صالحة"),new Intl.DateTimeFormat("ar",{timeZone:l.tz}).format(new Date);for(let h of s){if(p(!h.deleted,"سجل محذوف غير متوقع"),h.t==="student"&&(p(/^\d+$/.test(h.code)&&!u.has(h.code)&&h.name,"كود طالب مكرر أو غير صالح"),u.add(h.code)),h.t==="entry"){p(h.currency===l.currency,"عملة مختلفة");for(let g of["fee","cash","wallet","units","due","cost","paid","expense","settled"])p(h[g]==null||Number.isSafeInteger(h[g]),"قيمة مالية غير سليمة");h.receipt&&p(o.has("receipt/"+h.receipt),"إيصال غير موجود")}if(h.t==="receipt"){p(Number.isInteger(h.number)&&h.number>0&&!d.has(h.number)&&((f=h.items)==null?void 0:f.length),"رقم إيصال مكرر أو غير صالح"),d.add(h.number);for(let g of h.items)p(o.has("entry/"+g.id)&&g.receipt===h.id,"عدم اتساق الإيصال مع الدفتر")}h.t==="attendance"&&(p(h.id===h.l+"_"+h.s&&!c.has(h.id)&&[0,1,2,3,4].includes(h.state),"بيانات حضور غير صالحة"),c.add(h.id)),h.l&&p(o.has("lesson/"+h.l),"حصة مفقودة"),h.s&&p(o.has("student/"+h.s),"طالب مفقود"),h.g&&p(o.has("group/"+h.g),"مجموعة مفقودة")}return s}function Et(e,t,n){if(window.Device)return Device.exportFile(e,t,Qe(n));let a=document.createElement("a");a.download=e,a.href=URL.createObjectURL(new Blob([n],{type:t})),a.click(),setTimeout(()=>URL.revokeObjectURL(a.href),3e4)}function va(e){return Xe.encode("\uFEFF"+e.map(t=>t.map(n=>'"'+String(n!=null?n:"").replace(/^([\s]*[=+@-])/,"'$1").split('"').join('""')+'"').join(",")).join(`\r
`))}function Si(e){let t=[],n=[],a="",i=!1,r=e.split(`
`)[0].includes(";")?";":",";e=e.replace(/^\uFEFF/,"")+`
`;for(let s=0;s<e.length;s++){let o=e[s];o==='"'?i&&e[s+1]==='"'?(a+='"',s++):i=!i:!i&&(o===r||o===`
`)?(n.push(a.trim()),a="",o===`
`&&(n.some(Boolean)&&t.push(n),n=[])):o!=="\r"&&(a+=o)}return p(!i,"علامات تنصيص غير مكتملة"),t}function Ca(e){let t=s=>String(s!=null?s:"").split("&").join("&amp;").split("<").join("&lt;").split(">").join("&gt;"),n="http://schemas.openxmlformats.org/",a=n+"spreadsheetml/2006/main",i=n+"officeDocument/2006/relationships",r=(s,o)=>Xe.encode('<Relationships xmlns="'+n+'package/2006/relationships"><Relationship Id="rId1" Type="'+i+"/"+s+'" Target="'+o+'"/></Relationships>');return fflate.zipSync({"[Content_Types].xml":Xe.encode('<Types xmlns="'+n+'package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/></Types>'),"_rels/.rels":r("officeDocument","xl/workbook.xml"),"xl/workbook.xml":Xe.encode('<workbook xmlns="'+a+'" xmlns:r="'+i+'"><sheets><sheet name="كشف" sheetId="1" r:id="rId1"/></sheets></workbook>'),"xl/_rels/workbook.xml.rels":r("worksheet","worksheets/sheet1.xml"),"xl/worksheets/sheet1.xml":Xe.encode('<worksheet xmlns="'+a+'"><sheetViews><sheetView workbookViewId="0" rightToLeft="1"/></sheetViews><sheetData>'+e.map((s,o)=>'<row r="'+(o+1)+'">'+s.map((u,d)=>'<c r="'+String.fromCharCode(65+d)+(o+1)+'" t="inlineStr"><is><t>'+t(u)+"</t></is></c>").join("")+"</row>").join("")+"</sheetData></worksheet>")})}function xa(e){if(e[0]!==80||e[1]!==75)return Si(Jt.decode(e));let t=0,n=fflate.unzipSync(e,{filter:r=>(t+=r.originalSize,p(t<25e6,"الملف كبير"),/xl\/(sharedStrings|worksheets\/sheet1)\.xml$/.test(r.name))}),a=(r,s)=>[...new DOMParser().parseFromString(Jt.decode(n["xl/"+r+".xml"]||new Uint8Array),"application/xml").getElementsByTagName(s)],i=a("sharedStrings","si").map(r=>r.textContent);return a("worksheets/sheet1","row").map(r=>{let s=[];for(let o of r.children){let u=[...(o.getAttribute("r")||"").replace(/\d/g,"")].reduce((d,c)=>d*26+c.charCodeAt(0)-64,0)-1;p(u>=0&&u<200,"راجع عدد الأعمدة"),s[u]=o.getAttribute("t")==="s"?i[+o.textContent]:o.textContent}return s})}function Ma(e,t,n){let a=new Set(n.map(u=>W(u.name))),i=new Set(n.map(u=>u.phone).filter(Boolean)),r=[],s=[],o=new Set(n.map(u=>u.importKey).filter(Boolean));return e.forEach((u,d)=>{var b;let c=(b=u[t.name])==null?void 0:b.trim(),l=K(u[t.phone]||"").replace(/[\s-]/g,""),f=u[t.grade]||"",h=JSON.stringify([c,l,f,u[t.code]||""]),g=c?l&&!/^\+?\d{7,15}$/.test(l)?"رقم غير صحيح":o.has(h)?"صف مستورد من قبل":"":"الاسم مطلوب";g?s.push([d+2,c,l,g]):(o.add(h),r.push({name:c,phone:l,grade:f,importKey:h,similar:a.has(W(c))||i.has(l)}),a.add(W(c)),l&&i.add(l))}),{accepted:r,errors:s}}var Sa={house:`<svg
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
`};document.title=fe.name;for(let[e,t]of Object.entries({primary:fe.primary,night:fe.night,accent:fe.accent,bg:fe.background}))document.documentElement.style.setProperty("--brand-"+e,t);var ae=e=>document.querySelector(e),jt=ae("#app"),z=ae("dialog"),O=window.Device,k=e=>String(e!=null?e:"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),Ae=e=>Sa[e]||"",me=e=>'<div class="empty">'+k(e)+"</div>",ue=e=>'<span class="chip">'+k(e)+"</span>",Zn=e=>JSON.parse(O?O.read(e):localStorage.getItem(e)||"[]");function an(e,t,n=!1){if(O)p(O.save(e,JSON.stringify(t),n),"لم يتم الحفظ • تحقق من مساحة الجهاز");else{let a=new rt(n?[]:Zn(e));t.forEach(i=>a.apply(i)),localStorage.setItem(e,JSON.stringify(a.rows()))}}var m,oe="main",We=[],Ve=!1,Pt=matchMedia("(prefers-color-scheme:dark)").matches,ke=!1,Ht=new Map,La=0,ot=0,Ea,ja,Gt=Date.now(),Xt,B=(...e)=>{let t=m.all(...e);return["exam","unit","hw","question","pdf","booking","product","schoolgrade"].includes(e[0])?t.filter(n=>!n.archived):t},S=(...e)=>m.get(...e),q=()=>m.cfg,j=()=>m.day(),gn=()=>$t(q().tz),L=(e,t,n)=>it(m.user,e,S("group",t),n),Y=()=>m.user.role==="مالك",Pe=()=>!!m.user.children,F=()=>B("group").filter(e=>L("read",e.id)&&!e.archived&&(!Pe()||B("member","g",e.id).some(t=>L("read",e.id,t.s)))),we=(e,t=j())=>m.members(e,t).map(n=>S("student",n.s)).filter(n=>n&&!n.trash&&L("read",e,n.id)),je=()=>{let e=new Set(F().flatMap(t=>B("member","g",t.id).map(n=>n.s)));return B("student").filter(t=>!t.trash&&L("read",null,t.id)&&(Y()||e.has(t.id)))},ge=(e,t)=>(m.require("read",null,t),p(Y()||B("member","s",t).some(n=>L("read",n.g,t)),"خارج نطاق الحساب"),B(e,"s",t).filter(n=>m.inScope(n))),J=e=>S("group",e)?tt(S("group",e)):"عام",se=e=>{var t;return((t=S("student",e))==null?void 0:t.name)||"عام"},rn=e=>ua(e,q().currency),xe=e=>(e/10**gt(q().currency)).toFixed(gt(q().currency)),T=e=>Ve?"••••":xe(e||0).replace(/\.0+$/,"")+" "+(q().currency==="EGP"?"ج.م":q().currency),Dt=e=>(Ht.set(++La,e),La);function w(e,t,n="",a="soft"){return'<button type="button" class="'+a+'" data-a="'+Dt(t)+'">'+Ae(n)+k(e)+"</button>"}var pe=(e,t,n="plus")=>w(e,t,n,"primary full"),Ze=(e,t,n)=>'<button type="button" class="icon" aria-label="'+k(t)+'" data-a="'+Dt(n)+'">'+Ae(e)+"</button>",N=(e,t,n,a="book-open",i="",r="")=>'<button type="button" class="tile" data-a="'+Dt(n)+'"><span class="ic '+r+'">'+Ae(a)+'</span><span class="grow"><strong>'+k(e)+"</strong><small>"+k(t)+"</small></span>"+i+Ae("chevron-left")+"</button>",Ee=new Set;function Pa(){document.querySelectorAll("#pickBar [data-a]").forEach(e=>Ht.delete(+e.dataset.a))}var Nt,yt,Ct=0;function xt(e){return'data-kind="'+k(e.t)+'" data-record="'+k(e.id)+'"'}function De(e,...t){return N(...t).replace("<button ",()=>"<button "+xt(e)+" ")}function wn(e){return ke||z.open||!jt.contains(e)?null:e.closest("[data-record]")||e.closest("main .tile")}function bt(){var e;clearTimeout(Nt),yt=null;for(let t of Ee)t.classList.remove("picked");Ee.clear(),Pa(),(e=ae("#pickBar"))==null||e.remove(),document.body.classList.remove("picking")}function Ia(e){let t=[...Ee][0];if(t&&t.dataset.kind!==e.dataset.kind)return Ne("حدّد عناصر من نفس النوع");Ee.has(e)?(Ee.delete(e),e.classList.remove("picked")):(Ee.add(e),e.classList.add("picked")),Oa()}document.addEventListener("pointerdown",e=>{clearTimeout(Nt),Ct=0;let t=wn(e.target);!t||e.button!==0||!e.isPrimary||(yt=[e.clientX,e.clientY],Nt=setTimeout(()=>{!t.isConnected||ke||z.open||(Ct=1/0,Ia(t))},510))});document.addEventListener("pointermove",e=>{yt&&Math.hypot(e.clientX-yt[0],e.clientY-yt[1])>10&&clearTimeout(Nt)});for(let e of["pointerup","pointercancel","scroll"])document.addEventListener(e,()=>{clearTimeout(Nt),yt=null,Ct===1/0&&(Ct=Date.now()+650)},!0);document.addEventListener("contextmenu",e=>{wn(e.target)&&e.preventDefault()});document.addEventListener("click",e=>{let t=wn(e.target);!t||!Ee.size&&Date.now()>Ct||(e.preventDefault(),e.stopImmediatePropagation(),Date.now()>Ct&&Ia(t))},!0);function Oa(){if(!Ee.size)return bt();let e=[...Ee],t=e[0],n=t.dataset.kind,a=[...new Set(e.map(c=>S(n,c.dataset.record)).filter(Boolean))],i=e.length===1,r=a[0],s=ae("#pickBar")||document.createElement("aside");s.id="pickBar",s.setAttribute("aria-label","إجراءات التحديد"),document.body.classList.add("picking"),Pa();let o=[];function u(c,l,f="soft"){o.push(w(c,()=>(bt(),l()),"",f))}let d=t.matches("[data-a]")?t:t.querySelector(".tile,[data-a]");i&&n==="student"?u("الملف",()=>C(ze,r.id)):i&&d&&n!=="schoolgrade"&&u("فتح",()=>d.click()),Y()&&a.length&&(n==="group"&&(i&&u("تعديل",()=>_e(r)),u("نقل لسنة أو ترم",()=>Da(a,!1)),u("نسخ بدون طلاب",()=>Da(a,!0))),n==="schoolgrade"&&i&&u("تعديل الاسم",()=>x("تعديل الصف",[["name","اسم الصف","text",r.name,!0]],c=>{p(!Mt().some(l=>l!==r.name&&W(l)===W(c.name)),"الصف موجود"),m.commit("owner",[{...r,name:c.name},...B("group").filter(l=>Le(l)===r.name).map(l=>({...l,grade:c.name}))],"تعديل الصف")})),n==="student"&&(i&&u("تعديل",()=>Vt(null,r)),u("تصدير كشف",()=>ct("طلاب محددون",[un,...a.map(c=>[c.name,c.phone||"",c.grade||"",c.code])]))),n==="lesson"&&i&&!r.started&&!r.closed&&u("تعديل الموعد",()=>dn(r.g,r,r.date)),Object.hasOwnProperty.call(sn,n)&&u("حذف",()=>Li(a),"warn")),n==="user"&&Y()&&u("إيقاف الوصول",()=>G("إيقاف الوصول","سيتم إيقاف الحسابات المحددة وإلغاء الدعوات المعلقة.",()=>m.commit("owner",a.map(c=>({...c,disabled:!0,expires:0})),"إيقاف حسابات"))),n==="receipt"&&Y()&&u("تصدير",()=>ct("إيصالات محددة",[["رقم الإيصال","الطريقة","المبلغ"],...a.map(c=>[c.number,c.method,T(Z(c.items,"cash"))])])),n==="entry"&&Y()&&u("تصدير",()=>ct("عمليات محددة",[["التاريخ","البيان","القيمة"],...a.map(c=>[c.date,c.label,T(c.cash||c.fee||c.paid)])])),L("export")&&u("مشاركة العناوين",()=>Ut(e.map(c=>{var l;return((l=c.querySelector("strong,h3"))==null?void 0:l.textContent)||c.innerText.split(`
`)[0]}).join(`
`))),s.innerHTML=he("تم تحديد "+e.length,U(w("تحديد الكل",()=>{n==="student"&&(de!=null&&de.showAll)&&de.showAll();for(let c of jt.querySelectorAll("main [data-record],main .tile")){let l=wn(c);l&&l.dataset.kind===n&&l.getClientRects().length&&(Ee.add(l),l.classList.add("picked"))}Oa()},"","link"),w("إلغاء",bt,"","link")))+U(...o),s.isConnected||document.body.append(s)}var sn={booking:"حجز",product:"مذكرة",schoolgrade:"صف",group:"مجموعة",lesson:"حصة",question:"سؤال",hw:"واجب",exam:"امتحان",pdf:"ملف",unit:"درس",student:"طالب"},Gn=e=>e.t==="lesson"?J(e.g)+" • "+e.date+" "+e.time:e.t==="group"?tt(e):e.name;function Li(e){m.require("owner");let t=e[0].t,n={student:"سيتم إيقاف عضويات الطالب في كل المجموعات من الغد، مع حفظ الحساب والحضور. الاسترجاع يعيد الملف فقط.",group:"ستختفي المجموعات وتتوقف مواعيدها المقبلة. ستبقى ملفات الطلاب والحسابات والسجلات محفوظة.",lesson:"سيتم إلغاء المواعيد غير المبدوءة فقط.",exam:"لن يتم حذف امتحان معتمد أو له نتائج."};G("نقل إلى السلة",e.length+" • "+e.slice(0,4).map(Gn).join("، ")+(e.length>4?"…":"")+" — "+(n[t]||"يمكنك الاسترجاع من الأرشيف والسلة."),()=>{m.require("owner");let a=[],i=$(j(),1);function r(s,o){p(!s.started&&!s.closed&&!B("attendance","l",s.id).length,"لا يمكن حذف حصة بدأت أو لها حضور"),p(!B("pass").some(u=>u.booked===s.id),"ألغِ حجز التعويض المرتبط بالحصة أولًا"),a.push({...s,cancel:!0,pausedBy:o,archived:j()})}for(let s of e){let o=S(s.t,s.id);if(p(o&&!o.archived&&!o.trash,"تغيّرت القائمة، أعد التحديد"),t==="student")a.push({...o,trash:j()},...B("member","s",o.id).filter(u=>!u.end||u.end>i).map(u=>({...u,end:u.start>i?u.start:i})));else if(t==="lesson")r(o,"single");else{if(t==="booking"&&p(!o.deposit&&!o.s&&!["مؤقت","مؤكد"].includes(o.status),"سوّ الوديعة وأغلق الحجز أولًا"),t==="product"&&p(!_t(m,o.id)&&!B("order").some(u=>u.product===o.id&&!u.returned),"لا يمكن حذف صنف له مخزون أو طلبات"),t==="schoolgrade"&&p(!F().some(u=>Le(u)===o.name),"انقل مجموعات الصف أولًا"),t==="group"){p(!B("booking","g",o.id).some(u=>u.status==="مؤقت"&&(u.deposit||u.until>=j())),"راجع الحجوزات المؤقتة للمجموعة أولًا");for(let u of B("lesson","g",o.id).filter(d=>!d.closed&&!d.cancel))p(!u.started,"أنه الحصة الجارية أولًا"),u.date>=j()&&r(u,"group")}t==="exam"&&p(!o.published&&!B("result").some(u=>u.exam===o.id),"لا يمكن حذف امتحان معتمد أو له نتائج"),a.push({...o,archived:j()})}}m.commit("owner",a,"نقل إلى السلة • "+sn[t]),Ne("تم النقل إلى الأرشيف والسلة")},"تأكيد الحذف")}function ji(){return Object.keys(sn).flatMap(e=>m.all(e)).filter(e=>e.archived&&e.pausedBy!=="group").map(e=>N(Gn(e),sn[e.t]+" • "+e.archived,()=>G("استرجاع",Gn(e),()=>{m.require("owner");let t={...e,archived:null},n=[];if(e.t==="group"||e.t==="lesson"){let a=e.t==="group"?B("lesson","g",e.id).filter(i=>i.pausedBy==="group"):[e];e.t==="lesson"&&p(!S("group",e.g).archived,"استرجع المجموعة أولًا");for(let i of a){let r={...i,pausedBy:null,archived:null,cancel:!1};m.schedule(r,n),n.push(r)}}e.t==="schoolgrade"&&p(!B("schoolgrade").some(a=>W(a.name)===W(e.name)),"يوجد صف بهذا الاسم"),e.t!=="lesson"&&n.push(t),m.commit("owner",n,"استرجاع من السلة")},"استرجاع"),"rotate-ccw")).join("")}var he=(e,t="")=>'<div class="bar"><h3>'+k(e)+"</h3>"+t+"</div>",_n=(...e)=>'<div class="grid">'+e.join("")+"</div>",U=(...e)=>'<div class="wrap">'+e.join("")+"</div>",on=(e,t,n)=>'<button data-a="'+Dt(n)+'"><small>'+k(e)+"</small><b>"+k(t)+"</b></button>",re=(e,t)=>'<div style="overflow:auto"><table><thead><tr>'+e.map(n=>"<th>"+k(n)+"</th>").join("")+"</tr></thead><tbody>"+t.map(n=>"<tr>"+n.map(a=>"<td>"+k(a)+"</td>").join("")+"</tr>").join("")+"</tbody></table></div>",At=(e,t,n)=>'<div class="tabs">'+e.map((a,i)=>w(a,()=>n(i),"",i===t?"active":"")).join("")+"</div>",C=(e,...t)=>{var n;We.push({page:e,args:t,y:scrollY,query:(n=ae("#q"))==null?void 0:n.value,limit:de==null?void 0:de.limit}),Bt()},ce=(e,...t)=>{We.pop(),C(e,...t)},ut=(e=0)=>{We=[],ot=e,Bt()};function yn(){if(!z.open&&Ee.size){bt();return}if(z.open){z.close();return}if(!ke)if(We.length){let e=We.pop();Bt(e.y,e.query,e.limit)}else ot?ut():oe==="demo"?dt("main"):O==null||O.exit()}window.backApp=yn;function Ne(e){clearTimeout(ja),ae("#toast").textContent=e,ja=setTimeout(()=>ae("#toast").textContent="",3500)}function ln(e){let t=ae("dialog .error");z.open&&t?(t.textContent=e.message,t.scrollIntoView({block:"center"})):Ne(e.message)}document.addEventListener("click",async e=>{var n;let t=e.target.closest("[data-a]");if(t)try{await((n=Ht.get(+t.dataset.a))==null?void 0:n(t))}catch(a){ln(a)}});var bn=(e,t)=>e.map(n=>{let[a,i]=Array.isArray(n)?n:[n,n];return'<option value="'+k(a)+'" '+(String(t)===String(a)?"selected":"")+">"+k(i)+"</option>"}).join(""),Q=e=>e.map(t=>[t.id,(t.t==="group"?tt(t):t.name)+(t.code?" • "+t.code:"")]);function Vn([e,t,n="text",a="",i=!1]){let r=' name="'+e+'" '+(i?"required":"");if(n==="html")return t;if(n==="check")return'<label class="field check"><input type="checkbox" '+r+(a?" checked":"")+">"+k(t)+"</label>";let s=Array.isArray(n)?"<select "+r+">"+bn(n,a)+"</select>":n==="area"?"<textarea "+r+">"+k(a)+"</textarea>":"<input "+r+' type="'+(["cash","int"].includes(n)?"text":n)+'" '+(n==="cash"?'inputmode="decimal" dir="ltr"':n==="int"?'inputmode="numeric" dir="ltr"':n==="tel"?'dir="ltr"':"")+' value="'+k(a)+'">';return'<label class="field">'+k(t)+s+"</label>"}function x(e,t,n,a="حفظ",i=""){var o;let r=t.filter(Boolean);z.open&&z.close(),z.innerHTML='<div class="bar"><h2>'+k(e)+"</h2>"+Ze("x","إغلاق",()=>z.close())+"</div>"+i+"<form>"+r.map(Vn).join("")+'<p class="error" role="alert"></p><button class="primary full">'+k(a)+"</button></form>";let s=z.querySelector("form");if(s.querySelectorAll("input[type=file][name=photo],input[type=file][name=logo]").forEach(u=>{u.accept="image/jpeg,image/png,image/webp",u.onchange=async()=>{var c;(c=u.parentNode.querySelector("img"))==null||c.remove();let d=u.files[0];if(d)try{let l=await Dn(d);if(u.files[0]!==d)return;let f=document.createElement("img");f.className="previewPic",f.src=l,u.after(f)}catch(l){u.value="",ln(l)}}}),s.elements.namedItem("retainOnCancel")){let u=document.createElement("datalist");u.id="grades",u.innerHTML=bn(Mt().filter(l=>l!=="بدون صف")),s.elements.namedItem("grade").setAttribute("list","grades"),s.appendChild(u);let d=document.createElement("details");for(d.innerHTML="<summary>المواعيد والسعة وإعدادات الحساب</summary>",s.querySelector("[name=count]").closest("label").before(d);(o=d.nextElementSibling)!=null&&o.matches("label");)d.appendChild(d.nextElementSibling)}s.onsubmit=async u=>{u.preventDefault();let d=s.querySelector("button.primary");d.disabled=!0;try{let c={};for(let[f,h,g]of r){if(g==="html")continue;let b=s.elements.namedItem(f),M=b.value.trim();g==="int"&&M&&p(/^\d+$/.test(K(M))&&Number.isSafeInteger(+K(M)),"راجع "+h),c[f]=g==="check"?b.checked:g==="file"?b.files[0]:g==="int"?+K(M):g==="cash"?rn(M):g==="tel"?K(M):M}let l=await n(c);s.isConnected&&l!==!1&&(z.close(),Me())}catch(c){ln(c)}finally{d.disabled=!1}},z.showModal(),z.scrollTop=0}var G=(e,t,n,a="تأكيد")=>x(e,[],n,a,"<p>"+k(t)+"</p>");function Me(){var e;z.open&&z.close(),Bt(scrollY,(e=ae("#q"))==null?void 0:e.value,de==null?void 0:de.limit)}function Bt(e=0,t,n){if(bt(),clearInterval(Ea),Ht.clear(),z.open&&z.close(),z.textContent="",document.documentElement.classList.toggle("dark",Pt),la(q(),Pt),ke){ae("#toast").textContent="",de=null,$e=null,nr();return}if(!q().name){Di();return}if(L("finance"))try{m.postDue()}catch(u){Ne(u.message)}let a=["اليوم","المجموعات","الطلاب","الحسابات","المزيد"],i=["house","users","graduation-cap","wallet","menu"],r=We.slice(-1)[0],s;try{s=r?r.page(...r.args):[qi,Ti,Yn,_a,kr][ot]()}catch(u){s=me(u.message)}let o=a.map((u,d)=>d===3&&!L("finance")&&!L("pay")?"":w(u,()=>ut(d),i[d],ot===d?"active":"")).join("");jt.innerHTML='<header><div class="row">'+(!r&&ot===0&&oe!=="demo"?cn(!0):(r?Ze("arrow-right","رجوع",yn):cn())+"<strong>"+k(oe==="demo"?"تجربة":r?fe.name:a[ot])+"</strong>")+'</div><div class="row">'+(L("pay")?Ze(Ve?"eye-off":"eye","إخفاء المبالغ",()=>{Ve=!Ve,Me()}):"")+(!r&&ot===0&&Y()?Ze("settings","الإعدادات",()=>C(ni)):"")+Ze("search","بحث شامل",()=>C(Yn))+Ze(Pt?"sun":"moon","المظهر",()=>{Pt=!Pt,Me()})+"</div></header><main>"+s+"</main><nav>"+o+"</nav>",ae("#schoolYear")&&(ae("#schoolYear").onchange=u=>{be=u.target.value,be==="none"&&(Ie=""),Me()}),ae("#rosterFilter")&&(ae("#rosterFilter").onchange=u=>ce(Ue,r.args[0],+u.target.value)),ae("#toolSearch")&&(ae("#toolSearch").oninput=u=>{let d=W(u.target.value.trim()),c=0;for(let l of document.querySelectorAll(".toolGroup")){let f=W(l.querySelector("summary").textContent).includes(d),h=!1;for(let g of l.querySelectorAll("button"))g.hidden=!f&&!W(g.textContent).includes(d),g.hidden||(h=!0);l.hidden=!h,l.open=!!d&&h,h&&c++}ae("#quickSettings").hidden=!d;for(let l of document.querySelectorAll("#quickSettings [data-hint]"))l.hidden=!W(l.textContent+" "+l.dataset.hint).includes(d),l.hidden||c++;ae("#noTools").hidden=!!c||!d}),Ei(t,n),window.scrollTo(0,e)}function Un(e=!1){var n,a;if(oe!=="main"||!O)return;let t=q().notify&&q().visits!==!1?B("lesson").filter(i=>i.address&&!i.closed&&!i.cancel&&!i.started&&i.date>=j()).map(({date:i,time:r,tz:s,travel:o})=>({date:i,time:r,tz:s,travel:o||0})):[];if(q().alerts)for(let i of[...B("lesson"),...B("exam")])!((n=S("group",i.g))!=null&&n.archived)&&!i.closed&&!i.cancel&&!i.started&&i.time&&i.date>=j()&&t.push({date:i.date,time:i.time,tz:i.tz||q().tz,travel:(a=q().lead)!=null?a:60});O.visits(JSON.stringify(t),!!e)}function dt(e="main"){be=Ie="",$e=null,de=null,Gt=Date.now(),oe=e;let t=Zn(e);if(!t){jt.textContent="تعذر فتح البيانات المشفرة. لم يتم استبدالها.";return}m=new rt(t,n=>{an(e,n),n.some(a=>["lesson","exam","group"].includes(a.t))&&queueMicrotask(()=>Un())}),Un(),ke=!!q().pin,Ve=!1,ut()}function Wn(e){m.commit("owner",[{...q(),name:e,t:"settings",id:"config"}],"تأسيس الدفتر")}function cn(e=!1){let t=ne(),n=e?t?"248 108":"1480 560":"1024 1024",a=e?t?"translate(7 21) scale(.06445)":"translate(1052 80) scale(.390625)":"",r=e?`<path fill="currentColor" transform="${t?"translate(-493 -275) scale(.95)":"scale(6.62 6.62) translate(-546 -203.35)"}" d="${t?fe.en:fe.ar}"/>`:"";return`<svg class="daftarino${e?" logo wordmark":""}" role="img" aria-label="${t?"Daftarino":fe.name}" viewBox="0 0 ${n}">
    ${r}<g transform="${a}"><path class="cover" d="${fe.symbol}"/>
    <path fill="${fe.accent}" d="${fe.rings}"/>
    <path class="tick" fill="none" stroke-width="${fe.stroke}" stroke-linecap="round" stroke-linejoin="round" d="${fe.mark}"/></g></svg>`}function Di(){jt.innerHTML='<div class="welcome"><h1>'+cn(!0)+'</h1><p class="muted">'+(ne()?"Everything a teacher needs, in one pocket.<br>Your data stays on your device.":"كل شغل المدرّس في جيبه.<br>بياناتك محفوظة على جهازك")+"</p>"+pe("ابدأ على الجهاز",()=>x("أهلًا بك",[["name","اسم المدرّس","text","",!0]],e=>{Wn(e.name),_e()},"أنشئ أول مجموعة"),"arrow-right")+w("استعادة نسخة",()=>ei(),"upload","soft full")+(O?w("تسجيل الدخول بجوجل",()=>O.googleLogin(!1),"user-round","soft full"):"")+w("جرّب ببيانات تدريبية",za,"circle-play","link full")+U(w("سياسة الخصوصية",ia,"shield-check","link"),w("عن المطوّر",ra,"user-round","link"))+"</div>"}function za(){if(dt("demo"),!q().name){Wn("أ. مريم");let e=P(),t={t:"group",id:e,name:"تالتة إعدادي • السبت والثلاثاء",subject:"الرياضيات",grade:"الثالث الإعدادي",branch:"السنتر",room:"١",teacher:"مريم",duration:90,capacity:24,plan:"باقة",price:35e3,count:8,bill:[1,2]};m.commit("owner",[t],"مجموعة"),["نور أحمد علي","عمر أحمد علي","يوسف محمود","ملك خالد","هنا محمد","مالك كريم"].forEach((n,a)=>{let i=m.student(n,e,{phone:a<2?"01000000001":"0100000000"+a});m.subscribe(i,e,j(),$(j(),30)),a<3&&m.payment([{s:i,g:e,value:35e3}],"نقد")}),m.commit("owner",[m.lesson(e,j(),gn(),{topic:"نظرية فيثاغورس"})],"موعد")}ut()}var Na=()=>ne()?["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"]:["الأحد","الاثنين","الثلاثاء","الأربعاء","الخميس","الجمعة","السبت"],Fa=e=>new Date(e+"T12:00:00Z").getUTCDay();function kt(e){if(!e)return"";let t=+e.slice(0,2);return(t%12||12)+e.slice(2)+" "+(ne()?t<12?"AM":"PM":t<12?"ص":"م")}function Ra(e){let t=[6,0,1,2,3,4,5],n=Na(),a=new Map,i=[["weekly",'<div class="weekly"><strong>المواعيد الأسبوعية</strong><small>اختار أيام الحصص وحدد ساعة لكل يوم. تقدر تكتب الوقت بالدقيقة.</small><div class="days">'+t.map(h=>'<button type="button" aria-pressed="false" data-weekday="'+h+'">'+n[h]+"</button>").join("")+'</div><div class="weekConfig" hidden>'+Vn(["first","بداية الجدول","date",j()])+Vn(["weeks","عدد الأسابيع","int",4])+'<small>الوقت المشطوب محجوز في أسبوع واحد على الأقل.</small><div class="weekRows"></div><strong class="weekTotal" aria-live="polite"></strong></div></div>',"html"]],r,s,o=h=>{var g;return(g=s.elements.namedItem(h))==null?void 0:g.value.trim()};function u(){var y,A,D;let h=o("first"),g=+K(o("weeks")),b={teacher:o("teacher")||(e==null?void 0:e.teacher)||q().name,branch:(y=o("branch"))!=null?y:e==null?void 0:e.branch,room:(A=o("room"))!=null?A:e==null?void 0:e.room,duration:(e==null?void 0:e.duration)||+K(o("duration")),travel:(e==null?void 0:e.travel)||+K(o("travel")||0)};if(!h||!Number.isInteger(g)||g<1||g>104||!b.duration)return;let M=B("lesson").filter(I=>!I.cancel);for(let I of B("exam"))if(!((D=S("group",I.g))!=null&&D.archived)&&I.date&&I.time&&!I.cancel){let v=S("group",I.g);v&&M.push({...I,teacher:v.teacher||q().name,branch:v.branch,room:v.room,duration:I.duration||v.duration,travel:v.travel})}let E=[];for(let[I,v]of a){let R=(I-Fa(h)+7)%7,ie=Array.from({length:g},(H,_)=>$(h,R+_*7)),te=[];for(let H of M){let _=(Date.parse(H.date)-Date.parse(ie[0]))/864e5,X=H.branch===b.branch?0:Math.max(H.travel||0,b.travel),ye=(e==null?void 0:e.id)===H.g||W(b.teacher)===W(H.teacher||q().name),Be=b.room&&b.room===H.room&&b.branch===H.branch;if(!ye&&!e&&!Be)continue;let Je=_*1440+qe(H.time);for(let Fe=Math.max(0,Math.floor((Je-b.duration-X)/10080));Fe<g&&Fe*10080<Je+H.duration+X;Fe++){let Ke=Je-Fe*10080;if(Ke>=1440+b.duration+X)continue;let Yt=e&&!ye&&m.members(e.id,ie[Fe]).some(ee=>m.members(H.g,H.date).some(at=>at.s===ee.s));(ye||Be||Yt)&&te.push({from:Ke-b.duration-X,to:Ke+H.duration+X,x:H})}}let le=H=>{var X;let _=qe(H);return(X=te.find(ye=>_>ye.from&&_<ye.to))==null?void 0:X.x};E.push({i:I,time:v,dates:ie,blocked:le})}return{meta:b,calendar:E}}function d(){let h=u(),g=0,b="",M=!!h;for(let[E,y]of a){let A=r.querySelector('[data-row="'+E+'"]'),D=h==null?void 0:h.calendar.find(R=>R.i===E),I=y&&(D==null?void 0:D.blocked(y)),v=A.querySelector("small");v.classList.toggle("busyTime",!!I),v.textContent=D?I?"محجوز • "+I.date+" • "+kt(I.time):y?kt(y)+" • أول حصة "+D.dates[0]:"حدّد وقت الحصة":"راجع البداية والمدة والأسابيع",(!y||I)&&(M=!1),D&&(g+=D.dates.length,b=[b,D.dates[D.dates.length-1]].sort()[1]);for(let R of A.querySelectorAll("[data-slot]"))R.disabled=!D||!!D.blocked(R.dataset.slot),R.setAttribute("aria-pressed",String(R.dataset.slot===y))}r.querySelector(".weekTotal").textContent=M&&g?g+" حصة • حتى "+b:""}function c(){r.querySelector(".weekConfig").hidden=!a.size,r.querySelector(".weekRows").innerHTML=t.filter(h=>a.has(h)).map(h=>'<div class="weekRow" data-row="'+h+'"><label>'+n[h]+'<input type="time" dir="ltr" value="'+a.get(h)+'"></label><small></small><div class="slots">'+Array.from({length:48},(g,b)=>{let M=(b+12)%48,E=String(Math.floor(M/2)).padStart(2,"0")+(M%2?":30":":00");return'<button type="button" data-slot="'+E+'">'+kt(E)+"</button>"}).join("")+"</div></div>").join(""),d()}function l(){r=z.querySelector(".weekly"),s=r.closest("form"),r.onclick=h=>{let g=h.target.closest("button");if(g){if(g.hasAttribute("data-weekday")){let b=+g.dataset.weekday;a.has(b)?a.delete(b):a.set(b,""),g.setAttribute("aria-pressed",String(a.has(b))),c()}else if(g.dataset.slot){let b=g.closest("[data-row]");b.querySelector("input").value=g.dataset.slot,a.set(+b.dataset.row,g.dataset.slot),d()}}},s.addEventListener("input",h=>{let g=h.target.closest("[data-row]");g&&a.set(+g.dataset.row,h.target.value),(g||["teacher","duration","first","weeks","travel","branch","room"].includes(h.target.name))&&d()})}function f(h){if(!a.size)return[];m.require("teach",e==null?void 0:e.id);let g=u();p(g,"راجع تاريخ البداية والمدة وعدد الأسابيع من ١ إلى ١٠٤");let b=[];for(let{i:M,time:E,dates:y,blocked:A}of g.calendar){p(E,"اختر توقيت "+n[M]);let D=A(E);p(!D,"الموعد محجوز • "+n[M]+" "+((D==null?void 0:D.date)||""));let I=P();for(let v of y)b.push(m.schedule({...g.meta,t:"lesson",id:P(),g:h.id,date:v,time:E,series:I,tz:q().tz,terms:{...h}},b))}return b}return{fields:i,attach:l,build:f}}function Ai(e){let t=Ra(e);x("إضافة مواعيد أسبوعية",t.fields,()=>{let n=t.build(e);p(n.length,"اختر يومًا واحدًا على الأقل"),m.commit("teach",n,"إضافة مواعيد أسبوعية")},"إضافة للجدول","<small>"+k(e.name)+" • "+e.duration+" دقيقة • المواعيد الحالية ستظل كما هي.</small>"),t.attach()}var be="",Ie="",Qt={first:"الترم الأول",second:"الترم الثاني",both:"العام كامل"},Jn=()=>String(+j().slice(0,4)-(+j().slice(5,7)<8?1:0)),Ha=e=>e?e+"/"+(+e+1):"غير مصنّفة",Kn=e=>e.academicYear?Ha(e.academicYear)+" • "+Qt[e.semester||"both"]:"غير مصنّفة",tt=e=>e.name+(e.academicYear?" • "+Kn(e):"");function Ga(){let e=+Jn();return[...new Set([...F().map(t=>t.academicYear),...q().schoolYears||[],be,...[-2,-1,0,1,2].map(t=>String(e+t))])].filter(t=>/^\d{4}$/.test(t)).sort().reverse().map(t=>[t,Ha(t)])}function Va(e={},t=!1){let n=e.id?e.academicYear||"":be&&be!=="none"?be:Jn();return[["academicYear","السنة الدراسية",[...t?[]:[["","غير مصنّفة"]],...Ga()],n,t],["semester","الفصل الدراسي",[["both",Qt.both],["first",Qt.first],["second",Qt.second]],e.semester||!e.id&&Ie||"both",!0]]}function kn(e){return(!be||(e.academicYear||"none")===be)&&(!Ie||e.semester===Ie||e.semester==="both")}function Bi(){let e=()=>x("سنة دراسية جديدة",[["startYear","سنة البداية مثل 2026","int",+Jn()+1,!0]],t=>{p(t.startYear>=1900&&t.startYear<=2199,"أدخل سنة البداية من ١٩٠٠ إلى ٢١٩٩");let n=String(t.startYear);(q().schoolYears||[]).includes(n)||m.commit("owner",[{...q(),schoolYears:[...q().schoolYears||[],n]}],"إضافة سنة دراسية"),be=n,Ie=""},"فتح السنة");return'<section class="period">'+he("السنة الدراسية",Y()?w("سنة جديدة",e,"plus","link"):"")+'<select id="schoolYear" aria-label="السنة الدراسية">'+bn([["","كل السنوات"],...Ga(),["none","غير مصنّفة"]],be)+"</select>"+(be==="none"?"":At(["الكل","الترم الأول","الترم الثاني"],["","first","second"].indexOf(Ie),t=>{Ie=["","first","second"][t],Me()}))+"<small>اضغط مطوّلًا على مجموعة للتحديد"+(Y()?" أو النقل أو النسخ لسنة جديدة":"")+"</small></section>"}function Da(e,t){m.require("owner"),x(t?"نسخ مجموعات فارغة":"تصنيف المجموعات",Va({},!0),n=>{let a=e.map(s=>({...s,...n,id:t?P():s.id})),i=new Set(e.map(s=>s.id)),r=F().filter(s=>t||!i.has(s.id));for(let s of a)p(![...r,...a].some(o=>o.id!==s.id&&W(o.name)===W(s.name)&&o.academicYear===s.academicYear&&o.semester===s.semester&&Le(o)===Le(s)&&o.subject===s.subject&&o.branch===s.branch),"توجد مجموعة مطابقة في نفس السنة والترم");m.commit("owner",a,t?"نسخ إعدادات المجموعات":"تصنيف المجموعات"),be=n.academicYear,Ie=n.semester==="both"?"":n.semester,ut(1)},t?"إنشاء نسخ فارغة":"نقل مع السجلات","<p>"+e.length+" مجموعة • "+(t?"هننسخ الاسم والتسعير والإعدادات فقط، بدون طلاب أو حصص أو مدفوعات.":"ستتغير السنة والترم مع الاحتفاظ بالطلاب وكل السجلات.")+"</p>")}function _e(e={}){let t=!e.id&&L("teach")?Ra():null;x(e.id?"تعديل المجموعة":"مجموعة جديدة",[["name","اسم المجموعة","text",e.name,!0],...Va(e),["subject","المادة","text",e.subject],["grade","المرحلة والصف","text",e.grade],["plan","التسعير",On,e.plan||"شهري"],["price","السعر • "+q().currency,"cash",xe(e.price||0)],["duration","مدة الحصة بالدقائق","int",e.duration||60,!0],...(t==null?void 0:t.fields)||[],["count","عدد حصص الباقة","int",e.count||8,!0],["capacity","السعة • ١ للدرس الفردي","int",e.capacity||30,!0],["branch","الفرع","text",e.branch||m.user.branch||"الرئيسي"],["room","القاعة","text",e.room],["teacher","المدرس","text",e.teacher||q().name],["travel","مدة الانتقال بالدقائق","int",e.travel||0],["retainOnCancel","عند إلغاء حصة بدأت، أبقِ ما خُصم بالفعل بدل إعادته للطالب • باستثناء التعويض","check",e.retainOnCancel],["prorate","حساب نسبي لأول شهر","check",e.prorate],...Te.slice(1).map((n,a)=>["b"+a,"احتساب • "+n,"check",(e.bill||[1,2]).includes(a+1)])],n=>{p(n.capacity&&n.duration&&n.count,"راجع السعة والمدة والعدد");let a=e.id||P();p(n.capacity>=m.members(a).length,"السعة أقل من المسجلين");let i={...e,...n,t:"group",id:a,bill:[1,2,3,4].filter(s=>n["b"+(s-1)])};i.academicYear?p(!F().some(s=>s.id!==a&&s.academicYear===i.academicYear&&s.semester===i.semester&&W(s.name)===W(i.name)&&Le(s)===Le(i)&&s.subject===i.subject&&s.branch===i.branch),"توجد مجموعة مطابقة في نفس السنة والترم"):(p(i.semester==="both","اختر سنة دراسية لتحديد الترم"),i.semester="");let r=(t==null?void 0:t.build(i))||[];m.commit("roster",[i,...r],"حفظ مجموعة"),kn(i)||(be=i.academicYear||"none",Ie=i.semester==="both"?"":i.semester),e.id||C(vn,a)}),t==null||t.attach()}var Oe=()=>{let e=new Set(F().map(t=>t.id));return B("lesson").filter(t=>e.has(t.g)&&!t.cancel&&(!Pe()||we(t.g,t.date).length)).sort((t,n)=>(t.date+t.time).localeCompare(n.date+n.time))},Xn=e=>De(e,J(e.g),[e.date===j()?"":Na()[Fa(e.date)]+" "+e.date,kt(e.time),e.kind,e.topic,e.room&&"قاعة "+e.room].filter(Boolean).join(" • "),()=>Ya(e),"clock-3",ue(e.closed?"انتهت":e.started?"جارية":"موعد"));function qi(){var o,u;if(Y()){let d=j();for(let c of B("sub"))if(!((o=S("group",c.g))!=null&&o.archived)&&!((u=S("student",c.s))!=null&&u.trash)&&c.auto&&c.end<d&&!S("log","family-"+c.familyId)&&!S("log","renew-"+c.id)&&(!c.freeze||c.freeze<d))try{m.renew(c.id,!0)}catch(l){Ne("راجع التجديد • "+l.message)}}let e=Oe(),t=e.filter(d=>d.date===j()),n=qe(gn()),a=t.find(d=>d.started&&!d.closed)||e.find(d=>!d.closed&&(d.date>j()||d.date===j()&&qe(d.time)+d.duration>n)),i=ki(j(),j(),""),r=[...t.map(d=>({time:d.time,html:Xn(d)})),...i.map(d=>({time:d.time||"",html:vi(d)}))].sort((d,c)=>d.time.localeCompare(c.time)),s="<small>"+k(new Intl.DateTimeFormat(ne()?"en-GB":"ar-EG",{timeZone:q().tz,weekday:"long",day:"numeric",month:"long"}).format(new Date))+"</small><h2>أهلًا، "+k(Y()?q().name:m.user.name)+"</h2>";if(a?s+='<section class="hero"><div class="row">'+ue(a.started?"الحصة الجارية":"الحصة القادمة")+"<small>"+k(a.date===j()?"اليوم":a.date)+"</small></div><h1>"+k(J(a.g))+'</h1><div class="row">'+Ae("clock-3")+k(kt(a.time)+" • "+a.duration+" دقيقة"+(a.room?" • قاعة "+a.room:""))+"</div>"+w(L("attend")?a.started?"كمّل الحصة":"ابدأ الحصة":"تفاصيل الحصة",()=>Ya(a),"circle-play")+"</section>":s+='<section class="hero"><small>جدولك</small><h1>لا توجد حصة قادمة</h1>'+(L("attend")?w(F().length?"ابدأ حصة":"أنشئ مجموعة",()=>F().length?Qn():_e(),"plus"):"")+"</section>",Pe()||(s+='<div class="grid three">'+(L("roster")?w("طالب جديد",()=>Vt(),"user-plus",""):"")+(L("pay")?w("تحصيل",()=>Ft(),"receipt",""):"")+w("الجدول",()=>C(et),"calendar-days","")+"</div>"),s+=he("جدول اليوم",w("التقويم",()=>C(et),"chevron-left","link"))+"<section>"+(r.length?'<div class="todaySummary">'+(ne()?"Lessons":"الحصص")+" "+t.length+" • "+(ne()?"Exams":"الامتحانات")+" "+i.length+" • "+(ne()?"Completed":"حصص انتهت")+" "+t.filter(d=>d.closed).length+"</div>"+r.map(d=>d.html).join(""):me("لا توجد مواعيد اليوم"))+"</section>",L("finance")){let d=qt({from:j(),to:j()});s+=_n(...[["تحصيل اليوم","cash"],["مصروفات","expense"]].map(([c,l])=>{let f=d.filter(h=>l==="cash"?h.cash>0&&!h.internal:h.expense);return on(c,T(Z(f,l)),()=>C(Se,f,c))}))}return Pe()||(s+=N("مهام المتابعة","الغياب والتأخير والواجبات",()=>C(ta),"list-checks")),L("finance")&&(s+=N("اشتراكات قاربت على الانتهاء","خلال ٧ أيام أو بقيت حصة واحدة",()=>C(Ii),"bell","","gold")),Pe()&&(s+=je().map(Cn).join("")),Y()&&(!q().backupAttempt||$(q().backupAttempt,q().remind||7)<=j())&&(s+=N("تذكير بالنسخ الاحتياطي","احفظ نسخة مشفّرة في مكان آمن",$n,"database")),L("finance")&&(s+=vr()),oe==="demo"&&Y()&&(s+=w("الخروج من التجربة",()=>dt("main"),"arrow-right","soft full")),s}var Le=e=>{var t;return((t=e.grade)==null?void 0:t.trim())||"بدون صف"};function Mt(){return[...new Set([...Y()?B("schoolgrade").map(e=>e.name):[],...F().map(Le)])]}function Ti(){let e=F().filter(kn),t=new Map;for(let r of Oe())!r.closed&&r.date>=j()&&!t.has(r.g)&&t.set(r.g,r);let n=r=>{let s=Y()&&B("schoolgrade").find(o=>o.name===r);return"<div "+(s?xt(s):"")+">"+he(r,L("roster")?w("مجموعة",()=>_e({grade:r==="بدون صف"?"":r}),"plus","link"):"")+"</div>"},a=Mt().filter(r=>!be&&!Ie||e.some(s=>Le(s)===r)),i=()=>x("صف جديد",[["name","اسم الصف مثل أولى إعدادي","text","",!0]],r=>{p(!Mt().some(s=>W(s)===W(r.name)),"الصف موجود"),m.commit("owner",[{t:"schoolgrade",id:P(),name:r.name}],"صف جديد"),_e({grade:r.name})},"حفظ وإضافة مجموعة");return Bi()+U(Y()?w("صف جديد",i,"plus","primary"):"",L("roster")?w("مجموعة جديدة",()=>_e(),"users"):"",L("teach")?w("لائحة الشرف",()=>C(zt),"trophy"):"")+(e.length?"":me("لا توجد مجموعات هنا بعد"))+a.map(r=>n(r)+e.filter(s=>Le(s)===r).map(s=>{let o=t.get(s.id);return'<section class="groupcard" '+xt(s)+">"+N(s.name,[Kn(s),s.subject,we(s.id).length+" طالب",L("finance")?s.plan+" "+T(s.price):""].filter(Boolean).join(" • "),()=>C(vn,s.id),"users")+(o?"<small>"+k(o.date+"  •  "+o.time)+"</small>":"")+(L("attend")?U(w("حصة جديدة",()=>Qn(s.id),"circle-play","primary"),L("finance")?w("دفع الشهر",()=>C(vt,s.id),"wallet"):""):"")+"</section>"}).join("")).join("")}function vn(e){m.require("read",e);let t=S("group",e),n=we(e);return t.archived?me("المجموعة في السلة"):"<h2>"+k(t.name)+"</h2><small>"+k([Kn(t),t.subject,t.grade,t.teacher,t.branch,t.room,t.duration+" د",L("finance")?t.plan+" "+T(t.price):""].filter(Boolean).join(" • "))+"</small>"+(L("attend")?pe("ابدأ الحصة",()=>Qn(e),"circle-play"):"")+(L("finance")?w("دفع الشهر",()=>C(vt,e),"wallet","soft full"):"")+U(L("roster")?w("طالب جديد",()=>Vt(e),"user-plus")+w("تعديل",()=>_e(t),"pencil"):"",L("teach")?w("مواعيد أسبوعية",()=>Ai(t),"calendar-days")+w("موعد",()=>dn(e),"calendar-days")+w("المنهج",()=>C(ci,e),"library-big")+w("واجب",()=>C(ea,e),"notebook-pen"):"",L("grade")?w("امتحان",()=>C(si,e),"timer"):"",L("report")?w("تقارير",()=>C(mi,e),"file-text"):"")+he("الحصص",w("التقويم",()=>C(et,j(),"شهر",e),"","link"))+Oe().filter(a=>a.g===e&&a.date>=j()).slice(0,4).map(Xn).join("")+he("الطلاب")+xn(n,a=>'<div class="row"><div class="grow">'+Cn(a)+"</div>"+wi(a,e)+"</div>")}var Cn=e=>De(e,e.name,e.code+" • "+(e.grade||"طالب"),()=>C(ze,e.id),"user-round"),de;function xn(e,t=Cn,n=!1){return de={arr:e,fn:t,extra:n},'<label class="search">'+Ae("search")+'<input id="q" type="search" aria-label="البحث" placeholder="الاسم أو الكود أو الهاتف"></label><div id="results"></div>'}function Ei(e,t){var u;let n=ae("#q");if(!n){de=null;return}let{arr:a,fn:i,extra:r}=de,s=t||(((u=We.slice(-1)[0])==null?void 0:u.page)===Ue?a.length:40);e&&(n.value=e),de.showAll=()=>{s<a.length&&(s=a.length,o())};function o(){bt(),de.limit=s,ae("#results").querySelectorAll("[data-a]").forEach(f=>Ht.delete(+f.dataset.a));let c=m.search(n.value,a),l=r&&n.value?F().filter(f=>W(tt(f)+" "+f.subject).includes(W(n.value))).map(f=>De(f,tt(f),f.subject,()=>C(vn,f.id),"users")).join(""):"";ae("#results").innerHTML=l+(c.slice(0,s).map(f=>i(f)).join("")||(l?"":me("لا توجد نتائج")))+(c.length>s?w("عرض المزيد",()=>{s+=40,o()},"plus","soft full"):"")}n.oninput=o,n.onkeydown=d=>{if(d.key!=="Enter")return;let c=a.filter(f=>f.code===K(n.value.trim())||f.token===n.value.trim()||f.token.split("-").join("").slice(0,20)===n.value.trim()),l=We.slice(-1)[0];if((l==null?void 0:l.page)===Ue&&c.length===1){let f=l.args[0],h=c[0];G("تأكيد الحضور",h.name+" • "+h.code,()=>Lt(f,h.id,1))}else(l==null?void 0:l.page)===Ue&&c.length===0&&G("راجع الكود","لا يوجد كود مطابق هنا. راجع المجموعة أو احجز تعويضًا من ملف الطالب.",()=>C(Yn),"بحث بالطلاب")},o()}function Yn(){return(L("roster")?pe("إضافة طالب",()=>Vt(),"user-plus")+U(w("استيراد",()=>tr(),"upload"),L("export")?w("تصدير",()=>er(),"download"):""):"")+xn(je(),Cn,!0)}function Vt(e,t){var a;if(!t&&!F().length)return _e();let n=t||{};x(t?"بيانات الطالب":"طالب جديد",[["name","اسم الطالب","text",n.name,!0],!t&&["g","المجموعة",Q(F()),e||((a=F().find(kn))==null?void 0:a.id),!0],["phone","هاتف ولي الأمر","tel",n.phone],["studentPhone","هاتف الطالب","tel",n.studentPhone],["photo","صورة الطالب من الملفات • اختياري","file"],n.photo&&["clearPortrait","إزالة الصورة من الملف والكارنيه","check"],t&&["grade","الصف","text",n.grade],t&&["school","المدرسة","text",n.school],t&&["address","العنوان","text",n.address],t&&["family","رمز الأسرة","text",n.family],t&&["note","ملاحظات داخلية","area",n.note]],async i=>{if(i.photo?i.photo=await Dn(i.photo):i.photo=i.clearPortrait?null:n.photo,delete i.clearPortrait,t)m.commit("roster",[{...t,...i}],"تعديل طالب");else{let{g:r,...s}=i,o=m.student(i.name,r,{...s,grade:S("group",r).grade});C(ze,o)}})}function ze(e,t=0){let n=S("student",e),a=ge("member",e),i=a.filter(c=>Re(c,j())),r=L("finance"),s=r?ve(ge("entry",e)):null,o=["نظرة عامة","الحضور","الواجبات","الامتحانات","الأداء"];r&&o.push("الحساب"),Pe()||o.push("المذكرات","التعويضات","الملاحظات","التغييرات");let u="",d=o[t];return t||(u='<section class="pupil">'+(n.photo?'<img alt="صورة الطالب" class="portrait" src="'+k(n.photo)+'">':"")+"<h3>"+k([n.grade,n.school].filter(Boolean).join(" • "))+"</h3>"+(!Pe()&&L("roster")?"<bdi>"+k([n.phone&&"ولي الأمر "+n.phone,n.studentPhone&&"الطالب "+n.studentPhone].filter(Boolean).join(" • "))+"</bdi><p>"+k(n.address)+"</p>"+U(w("تعديل",()=>Vt(null,n),"pencil"),w("ولي أمر",()=>Aa(n),"user-plus"),w("نقل أو إيقاف",()=>Hi(n,i)),w("كارنيه",()=>fi([n]),"id-card"),Y()?w("أرشفة",()=>Cr(n)):" "):"")+(!Pe()&&L("roster")?(n.parents||[]).map((c,l)=>N(c.name,c.relation+" • "+c.phone,()=>Aa(n,l),"user-round")).join(""):"")+a.map(c=>N(J(c.g),c.start+" • "+(c.end||"مستمر"),()=>C(vn,c.g),"users")).join("")+"</section>"+U(L("report")?w("تقرير",()=>hi(e),"file-text")+w("رسالة",()=>gi(n),"message-circle"):"",L("pay")?w("تحصيل",()=>{var c;return Ft(e,(c=i[0])==null?void 0:c.g)},"wallet"):"",r?w("اشتراك",()=>Pi(e,i),"plus")+w("السعر والخصم",()=>Gi(n)):"")+(r?"<section>المستحق المتبقي • "+T(s.debt)+"<br>المحفظة • "+T(s.wallet)+"</section>":"")+(r?ge("sub",e).map(Ua).join(""):"")),d==="الحضور"&&(u=re(["التاريخ","الحالة","تأخير"],ge("attendance",e).filter(c=>{var l;return!((l=S("lesson",c.l))!=null&&l.cancel)}).map(c=>[c.date,Te[c.state],c.late]))),d==="الحساب"&&(u=Se(ge("entry",e),"كشف الطالب")),d==="الملاحظات"&&(u="<section>"+k(n.note)+"</section>"+ge("note",e).map(c=>"<section>"+k(c.text)+(c.file?'<audio controls style="max-width:100%" src="data:'+k(c.file.type)+";base64,"+k(c.file.data)+'"></audio>':"")+"</section>").join("")+pe("ملاحظة",()=>Ja(e))),d==="التغييرات"&&(u=re(["الحدث","التاريخ"],B("log").filter(c=>c.refs.some(l=>l.includes(e))).map(c=>[c.label,c.at.slice(0,10)]))),d==="التعويضات"&&(u=$i(e)),d==="المذكرات"&&(u=re(["الصنف","الحالة"],ge("order",e).map(c=>[S("product",c.product).name,c.status]))),["الواجبات","الامتحانات","الأداء"].includes(d)&&(u=ui(e,d)),"<h2>"+k(n.name)+"</h2>"+ue("كود "+n.code)+At(o,t,c=>ce(ze,e,c))+(t?"":jr(e))+u}function Pi(e,t){x("اشتراك جديد",[["g","المجموعة",t.map(n=>[n.g,J(n.g)]),null,!0],["start","البداية","date",j(),!0],["end","النهاية","date",$(j(),30),!0],["due","الاستحقاق","date",j()],["grace","السماح بالأيام","int",0],["carry","ترحيل حصص الباقة عند التجديد","check"],Y()&&["auto","تجديد تلقائي عند فتح المالك للدفتر بعد انتهاء الدورة","check"]],n=>{let a=S("group",n.g);if(p(!["بالحصة","بالساعة","درس خاص","مراجعة"].includes(a.plan),"اختر خطة اشتراك في إعدادات المجموعة"),a.plan==="شهري"&&(n.end=ft(n.start)),a.plan==="عائلي"){let i=S("student",e),r=we(n.g,n.start).filter(s=>s.id!==e&&i.family&&s.family===i.family);return p(r.length,"حدّد نفس رمز الأسرة في بيانات الإخوة المسجلين بالمجموعة أولًا"),x("الأبناء المشمولون",r.map((s,o)=>["s"+o,s.name+" • "+s.code,"check",!0]),s=>{let o=[i,...r.filter((c,l)=>s["s"+l])];p(o.length>1,"اختر ابنًا آخر على الأقل");let u=Ye(a,i,n.start),d=Zt(u,o.length);n.siblings=o.slice(1).map(c=>c.id),x("اشتراك الأسرة",[],()=>m.subscribe(e,n.g,n.start,n.end,n),"اعتماد الاشتراك","<p>الإجمالي بعد شروط الطالب الأول • "+T(u)+"</p>"+re(["الاسم","النصيب"],o.map((c,l)=>[c.name,T(d[l])])))},"مراجعة")}G("اعتماد الاشتراك",se(e)+" • "+a.plan+" • "+T(Ye(a,S("student",e),n.start))+" • "+n.start+" — "+n.end,()=>m.subscribe(e,n.g,n.start,n.end,n))},"مراجعة")}function Ua(e){return N(se(e.s),J(e.g)+(e.transferredTo?" • تم نقل الحصص في "+e.transferredOn:" • حتى "+e.end),()=>x("تجميد الاشتراك",[["freeze","مجمّد حتى • امسح للتفعيل","date",e.freeze]],t=>m.commit("finance",[{...e,...t}],"تجميد"),"حفظ",!e.transferredTo&&!S("log","renew-"+e.id)&&!S("log","family-"+e.familyId)?U(w("تجديد بنفس الشروط",()=>G("تجديد",$(e.end,1)+" • "+(e.familyId?"كل الأسرة "+T(Z(B("sub").filter(t=>t.familyId===e.familyId),"share")):T(Ye(e.plan,S("student",e.s),$(e.end,1)))),()=>m.renew(e.id)),"refresh-cw"),Y()&&e.auto?w("إلغاء التلقائي",()=>{m.commit("owner",[{...e,auto:!1}],"تعطيل تجديد"),Me()}):""):" "),"calendar-clock",ue(e.plan.plan==="باقة"?m.remaining(e)+" حصة":e.plan.plan))}function Ii(){return B("sub").filter(e=>L("finance",e.g)&&!e.transferredTo&&!S("log","renew-"+e.id)&&!S("log","family-"+e.familyId)&&e.end>=j()&&(e.end<=$(j(),7)||e.plan.plan==="باقة"&&m.remaining(e)<=1)).map(Ua).join("")||me("لا اشتراكات قريبة الانتهاء")}function Qn(e){let t=n=>{let a=Oe().find(s=>s.g===n&&s.started&&!s.closed);if(a)return C(Ue,a.id);let i=Oe().find(s=>s.g===n&&s.date===j()&&!s.closed);if(i)return m.commit("attend",[{...i,started:Date.now()}],"بدء حصة"),C(Ue,i.id);let r=m.schedule(m.lesson(n,j(),gn(),{started:Date.now()}));m.commit("attend",[r],"بدء حصة"),C(Ue,r.id)};e?t(e):x("بدء حصة",[["g","المجموعة",Q(F()),null,!0]],n=>t(n.g),"بدء")}function Ya(e){if(Pe()||!L("attend"))return C(()=>"<h2>"+k(J(e.g))+"</h2><section>"+k([e.date,e.time,e.topic,e.branch,e.room].join(" • "))+"</section>");if(!e.started&&e.date===j())return m.commit("attend",[{...e,started:Date.now()}],"بدء حصة"),C(Ue,e.id);if(!e.started)return G("بدء الحصة",J(e.g)+" • "+e.date+" "+e.time,()=>{m.commit("attend",[{...e,started:Date.now()}],"بدء حصة"),C(Ue,e.id)},"ابدأ الحصة");C(Ue,e.id)}var $e;var He=(e,t)=>S("attendance",e+"_"+t);function St(e){return[...new Set([...we(e.g,e.date).map(n=>n.id),...B("attendance","l",e.id).map(n=>n.s),...B("pass").filter(n=>n.booked===e.id).map(n=>n.s)])].map(n=>S("student",n)).filter(Boolean)}function Lt(e,t,n,a=!1,i={}){var o,u;let r=(o=ae("#q"))==null?void 0:o.value,s=scrollY;m.mark(e,[{s:t,state:n,out:a,makeup:(u=B("pass","s",t).find(d=>d.booked===e))==null?void 0:u.id,...i}]),z.open&&z.close(),Bt(s,r,de==null?void 0:de.limit)}function Ue(e,t=-1){let n=S("lesson",e);m.require("attend",n.g);let a=St(n),i=d=>{var c;return((c=He(e,d.id))==null?void 0:c.state)||0},r=a.filter(d=>!i(d)),s=a.filter(d=>Ce(i(d))),o="<h2>"+k(J(n.g))+"</h2><small>"+k(n.date+" • "+n.time)+' <bdi id="timer"></bdi></small>';n.closed||(Ea=setInterval(()=>{let d=ae("#timer");d&&(d.textContent=Math.floor((Date.now()-n.started)/6e4)+" دقيقة")},1e3));let u=["الكل",...Te].map((d,c)=>[c-1,d+" • "+(c?a.filter(l=>i(l)===c-1).length:a.length)]);return o='<div class="rosterHead">'+o+'<div class="row"><div class="grow"><strong>'+s.length+" حاضر من "+a.length+'</strong><div class="track"><i style="width:'+Math.round(s.length*100/(a.length||1))+'%"></i></div></div><select aria-label="فلترة الحضور" id="rosterFilter">'+bn(u,t)+"</select></div></div>",n.closed?o+$a(n,a)+(Y()?w("إعادة فتح",()=>x("إعادة فتح",[["reason","السبب","text","",!0]],d=>m.commit("owner",[{...n,closed:!1}],"إعادة فتح • "+d.reason)),"rotate-ccw","soft full"):""):(o+='<div class="classbar">'+w("إنهاء الحصة",()=>C(Fi,e),"","primary")+w("حضور الباقي ("+r.length+")",()=>{p(r.length,"تم تسجيل الجميع"),G("حضور جماعي","تسجيل "+r.length+" طالبًا دون تعديل الحالات الأخرى",()=>{m.mark(e,r.map(d=>{var c;return{s:d.id,state:1,makeup:(c=B("pass","s",d.id).find(l=>l.booked===e))==null?void 0:c.id}})),$e={id:e,items:r.map(d=>He(e,d.id))}})},"check")+w("أدوات",()=>{let d=ae("#tools");d.hidden=!d.hidden},"","soft")+"</div>"+U(($e==null?void 0:$e.id)===e?w("تراجع",()=>{m.mark(e,$e.items.filter(d=>{var c;return((c=He(e,d.s))==null?void 0:c.op)===d.op}).map(d=>({s:d.s,state:0}))),$e=null,Me()},"rotate-ccw"):"")+'<div id="tools" hidden>'+U(w("تحديد طلاب",()=>x("تسجيل محدد",[["state","الحالة",Te.slice(1).map((d,c)=>[c+1,d])],...r.map((d,c)=>["s"+c,d.name+" • "+d.code,"check"])],d=>{let c=r.filter((l,f)=>d["s"+f]);p(c.length,"اختر طالبًا لم يُسجّل بعد"),G("تأكيد "+Te[+d.state],c.length+" • "+c.map(l=>l.name).join("، "),()=>{m.mark(e,c.map(l=>{var f;return{s:l.id,state:+d.state,makeup:(f=B("pass","s",l.id).find(h=>h.booked===e))==null?void 0:f.id}})),$e={id:e,items:c.map(l=>He(e,l.id))}})},"معاينة"),"users"),w("المقاعد",()=>C(Wa,e),"layout-grid"),w("اختيار عشوائي",()=>zi(n,s),"star"),w("طالب زائر",()=>Ni(n),"user-plus"),L("teach")?w("الدرس والواجب",()=>C(ea,n.g,e),"notebook-pen"):"",L("finance")?w("مصروف",()=>Ka(n),"banknote"):"")+"</div>",o+xn(a.filter(d=>t<0||i(d)===t),d=>{let c=He(e,d.id),l=i(d);return Dr(n,d,c,l)}))}function Oi(e,t,n){x(t.name,[["state","الحالة",Te.map((a,i)=>[i,a]),(n==null?void 0:n.state)||0]],a=>Lt(e.id,t.id,+a.state),"حفظ",U(Ce(n==null?void 0:n.state)?w("انصراف",()=>Lt(e.id,t.id,n.state,!0),"clock-3"):"",w("ملاحظة",()=>Ja(t.id,e.id)),L("pay")?w("تحصيل",()=>Ft(t.id,e.g,e.id),"receipt"):"",L("finance")?w("تسليم مذكرة",()=>Qa(t.id,e.id)):"",(n==null?void 0:n.state)>=3?w("منح تعويض",()=>Yi(e,t.id)):"",w("مشاركة +١",()=>{m.commit("attend",[{t:"participation",id:P(),g:e.g,l:e.id,s:t.id,date:e.date}],"مشاركة"),Me()})))}function zi(e,t){p(t.length,"سجّل الحضور أولًا");let n=e.picks||[],a=t.filter(r=>!n.includes(r.id));a.length||(n=[],a=t);let i=st(a)[0];m.commit("attend",[{...e,picks:[...n,i.id]}],"اختيار"),Me(),G("الاختيار العشوائي",i.name,()=>m.commit("attend",[{t:"participation",id:P(),g:e.g,l:e.id,s:i.id,date:e.date}],"مشاركة"),"تسجيل مشاركة")}function Ni(e){x("مراجعة طالب من خارج المجموعة",[["s","الطالب",Q(je().filter(t=>!St(e).some(n=>n.id===t.id))),null,!0]],t=>G("تجربة مجانية",se(t.s)+" • لن يتغير تسجيل المجموعة",()=>Lt(e.id,t.s,1,!1,{trial:!0}),"تأكيد الحضور"),"مراجعة")}function $a(e,t){let n=B("entry","l",e.id),a=ve(n);return re(["الطالب","الحالة","الدخول","الخروج"],t.map(i=>{let r=He(e.id,i.id),s=o=>o?new Date(o).toLocaleTimeString(ne()?"en-GB":"ar-EG",{timeZone:e.tz,hour:"2-digit",minute:"2-digit"}):"—";return[i.name,Te[(r==null?void 0:r.state)||0],s(r==null?void 0:r.enter),s(r==null?void 0:r.exit)]}))+(L("finance")?he("حساب الحصة")+re(["رسوم","مقبوض","مصروفات","تسويات حضور"],[[T(a.fee),T(Z(n.filter(i=>i.cash>0),"cash")),T(a.expense),T(Z(n.filter(i=>i.label==="تسوية حضور"),"fee"))]])+w("الحركات والتسويات",()=>C(Se,n,"الحصة"),"receipt","soft full"):"")+w("المتابعة",()=>C(ta,e.g),"list-checks","soft full")}function Fi(e){let t=S("lesson",e),n=St(t),a=n.filter(i=>{var r;return!((r=He(e,i.id))!=null&&r.state)});return"<h2>مراجعة الحصة</h2>"+he("لم يسجّل • "+a.length)+$a(t,n)+pe("تأكيد الإغلاق",()=>{let i=S("lesson",e);i.closed||m.commit("attend",[{...i,closed:!0,ended:Date.now()}],"إغلاق"),yn()},"check")}var Za=["نقد","InstaPay","تحويل بنكي","محفظة إلكترونية"];function Ft(e,t,n){let a=je();p(a.length,"أضف طالبًا أولًا"),x("تسجيل دفعة",[["type","نوع الحركة",["سداد","إيداع","محفظة",...L("refund")?["رد سداد","استرداد محفظة","إعفاء"]:[]]],["s","الطالب",Q(a),e,!0],["g","المجموعة",[["","عام"],...Q(F())],t],["value","المبلغ","cash","",!0],["split","توزيع على أكثر من طالب","check"],L("finance")&&["allocate","تحديد بنود السداد أو نسخة آجلة","check"],["method","وسيلة الدفع",Za],["ref","المرجع • تسجيل يدوي","text"],["box","الخزنة","text",m.user.box||"الرئيسية"]],i=>{let r=d=>{let c=P(),l=new Map,f=h=>{var M;let b=((M=l.get(h.s))!=null?M:m.balance(h.s).debt)+(["إيداع","استرداد محفظة"].includes(h.type)?0:h.type==="رد سداد"?h.value:-h.value);return l.set(h.s,b),T(b)};x("مراجعة الدفعة",[],()=>{let h=m.payment(d,i.method,i.ref,c);h&&C(Mn,h)},"تأكيد وإصدار إيصال",re(["الطالب","الحركة","المبلغ","الدين بعدها"],d.map(h=>[se(h.s),h.appliedTo?S("entry",h.appliedTo).label:h.type,T(h.value),f(h)]))+"<p>الإجمالي • "+T(i.value)+"</p>")},s={s:i.s,g:i.g,value:i.value,type:i.type,l:n,box:i.box};if(i.allocate){p(!i.split&&["سداد","محفظة"].includes(i.type),"حدّد طالبًا واحدًا واختر سداد أو محفظة");let d=m.openCharges(i.s);return p(d.length,"لا توجد رسوم مفتوحة على الطالب"),x("توزيع الدفعة على البنود",d.map((c,l)=>["c"+l,[c.date,J(c.g),c.label,"متبقي "+T(c.left)].join(" • "),"cash"]),c=>{let l=d.map((f,h)=>{let g=c["c"+h];return p(g<=f.left&&(!f.item||!g||g===f.left),"راجع المتبقي على كل بند وسدّد النسخة بالكامل"),{...s,g:f.g,appliedTo:f.id,value:g}}).filter(f=>f.value);p(l.length&&Z(l,"value")===i.value,"مجموع التوزيع لا يساوي الدفعة"),r(l)},"مراجعة","<p>يتم تسديد النسخة الآجلة بالكامل. السداد العام غير المخصّص يُوزّع على أقدم رسوم الدراسة عند عرض هذه القائمة.</p>")}if(i.type==="رد سداد"){let d=ge("entry",i.s).filter(c=>m.refundable(c)>0&&L("refund",c.g));return p(d.length,"لا توجد إيصالات سداد قابلة للرد"),x("الدفعة الأصلية",[["reverse","الإيصال والمتاح",d.map(c=>[c.id,"رقم "+S("receipt",c.receipt).number+" • "+T(m.refundable(c))]),null,!0],["reason","سبب الاسترداد","text","",!0]],c=>{let l=S("entry",c.reverse);p(m.refundable(l)>=i.value,"المبلغ أكبر من المتاح"),r([{...s,...c,g:l.g}])},"معاينة")}if(!i.split&&L("finance")&&["سداد","محفظة"].includes(i.type)){let d=m.openCharges(i.s).filter(c=>c.item);if(d.length)return x("على الطالب مذكرات آجلة",[],()=>r([s]),"متابعة كسداد عام","<p>لو الدفعة لمذكرة اختار النسخة لتحديث حالتها. السداد العام لا يغيّر حالة الطلب.</p>"+d.map(c=>N(c.label,T(c.left),()=>{p(i.value>=c.left,"سدد ثمن النسخة بالكامل أو اختر تحديد البنود");let l=[{...s,appliedTo:c.id,g:c.g,value:c.left}];i.value>c.left&&l.push({...s,value:i.value-c.left}),r(l)},"book-open")).join(""))}if(!i.split)return r([s]);p(i.type==="سداد","التوزيع للسداد فقط");let o=S("student",i.s),u=[o,...a.filter(d=>d.id!==i.s&&(o.phone&&d.phone===o.phone||o.family&&d.family===o.family))];u.length<2&&(u=a),x("توزيع "+T(i.value),u.map((d,c)=>["s"+c,d.name+" • "+d.code,"cash"]),d=>{let c=u.map((l,f)=>({...s,s:l.id,value:d["s"+f]})).filter(l=>l.value);p(Z(c,"value")===i.value,"التوزيع لا يساوي الدفعة"),r(c)},"معاينة")},"معاينة","<small>سجل يدوي، تأكد من وصول الدفعة بنفسك.</small>")}function pt(e,t,n=""){return U(w("طباعة أو حفظ PDF",()=>{m.commit("read",[],"طباعة "+e),O?O.print(e):window.print()},"printer","primary"),n)+'<article class="sheet"><div class="row paperhead">'+(q().logo?'<img class="photo" src="'+k(q().logo)+'">':"")+"<div><h2>"+k(q().name)+"</h2>"+aa()+"<h3>"+k(e)+"</h3></div></div>"+t+"</article>"}function Mn(e){let t=S("receipt",e);for(let n of t.items)m.require("pay",n.g,n.s),p(m.inScope(n),"خارج النطاق");return pt("إيصال رقم "+t.number,"<p>"+k(new Date(t.at).toLocaleString(ne()?"en-GB":"ar-EG",{timeZone:q().tz})+" • "+t.method+" "+t.ref)+"</p>"+re(["الطالب","البند","القيمة","الباقي"],t.items.map(n=>[se(n.s),n.detail||n.label,T(n.cash||n.paid||n.fee),T(n.after)]))+"<h3>صافي المقبوض • "+T(Z(t.items,"cash"))+"</h3><small>تم التسجيل يدويًا • "+k(t.id.slice(0,8))+"</small>",O!=null&&O.bluetooth()?w("طابعة حرارية",()=>Sr(t),"printer"):"")}function qt(e={}){return m.require("finance"),B("entry").filter(t=>{var n;return L("finance",t.g,t.s)&&m.inScope(t)&&(!e.from||t.date>=e.from)&&(!e.to||t.date<=e.to)&&["s","g","box","method"].every(a=>!e[a]||t[a]===e[a])&&["branch","subject"].every(a=>{var i;return!e[a]||(((i=S("group",t.g))==null?void 0:i[a])||t[a])===e[a]})&&(!e.family||((n=S("student",t.s))==null?void 0:n.family)===e.family)})}function Se(e,t){return m.require("finance"),p(e.every(n=>m.inScope(n)),"خارج النطاق"),"<h2>"+k(t)+"</h2>"+(L("export")?w("كشف Excel",()=>ct("الحركات",[["التاريخ","البند","الطالب","الرسوم","سداد","نقد","محفظة","العملة"],...e.map(n=>[n.date,n.label,se(n.s),xe(n.fee||0),xe(n.paid||0),xe(n.cash||0),xe(n.wallet||0),n.currency])]),"download","soft full"):"")+re(["البيان","الرسوم","سداد","نقد","رصيد"],e.map(n=>[n.date+" "+n.label,T(n.fee),T(n.paid),T(n.cash),T(n.wallet)]))+e.slice().reverse().map(n=>De(n,n.label,se(n.s)+" • "+n.date+" • "+(n.box||""),()=>n.receipt?C(Mn,n.receipt):Ji(n),"receipt",ue(T(n.cash||n.fee||n.due||0)))).join("")}function _a(e={}){if(!L("finance"))return L("pay")?pe("تسجيل دفعة",()=>Ft(),"receipt"):me("غير مصرح");let t=qt(e),n=ve(t),a=new Set(t.map(i=>i.receipt).filter(Boolean));return U(w("دفع الشهر",()=>C(vt),"wallet","primary"),w("تحصيل",()=>Ft(),"plus","primary"),w("مصروف",()=>Ka(),"arrow-up-right"),w("رسوم",()=>Wi(),"receipt"),w("فلترة",()=>Zi(e),"search"))+_n(...[["الرسوم","fee"],["صافي النقد","cash"],["ديون بعد السداد","debt"],["المحافظ","wallet"],["المصروفات","expense"],["صافي الربح","profit"]].map(([i,r])=>on(i,T(n[r]),()=>C(Se,t.filter(s=>r==="debt"?s.fee||s.paid:r==="profit"?s.fee||s.cost||s.expense||s.due:s[r]),i))))+U(w("الأقساط",()=>C(_i),"calendar-clock"),w("ملخص الشهر",()=>C(en,j().slice(0,7)),"chart-no-axes-combined"),w("الخزائن",()=>C(Ki),"wallet"),w("الاتفاقات",()=>C(Xi),"school"),w("التوقعات",()=>C(Qi),"chart-no-axes-combined"),w("الكل",()=>C(Se,t,"دفتر الحركات"),"list-checks"))+"<small>الربح عند استحقاق الرسوم، بعد التكلفة والمصروفات ونصيب الشركاء. قيمة الباقة عند التفعيل.</small>"+he("آخر الإيصالات")+B("receipt").filter(i=>a.has(i.id)&&i.items.every(r=>m.inScope(r)&&L("pay",r.g,r.s))).slice(-10).reverse().map(i=>De(i,"إيصال "+i.number,i.method,()=>C(Mn,i.id),"receipt",ue(T(Z(i.items,"cash"))))).join("")}function et(e=j(),t="يوم",n=""){let a=["يوم","أسبوع","شهر"],i=t==="شهر"?e.slice(0,8)+"01":e,r=t==="شهر"?e.slice(0,8)+"31":$(i,t==="أسبوع"?6:0),s=Oe().filter(o=>(!n||o.g===n)&&o.date>=i&&o.date<=r);return"<h2>التقويم</h2>"+At(a,a.indexOf(t),o=>ce(et,e,a[o],n))+U(w("السابق",()=>ce(et,$(i,t==="أسبوع"?-7:-1),t,n)),w(e,()=>x("تاريخ العرض",[["date","اليوم","date",e,!0],["g","المجموعة",[["","الكل"],...Q(F())],n]],o=>ce(et,o.date,t,o.g)),"calendar-days"),w("التالي",()=>ce(et,$(t==="شهر"?new Date(Date.UTC(+e.slice(0,4),+e.slice(5,7),0)).toISOString().slice(0,10):r,1),t,n)))+Ar(i,r,n)+(L("teach")?pe("إضافة موعد",()=>dn(n,null,e)):"")+(s.map(o=>he(o.date,L("teach")&&!o.closed?w("تعديل أو إلغاء",()=>dn(o.g,o),"pencil","link"):"")+Xn(o)).join("")||me("لا توجد حصص"))}function dn(e,t,n=j()){p(F().length,"أنشئ مجموعة أولًا"),x("جدولة حصة",[!t&&["g","المجموعة",Q(F()),e,!0],["kind","نوع الموعد",["درس","مراجعة","امتحان"],t==null?void 0:t.kind],["topic","الدرس أو المراجعة","text",t==null?void 0:t.topic],["date","التاريخ","date",(t==null?void 0:t.date)||n,!0],["time","الساعة","time",(t==null?void 0:t.time)||gn(),!0],!t&&["n","عدد مرات التكرار الأسبوعي","int",1,!0],t&&["scope","النطاق",["هذه الحصة","هذه وما بعدها"]],t&&["cancel","إلغاء أو إجازة","check"],["address","عنوان زيارة منزلية","text",t==null?void 0:t.address],["fare","تكلفة الانتقال التقديرية","cash",xe((t==null?void 0:t.fare)||0)]],a=>{let i=(t==null?void 0:t.series)||P(),r=t?a.scope==="هذه الحصة"||!t.series?[t]:Oe().filter(o=>o.series===i&&o.date>=t.date):Array(a.n<=104?a.n:0).fill(null);p(r.length&&!r.some(o=>o==null?void 0:o.closed),"راجع التكرار والحصص المغلقة");let s=[];for(let[o,u]of r.entries()){if(a.cancel){if(u.started){p(r.length===1,"ألغِ الجارية منفردة");let l=B("attendance","l",u.id),f=l.filter(g=>g.fee||g.units),h=f.filter(g=>{var b;return((b=g.policy)==null?void 0:b.retainOnCancel)&&!g.makeup});return x("تأكيد إلغاء الحصة",[["reason","سبب الإلغاء","text","",!0]],({reason:g})=>m.mark(u.id,l,!0,g),"إلغاء الحصة وتسوية الحقوق","<p>حسب شروط كل اشتراك وقت التسجيل، ستُعكس الخصومات لعدد "+(f.length-h.length)+" وستبقى لعدد "+h.length+". تُعاد حقوق التعويض المستخدمة ولا تُسجَّل دفعة نقدية.</p>")}s.push({...u,cancel:!0},...B("pass").filter(l=>l.booked===u.id).map(l=>({...l,booked:""})));continue}p(!(u!=null&&u.started),"لا يمكن نقل حصة بدأت");let d=$(a.date,u?(Date.parse(u.date)-Date.parse(t.date))/864e5:o*7),c={...u||m.lesson(a.g,d,a.time),series:i,date:d,time:a.time,kind:a.kind,topic:a.topic,address:a.address,fare:a.fare,original:(u==null?void 0:u.original)||u||void 0};s.push(m.schedule(c,s,r.filter(Boolean).map(l=>l.id)))}m.commit("teach",s,a.cancel?"إلغاء":"موعد")})}function Ri(){return Oe().filter(e=>e.address&&!e.closed).map(e=>N(J(e.g)+" • "+e.address,e.date+" "+e.time+" • تحرّك قبل "+(e.travel||0)+" د • صافي تقديري "+T(e.terms.price-e.fare),()=>Ut("","geo:0,0?q="+encodeURIComponent(e.address)),"map-pin")).join("")||me("أضف عنوان زيارة في موعد المجموعة")}function Aa(e,t=-1){var i;let n=e.parents||[],a=n[t]||{};x("ولي أمر",[["name","الاسم","text",a.name,!0],["phone","الهاتف","tel",a.phone,!0],["relation","صلة القرابة","text",a.relation],["pref","تفضيل التواصل",["واتساب","مشاركة","لا تواصل"],a.pref],["reports","تلقي التقارير","check",(i=a.reports)!=null?i:!0],["finance","المعلومات المالية","check",a.finance],t>=0&&["remove","إزالة ولي الأمر","check"]],r=>{let s=n.slice();t<0?s.push(r):r.remove?s.splice(t,1):s[t]=r,m.commit("roster",[{...e,parents:s}],"ولي أمر")})}function Hi(e,t){x("العضوية",[["old","العضوية",[["","إضافة عضوية"],...t.map(n=>[n.id,J(n.g)])]],["g","المجموعة التالية",[["","إيقاف أو انسحاب"],...Q(F())]],["date","تاريخ السريان","date",j(),!0],["returnOn","عودة تلقائية بعد الإيقاف المؤقت • اختياري","date"],["reason","السبب أو الحالة"]],n=>{let a=[],i=S("member",n.old);n.returnOn&&(p(i&&!n.g&&n.returnOn>n.date,"اختر عضوية للإيقاف وتاريخ عودة بعد تاريخ السريان"),p(!i.end||n.returnOn<i.end,"يجب أن تسبق العودة نهاية العضوية"),a.push({t:"member",id:P(),s:e.id,g:i.g,start:n.returnOn,end:i.end,resumedFrom:i.id})),i&&(p(i.start<=n.date&&!B("attendance","s",e.id).some(r=>r.g===i.g&&r.date>=n.date),"توجد سجلات لاحقة أو تاريخ غير صحيح"),a.push({...i,end:n.date,reason:n.reason})),n.g&&(m.capacity(n.g,n.date),p(!m.members(n.g,n.date).some(r=>r.s===e.id),"عضوية مكررة"),a.push({t:"member",id:P(),s:e.id,g:n.g,start:n.date})),p(a.length,"اختر عضوية"),m.commit("roster",a,"تغيير العضوية")})}function Gi(e){x("شروط الطالب",[["special","السعر الخاص • فارغ للإلغاء","text",e.special==null?"":xe(e.special)],["from","يسري من","date",e.from||j(),!0],["pct","خصم ٪ • ١٠٠ للمنحة","int",e.pct||0],["off","خصم ثابت","cash",xe(e.off||0)],["limit","حد الدين • فارغ لتعطيله","text",e.limit==null?"":xe(e.limit)]],t=>{p(t.pct<=100,"النسبة بحد أقصى ١٠٠"),m.commit("finance",[{...e,...t,special:t.special?rn(t.special):null,limit:t.limit?rn(t.limit):null}],"شروط السعر")})}function Vi(){m.require("book");let e=B("booking").filter(t=>{var n;return!((n=S("group",t.g))!=null&&n.archived)&&L("book",t.g)});return pe("استفسار جديد",()=>x("استفسار",[["name","الاسم","text","",!0],["phone","الهاتف","tel"],["g","المجموعة",Q(F()),null,!0],["source","عرفنا منين؟"],["follow","المتابعة","date",j()]],t=>m.commit("book",[{...t,t:"booking",id:P(),status:"استفسار"}],"استفسار")))+F().map(t=>{let n=e.filter(i=>i.g===t.id&&i.status==="انتظار").sort((i,r)=>i.at.localeCompare(r.at))[0],a=e.filter(i=>i.g===t.id&&i.status==="مؤقت"&&i.until>=j()).length;return!n||a+m.members(t.id).length>=t.capacity?"":N("مقعد متاح • "+t.name,"أول الانتظار • "+n.name,()=>G("نقل لحجز مؤقت",n.name+" • يومان بدون عربون",()=>{m.capacity(t.id,j()),m.commit("book",[{...n,status:"مؤقت",until:$(j(),2)}],"نقل من الانتظار")}),"bell")}).join("")+e.map(t=>{var n;return De(t,t.name,t.status+" • "+J(t.g)+" • "+(t.until||t.follow),()=>Ui(t),"calendar-clock",t.status==="انتظار"&&((n=e.filter(a=>a.status==="انتظار"&&a.g===t.g).sort((a,i)=>a.at.localeCompare(i.at))[0])==null?void 0:n.id)===t.id?ue("أول الانتظار"):"")}).join("")}function Ui(e){let t=(n,a={},i=[])=>m.commit("book",[{...e,...a,status:n},...i],"حجز • "+n);if(e.status==="مؤكد")return C(ze,e.s);if(e.status==="اعتذار")return G("حجز مغلق",e.name+" • "+e.at.slice(0,10),()=>{},"إغلاق");x(e.name,[["until","مهلة الحجز","date",e.until||$(j(),2),!0],L("pay")&&e.status!=="مؤقت"&&["deposit","عربون نقدي","cash","0"]],n=>{m.capacity(e.g,j(),e.id),p(n.until>=j(),"انتهت المهلة");let a=[];if(n.deposit){let i=P(),r={t:"entry",id:P(),label:"عربون "+e.name,booking:e.id,g:e.g,cash:n.deposit,receipt:i};a.push(r,{t:"receipt",id:i,method:"نقد",ref:e.name,number:B("receipt").length+1,items:[r]})}t("مؤقت",n,a),a.length&&C(Mn,a[1].id)},"تثبيت حجز مؤقت","<p>العربون مسترد بالكامل عند الاعتذار، ويُنقل لمحفظة الطالب عند التأكيد.</p>"+U(e.status==="مؤقت"?w("تأكيد وتسجيل",()=>G("تسجيل الطالب",e.name,()=>C(ze,m.student(e.name,e.g,{phone:e.phone},j(),e)))):w("انتظار",()=>{t("انتظار"),Me()}),w("اعتذار",()=>G("إلغاء الحجز","رد نقدي "+T(e.deposit),()=>{e.deposit&&m.require("refund",e.g),t("اعتذار",{},e.deposit?[{t:"entry",id:P(),g:e.g,booking:e.id,cash:-e.deposit,label:"رد عربون"}]:[])}),"","warn")))}function Yi(e,t){p(!B("pass","s",t).some(n=>n.origin===e.id),"تم المنح"),x("منح تعويض",[["until","صالح حتى","date",$(j(),14),!0],["max","الاستخدامات","int",1,!0],["paid","حسب التسعير العادي","check"]],n=>m.commit("attend",[{...n,t:"pass",id:P(),s:t,g:e.g,origin:e.id,uses:[]}],"حق تعويض"))}function $i(e){return ge("pass",e).map(t=>N(J(t.g),"متبقي "+(t.max-t.uses.length)+" • "+t.until,()=>{m.require("attend",t.g);let n=S("lesson",t.origin),a=Oe().filter(i=>!i.closed&&i.date>=j()&&i.date<=t.until&&i.id!==n.id&&!t.uses.includes(i.id)&&(!n.topic||i.topic===n.topic)&&i.terms.subject===n.terms.subject&&St(i).length<i.terms.capacity&&!St(i).some(r=>r.id===e));x("حجز تعويض",[["booked","الحصة",[["","إلغاء الحجز"],...a.map(i=>[i.id,J(i.g)+" "+i.date+" "+i.time])]]],i=>m.commit("attend",[{...t,...i}],"حجز تعويض"))},"refresh-cw",t.booked?ue("محجوز"):"")).join("")||me("لا توجد حقوق تعويض")}function Wa(e,t=!1){let n=S("lesson",e),a=n.g,i=St(n),r=t?e:a,s=S("layout",r)||{t:"layout",id:r,g:a,cols:4,rows:Math.ceil(n.terms.capacity/4),map:{}},o=s.map,u=l=>{m.commit("attend",[{...s,...l}],"المقاعد"),Me()},d=(l,f)=>{let h={...o};if(f&&f!=="X")for(let g in h)h[g]===f&&(h[g]=h[l]||"");h[l]=f,u({map:h})};function c(l){x("مقعد "+(l+1),[["s","التخصيص",[["","شاغر"],["X","معطّل"],...Q(i)],o[l]]],f=>d(l,f.s))}return setTimeout(()=>{document.querySelectorAll("[data-seat]").forEach(l=>{l.ondragstart=f=>f.dataTransfer.setData("text/plain",l.dataset.seat),l.ondragover=f=>f.preventDefault(),l.ondrop=f=>{f.preventDefault();let h=o[f.dataTransfer.getData("text/plain")];h&&h!=="X"&&d(+l.dataset.seat,h)}})}),"<h2>"+(t?"توزيع الامتحان":"خريطة الجلوس")+"</h2>"+U(w("الأبعاد",()=>x("المقاعد",[["rows","الصفوف","int",s.rows],["cols","الأعمدة","int",s.cols],["aisle","ممر بعد العمود","int",s.aisle]],l=>{p(l.cols*l.rows>0&&l.rows*l.cols<=500,"حتى ٥٠٠ مقعد"),u(l)})),w("امتحان عشوائي",()=>{let l=st(i),f=Array.from({length:s.rows*s.cols},(b,M)=>M),h=f.filter(b=>o[b]!=="X");p(h.length>=l.length,"راجع عدد المقاعد المتاحة");let g=Object.fromEntries(f.filter(b=>o[b]==="X").map(b=>[b,"X"]));l.forEach((b,M)=>g[h[M]]=b.id),m.commit("attend",[{...s,id:e,map:g}],"توزيع امتحان"),ce(Wa,e,!0)}),w("طباعة",()=>C(()=>pt("كشف المقاعد",re(["المقعد","الطالب"],Array.from({length:s.rows*s.cols},(l,f)=>{var h;return[f+1,o[f]==="X"?"معطل":((h=i.find(g=>g.id===o[f]))==null?void 0:h.name)||"شاغر"]})))),"printer"))+'<div style="overflow:auto"><div class="seat" style="grid-template-columns:repeat('+s.cols+',minmax(74px,1fr))">'+Array.from({length:s.rows*s.cols},(l,f)=>{var g;let h=i.find(b=>b.id===o[f]);return'<section draggable="true" data-seat="'+f+'" style="padding:2px;margin:0;'+(f%s.cols+1===s.aisle?"margin-left:14px":"")+'">'+w(h?h.name:o[f]==="X"?"معطل":"شاغر",()=>h&&!t?Lt(e,h.id,1):c(f),"",h&&Ce((g=He(e,h.id))==null?void 0:g.state)?"primary full":"soft full")+w(String(f+1),()=>c(f),"pencil","link")+"</section>"}).join("")+"</div></div>"}function Ja(e,t){x("ملاحظة",[["text","نص الملاحظة","area"],["file","تسجيل صوتي من ملف","file"]],async n=>{var a;p(n.text||n.file,"اكتب ملاحظة أو اختر ملفًا"),n.file&&p(n.file.type.startsWith("audio/"),"اختر ملفًا صوتيًا"),n.file=await Tt(n.file),m.commit("attend",[{...n,t:"note",id:P(),s:e,l:t,g:(a=S("lesson",t))==null?void 0:a.g}],"ملاحظة")})}var Sn=()=>["g","المجموعة",[["","غير موزع"],...Q(F())]];function Zi(e){x("فلاتر التقرير",[["from","من","date",e.from],["to","إلى","date",e.to],Sn(),["s","الطالب",[["","الكل"],...Q(je())]],["branch","الفرع"],["subject","المادة"],["family","الأسرة"],["box","الخزنة"],["method","الدفع",["",...Za]]],t=>C(_a,t),"عرض")}function _i(){m.require("finance");let e=B("installment").filter(t=>m.inScope(t)&&L("finance",t.g,t.s)&&!t.cancel).sort((t,n)=>t.date.localeCompare(n.date));return"<h2>جدول الأقساط</h2>"+pe("تقسيط رسوم جديدة",()=>x("تقسيط رسوم جديدة",[["s","الطالب",Q(je()),null,!0],Sn(),["label","البند","text","قسط",!0],["total","إجمالي الرسوم","cash","",!0],["count","عدد الأقساط","int",3,!0],["date","أول استحقاق","date",j(),!0],["interval","الفاصل بالأيام","int",30,!0]],t=>{let n=In(t.total,t.date,t.count,t.interval);x("اعتماد جدول "+se(t.s),[],()=>m.installments(t.s,t.g,t.total,t.date,t.count,t.interval,t.label),"اعتماد","<p>يُضاف كل قسط للرسوم في موعده عند فتح الحساب. لا تكرر رسومًا مسجلة بالفعل.</p>"+re(["تاريخ الاستحقاق","القيمة"],n.map(a=>[a.date,T(a.amount)])))},"معاينة"))+(e.map(t=>{let n=S("entry",t.id);return N(se(t.s)+" • "+t.label,t.date+" • "+T(t.amount),()=>n?C(Se,[n],t.label):x("قسط لم يُحتسب بعد",[["date","التاريخ الجديد","date",t.date,!0],["cancel","إلغاء القسط","check"],["reason","السبب","text","",!0]],a=>m.commit("finance",[{...t,...a}],"تعديل قسط")),"calendar-clock",ue(n?"احتُسب":t.date<=j()?"راجع حد الدين":"مجدول"))}).join("")||me("لا توجد أقساط"))}function en(e){m.require("finance");let t=e+"-01",n=ft(t),a=qt({from:t,to:n}),i=ve(a),r=new Map;for(let u of a){let d=u.g||"";r.has(d)||r.set(d,[]),r.get(d).push(u)}let s=[["صافي النقد",i.cash],["الرسوم",i.fee],["المصروفات والتكلفة والاتفاقات",i.expense+i.cost+i.due],["صافي الربح",i.profit]],o=Math.max(1,...s.map(u=>Math.abs(u[1])));return"<h2>ملخص الشهر</h2>"+U(w("السابق",()=>ce(en,$(t,-1).slice(0,7))),w(e,()=>x("اختيار الشهر",[["m","الشهر","month",e,!0]],u=>ce(en,u.m))),w("التالي",()=>ce(en,$(n,1).slice(0,7))))+"<section>"+s.map(([u,d])=>w(u+" • "+T(d),()=>C(Se,a,u),"","link")+(Ve?"":hn(Math.abs(d)*100/o))).join("")+"</section>"+he("الربح حسب المجموعة")+[...r].map(([u,d])=>N(u?J(u):"غير موزع",T(ve(d).profit),()=>C(Se,d,u?J(u):"غير موزع"),"receipt")).join("")}function Wi(){x("رسوم على طالب",[["s","الطالب",Q(je()),null,!0],Sn(),["label","البيان",["امتحان","مذكرة","حصة","قسط","رصيد سابق","أخرى"]],["fee","المبلغ","cash","",!0],["date","الاستحقاق","date",j(),!0]],e=>G("اعتماد الرسوم",se(e.s)+" • "+T(e.fee),()=>m.commit("finance",[{...e,t:"entry",id:P()}],"رسوم")))}function Ka(e){x("مصروف",[["label","الفئة",["طباعة","انتقال","إيجار","رواتب","أخرى"]],["expense","المبلغ","cash","",!0],!e&&Sn(),["box","الخزنة","text","الرئيسية"],["ref","ملاحظة"],["file","مرفق اختياري","file"],["repeat","ذكّرني كل شهر","check"]],async t=>{e&&(t.l=e.id,t.g=e.g),t.file=await Tt(t.file),G("اعتماد المصروف",t.label+" • "+T(t.expense),()=>m.commit("finance",[{...t,t:"entry",id:P(),cash:-t.expense}],"مصروف"))})}function Ji(e){let t=!e.source&&!e.receipt&&!e.item&&!e.sub&&!e.booking&&!e.partner&&!e.internal&&!e.reverse&&!B("entry").some(n=>n.reverse===e.id||n.appliedTo===e.id);x(e.label,[],()=>{},"إغلاق","<p>"+k([e.date,e.ref,e.box,T(e.cash||e.fee||e.due)].join(" • "))+"</p>"+U(e.file?w("حفظ المرفق",()=>pn(e.file)):"",t&&L("refund")?w("عكس القيد",()=>x("قيد تصحيح",[["reason","السبب","text","",!0]],n=>{let a={...e,id:P(),date:j(),label:"عكس • "+n.reason,reverse:e.id};for(let i of["expense","cash","fee","cost","wallet","paid"])a[i]=-(e[i]||0);m.commit("refund",[a],"عكس قيد",e.id+"-reverse")}),"rotate-ccw","warn"):""))}function Ki(){let e=qt(),t=[...new Set(["الرئيسية",...e.map(n=>n.box)])];return"<h2>الخزائن</h2>"+pe("حركة خزنة",()=>x("تسجيل حركة",[["type","النوع",["افتتاحي","توريد داخلي","تسوية إضافة","تسوية خصم","إغلاق يومي"]],["box","الخزنة","text","الرئيسية",!0],["to","الخزنة المستلمة للتحويل"],["amount","المبلغ أو الجرد الفعلي","cash","",!0],["reason","البيان"]],n=>{let a={t:"entry",id:P(),box:n.box,internal:!0,label:n.type+" "+n.reason,cash:n.amount},i=[a];n.type==="توريد داخلي"&&(p(n.to&&n.to!==n.box,"اختر خزنة أخرى"),i.push({...a,id:P(),box:n.to}),a.cash*=-1),n.type==="تسوية خصم"&&(a.cash*=-1),n.type==="إغلاق يومي"&&(a.diff=n.amount-Z(e.filter(r=>r.box===n.box),"cash"),a.label+=" • فرق "+T(a.diff),a.cash=0),G("تأكيد الحركة",a.label+" • "+T(n.amount),()=>m.commit("finance",i,a.label))}))+t.map(n=>{let a=e.filter(i=>i.box===n);return N(n,T(Z(a,"cash")),()=>C(Se,a,n),"wallet")}).join("")}function Xi(){return"<h2>السنتر والمساعدون</h2>"+pe("اتفاق جديد",()=>x("اتفاق",[["name","الاسم","text","",!0],["g","المجموعة",Q(F()),null,!0],["base","الأساس",["التحصيل","الاستحقاق","الحضور","الحصة","الساعة","ثابت","تسجيل"]],["rate","نسبة مئوية لأول اختيارين أو مبلغ","text","",!0],["items","احتساب المذكرات","check"]],e=>{e.rate=["التحصيل","الاستحقاق"].includes(e.base)?Number(K(e.rate)):rn(e.rate),p(e.rate>0,"راجع القيمة"),m.commit("finance",[{...e,t:"agreement",id:P()}],"اتفاق")},"حفظ","<small>النسب بعد الخصم والرد. الحضور يستبعد التجربة. الثابت مرة لكل فترة تعتمدها.</small>"))+B("agreement").filter(e=>L("finance",e.g)).map(e=>{let t=B("entry").filter(a=>a.partner===e.id),n=ve(t);return"<section><h3>"+k(e.name+" • "+e.base)+"</h3><p>المستحق "+T(n.due)+" • مدفوع "+T(n.settled)+" • متبقي "+T(n.outstanding)+"</p>"+U(w("احتساب فترة",()=>x("فترة الاتفاق",[["start","من","date",j().slice(0,8)+"01",!0],["end","حتى","date",j(),!0]],a=>{p(a.start<=a.end&&!t.some(r=>r.start&&r.start<=a.end&&r.end>=a.start),"فترة متداخلة أو غير صالحة");let i=pa(m,e,a.start,a.end);G("إثبات الاستحقاق",T(i),()=>m.commit("finance",[{...a,t:"entry",id:P(),partner:e.id,g:e.g,due:i,label:e.name}],"اتفاق"))})),w("سداد",()=>x("سداد",[["settled","المبلغ","cash",xe(Math.max(0,n.outstanding))]],a=>{p(a.settled>0&&a.settled<=n.outstanding,"راجع المتبقي"),m.commit("finance",[{...a,t:"entry",id:P(),partner:e.id,g:e.g,cash:-a.settled,label:"سداد "+e.name}],"سداد اتفاق")})))+"</section>"}).join("")}function Qi(){let e=B("sub").filter(a=>a.end>=j()&&a.end<=$(j(),30)&&L("finance",a.g)),t=B("booking").filter(a=>a.status==="مؤقت"&&a.until>=j()&&L("finance",a.g)),n=[...e.filter(a=>!a.transferredTo&&!S("log","renew-"+a.id)&&!S("log","family-"+a.familyId)).map(a=>[se(a.s),a.end,a.familyId?a.share:Ye(a.plan,S("student",a.s),$(a.end,1))]),...t.map(a=>[a.name,a.until,S("group",a.g).price])];return"<h2>توقعات ٣٠ يومًا</h2><small>بفرض تجديد كل اشتراك وتأكيد الحجوزات المؤقتة بسعر المجموعة.</small>"+re(["الاسم","الموعد","التقدير"],n.map(([a,i,r])=>[a,i,T(r)]))+"<h3>"+T(n.reduce((a,i)=>a+i[2],0))+"</h3>"}function Xa(e="الكل"){let t=["الكل","حجز","استلم ولم يدفع","مدفوع بانتظار التسليم","مكتمل","مجاني","مرتجع"];return"<h2>المذكرات والمخزون</h2>"+U(w("صنف جديد",()=>x("إضافة صنف",[["name","المذكرة","text","",!0],["branch","الفرع","text",m.user.branch||"الرئيسي"],["edition","الإصدار والدفعة"],["initial","الكمية","int",0],["min","إعادة الطلب عند","int",3],["cost","تكلفة النسخة","cash"],["price","سعر البيع","cash"]],n=>m.commit("finance",[{...n,t:"product",id:P()}],"صنف")),"plus"),w("تسليم أو حجز",()=>Qa(),"package"))+Ot().map(n=>{let a=_t(m,n.id),i=B("order").filter(r=>r.product===n.id&&!r.returned&&r.delivered);return De(n,n.name+" • "+n.branch,n.edition+" • هامش "+T(Z(i,"price")-i.length*n.cost)+" • تكلفة المجاني "+T(i.filter(r=>!r.price).length*n.cost),()=>x("حركة مخزون",[["label","المعاملة",["توريد","تالف","جرد فعلي","نقل"]],["qty","عدد النسخ","int",1,!0],["to","إلى",[["","اختر للنقل"],...Q(Ot().filter(r=>r.id!==n.id).map(r=>({...r,name:r.name+" • "+r.branch})))]]],r=>{let s=r.label==="جرد فعلي"?r.qty-a:r.label==="توريد"?r.qty:-r.qty;p(s+a>=0,"المخزون لا يكفي");let o=[{...r,t:"movement",product:n.id,id:P(),qty:s}];r.label==="نقل"&&(p(r.to,"حدد الوجهة"),o.push({...o[0],product:r.to,qty:-s,id:P()})),m.commit("finance",o,r.label)}),"package",ue(a+" نسخة"+(a<=n.min?" • اطلب":"")))}).join("")+At(t,t.indexOf(e),n=>ce(Xa,t[n]))+B("order").filter(n=>(e==="الكل"||n.status===e)&&Ot().some(a=>a.id===n.product)).map(n=>N(se(n.s),S("product",n.product).name+" • "+n.status,()=>{if(n.returned)return C(Se,B("entry").filter(a=>a.item===n.id),"تسوية مرتجع");x("حركة النسخة",[["act","الإجراء",[...n.sold?[]:["تسليم آجل","تسليم ودفع","تسليم من المحفظة","مجاني","دفع"],...n.sold&&!n.delivered?["تسليم"]:[],...n.sold&&n.price&&!n.paid?["دفع","من المحفظة"]:[],...n.sold?["رد"]:[]]]],a=>G("تأكيد",a.act+" • "+se(n.s),()=>Nn(m,n,a.act)))},"book-open")).join("")}function Ot(){return B("product").filter(e=>!m.user.branch||e.branch===m.user.branch)}function Qa(e,t){p(Ot().length,"سجّل صنفًا من المذكرات أولًا"),x("نسخة مذكرة",[["s","الطالب",Q(je()),e,!0],["product","الصنف",Q(Ot().map(n=>({...n,name:n.name+" • "+n.branch+" "+T(n.price)})))],["act","الإجراء",["حجز","تسليم آجل","تسليم ودفع","تسليم من المحفظة","دفع","مجاني"]]],n=>G("مراجعة النسخة",se(n.s)+" • "+n.act,()=>{var a;return Nn(m,{...n,id:P(),l:t,g:(a=S("lesson",t))==null?void 0:a.g},n.act)}))}var un=["الاسم","الهاتف","الصف","الكود"];function ct(e,t,n="Excel"){m.require("export"),m.commit("export",[],"تصدير "+e),n==="Excel"?Et(e+".xlsx","application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",Ca(t)):Et(e+".csv","text/csv",va(t))}function er(){x("تصدير الكشف",[["type","الصيغة",["Excel","CSV"]],["phone","تضمين الهاتف","check"]],e=>ct("الطلاب",[un,...je().map(t=>[t.name,e.phone?t.phone:"",t.grade,t.code])],e.type))}function tr(){x("استيراد طلاب",[["g","المجموعة",Q(F()),null,!0],["file","ملف CSV أو XLSX","file","",!0]],async e=>{p(e.file.size<=5e6,"الحد ٥ ميجا");let[t,...n]=xa(new Uint8Array(await e.file.arrayBuffer()));p(t&&n.length,"لم يتم العثور على صفوف");let a=t.map((i,r)=>[r,i]);x("مطابقة الأعمدة",["name","phone","grade","code"].map((i,r)=>[i,un[r],r?[["","تجاهل"],...a]:a,r]),i=>{let{accepted:r,errors:s}=Ma(n,i,je());x("مراجعة الاستيراد",[],()=>{p(r.length,"لا توجد صفوف جديدة");let o=e.g,u=j(),d=B("booking","g",o).filter(f=>f.status==="مؤقت"&&f.until>=u);p(S("group",o).capacity>=r.length+m.members(o).length+d.length,"عدّل السعة قبل الاستيراد");let c=q().serial||0,l=[];for(let f of r){let h=P();l.push({...f,t:"student",id:h,start:u,code:String(1e3+ ++c),token:P()},{t:"member",s:h,g:o,id:P(),start:u})}m.commit("roster",[...l,{...q(),serial:c}],"استيراد")},"إضافة "+r.length+" طالب","<p>المرفوض "+s.length+" • تشابه الاسم أو الهاتف لا يدمج الطلاب</p>"+re(["الاسم","الهاتف","تنبيه"],r.slice(0,80).map(o=>[o.name,o.phone,o.similar?"تشابه":""]))+(s.length?re(["صف","الاسم","الهاتف","المشكلة"],s.slice(0,50))+(L("export")?w("تقرير المرفوض",()=>ct("المرفوض",s,"CSV")):""):""))},"معاينة")},"التالي",L("export")?w("قالب Excel",()=>ct("قالب",[un]),"download"):"")}async function Tt(e,t=!1){if(!e)return null;let n=O?O.attachmentLimit():2e6;p(e.size<=n,n<2e6?"ذاكرة محدودة • الحد ١٨٠ كيلوبايت للمرفق":"الحد ٢ ميجا للملف"),t&&p(["image/png","image/jpeg","image/webp"].includes(e.type),"اختر PNG أو JPEG أو WebP");let a=Qe(new Uint8Array(await e.arrayBuffer()));return t?"data:"+e.type+";base64,"+a:{data:a,name:e.name,type:e.type}}function pn(e){Et(e.name,e.type||"application/octet-stream",wt(e.data))}function $n(e=!1){m.require("owner"),x("نسخة مشفّرة",[["pass","كلمة مرور • ٨ أحرف على الأقل","password","",!0],["repeat","التأكيد","password","",!0],["files","تضمين المرفقات والصور","check",!0]],async t=>{p(t.pass.length>=8&&t.pass===t.repeat,"راجع كلمة المرور والتأكيد");let n=m.rows();t.files||(n=n.filter(i=>i.t!=="pdf")),t.files||(n=JSON.parse(JSON.stringify(n,(i,r)=>["photo","file","logo","sign","image","audio"].includes(i)?void 0:r)));let a=await ba(n,t.pass);if(e===!0){p(O&&oe==="main"&&Y()&&!ke,"اختر الدفتر الأساسي"),O.driveBackup(Qe(a)),m.commit("owner",[],"طلب حفظ نسخة مشفرة على Drive");return}Et("LessonBook-"+j()+".lbk","application/octet-stream",a),m.commit("owner",[{...q(),backupAttempt:j()}],"إنشاء نسخة")},e===!0?"فتح Google Drive":"اختيار مكان الحفظ",(e===!0?"<p>اختر حسابك ومجلدك ثم اضغط حفظ في Drive. راجع اكتمال الرفع قبل حذف أي بيانات.</p>":"")+"<p>فقدان كلمة المرور يمنع استعادة النسخة. احتفظ بها منفصلة واختبر الملف بعد الحفظ.</p>")}function ei(){m.require("owner"),x("استعادة نسخة",[["file","اختر ملف lbk","file","",!0],["pass","كلمة مرور النسخة","password","",!0]],async e=>{let t;try{t=await ka(new Uint8Array(await e.file.arrayBuffer()),e.pass)}catch{throw Error("تعذّر التحقق من الملف أو كلمة المرور. البيانات لم تتغير.")}ti(t)},"تحقق ومعاينة")}function ti(e){let t=new rt(e);p(t.cfg.name,"لا توجد نسخة محفوظة"),G("استبدال الدفتر",t.cfg.name+" • "+t.cfg.currency+" • صافي النقد "+(ve(t.all("entry")).cash/10**gt(t.cfg.currency)).toFixed(gt(t.cfg.currency))+" • "+t.all("student").length+" طالب • "+t.all("lesson").length+" حصة • "+t.all("entry").length+" حركة. ستحل النسخة محل البيانات الحالية.",()=>{!O&&oe==="main"&&an("safety",m.rows(),!0);let n=e.map(a=>a.t==="settings"?{...a,bio:!1,notify:!1,alerts:!1}:a);an(oe,n,!0),dt(oe)},"تأكيد الاستعادة")}async function Rt(e,t){return p(/^\d{4,12}$/.test(K(e)),"اكتب من ٤ إلى ١٢ رقمًا"),Qe(await Kt(K(e),new TextEncoder().encode(t)))}var V=(e,t)=>ne()?t:e;function ni(){return m.require("owner"),'<h2>الإعدادات</h2><div class="menuList">'+N(V("بيانات المدرّس","Teacher profile"),V("الاسم والتواصل والشعار والتوقيع والكارنيه","Name, contact, logo, signature and card"),()=>Ge("profile"),"user-round")+N(V("الأمان","Security"),V("تسجيل الدخول والرمز والبصمة وصلاحيات المستخدمين","Sign-in, PIN, biometrics and permissions"),()=>C(ai),"shield-check")+N(V("المظهر واللغة","Display and language"),V("اللون والخط وحجمه ولغة التطبيق","Colors, font, text size and language"),()=>Ge("display"),"sun")+N(V("النسخ والاستعادة","Backup and restore"),V("حفظ الدفتر واسترجاعه وتذكير النسخ","Save, restore and schedule reminders"),()=>C(ii),"database")+(O&&oe==="main"?N(V("الإشعارات","Notifications"),V("الحصص والامتحانات والزيارات","Lessons, exams and visits"),()=>Ge("alerts"),"bell"):"")+N(V("تفضيلات الدفتر","Ledger preferences"),V("العملة والتوقيت والأقسام الظاهرة","Currency, time zone and visible tools"),()=>Ge("ledger"),"settings")+"</div>"+U(w("سياسة الخصوصية",ia,"shield-check","link"),w("عن المطوّر",ra,"user-round","link"))}function ai(){return m.require("owner"),"<h2>"+V("الأمان","Security")+"</h2>"+Lr()+'<div class="menuList">'+N(V("الرمز والبصمة","PIN and biometrics"),V("تعيين رمز المالك ووقت القفل التلقائي","Owner PIN and automatic lock"),()=>Ge("security"),"lock")+N("المستخدمون",V("الدعوات والأدوار وصلاحيات الوصول","Invitations, roles and access"),()=>C(ir),"users")+N("سجل التدقيق",V("راجع من نفّذ كل عملية ووقت تنفيذها","Review who did what and when"),()=>C(br),"clipboard-list")+(q().pin?N("قفل وتبديل",V("اقفل الدفتر أو ادخل بحساب آخر","Lock or switch users"),Ln,"lock"):"")+"</div>"}function ii(){return m.require("owner"),"<h2>"+V("النسخ والاستعادة","Backup and restore")+'</h2><div class="menuList">'+N("نسخة احتياطية",V("حفظ ملف مشفّر بكلمة مرور","Save an encrypted file"),()=>$n(),"download")+(O&&oe==="main"?N("نسخة على Google Drive",V("اختر الحساب والمجلد في Drive","Choose your Drive account and folder"),()=>$n(!0),"upload"):"")+N("استعادة نسخة",V("اختيار ملف ومراجعة البيانات قبل الاستبدال","Review a file before restoring"),ei,"rotate-ccw")+N(V("تذكير النسخ","Backup reminders"),V("تحديد عدد الأيام بين التذكيرات","Choose the interval in days"),()=>Ge("backup"),"bell")+(oe==="main"?N("العودة لنسخة الأمان",V("مراجعة الدفتر السابق للاستعادة","Review the previous ledger"),()=>ti(Zn("safety")),"database"):"")+"</div>"}function Ge(e){var d;m.require("owner");let t=q(),n={profile:[V("بيانات المدرّس","Teacher profile"),"name specialty center contact location logo clearLogo sign color"],display:[V("المظهر واللغة","Display and language"),"language fontFace fontScale fontPreview theme"],security:[V("الرمز والبصمة","PIN and biometrics"),"pin bio timeout"],ledger:[V("تفضيلات الدفتر","Ledger preferences"),"currency tz stock visits bookings"],backup:[V("تذكير النسخ","Backup reminders"),"remind"],alerts:[V("الإشعارات","Notifications"),"alerts lead notify"]},[a,i]=n[e],r=[["language","لغة التطبيق • Language",[["ar","العربية"],["en","English"]],t.language||"ar"],["fontFace",ne()?"App font":"خط التطبيق",[["noto",ne()?"Noto (default)":"دفترينو • Noto"],["cairo","Cairo"],["phone",ne()?"Follow phone font":"اتباع خط الهاتف"]],t.fontFace||"noto"],["fontScale",ne()?"Text size":"حجم الخط",Bn.map((c,l)=>[String(c),(ne()?["Small","Default","Medium","Large","Extra large"]:["صغير","افتراضي","متوسط","كبير","كبير جدًا"])[l]+" • "+c+"%"]),t.fontScale||"100"],["fontPreview",'<div class="fontPreview"><small>'+(ne()?"Preview":"معاينة الخط")+"</small><strong>"+(ne()?"Today’s attendance":"كشف حضور اليوم")+"</strong><div>"+(ne()?"Present 18 • Absent 2":"حاضر ١٨ • غائب ٢")+"</div></div>","html"],["theme","لون التطبيق",Object.entries(mt).map(([c,l])=>[c,l[0]]),t.theme||"daftarino"],["name","اسم المدرس","text",t.name,!0],["specialty","المادة والتخصص","text",t.specialty],["center","اسم السنتر","text",t.center],["contact","هاتف التواصل المطبوع","tel",t.contact],["location","العنوان المختصر","text",t.location],["logo","الشعار من ملف","file"],t.logo&&["clearLogo","حذف الشعار","check"],["color","لون الكارنيه","color",t.color||"#503CE4"],["currency","العملة",["EGP","SAR","AED","KWD","BHD","OMR","JOD","QAR","TND","MAD","IQD","LYD","USD"],t.currency],["tz","المنطقة الزمنية",["Africa/Cairo","Asia/Riyadh","Asia/Dubai","Asia/Kuwait","Asia/Amman","Asia/Baghdad","Africa/Tunis","Africa/Casablanca","UTC"],t.tz],["sign","التوقيع من ملف","file"],(O==null?void 0:O.supportsBio())&&["bio","السماح لأي بصمة مسجلة بالجهاز بفتح حساب المالك","check",t.bio],["pin","تعيين رمز المالك أو تغييره","password"],["timeout","القفل بعد دقائق من الخمول","int",t.timeout||5],["remind","تذكير النسخ بالأيام","int",t.remind||7],O&&oe==="main"&&["notify","تنبيه التحرك للزيارات • توقيت تقريبي حسب النظام","check",t.notify],O&&oe==="main"&&["alerts","تذكير الحصص والمراجعات والامتحانات","check",t.alerts],O&&oe==="main"&&["lead","قبل الموعد بالدقائق","int",(d=t.lead)!=null?d:60],...["stock","visits","bookings"].map((c,l)=>[c,["إظهار المخزون","إظهار الزيارات","إظهار الحجوزات"][l],"check",t[c]!==!1])];if(x(a,i.split(" ").map(c=>r.find(l=>l&&l[0]===c)),async c=>{if(e==="ledger")p(c.currency===t.currency||!B("entry").length&&!F().length,"لا تغيّر عملة دفتر له أسعار أو حركات");else if(e==="security"){p(c.timeout>=1,"حدّد دقيقة واحدة على الأقل للقفل"),p(!c.bio||c.pin||t.pin,"عيّن رمز المالك قبل تفعيل البصمة");let l=c.pin?P():t.salt;c.pin=c.pin?await Rt(c.pin,l):t.pin,c.salt=l}else if(e==="profile"){c.logo=c.logo?await Dn(c.logo):c.clearLogo?null:t.logo,delete c.clearLogo;for(let l of["specialty","center","contact","location"])p(c[l].length<=60,"اختصر بيانات الطباعة إلى ٦٠ حرفًا لكل سطر");c.sign=await Tt(c.sign,!0)||t.sign}else e==="backup"&&p(c.remind>=1,"حدّد يومًا واحدًا على الأقل");m.commit("owner",[{...q(),...c}],"إعدادات • "+a),(e==="alerts"||e==="ledger")&&Un(!!(c.alerts||c.notify))},"حفظ",e==="profile"?'<section class="identity">'+(t.logo?'<img class="previewPic" src="'+k(t.logo)+'">':Ae("user-round"))+"<strong>"+k(t.name)+"</strong>"+aa()+"</section><small>تظهر هذه البيانات على المطبوعات. اترك البيانات الخاصة فارغة.</small>":e==="display"?'<div class="swatches">'+Object.entries(mt).map(([c,l])=>'<button type="button" style="background:'+l[1]+'" aria-label="'+k(l[0])+'" data-a="'+Dt(()=>{z.querySelector("[name=theme]").value=c,z.querySelector(".fontPreview").style.borderColor=l[1]})+'"></button>').join("")+"</div>":e==="security"?"<small>اترك الرمز فارغًا للاحتفاظ بالرمز الحالي.</small>":""),e!=="display")return;let s=z.querySelector("[name=fontFace]"),o=z.querySelector("[name=fontScale]"),u=()=>qn(z.querySelector(".fontPreview"),s.value,o.value);s.onchange=o.onchange=u,u()}function Ln(){if(!q().pin)return Ne("عيّن رمز المالك من الإعدادات أولًا");ke=!0,We=[],Bt()}var Ba=0;function nr(){jt.innerHTML='<div class="welcome">'+cn(!0)+"<h2>دفتر مقفول</h2>"+pe("تسجيل الدخول",ar,"lock")+"</div>"}var lt=null;function ar(){let e=q().bio&&(O==null?void 0:O.supportsBio());function t(){if(!(!ke||!e||!z.open)){lt=z.querySelector("form");try{O.bio()}catch{lt=null,Ne("تعذّر فتح البصمة، استخدم الرمز")}}}let n=q(),a=[{name:"المالك",id:"owner",role:"مالك",pin:n.pin,salt:n.salt},...B("user").filter(i=>!i.disabled&&!i.invite)];if(x("تسجيل الدخول",[["id","المستخدم",Q(a)],["pin","الرمز","password","",!0]],async i=>{p(Date.now()>=Ba,"انتظر قليلًا");let r=a.find(s=>s.id===i.id);if(await Rt(i.pin,r.salt)!==r.pin)throw Ba=Date.now()+2500,Error("رمز غير صحيح");m.user=r,ke=!1,Gt=Date.now(),Ve=!1,ut()},"فتح",U(e?w("بصمة المالك",t,"lock"):"",w("استخدام دعوة",rr))),e){let i=z.querySelector("[name=id]"),r=z.querySelector(".wrap button");i.onchange=()=>{lt=null,r.style.display=i.value==="owner"?"":"none"},t()}}function ir(){return m.require("owner"),pe("دعوة مستخدم",()=>{p(q().pin,"عيّن رمز المالك أولًا"),x("دعوة محلية",[["name","الاسم","text","",!0],["role","الدور",Object.keys(zn).slice(1)],["branch","الفرع • إلزامي لمدير الفرع"],["g","نطاق المجموعة",[["","كل المجموعات"],...Q(F())]],["ids","أكواد الأبناء مفصولة بمسافات"],["collect","السماح للمساعد بالتحصيل","check"],["box","الخزنة"]],async e=>{let t=["طالب","ولي أمر"].includes(e.role),n=t?je().filter(r=>K(e.ids).split(/[ ,،]+/).includes(r.code)).map(r=>r.id):null;p(!t||n.length&&(e.role!=="طالب"||n.length===1),"راجع الأكواد"),p(e.role!=="مدير فرع"||e.branch,"حدد الفرع"),p(e.role!=="مدرس"||e.g,"حدد مجموعة المدرس");let a=String(1e5+crypto.getRandomValues(new Uint32Array(1))[0]%9e5),i=P();m.commit("owner",[{...e,t:"user",id:P(),children:n,groups:e.g?[e.g]:[],collect:e.role==="مساعد"&&e.collect,salt:i,invite:await Rt(a,i),expires:Date.now()+36e5}],"دعوة"),G("رمز الدعوة • ساعة واحدة",a+" • استخدمه على هذا الجهاز من شاشة القفل",()=>{})})},"user-plus")+B("user").map(e=>De(e,e.name,e.role+" • "+(e.disabled?"موقوف":e.invite?"دعوة":"نشط"),()=>G("تغيير الوصول",e.disabled?"إعادة تفعيل":"إيقاف وإلغاء الدعوة",()=>m.commit("owner",[{...e,disabled:!e.disabled,expires:0}],"وصول")),"shield-check")).join("")}function rr(){x("تفعيل دعوة",[["code","رمز الدعوة","password","",!0],["pin","رمزك الجديد","password","",!0]],async e=>{for(let t of B("user").filter(n=>n.invite&&!n.disabled&&n.expires>Date.now()))if(await Rt(e.code,t.salt)===t.invite){let n={...t,invite:null,pin:await Rt(e.pin,t.salt)};m.commit("read",[n],"تفعيل محلي"),Ne("تم التفعيل • سجّل الدخول");return}throw Error("دعوة غير صالحة")})}for(let e of["pointerdown","keydown","input"])document.addEventListener(e,()=>Gt=Date.now());setInterval(()=>{!ke&&q().pin&&Date.now()-Gt>(q().timeout||5)*6e4&&Ln()},1e4);window.pauseApp=()=>Xt=Date.now();window.resumeApp=()=>{Xt&&q().pin&&Date.now()-Xt>(q().timeout||5)*6e4&&Ln(),Xt=null};var Rn=["A","B","C","D"];function ri(){return m.require("grade"),"<h2>بنك الأسئلة</h2>"+pe("سؤال جديد",()=>qa())+B("question").filter(e=>!e.g||L("grade",e.g)).map(e=>De(e,e.name,e.lesson+" • "+e.level+" • "+e.points,()=>qa(e),"book-open")).join("")}function qa(e={}){var t;x("السؤال",[["name","نص السؤال والمعادلة","area",e.name,!0],["type","النوع",["اختيار","صح أو خطأ","أكمل","مقالي"],e.type],["subject","المادة","text",e.subject],["grade","الصف","text",e.grade],["chapter","الباب","text",e.chapter],["lesson","الدرس","text",e.lesson],["level","الصعوبة",["سهل","متوسط","صعب"],e.level],["points","الدرجة","int",e.points||1,!0],["choices","البدائل • كل بديل في سطر","area",(t=e.options)==null?void 0:t.join(`
`)],["key","رقم الاختيار الصحيح أو الإجابة","text",e.key,!0],["explain","التفسير","area",e.explain],["mix","السماح بخلط الاختيارات","check",e.mix],["image","صورة من ملف","file"]],async n=>{n.options=n.type==="اختيار"?n.choices.split(`
`).filter(Boolean):n.type==="صح أو خطأ"?["صح","خطأ"]:[],n.key=K(n.key),p(n.points>0&&(n.type!=="اختيار"||n.options.length>=2)&&(!n.options.length||n.options[+n.key-1]),"راجع الاختيارات والمفتاح والدرجة"),n.image=await Tt(n.image,!0)||e.image,m.commit("grade",[{...n,t:"question",id:e.id||P()}],"سؤال")})}function si(e){return m.require("grade",e),"<h2>الامتحانات</h2>"+U(w("بنك الأسئلة",()=>C(ri),"book-open"),w("امتحان جديد",()=>sr(e),"plus","primary"))+B("exam").filter(t=>(!e||t.g===e)&&L("grade",t.g)).map(t=>De(t,t.name,J(t.g)+" • "+t.date,()=>C(jn,t.id),"file-text",ue(t.published?"معتمد":"خاص"))).join("")}function sr(e){let t=B("question");x("إعداد الامتحان",[["g","المجموعة",Q(F()),e,!0],["name","الاسم","text","",!0],["date","التاريخ","date",j(),!0],["time","الساعة","time","16:00",!0],["duration","الدقائق","int",60,!0],["instructions","التعليمات","area"],["max","الدرجة الكلية عند الإدخال اليدوي","int",20],["count","عدد أسئلة عشوائية • صفر للاختيار اليدوي","int",0],["lesson","قيد الدرس"],["subject","قيد المادة"],["grade","قيد الصف"],["level","قيد الصعوبة",["","سهل","متوسط","صعب"]],...t.map((n,a)=>["q"+a,n.name,"check"])],n=>{let a=n.count?st(t.filter(r=>["lesson","subject","level","grade"].every(s=>!n[s]||r[s]===n[s]))).slice(0,n.count):t.filter((r,s)=>n["q"+s]);p(a.length>=n.count,"المتاح "+a.length+" أسئلة فقط"),p(n.duration&&(a.length||n.max),"راجع المدة والدرجة");let i={...n,t:"exam",id:P(),models:ha(a),max:a.length?Z(a,"points"):n.max};G("تثبيت الامتحان",n.name+" • "+a.length+" سؤال • "+i.max+" درجة",()=>{m.commit("grade",[i],"امتحان"),C(jn,i.id)})})}function jn(e,t="A"){var d;let n=S("exam",e);m.require("grade",n.g);let a=n.models[t],i=we(n.g,n.date),r=B("result").filter(c=>c.exam===e),s=fa(r),o={};for(let c of s)(d=c.scores)==null||d.forEach((l,f)=>{let h=n.models[c.code][f];l<h.points&&(o[h.name]=(o[h.name]||0)+1)});let u=[0,0,0,0];return s.forEach(c=>u[Math.min(3,Math.floor(c.total*4/n.max))]++),"<h2>"+k(n.name)+"</h2>"+ue(n.published?"معتمد":"نتائج خاصة")+At(Rn,Rn.indexOf(t),c=>ce(jn,e,Rn[c]))+U(a.length?w("الأسئلة",()=>C(Ta,n,t,!1),"printer")+w("المفتاح",()=>C(Ta,n,t,!0),"check")+w("ورقة تظليل",()=>C(()=>pt("تظليل "+t,'<img style="width:100%;max-height:230mm;object-fit:contain" src="'+Fn(n,t).toDataURL()+'">')),"scan-line")+(n.published?"":w("تصحيح OMR",()=>cr(n,t),"scan-line")):"",w("المؤقت",()=>or(n),"timer"),n.published?"":w("إدخال جماعي",()=>lr(n,i,t),"layout-grid"),s.length&&!n.published?w("اعتماد",()=>G("نشر النتائج محليًا","تظهر الدرجات المرصودة للحسابات المرتبطة، ويُقفل التعديل.",()=>m.commit("grade",[{...n,published:!0}],"اعتماد النتائج")),"check","primary"):"")+(s.length?"<section>نسبة النجاح "+Math.round(s.filter(c=>c.total>=n.max/2).length/s.length*100)+"٪ من "+s.length+re(["أقل من ٢٥٪","٢٥–٤٩","٥٠–٧٤","٧٥ فأكثر"],[u])+re(["السؤال","أخطاء"],Object.entries(o).sort((c,l)=>l[1]-c[1]))+"</section>":"")+i.map(c=>{var f;let l=S("result",e+c.id);return N(c.name,l?l.status==="مرصود"?l.total+" / "+l.max+" • ترتيب "+((f=s.find(h=>h.s===c.id))==null?void 0:f.rank):l.status:"غير مرصود",()=>n.published?C(ze,c.id,3):li(n,c,t),"graduation-cap")}).join("")}function Ta(e,t,n){return m.require("grade",e.g),pt(e.name+" • "+t+(n?" • نموذج الإجابة":""),"<p>الاسم ..................................   الكود ..................</p><p>"+k(e.instructions)+" • "+e.duration+" دقيقة • "+e.max+" درجة</p>"+e.models[t].map((a,i)=>'<section class="question"><b>'+k(i+1+". "+a.name+" ("+a.points+")")+"</b>"+(a.image?'<div><img src="'+k(a.image)+'"></div>':"")+"<p>"+k(n?a.key+" • "+a.explain:a.options.length?a.options.map((r,s)=>s+1+" ـ "+r).join("     "):"........................................................................")+"</p></section>").join(""))}function or(e){let t=Date.now()+e.duration*6e4;z.innerHTML='<div style="display:grid;place-items:center;height:85vh"><h2>'+k(e.name)+'</h2><h1 id="count" style="font-size:4rem"></h1>'+w("خروج",()=>z.close())+"</div>",z.showModal();let n=()=>{let i=Math.max(0,Math.ceil((t-Date.now())/1e3));ae("#count").textContent=Math.floor(i/60)+":"+String(i%60).padStart(2,"0")};n();let a=setInterval(n,500);z.onclose=()=>{clearInterval(a),z.onclose=null,z.style=""},z.style="max-height:100%;height:100%;border-radius:0"}function oi(e,t,n,a){return p(!S("exam",e.id).published,"تم الاعتماد"),{t:"result",id:e.id+t.id,s:t.id,g:e.g,exam:e.id,code:n,date:e.date,max:e.max,status:"مرصود",...a}}function lr(e,t,n){x("الدرجات من "+e.max,t.map((a,i)=>{var r,s;return["s"+i,a.name+" • "+a.code,"text",(s=(r=S("result",e.id+a.id))==null?void 0:r.total)!=null?s:""]}),a=>{let i=[];t.forEach((r,s)=>{var d;let o=K(a["s"+s]);if(!o)return;let u=+o;p(Number.isFinite(u)&&u>=0&&u<=e.max,"راجع "+r.name),((d=S("result",e.id+r.id))==null?void 0:d.total)!==u&&i.push(oi(e,r,n,{total:u}))}),i.length&&m.commit("grade",i,"درجات")},"حفظ","<small>اترك الخانة فارغة لتظل النتيجة كما هي</small>")}function li(e,t,n,a){let i=e.models[n];x(t.name+" • "+n,[!a&&["status","الحالة",["مرصود","غائب","معفى"]],...i.flatMap((r,s)=>{var o;return[a&&["",'<img src="'+a[s].crop+'"><b class="error">'+k(a[s].reason)+"</b>","html"],["q"+s,s+1+" • "+r.name+(r.options.length?"":" من "+r.points),r.options.length?[["","راجع"],["0","بلا إجابة"],...r.options.map((u,d)=>[d+1,u])]:"text",(o=a==null?void 0:a[s].answer)!=null?o:"",!!a]]}),!i.length&&["total","الدرجة من "+e.max,"text"]],r=>{var o;let s={status:r.status||"مرصود"};s.status==="مرصود"&&(i.length?Object.assign(s,ma(i,i.map((u,d)=>K(r["q"+d])))):(p(r.total!==""&&+K(r.total)>=0&&+K(r.total)<=e.max,"راجع الدرجة"),s.total=+K(r.total))),G("تأكيد الدرجة",t.name+" • "+n+" • "+((o=s.total)!=null?o:s.status)+" / "+e.max,()=>m.commit("grade",[oi(e,t,n,s)],"درجة"))},"مراجعة")}function cr(e,t){Fn(e,t);let n=async i=>{let r=await createImageBitmap(i.file),s=document.createElement("canvas"),o=Math.min(1,1800/r.height);s.width=r.width*o,s.height=r.height*o,s.getContext("2d").drawImage(r,0,0,s.width,s.height),r.close();let u=ya(s,e,t);s.width=0,li(e,S("student",i.s),t,u)},a=O!=null&&O.hasCamera()?w("تصوير ورقة الإجابات",()=>{let i=z.querySelector("form"),r=i.elements.namedItem("s").value;p(r,"اختر طالبًا أولًا"),window.omrCapture=s=>{window.omrCapture=void 0,z.open&&i.isConnected&&!ke&&n({s:r,file:new Blob([wt(s)],{type:"image/jpeg"})}).catch(ln)},O.omr()},"scan-line"):"";x("تصحيح ورقة "+t,[["s","اختر الطالب يدويًا",Q(we(e.g,e.date)),null,!0],["file","صورة كاملة للورقة","file","",!0],["",a,"html"]],n,"قراءة محلية","<small>تجريبي لقالب التطبيق فقط. راجع كل إجابة قبل اعتمادها. لا تُحفظ الصورة في الدفتر.</small>")}function ci(e){var o,u;let t=B("unit","g",e),n=t.filter(d=>d.completed),a=Z(t,"weight"),i=a?Math.round(Z(n,"weight")*100/a):0,r=Oe().filter(d=>d.g===e&&d.date>=j()&&!d.closed),s=a-Z(n,"weight");return"<h2>المنهج • "+k(J(e))+"</h2><section>"+i+"٪ • آخر درس "+k(((o=n.sort((d,c)=>d.at.localeCompare(c.at)).slice(-1)[0])==null?void 0:o.name)||"—")+hn(i)+"المتاح "+r.length+" • المتبقي "+s+" • "+(s?((u=r[s-1])==null?void 0:u.date)||"المواعيد لا تكفي للخطة":"اكتملت الخطة")+"</section>"+pe("درس جديد",()=>x("المنهج",[["term","الفترة","text","الترم الأول"],["chapter","الوحدة والباب"],["name","الدرس","text","",!0],["weight","الحصص المخططة","int",1,!0]],d=>{p(!t.some(c=>c.term===d.term&&c.chapter===d.chapter&&W(c.name)===W(d.name)),"الدرس مسجل"),m.commit("teach",[{...d,t:"unit",id:P(),g:e}],"منهج")}))+t.map(d=>De(d,d.name,d.term+" • "+d.chapter,()=>G("تحديث التقدم",d.completed?"إعادة الدرس للخطة":"إتمام الدرس",()=>m.commit("teach",[{...d,completed:!d.completed}],"تقدم")),"book-open",ue(d.completed?"اكتمل":"مخطط"))).join("")}var tn=["لم يحِن موعده","مسلّم","متأخر","غير مسلّم","معفى"];function ea(e,t){let n=we(e),a=S("lesson",t);return"<h2>الواجبات</h2>"+(a?w("تسجيل الدرس",()=>x("موضوع الحصة",[["topic","الدرس","text",a.topic]],i=>m.commit("teach",[{...a,...i}],"درس")),"book-open","soft full"):"")+pe("واجب جديد",()=>x("تكليف",[["name","الوصف والصفحات","area","",!0],["due","آخر موعد","date",$(j(),3),!0],["max","الدرجة","int",10],["file","مرفق","file"],...n.map((i,r)=>["s"+r,i.name,"check",!0])],async i=>{let r=n.filter((s,o)=>i["s"+o]).map(s=>s.id);p(r.length,"اختر الطلاب"),m.commit("teach",[{t:"hw",g:e,l:t,id:P(),targets:r,name:i.name,due:i.due,max:i.max,file:await Tt(i.file)}],"واجب")}))+B("hw","g",e).map(i=>De(i,i.name,i.due,()=>C(dr,i.id),"notebook-pen")).join("")}function di(e,t){let n=S("task",e.id+t)||{t:"task",id:e.id+t,g:e.g,s:t,hw:e.id,status:0};return!n.status&&e.due<j()?{...n,status:3}:n}function dr(e){let t=S("hw",e),n=t.targets.map(a=>di(t,a));return"<h2>"+k(t.name)+"</h2>"+pe("تحديث الجميع",()=>x("إدخال جماعي",[["status","حالة غير المرصود",tn.map((a,i)=>[i,a]),1]],a=>m.commit("teach",n.filter(i=>!S("task",i.id)).map(i=>({...i,status:+a.status})),"واجبات")))+n.map(a=>{var i;return N(se(a.s),tn[a.status]+" • "+((i=a.score)!=null?i:"—"),()=>x("تسليم",[["status","الحالة",tn.map((r,s)=>[s,r]),a.status],["score","الدرجة من "+t.max,"text",a.score],["note","ملاحظة","area",a.note]],r=>{r.score=r.score===""?null:+K(r.score),p(r.score==null||r.score>=0&&r.score<=t.max,"راجع الدرجة"),m.commit("teach",[{...a,...r,status:+r.status}],"تسليم")}),"list-checks")}).join("")}var hn=e=>'<div class="meter"><i style="width:'+Math.max(0,Math.min(100,e))+'%"></i></div>';function nt(e,t="",n="9999-12-31"){let a=g=>g.date>=t&&g.date<=n,i=ge("attendance",e).filter(g=>g.state&&a(g)&&!S("lesson",g.l).cancel).sort((g,b)=>g.date.localeCompare(b.date)),r=ge("result",e).filter(g=>{var b;return((b=S("exam",g.exam))==null?void 0:b.published)&&a(g)}).sort((g,b)=>g.date.localeCompare(b.date)),s=r.filter(g=>g.status==="مرصود"),o=B("hw").filter(g=>g.targets.includes(e)&&L("read",g.g,e)&&g.due>=t&&g.due<=n).map(g=>({...di(g,e),h:g})),u=i.filter(g=>Ce(g.state)).length,d=i.filter(g=>g.state===2).length,c=ge("participation",e).filter(a).length,l=s.map(g=>Math.round(g.total/g.max*100)),f=l.length>=2?l.slice(-1)[0]-l.slice(-2)[0]:null,h=new Map;return s.forEach(g=>{var b;return(b=g.scores)==null?void 0:b.forEach((M,E)=>{let y=S("exam",g.exam).models[g.code][E],A=y.lesson||"غير مصنف",D=h.get(A)||[0,0,0];D[0]+=M,D[1]+=y.points,D[2]++,h.set(A,D)})}),{a:i,exams:r,scores:s,hw:o,present:u,late:d,part:c,ratios:l,delta:f,lessons:h}}function ui(e,t,n,a){let i=nt(e,n,a);return t==="الواجبات"?i.hw.map(r=>{var s;return"<section><b>"+k(r.h.name)+"</b><p>"+k(r.h.due+" • "+tn[r.status]+" • "+((s=r.score)!=null?s:"—"))+"</p>"+k(r.note)+(r.h.file?w("المرفق",()=>pn(r.h.file),"download"):"")+"</section>"}).join("")||me("لا واجبات"):t==="الامتحانات"?re(["الامتحان","النتيجة"],i.exams.map(r=>[S("exam",r.exam).name,r.status==="مرصود"?r.total+" / "+r.max:r.status])):"<section><h3>الحضور "+i.present+" من "+i.a.length+"</h3>"+hn(100*i.present/(i.a.length||1))+"التأخير "+i.late+" • المشاركة "+i.part+" • واجبات مسلّمة "+i.hw.filter(r=>[1,2].includes(r.status)).length+" من "+i.hw.filter(r=>![0,4].includes(r.status)).length+"</section><section><h3>الامتحانات</h3>"+i.scores.map((r,s)=>"<small>"+k(S("exam",r.exam).name+" • "+r.date+" • "+r.total+"/"+r.max)+"</small>"+hn(i.ratios[s])).join("")+"التغير عن السابق • "+(i.delta==null?"—":i.delta+" نقطة مئوية")+"</section>"+re(["الدرس","المكتسب","الأسئلة","المتابعة"],[...i.lessons].map(([r,[s,o,u]])=>[r,s+"/"+o,u,s/o>=.75?"نقطة قوة":"مراجعة"]))}function ta(e){var i;let t=e?we(e):je(),n=q().rules||{absent:3,late:3,hw:2,debt:1e4,days:21},a=[];for(let r of t){let s=nt(r.id),o=[];s.a.length>=n.absent&&s.a.slice(-n.absent).every(c=>c.state===3)&&o.push("غياب متتالٍ "+n.absent),s.late>=n.late&&o.push("تأخير "+s.late),s.hw.filter(c=>c.status===3).length>=n.hw&&o.push("واجبات غير مسلّمة"),s.ratios.length>=3&&s.ratios.slice(-1)[0]<s.ratios.slice(-2)[0]&&s.ratios.slice(-2)[0]<s.ratios.slice(-3)[0]&&o.push("انخفاض آخر ٣ نتائج"),s.a.length&&s.a.slice(-1)[0].date<$(j(),-n.days)&&o.push("انقطاع منذ "+s.a.slice(-1)[0].date),L("finance")&&!Ve&&m.balance(r.id).debt>=n.debt&&o.push("مراجعة السداد");let u=r.id+o.join()+(((i=s.a.slice(-1)[0])==null?void 0:i.id)||""),d=S("follow",u);o.length&&(!d||d.until<=j())&&a.push(N(r.name,o.join(" • "),()=>x("خطة المتابعة",[["until","تأجيل حتى • فارغ للإغلاق","date"],["plan","الإجراء","area","مراجعة السجل والتواصل الفردي"]],c=>m.commit("read",[{...c,id:u,s:r.id,t:"follow",until:c.until||"9999-12-31"}],"متابعة"),"تحديث",w("عرض الأدلة",()=>C(ze,r.id,4))),"bell"))}return"<h2>مهام المتابعة</h2>"+(Y()?w("ضبط القواعد",()=>x("حدود المتابعة",Object.entries(n).map(([r,s],o)=>[r,["غياب متتالٍ","تأخير","واجبات","دين","انقطاع بالأيام"][o],r==="debt"?"cash":"int",r==="debt"?xe(s):s,!0]),r=>{p(Object.values(r).every(s=>s>0),"القيم موجبة"),m.commit("owner",[{...q(),rules:r}],"قواعد")}),"settings","soft full"):"")+(a.join("")||me("لا توجد مهام حالية"))}function na(e){let t=q().weights||{attendance:1,hw:2,top:5,improved:3},n=we(e).map(a=>{var r;let i=s=>{let o=nt(a.id,s);return bi(a.id,s)+o.present*t.attendance+o.hw.filter(u=>u.status===1).length*t.hw+o.ratios.filter(u=>u>=90).length*t.top+o.ratios.filter((u,d)=>d&&u>o.ratios[d-1]).length*t.improved};return{...a,points:i("")-Z(B("reward","s",a.id),"spent"),week:i($(j(),-6)),delta:(r=nt(a.id).delta)!=null?r:0}});return"<h2>المكافآت الخاصة</h2>"+U(w("تحديد المجموعة",()=>It(na)),Y()?w("النقاط",()=>x("النقاط",Object.entries(t).map(([a,i],r)=>[a,["حضور","واجب","تفوق","تحسن"][r],"int",i]),a=>m.commit("owner",[{...q(),weights:a}],"نقاط"))):"",w("شهادات",()=>pi(n),"printer"))+n.sort((a,i)=>i.points-a.points).map(a=>N(a.name,a.points+" نقطة",()=>x("استبدال",[["spent","النقاط","int",1,!0],["name","المكافأة","text","",!0]],i=>{p(i.spent<=a.points,"الرصيد غير كافٍ"),m.commit("teach",[{...i,s:a.id,t:"reward",id:P(),g:e}],"مكافأة")},"استبدال",re(["المكافأة","النقاط"],B("reward","s",a.id).map(i=>[i.name,i.spent]))),"trophy",a.week>0&&a.week===Math.max(...n.map(i=>i.week))?ue("طالب الأسبوع"):a.delta>0&&a.delta===Math.max(...n.map(i=>i.delta))?ue("الأكثر تحسنًا"):"")).join("")}function pi(e){x("الشهادات",[["title","العنوان","text","شهادة تقدير"],["body","النص","area","تقديرًا لاجتهادك ومثابرتك"],...e.map((t,n)=>["s"+n,t.name,"check",!0])],t=>C(()=>pt(t.title,e.filter((n,a)=>t["s"+a]).map(n=>'<section style="text-align:center;border:5px double #b98d32;padding:40px;break-inside:avoid"><h2>'+k(t.title)+"</h2><h1>"+k(n.name)+"</h1><p>"+k(t.body)+"</p><br>"+k(q().name)+"</section>").join(""))))}function It(e){x("اختر مجموعة",[["g","المجموعة",Q(F()),null,!0]],t=>C(e,t.g),"عرض")}function hi(e){m.require("report",null,e),x("تقرير فردي",[["from","من","date",j().slice(0,8)+"01",!0],["to","حتى","date",j(),!0],["note","ملحوظة للأسرة","area"],["plan","خطة المتابعة","area"],L("finance")&&["finance","تضمين الرصيد المالي","check"]],t=>{p(t.from<=t.to,"راجع الفترة"),C(ur,e,t)},"معاينة")}function ur(e,t){return m.require("report",null,e),ge("member",e),pt("تقرير الطالب • "+se(e),"<p>"+k(t.from+" – "+t.to)+"</p>"+ui(e,"الأداء",t.from,t.to)+"<h3>خطة المتابعة</h3><p>"+k(t.plan||"مراجعة الدروس المحددة وإعادة حل التدريبات.")+"</p><p>"+k(t.note)+"</p>"+(t.finance&&L("finance")?"<p>الرصيد المستحق الآن • "+T(m.balance(e).debt)+"</p>":"")+(q().sign?'<img class="photo" src="'+k(q().sign)+'">':""))}function pr(e){m.require("report",e),m.require("export",e),x("تقارير منفصلة داخل ZIP",[["from","من","date",j().slice(0,8)+"01",!0],["to","إلى","date",j(),!0],["plan","الخطة العامة","area"]],t=>{p(t.from<=t.to,"راجع الفترة");let n=we(e).map(a=>{let i=nt(a.id,t.from,t.to),r=[{text:t.from+" – "+t.to},{text:"الحضور "+i.present+" من "+i.a.length+" • متأخر "+i.late+" • مشاركة "+i.part,percent:Math.round(100*i.present/(i.a.length||1))},{text:"واجبات مسلّمة "+i.hw.filter(s=>[1,2].includes(s.status)).length+" من "+i.hw.filter(s=>![0,4].includes(s.status)).length},...i.scores.map((s,o)=>({text:S("exam",s.exam).name+" • "+s.total+" / "+s.max,percent:i.ratios[o]})),...[...i.lessons].map(([s,[o,u,d]])=>({text:s+" • "+o+" / "+u+" • عدد الأسئلة "+d+" • "+(o/u>=.75?"نقطة قوة":"مراجعة")})),{text:t.plan}];return{title:"تقرير الطالب • "+a.name,code:a.code,lines:r}});p(n.length,"لا يوجد طلاب"),m.commit("export",[],"تجهيز تقارير منفصلة"),O.reports(JSON.stringify({students:n,teacher:q().name,logo:q().logo}))},"حفظ الملفات","<p>الأرشيف للمدرّس فقط. أرسل لكل أسرة ملف ابنها منفردًا. لا يتضمن التقرير الجماعي معلومات مالية أو ملاحظات داخلية.</p>")}function mi(e){m.require("report",e);let t=we(e);return"<h2>تقارير "+k(J(e))+"</h2>"+U(O&&L("export")?w("تقارير PDF منفصلة",()=>pr(e),"download"):"",w("رسائل للأسر",()=>mr(e),"message-circle"),w("كارنيهات المجموعة",()=>fi(t),"id-card"),w("شهادات",()=>pi(t),"trophy"),w("مكافآت",()=>C(na,e),"star"))+"<small>اختر الطالب لمعاينة تقريره منفردًا قبل الطباعة.</small>"+t.map(n=>N(n.name,n.code,()=>hi(n.id),"file-text")).join("")}function hr(e){let t=document.createElement("canvas");return JsBarcode(t,e.token.split("-").join("").slice(0,20),{format:"CODE128",height:55,width:3,displayValue:!1,margin:25}),'<img style="width:100%;height:12mm;border-radius:0" src="'+t.toDataURL()+'">'}function fi(e){p(e.length,"لا يوجد طلاب"),x("تصميم الكارنيه",[["token","إظهار رمز عشوائي قابل للتبديل","check"],["subtitle","سطر إضافي"],e.length===1&&["photo","صورة اختيارية من ملف","file"]],async t=>{if(t.photo){let n={...e[0],photo:await Dn(t.photo)};m.commit("roster",[n],"صورة كارنيه"),e=[n]}C(()=>pt("كارنيهات الطلاب",'<div class="cards">'+e.map(n=>'<div class="card" style="--cardcolor:'+(/^#[0-9a-f]{6}$/i.test(q().color)?q().color:"#503CE4")+'"><div class="row cardBrand" style="color:var(--cardcolor)">'+(q().logo?'<img style="height:35px" src="'+k(q().logo)+'">':Ae("book-open"))+"<div><b>"+k(q().name)+"</b>"+aa()+'</div></div><div class="row studentLine">'+(n.photo?'<img class="photo" src="'+k(n.photo)+'">':"")+"<div><h2>"+k(n.name)+"</h2><b>كود "+n.code+"</b><small>"+k(ge("member",n.id).filter(a=>Re(a,j())).map(a=>J(a.g)).join(" • "))+"</small></div></div>"+k(t.subtitle)+(t.token?hr(n):"")+"</div>").join("")+"</div>"))},"معاينة",e.length===1&&L("roster")?w("إلغاء الرمز وإصدار بديل",()=>G("استبدال الرمز","لن يعمل الرمز القديم",()=>m.commit("roster",[{...e[0],token:P()}],"استبدال رمز"))):"")}var mn={حضور:"تم تسجيل حضور {الطالب} اليوم.",غياب:"لم يحضر {الطالب} حصة اليوم. برجاء الاطمئنان عليه.",تأخير:"وصل {الطالب} متأخرًا.",واجب:"برجاء مراجعة واجب {الطالب}.",نتيجة:"النتيجة المعتمدة الأخيرة للطالب {الطالب} هي {الدرجة}.",اشتراك:"نرجو مراجعة تجديد اشتراك {الطالب}.",دفعة:"تم تسجيل دفعة لحساب {الطالب}.",موعد:"تغيّر موعد حصة {الطالب}.",إجازة:"إجازة لمجموعة {الطالب}.",مراجعة:"موعد مراجعة {الطالب}.",حجز:"نرجو تأكيد حجز {الطالب}."};function Ut(e,t=""){return O?O.send(e,t):t?window.open(t,"_blank","noopener,noreferrer"):navigator.share?navigator.share({text:e}):navigator.clipboard.writeText(e).then(()=>Ne("تم النسخ"))}function fn(e){let t=[...e.parents||[]].filter(n=>n.pref!=="لا تواصل");return e.phone&&!(e.parents||[]).some(n=>n.phone===e.phone)&&t.unshift({name:"ولي الأمر",phone:e.phone}),t.filter(n=>n.phone)}function mr(e){m.require("report",e);let t=we(e).filter(n=>fn(n).length);p(t.length,"لا توجد أرقام تواصل متاحة"),x("اختيار المستلمين",[["type","القالب",Object.keys(mn)],...t.map((n,a)=>["s"+a,n.name+" • "+n.code,"check",!0])],n=>{let a=t.flatMap((i,r)=>n["s"+r]?fn(i).map(s=>({s:i,p:s})):[]);p(a.length,"اختر طالبًا على الأقل"),C(fr,e,n.type,a)},"مراجعة فردية","<small>تظهر كل وسيلة تواصل مسموح بها في مراجعة مستقلة. لن يتم إرسال أي رسالة تلقائيًا.</small>")}function fr(e,t,n){return m.require("report",e),"<h2>مراجعة رسائل • "+k(t)+"</h2><p>اضغط على اسم لمراجعة رسالته وفتح تطبيق المشاركة. فتح التطبيق لا يؤكد الإرسال أو التسليم.</p>"+n.map(a=>{let{s:i,p:r}=a;return(!["دفعة","اشتراك"].includes(t)||L("finance",e)&&r.finance)&&(t!=="نتيجة"||r.reports&&nt(i.id).scores.length)?N(i.name+" • "+i.code,r.name+" • "+r.phone,()=>gi(i,a,t),"message-circle",ue(a.opened?"طُلب فتح المشاركة":"للمراجعة")):me(i.name+" • لا توجد صلاحية أو نتيجة معتمدة")}).join("")}function gi(e,t,n){m.require("report",null,e.id),p(m.visible(e.id),"خارج النطاق");let a=t?[t.p]:fn(e);p(a.length,"سجّل ولي أمر أولًا"),x("رسالة خاصة",[["i","المستلم",a.map((i,r)=>[r,i.name+" • "+i.phone])],["type","القالب",n?[n]:Object.keys(mn)]],i=>{var d;let r=a[i.i],s=["اشتراك","دفعة"].includes(i.type);p(!s||L("finance")&&r.finance,"لا توجد صلاحية مالية للمستلم"),p(i.type!=="نتيجة"||r.reports,"غير مصرح بتلقي النتيجة");let o=i.type==="نتيجة"?nt(e.id).scores.slice(-1)[0]:null;p(i.type!=="نتيجة"||o,"لا توجد نتيجة معتمدة");let u=((d=S("template",i.type))==null?void 0:d.text)||mn[i.type];x("معاينة • "+e.name,[["text","محتوى الرسالة","area",u.split("{الطالب}").join(e.name).split("{الدرجة}").join(o?o.total+"/"+o.max:""),!0],["channel","التطبيق",["واتساب","مشاركة"]]],c=>{let l=K(r.phone).replace(/\D/g,"").replace(/^0/,"20");return m.commit("report",[],"طلب مشاركة فردية"),t&&(t.opened=!0),Ut(c.text,c.channel==="واتساب"?"https://wa.me/"+l+"?text="+encodeURIComponent(c.text):"")},"فتح التطبيق","<p>"+k(r.name)+" • <bdi>"+k(r.phone)+"</bdi></p><small>لن تُرسل الرسالة تلقائيًا.</small>")},"التالي")}function gr(){return Object.entries(mn).map(([e,t])=>{var a;let n=((a=S("template",e))==null?void 0:a.text)||t;return N(e,n,()=>x(e,[["text","استخدم {الطالب} و{الدرجة}","area",n,!0]],i=>m.commit("owner",[{...i,id:e,t:"template"}],"قالب")),"message-circle")}).join("")}function wr(){x("آلة حاسبة",[["x","العدد الأول","text","",!0],["op","العملية",["+","−","×","÷"]],["y","العدد الثاني","text","",!0]],e=>{let t=+K(e.x),n=+K(e.y),a={"+":t+n,"−":t-n,"×":t*n,"÷":t/n}[e.op];p(Number.isFinite(a),"راجع الأعداد والقسمة"),G("النتيجة",String(+a.toFixed(8)),()=>{})},"حساب")}function yr(){x("اسأل دفترَك",[["q","اكتب سؤالك","area","مين غاب أكتر من مرتين الشهر ده؟",!0],["g","تحديد المجموعة",[["","كل المجموعات"],...Q(F())]]],e=>{var l;let t=W(e.q),n=e.g,a=/النهارده|اليوم/.test(t)?j():j().slice(0,8)+"01",i=j(),r=F().filter(f=>t.includes(W(f.name))||t.includes(W(f.name.split("•")[0])));if(!n&&!r.length&&/ في /.test(t))throw Error("اختر المجموعة من القائمة للتأكد من نطاق السؤال");!n&&r.length===1&&(n=r[0].id),p(n||r.length<2,"حدد المجموعة");let s=a+" – "+i+" • "+(n?J(n):"كل المجموعات");if(/جمعت|تحصيل|ربح/.test(t)){m.require("finance",n);let f=qt({from:a,to:i,g:n}),h=f.filter(g=>!g.internal&&g.cash>0);return C(()=>"<h3>"+k(s)+"</h3>"+_n(on("المقبوض",T(Z(h,"cash")),()=>C(Se,h,"المقبوض")),on("صافي الربح",T(ve(f).profit),()=>C(Se,f,"حساب الربح")))+Se(f,"السجلات"))}let o=/فلوس|دين|مديون/.test(t),u=/غاب|غياب/.test(t),d=/تحسن|نزل|تراجع/.test(t);p(o||u||d,"جرّب سؤالًا عن الغياب أو التحصيل أو الديون أو التحسن"),o&&m.require("finance",n);let c=+(((l=t.match(/\d+/))==null?void 0:l[0])||(/مرتين/.test(t)?2:0));C(()=>"<h3>"+k(o?"أرصدة حتى الآن":s)+"</h3>"+((n?we(n):je()).map(f=>{let h=nt(f.id,a,i),g=h.a.filter(M=>M.state===3&&(!n||M.g===n)),b=o?m.balance(f.id,n).debt:u?g.length:h.delta;return(o?b<=0:u?b<=c:!b)?"":N(f.name,o?T(b):u?g.map(M=>M.date).join(" • "):b+" نقطة مئوية",()=>C(ze,f.id,o?5:u?1:4),"search")}).join("")||me("لم أجد نتائج")))},"بحث محلي",(O!=null&&O.offlineVoice()?w("إملاء محلي",()=>O.voice(),"mic"):"")+"<small>جرّب «جمعت كام النهارده وصافي الربح كام؟» أو «مين عليه فلوس؟» أو «مين اتحسن؟»</small>")}function br(){return"<h2>سجل التدقيق</h2>"+re(["العملية","المستخدم","التوقيت"],B("log").slice().reverse().map(e=>{var t;return[e.label,e.by==="owner"?q().name:(t=S("user",e.by))==null?void 0:t.name,new Date(e.at).toLocaleString(ne()?"en-GB":"ar-EG")]}))}function kr(){let e=[];function t(a,i,r,s){let o=s.filter(Boolean);o.length&&e.push('<details class="toolGroup"><summary><span class="ic">'+Ae(r)+"</span><strong>"+V(a,i)+"</strong>"+Ae("chevron-left")+'</summary><div class="toolRows">'+o.map(([u,d,c])=>w(d,c,u,"toolAction")).join("")+"</div></details>")}t("المواعيد والحجوزات","Schedule and bookings","calendar-days",[["calendar-days","الجدول",()=>C(et)],L("book")&&q().bookings!==!1&&["calendar-clock","الحجوزات",()=>C(Vi)],L("teach")&&q().visits!==!1&&["map-pin","زيارات منزلية",()=>C(Ri)]]),t("الدروس والتقييم","Teaching and assessment","book-open",[L("teach")&&["library-big","المنهج",()=>It(ci)],L("teach")&&["notebook-pen","الواجبات",()=>It(ea)],L("grade")&&["timer","الامتحانات",()=>C(si)],L("grade")&&["book-open","بنك الأسئلة",()=>C(ri)],L("grade")&&["file-text","أرشيف الامتحانات",()=>C(nn)],L("teach")&&["trophy","لائحة الشرف",()=>C(zt)],L("teach")&&["star","المكافآت",()=>It(na)]]),t("الطلاب والتواصل","Students and communication","users",[!Pe()&&["list-checks","المتابعة",()=>C(ta)],L("report")&&["file-text","تقارير وكارنيهات",()=>It(mi)],Y()&&["message-circle","قوالب الرسائل",()=>C(gr)]]),t("إدارة الدفتر","Ledger management","school",[L("finance")&&q().stock!==!1&&["package","المذكرات",()=>C(Xa)],Y()&&["calendar-days","نهاية العام",()=>C(Mr)],Y()&&["rotate-ccw","الأرشيف والسلة",()=>C(xr)]]),t("أدوات مساعدة","Utilities","calculator",[["calculator","آلة حاسبة",wr],["search","اسأل دفترَك",yr]]);let n=Y()?N("الإعدادات",V("بيانات المدرّس • الأمان • المظهر • النسخ","Profile • Security • Display • Backup"),()=>C(ni),"settings"):"";return'<div class="moreHead"><div><h2>'+k(Y()?q().name:m.user.name)+"</h2><small>"+k(m.user.role)+"</small></div>"+(q().pin?w("قفل وتبديل",Ln,"lock","soft"):"")+"</div>"+n+'<label class="search"><span>'+Ae("search")+'</span><input id="toolSearch" placeholder="'+V("ابحث عن أداة أو إعداد","Find a tool or setting")+'"></label><div id="toolGroups">'+e.join("")+'</div><div id="quickSettings" hidden>'+(Y()?[["user-round","بيانات المدرّس","اسم شعار توقيع كارنيه هاتف profile logo",()=>Ge("profile")],["shield-check","الأمان","رمز الرقم السري بصمة تسجيل دخول حساب جوجل مستخدمين المستخدمون صلاحيات قفل سجل التدقيق google pin security",()=>C(ai)],["sun","المظهر واللغة","خط لون حجم font color language display",()=>Ge("display")],["database","النسخ والاستعادة","نسخة احتياطية استعادة درايف drive backup restore",()=>C(ii)],O&&oe==="main"&&["bell","الإشعارات","تنبيه تذكير notifications",()=>Ge("alerts")],["settings","تفضيلات الدفتر","عملة توقيت إظهار أقسام ledger",()=>Ge("ledger")]].filter(Boolean).map(([a,i,r,s])=>'<div data-hint="'+r+'">'+w(i,s,a,"toolAction")+"</div>").join(""):"")+'</div><small id="noTools" hidden>'+V("لا توجد نتائج","No matches")+"</small>"+U(w("سياسة الخصوصية",ia,"shield-check","link"),w("عن المطوّر",ra,"user-round","link"))+(Y()&&oe==="main"?w("فتح التجربة المنفصلة",za,"circle-play","soft full"):"")+(Y()&&oe==="demo"?w("خروج من التجربة",()=>dt("main"),"arrow-right","soft full")+w("مسح بيانات التجربة",()=>G("مسح التجربة","ستظل بيانات الدفتر الحقيقي كما هي",()=>{an("demo",[],!0),dt("main")}),"x","warn full"):"")}function vr(){let e=j().slice(0,7);return qt().filter(t=>t.repeat&&t.expense>0&&t.date.slice(0,7)<e&&!S("log",e+t.id)&&!B("entry").some(n=>n.reverse===t.id)).map(t=>N("تذكير شهري • "+t.label,T(t.expense),()=>G("تسجيل مصروف هذا الشهر",T(t.expense),()=>m.commit("finance",[{...t,id:P(),date:j(),repeat:!1,source:t.id}],"مصروف شهري",e+t.id)),"bell")).join("")}function Cr(e){G("نقل للأرشيف",e.name+" • يتم إيقاف العضويات من الغد مع حفظ الحساب والسجل السابق",()=>{let t=$(j(),1),n=B("member","s",e.id).filter(a=>Re(a,t));m.commit("owner",[{...e,trash:j()},...n.map(a=>({...a,end:t}))],"أرشفة"),yn()})}function xr(){return m.require("owner"),"<h2>الأرشيف والسلة</h2><small>تظل العمليات المعتمدة محفوظة. الاسترجاع يعيد الملف ويمكن تحديد عضوية جديدة من داخله.</small>"+ji()+B("student").filter(e=>e.trash).map(e=>N(e.name,e.trash,()=>x("ملف مؤرشف",[["action","الإجراء",["استرجاع","محو بيانات الاتصال والصور"]]],t=>{t.action==="استرجاع"?m.commit("owner",[{...e,trash:null}],"استرجاع"):G("محو دائم","ستُحذف بيانات الاتصال والصور لهذا الملف من الدفتر الحالي. تظل النسخ السابقة منفصلة.",()=>m.commit("owner",[{...e,photo:null,phone:"",parents:[],address:"",note:"",school:"",importKey:null}],"محو بيانات"))}),"rotate-ccw")).join("")}function Mr(){return m.require("owner"),"<h2>نهاية العام</h2>"+pe("إعداد ترحيل",()=>x("العام الجديد",[["g","المجموعة الحالية",Q(F()),null,!0],["dest","المجموعة الجديدة",Q(F()),null,!0],["grade","الصف الجديد","text","",!0],["date","السريان","date",j(),!0]],e=>{p(e.g!==e.dest,"أنشئ مجموعة مستقلة للعام الجديد");let t=we(e.g,e.date),n=t.map(i=>m.transferable(i.id,e.g,e.date)),a=n.map(i=>i.reduce((r,s)=>r+m.remaining(s),0));x("معاينة الترحيل",[["wallet","إتاحة رصيد المحفظة في العام الجديد","check",!0],["debt","استمرار الدين في الحساب","check",!0],["passes","استمرار حقوق التعويض","check",!0],a.some(Boolean)&&["packages","نقل الحصص الباقية لباقة جديدة بنفس تاريخ الانتهاء دون رسوم • يلزم أن تكون المجموعة الجديدة بنظام الباقة","check",S("group",e.dest).plan==="باقة"],...t.map((i,r)=>["s"+r,i.name+" • دين "+T(m.balance(i.id).debt)+" • رصيد "+T(m.balance(i.id).wallet)+" • حصص "+a[r],"check",!0])],i=>{let r=P(),s=t.filter((u,d)=>i["s"+d]),o=[];p(s.length&&m.members(e.dest,e.date).length+s.length<=S("group",e.dest).capacity,"راجع السعة والاختيار");for(let u of s){let d=m.members(e.g,e.date).find(l=>l.s===u.id),c=m.balance(u.id);if(p(!m.members(e.dest,e.date).some(l=>l.s===u.id),"عضوية مكررة"),p(i.wallet||!c.wallet,"سوِّ رصيد المحفظة قبل إنهاء العام دون ترحيله"),p(i.debt||!c.debt,"سوِّ الديون قبل إنهاء العام دون ترحيلها"),o.push({...d,end:e.date},{t:"member",id:P(),g:e.dest,s:u.id,start:e.date},{...u,grade:e.grade}),i.packages)for(let l of n[t.indexOf(u)])o.push(...m.transferPackage(l,e.dest,e.date,r));i.passes||o.push(...B("pass","s",u.id).filter(l=>l.g===e.g&&l.until>=e.date).map(l=>({...l,until:$(e.date,-1),booked:""})))}o.push({t:"year",id:r,packages:!!i.packages,passes:i.passes,...e,previous:t.map(u=>[u.id,u.grade]),selected:s.map(u=>u.id)}),m.commit("owner",o,"ترحيل سنوي")},"اعتماد","<p>الطالب يحتفظ بنفس الحساب. الترحيل لا يُنشئ دفعة أو دينًا جديدًا. لإيقاف الترحيل سوِّ المبالغ أولًا. الحصص غير المنقولة تظل مرتبطة بالباقة القديمة.</p>")},"التالي"),"calendar-days")+B("year").map(e=>N(J(e.g)+" ← "+J(e.dest),e.date+" • استمر "+e.selected.length+" من "+e.previous.length,()=>C(()=>{let[t,n]=m.compareYears(e),a=i=>i.count?Math.round(i.present*100/i.count)+"٪":"—";return"<h2>مقارنة العامين</h2><p>للطلاب المنقولين فقط، حسب السجلات المتاحة قبل تاريخ النقل وبعده. لا تشمل الحصص الملغاة أو نتائج غير منشورة.</p>"+re(["المؤشر",J(e.g),J(e.dest)],[["من",t.start,n.start],["إلى",t.end,n.end],["نسبة الحضور المسجّل",a(t),a(n)],["مرات الحضور",t.present,n.present],["درجات منشورة",t.exams,n.exams],["متوسط النسب",t.avg==null?"—":t.avg+"٪",n.avg==null?"—":n.avg+"٪"],["رسوم المجموعة",T(t.amounts.fee),T(n.amounts.fee)],["سداد مخصص للمجموعة",T(t.amounts.paid),T(n.amounts.paid)]])+he("استمر "+e.selected.length+" • لم يُنقل "+(e.previous.length-e.selected.length))+re(["الطالب","الصف السابق","الحالة"],e.previous.map(([i,r])=>[se(i),r,e.selected.includes(i)?"استمر":"لم يُنقل"]))}),"calendar-clock")).join("")}window.voiceText=e=>{let t=ae("dialog[open] [name=q]");t&&!ke&&(t.value=e)};window.unlockOwner=()=>{!ke||!q().bio||!O||!z.open||!(lt!=null&&lt.isConnected)||(lt=null,Ve=!1,ke=!1,m.user={id:"owner",role:"مالك"},Gt=Date.now(),ut())};function Sr(e){p(!Ve,"أظهر المبالغ أولًا"),x("طباعة حرارية",[["width","عرض الورق",[[384,"٥٨ مم"],[576,"٨٠ مم"]]]],async t=>{await document.fonts.ready;let n=document.createElement("canvas"),a=+t.width,i=[q().name,...[q().specialty,q().center,q().contact,q().location].filter(Boolean),"إيصال رقم "+e.number,e.at.slice(0,10)+" • "+e.method];for(let s of e.items){m.require("pay",s.g,s.s);let o=se(s.s);for(let u=0;u<o.length;u+=24)i.push(o.slice(u,u+24));i.push((s.detail||s.label)+" "+T(s.cash||s.paid||s.fee),"متبقي "+T(s.after))}i.push("صافي المقبوض "+T(Z(e.items,"cash"))),n.width=a,n.height=i.length*41+24,p(n.height<=6e3,"استخدم PDF للإيصالات الطويلة");let r=n.getContext("2d");r.fillStyle="white",r.fillRect(0,0,a,n.height),r.fillStyle="black",r.font="bold 24px Cairo",r.direction="rtl",r.textAlign="right",i.forEach((s,o)=>r.fillText(s,a-12,39+41*o,a-24)),O.thermal(n.toDataURL().split(",")[1])},"اختيار الطابعة","<small>طابعات ESC/POS المتوافقة المقترنة فقط. تأكد من اسم الطابعة قبل الإرسال.</small>")}var Hn=new WeakMap;async function Dn(e){if(Hn.has(e))return Hn.get(e);let t=(async()=>{p(e.size<=15e6&&["image/jpeg","image/png","image/webp"].includes(e.type),"اختر صورة JPG أو PNG أو WebP حتى ١٥ ميجابايت");let n=new Image,a=URL.createObjectURL(e);try{await new Promise((s,o)=>{n.onload=s,n.onerror=()=>o(Error("تعذّر قراءة الصورة")),n.src=a})}finally{URL.revokeObjectURL(a)}let i=document.createElement("canvas"),r=Math.min(1,480/Math.max(n.width,n.height));return i.width=Math.max(1,Math.round(n.width*r)),i.height=Math.max(1,Math.round(n.height*r)),i.getContext("2d").drawImage(n,0,0,i.width,i.height),i.toDataURL("image/webp",.86)})();return Hn.set(e,t),t}function aa(){let e=q();return'<div class="teacherDetails">'+[e.specialty,e.center,e.contact,e.location].filter(Boolean).map(t=>"<bdi>"+k(t)+"</bdi>").join(" · ")+"</div>"}function Lr(){if(!O||oe!=="main"||!Y())return"";let e=O.googleAccount();return'<section class="cloud">'+(e?"<bdi>"+k(e)+"</bdi>":"")+U(w(e?"تسجيل الخروج من جوجل":"تسجيل الدخول بجوجل",()=>O.googleLogin(!!e),"user-round"))+"<small>حساب جوجل اختياري. يظل رمز الدفتر مستقلًا.</small></section>"}window.accountChanged=e=>{ke||oe!=="main"||!Y()||(!q().name&&e?x("بيانات المدرس",[["name","اسم المدرس","text",e,!0]],t=>{Wn(t.name),_e()},"متابعة"):(Me(),Ne(e?"تم تسجيل الدخول":"تم تسجيل الخروج")))};function ia(){x("سياسة الخصوصية",[],()=>{},"إغلاق",ca(ne()))}function ra(){z.open&&z.close();let e=ne(),t='<path fill="currentColor" stroke="none" d="M12 1a10.8 10.8 0 0 0-9.36 16.2L1.1 23l5.92-1.54A10.8 10.8 0 1 0 12 1zm0 2a8.8 8.8 0 1 1-4.7 16.23l-3.4.88.9-3.34A8.8 8.8 0 0 1 12 3zm-3.65 3.9c-.4 0-1.8 1.22-1.8 2.86 0 2.1 2.54 5.41 5.81 6.82 2.27.98 3.34.84 4.45-.08.5-.4.76-1.67.6-1.98-.1-.18-2.47-1.39-2.81-1.42-.42-.04-1.11 1.48-1.54 1.4-1.48-.4-3.04-1.88-3.65-3.09-.1-.34 1.16-1.05.94-1.69l-1-2.46c-.16-.42-.62-.36-1-.36Z"/>',n='<path fill="currentColor" stroke="none" d="M14 22V13h3l.5-3.5H14V7.3c0-1 .3-1.8 1.9-1.8H18V2.3c-.7-.1-1.7-.3-3-.3-3.2 0-5 1.9-5 5v2.5H7V13h3v9Z"/>',a=(i,r,s)=>`<button type="button" aria-label="${i}" data-a="${Dt(()=>Ut("",r))}"><svg aria-hidden="true" viewBox="0 0 24 24">${s}</svg></button>`;z.innerHTML=`<div class="devHandle"></div>
    <div class="bar devBar"><h2>عن المطوّر</h2>${Ze("x","إغلاق",()=>z.close())}</div>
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
    </div>`,z.showModal(),z.scrollTop=0}da();dt();function wi(e,t,n){if(!L("report",t,e.id)||Pe())return"";let a=fn(e).filter(r=>!r.pref||r.pref==="واتساب");if(!a.length)return"";function i(r){var c;let s=ge("attendance",e.id).filter(l=>{var f;return l.g===t&&l.state&&!((f=S("lesson",l.l))!=null&&f.cancel)&&l.date.slice(0,7)===((n==null?void 0:n.date)||j()).slice(0,7)}),o=n&&S("quick",n.id+"_"+e.id),u=["السلام عليكم، متابعة "+e.name+" • "+J(t),n?n.date+" • "+Te[((c=He(n.id,e.id))==null?void 0:c.state)||0]:"","حضور الشهر حتى الآن "+s.filter(l=>Ce(l.state)).length+" من "+s.length+" حصص مسجلة",o?"نقاط الحصة "+sa(o):"",(o==null?void 0:o.quiz)!=null?"الاختبار السريع "+o.quiz+" من "+o.max:"",q().name].filter(Boolean).join(`
`),d=K(r.phone).replace(/\D/g,"").replace(/^00/,"").replace(/^0/,"20");return p(/^\d{8,15}$/.test(d),"راجع هاتف ولي الأمر"),m.commit("report",[],"فتح مسودة واتساب"),Ut(u,"https://wa.me/"+d+"?text="+encodeURIComponent(u))}return Ze("message-circle","واتساب ولي أمر "+e.name,()=>a.length===1?i(a[0]):x("ولي الأمر",[["contact","المستلم",a.map((r,s)=>[s,r.name+" • "+r.phone])]],r=>i(a[r.contact]),"فتح واتساب"))}function sa(e){return(e.hw||0)+(e.focus||0)+(e.quiz||0)}function yi(e){return ge("quick",e).filter(t=>{var n;return!((n=S("lesson",t.l))!=null&&n.cancel)})}function bi(e,t=""){return yi(e).reduce((n,a)=>n+(a.date>=t?sa(a):0),0)}function jr(e){let t=yi(e);return t.length?"<section>"+he("نقاط الحصص",ue(bi(e)+" نقطة"))+re(["الحصة","واجب","تركيز","اختبار"],t.sort((n,a)=>a.date.localeCompare(n.date)).map(n=>[J(n.g)+" • "+n.date,n.hw,n.focus,n.quiz==null?"—":n.quiz+"/"+n.max]))+"</section>":""}function Dr(e,t,n,a){let i=e.id+"_"+t.id,r=S("quick",i)||{id:i,t:"quick",s:t.id,g:e.g,l:e.id,date:e.date,hw:0,focus:0};function s(u){p(!S("lesson",e.id).closed&&!S("lesson",e.id).cancel,"الحصة مغلقة"),m.commit("teach",[{...r,...u}],"تقييم في الحصة"),Me()}let o=()=>{var u;return x("تقييم "+t.name,[["hw","نقاط الواجب","int",r.hw],["focus","نقاط التركيز","int",r.focus],["quiz","درجة الاختبار • اتركها فارغة لو لم يُختبر","text",(u=r.quiz)!=null?u:""],["max","من","int",r.max||10,!0]],d=>{d.quiz=d.quiz===""?null:Number(K(d.quiz)),p(d.max>0&&(d.quiz===null||Number.isSafeInteger(d.quiz)&&d.quiz>=0&&d.quiz<=d.max),"راجع درجة الاختبار"),s(d)},"حفظ التقييم","<small>كل درجة في الاختبار تساوي نقطة. يمكن تصحيح الأرقام هنا.</small>")};return"<section "+xt(t)+' class="roll st'+a+'"><div class="row"><div class="grow"><strong>'+k(t.name)+"</strong><small>"+k(t.code)+" • "+Te[a]+(n!=null&&n.exit?" • انصرف":"")+(n!=null&&n.subscription&&n.policy.plan==="باقة"?" • باقي "+m.remaining(m.unitAccount(S("sub",n.subscription))):"")+"</small></div>"+wi(t,e.g,e)+Ze("menu","خيارات "+t.name,()=>Oi(e,t,n))+'</div><div class="states">'+[1,3,4,2].map(u=>w(u===4?"بعذر":Te[u],()=>Lt(e.id,t.id,u),"",a===u?"chosen state"+u:"")).join("")+"</div>"+(L("teach",e.g)?'<div class="scores">'+w("واجب +"+r.hw,()=>s({hw:r.hw+1}),"","")+w("تركيز +"+r.focus,()=>s({focus:r.focus+1}),"","")+w(r.quiz==null?"اختبار":r.quiz+" / "+r.max,o,"pencil","")+"</div>":"")+"</section>"}function zt(e=""){m.require("teach");let t=F().filter(i=>kn(i)&&(!e||Le(i)===e)),n=i=>{let r=new Map;for(let s of i)for(let o of we(s.id)){let u=B("quick","s",o.id).filter(d=>{var c;return d.g===s.id&&!((c=S("lesson",d.l))!=null&&c.cancel)}).reduce((d,c)=>d+sa(c),0);u&&r.set(o.id,(r.get(o.id)||0)+u)}return[...r].sort((s,o)=>o[1]-s[1]||se(s[0]).localeCompare(se(o[0]),"ar"))},a=n(t);return'<section class="hero">'+Ae("trophy")+"<h1>لائحة الشرف</h1><small>نقاط الواجب والتركيز والاختبار السريع • قبل استبدال المكافآت</small></section>"+U(w("كل الصفوف",()=>ce(zt),"",e?"soft":"primary"),...Mt().map(i=>w(i,()=>ce(zt,i),"",e===i?"primary":"soft")))+(e?"":he("أوائل الصفوف")+Mt().map(i=>{let r=n(t.filter(s=>Le(s)===i));return r.length?N(i,r.filter(s=>s[1]===r[0][1]).map(s=>se(s[0])).join(" • "),()=>C(zt,i),"trophy",ue(r[0][1]+" نقطة"),"gold"):""}).join(""))+he("أفضل ١٠ طلاب")+(a.slice(0,10).map(([i,r],s)=>N(se(i),"المركز "+(a.findIndex(o=>o[1]===r)+1),()=>C(ze,i),"star",ue(r+" نقطة"),s<3?"gold":"")).join("")||me("ابدأ بإضافة نقاط من كشف الحصة"))}function ki(e,t,n){return L("grade")?B("exam").filter(a=>{var i;return!((i=S("group",a.g))!=null&&i.archived)&&!a.cancel&&a.date>=e&&a.date<=t&&(!n||a.g===n)&&L("grade",a.g)}).sort((a,i)=>(a.date+(a.time||"")).localeCompare(i.date+(i.time||""))):[]}function vi(e){return De(e,"امتحان • "+e.name,J(e.g)+" • "+e.date+" "+(e.time?kt(e.time):""),()=>C(jn,e.id),"timer")}function Ar(e,t,n){return ki(e,t,n).map(vi).join("")}function nn(e=""){m.require("grade");let t=B("pdf").filter(i=>{var r;return((r=i.file)==null?void 0:r.data)&&L("grade",i.g)});function n(){p(F().length,"أنشئ مجموعة أولًا"),x("أرشفة امتحان",[["g","المجموعة والصف",F().map(i=>[i.id,Le(i)+" • "+tt(i)]),null,!0],["name","عنوان اختياري"],["file","ملف PDF","file","",!0]],async i=>{let r=await Tt(i.file);p(r.data.startsWith("JVBERi0"),"اختر ملف PDF صحيح");let s=Le(S("group",i.g));m.commit("grade",[{t:"pdf",id:P(),name:i.name||r.name,g:i.g,grade:s,date:j(),file:{...r,type:"application/pdf"}}],"أرشفة امتحان"),ce(nn,s)})}let a=[...new Set(t.map(i=>i.grade))];return"<h2>أرشيف الامتحانات</h2>"+pe("إضافة PDF",n,"plus")+U(w("الكل",()=>ce(nn)),...a.map(i=>w(i,()=>ce(nn,i),"",i===e?"primary":"soft")))+(a.filter(i=>!e||i===e).map(i=>he(i)+t.filter(r=>r.grade===i).reverse().map(r=>{let s=o=>{if(m.require("grade",r.g),O)return O.pdfFile(r.file.data,o);pn(r.file)};return"<section "+xt(r)+"><strong>"+k(r.name)+"</strong><small>"+k(r.date+" • "+J(r.g))+"</small>"+U(w("فتح",()=>s(!1),"file-text"),w("مشاركة",()=>s(!0),"share-2"),w("حفظ",()=>pn(r.file),"download"),Y()?w("حذف",()=>G("حذف الملف",r.name,()=>m.commit("owner",[{...r,deleted:!0}],"حذف ملف")),"","warn"):"")+"</section>"}).join("")).join("")||me("احفظ امتحاناتك هنا للرجوع إليها في أي وقت"))}function vt(e=(a=>(a=F()[0])==null?void 0:a.id)(),t=j().slice(0,7),n=0){if(m.require("finance",e),!e)return me("أضف مجموعة أولًا");let i=S("group",e),r=t+"-01",s=ft(r),o=B("member","g",e).filter(y=>y.start<=s&&(!y.end||y.end>r)&&y.start!==y.end),u=B("entry","g",e).filter(y=>y.s&&!y.item&&!y.booking),d=y=>{var A,D;return y.billMonth?y.billMonth:y.sub?(A=S("sub",y.sub))==null?void 0:A.start.slice(0,7):y.l?(D=S("lesson",y.l))==null?void 0:D.date.slice(0,7):y.date.slice(0,7)},c=new Map;for(let y of u){let A=S("entry",y.reverse)||y;d(S("entry",A.appliedTo)||A)===t&&(c.has(y.s)||c.set(y.s,[]),c.get(y.s).push(y))}let l=Oe().filter(y=>y.g===e&&y.date>=r&&y.date<=s&&(y.started||y.closed||B("attendance","l",y.id).length)),f=new Map;for(let y of o)f.has(y.s)||f.set(y.s,[]),f.get(y.s).push(y);let h=new Map;for(let[y,A]of f){let D=S("student",y);if(!D||D.trash)continue;let I=l.filter(_=>A.some(X=>Re(X,_.date))),v=A.map(_=>_.start).sort()[0]>r?A.map(_=>_.start).sort()[0]:r,R=ve(c.get(y)||[]),ie=i.plan==="شهري"&&!B("sub","s",y).some(_=>_.g===e&&_.start<=s&&_.end>=r)&&!R.fee,te=ie?Ye(i,D,v):R.fee,le=te-R.paid,H=le>0?R.paid>0?"جزئي":"لم يدفع":le<0?"رصيد دائن":te||R.paid?"دفع":ie?"بدون رسوم":"لا مستحقات";h.set(y,{student:D,from:v,dueNew:ie,fee:te,left:le,state:H,paid:R.paid,count:I.filter(_=>{var X;return Ce((X=He(_.id,y))==null?void 0:X.state)}).length,total:I.length})}let g=[...h.values()],b=g.filter(y=>y.left>0);function M(y){let A=y.student.id,D=P();x(y.student.name,[["amount","المدفوع فعليًا","cash",xe(Math.max(0,y.left)),!0],["discount","خصم من المتبقي","cash","0"],["method","طريقة الدفع",["نقد","InstaPay","تحويل بنكي","محفظة إلكترونية"]]],I=>{p(I.amount+I.discount>0||y.dueNew,"اكتب المبلغ"),p(I.discount<=Math.max(0,y.left),"الخصم أكبر من الباقي");let v=y.left-I.discount-I.amount;G("مراجعة السداد",y.student.name+" • "+t+" • تحصيل "+T(I.amount)+" • خصم "+T(I.discount)+(v<0?" • رصيد دائن ":" • باقي ")+T(Math.abs(v))+(y.dueNew?" • تفعيل اشتراك الشهر":""),()=>{if(S("log",D))return;let R=[],ie=new rt(m.rows(),te=>R.push(...te.filter(le=>le.t!=="log")));ie.user=m.user,y.dueNew&&ie.subscribe(A,e,y.from,s,{due:y.from}),I.discount&&ie.commit("finance",[{t:"entry",id:P(),s:A,g:e,fee:-I.discount,billMonth:t,label:"خصم "+t}],"خصم"),I.amount&&ie.payment([{s:A,g:e,value:I.amount}],I.method,t,D);for(let te of R)te.t==="entry"&&(te.billMonth=t);m.commit("finance",R,"دفع الشهر "+t,D),Ne(I.amount?"تم الحفظ • إيصال "+S("receipt",D).number:"تم حفظ التسوية")},"اعتماد")},"مراجعة","<p>"+k(t+" • حضر "+y.count+" من "+y.total+" • باقي "+T(y.left))+"</p>"+(y.dueNew?"<small>الاشتراك غير مفعّل. سيتم تسجيل رسوم هذا الشهر مرة واحدة عند الاعتماد.</small>":""))}let E=g.filter(y=>!n||(n===1?y.left>0:y.left<=0&&y.paid>0));return he("دفع الشهر",w(t,()=>x("الشهر والمجموعة",[["g","المجموعة",Q(F()),e,!0],["month","الشهر","month",t,!0]],y=>ce(vt,y.g,y.month),"عرض"),"calendar-days"))+'<section class="hero"><small>'+k(tt(i))+"</small><h2>"+k(T(Z(g,"paid")))+"</h2><small>سداد الشهر • "+b.length+" عليهم باقي</small></section>"+(F().length>1?'<div class="tabs">'+F().map(y=>w(tt(y),()=>ce(vt,y.id,t),"",y.id===e?"active":"")).join("")+"</div>":"")+"<small>للمجموعة فقط، دون المذكرات والعربون. السداد العام يُحسب في شهر الدفع. الرسوم التقديرية لا تدخل الدفتر قبل اعتمادها.</small>"+At(["الكل","عليهم باقي","دفعوا"],n,y=>ce(vt,e,t,y))+xn(E.map(y=>y.student),y=>{let A=h.get(y.id);return"<section "+xt(y)+' class="bill">'+he(y.name,ue(A.state))+"<small>حضر "+A.count+" من "+A.total+" • "+k(A.dueNew?"رسوم متوقعة ":"رسوم ")+k(T(A.fee))+"</small><strong>"+k("دفع "+T(A.paid)+(A.left<0?" • زيادة ":" • باقي ")+T(Math.abs(A.left)))+"</strong>"+U(w(A.left>0?"تسجيل الدفع":"تسوية",()=>M(A),"wallet","primary"),w("الملف",()=>C(ze,y.id)))+"</section>"})}
