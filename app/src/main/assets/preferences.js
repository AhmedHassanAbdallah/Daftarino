export const palettes = {
  daftarino: ['دفترينو', '#503CE4', '#503CE4', '#BBB1FF', '#ECEAFF', '#38335D'],
  jade: ['زمردي', '#00685c', '#004239', '#7fe9ce', '#def4ed', '#15463f'],
  ocean: ['أزرق', '#1656af', '#122b61', '#9aceff', '#e4efff', '#183552'],
  plum: ['بنفسجي', '#7040af', '#331565', '#d2b2ff', '#f0e7ff', '#3d2858'],
  berry: ['توتي', '#a32954', '#5e1034', '#ffacc7', '#fce7f0', '#501c34'],
  copper: ['نحاسي', '#964213', '#532308', '#ffc39b', '#ffecdf', '#522e21'],
  slate: ['كحلي', '#36506b', '#122535', '#b8d8ee', '#e0edf5', '#243849'],
}
export const english = () => document.documentElement.lang === 'en'
export const fontSizes = [90, 100, 110, 120, 135]
export function typography(element, face, size) {
  const percent = fontSizes.includes(Number(size)) ? Number(size) : 100
  element.style.setProperty('--text-scale', percent + '%')
  element.style.setProperty(
    '--text-face',
    face === 'phone'
      ? 'system-ui, sans-serif'
      : face === 'cairo'
        ? 'Cairo, sans-serif'
        : 'NotoSans, NotoArabic, sans-serif',
  )
  element.style.setProperty(
    '--heading-face',
    face === 'phone' || face === 'cairo' ? 'var(--text-face)' : 'NotoSans, Kufi, sans-serif',
  )
}
export function appearance(config, dark) {
  const [, main, deep, night, light, dim] = Object.prototype.hasOwnProperty.call(palettes, config.theme)
    ? palettes[config.theme]
    : palettes.daftarino
  const root = document.documentElement
  typography(root, config.fontFace, config.fontScale)
  root.lang = config.language === 'en' ? 'en' : 'ar'
  document.title = english() ? 'Daftarino' : 'دفترينو'
  root.dir = english() ? 'ltr' : 'rtl'
  for (const [k, v] of Object.entries({
    'brand-primary': main,
    'brand-night': night,
    'brand-bg': deep,
    mint: dark ? dim : light,
  }))
    root.style.setProperty('--' + k, v)
}
export function privacyText(en) {
  const items = en
    ? [
        [
          'Who controls the data?',
          'Teachers decide what to collect. Only enter necessary details with permission, especially for minors. The developer cannot access your local ledger.',
        ],
        [
          'On your device',
          'Student and guardian details, attendance, photos, marks, payments, settings and files are stored in encrypted SQLite using Android Keystore. Photos are optional, selected from files and used for profiles and cards, never for identification or attendance.',
        ],
        [
          'Google and backups',
          'Google sign-in is optional. Google Play services manages your session. Your name can prefill the teacher field and the email identifies the account. Signing out does not erase the ledger. Drive opens separately only on request. Confirm the destination account. A password-encrypted copy can include attachments. Keep the password separately. Google policies apply to its services.',
        ],
        [
          'Sharing and permissions',
          'No advertising or analytics. You choose exports and communications. PDF, spreadsheets and shared copies may be unencrypted. A WhatsApp draft shares the number and message with WhatsApp. Device permissions support reminders, dictation, Bluetooth printing and system biometrics. Only the optional answer sheet tool can open an external camera app.',
        ],
        [
          'Retention and deletion',
          'Remove a photo from Edit. Archiving does not erase financial records. Clearing app storage deletes the local ledger and keys. Delete exports and Drive backups separately. Sign out or revoke Google access in your Google Account. Contact the developer via About without student information.',
        ],
      ]
    : [
        [
          'مسؤولية البيانات',
          'المدرّس يحدد ما يجمعه وأسباب استخدامه. اكتفِ بالضروري واحصل على الموافقات اللازمة، خصوصًا لبيانات القاصرين وصورهم. لا يستطيع المطوّر الاطلاع على دفترك المحلي.',
        ],
        [
          'ما يُحفظ على الجهاز',
          'يحفظ التطبيق بيانات المدرّس والطلاب والأسر والحضور والدرجات والحسابات والإعدادات والمرفقات في SQLite مشفّرة بمفاتيح يحميها Android Keystore. صورة الطالب اختيارية من ملف، وتظهر في ملفه وكارنيهه دون تحليل الوجه أو إثبات الحضور بها.',
        ],
        [
          'جوجل والنسخ الاحتياطي',
          'تسجيل الدخول اختياري وتدير خدمات Google Play الجلسة. نعرض البريد لتحديد الحساب ويمكن استخدام الاسم لملء بيانات المدرّس. تسجيل الخروج لا يمسح الدفتر. لا يتم رفع نسخة تلقائيًا. عند طلب الحفظ يفتح Drive لاختيار الحساب والمجلد. راجع الحساب، فقد يختلف عن حساب الدخول. النسخة مشفّرة بكلمة مرور وقد تتضمن المرفقات والصور. احتفظ بالكلمة منفصلة. تخضع خدمات جوجل لسياستها.',
        ],
        [
          'المشاركة والأذونات',
          'لا توجد إعلانات أو أدوات تتبّع. تحدد بنفسك الملفات والمستلمين. قد تكون ملفات الطباعة والجداول والنسخ المؤقتة غير مشفّرة. فتح مسودة واتساب يمرّر الرقم والنص إلى الخدمة. الأذونات الاختيارية للتنبيهات والإملاء والطباعة بالبلوتوث وقفل النظام. أداة ورقة الإجابة وحدها قد تفتح تطبيق تصوير خارجي.',
        ],
        [
          'الاحتفاظ والحذف',
          'يمكن تغيير الصورة أو حذفها من تعديل الطالب. الأرشفة لا تمحو السجلات المالية. مسح بيانات التطبيق يحذف الدفتر المحلي ومفاتيحه. احذف النسخ الخارجية وملفات Drive بشكل منفصل. يمكنك تسجيل الخروج أو إلغاء الإذن من حساب جوجل. للتواصل افتح «عن المطوّر» ولا ترسل بيانات طلاب.',
        ],
      ]
  return (
    '<small>14 December 2026</small>' + items.map(([h, t]) => '<h3>' + h + '</h3><p>' + t + '</p>').join('')
  )
}
const labels = new Map(
  `اليوم|Today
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
تجربة دفترينو|Daftarino demo`
    .split('\n')
    .map((x) => x.split('|')),
)
function translated(value) {
  const key = value.trim()
  if (labels.has(key)) return value.replace(key, labels.get(key))
  const match = key.match(/^(إيصال رقم|إيصال|كود|تركيز|واجب|حضور الباقي|أهلًا،|السعر|تقييم) (.+)$/)
  if (match)
    return (
      {
        'إيصال رقم': 'Receipt #',
        إيصال: 'Receipt',
        كود: 'Code',
        تركيز: 'Focus',
        واجب: 'Homework',
        'حضور الباقي': 'Mark remaining',
        'أهلًا،': 'Welcome,',
        السعر: 'Price',
        تقييم: 'Score',
      }[match[1]] +
      ' ' +
      match[2]
    )
  return value
    .split(' • ')
    .map((x) => labels.get(x) || x)
    .join(' • ')
}
export function localize() {
  const visit = (node) => {
    if (node.nodeType === 3) {
      if (!node.parentElement || node.parentElement.closest('textarea,bdi,script,style,svg,[translate=no]'))
        return
      const next = translated(node.data)
      if (next !== node.data) node.data = next
    } else if (node.nodeType === 1) {
      for (const key of ['aria-label', 'placeholder'])
        if (node.hasAttribute(key)) node.setAttribute(key, translated(node.getAttribute(key)))
      for (const child of node.childNodes) visit(child)
    }
  }
  new MutationObserver((records) => {
    if (english()) for (const rec of records) for (const node of rec.addedNodes) visit(node)
  }).observe(document.body, { childList: true, subtree: true })
}
