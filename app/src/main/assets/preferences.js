import { translated } from './english.js'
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
// The web page that Google Play links to is made of these same words, by: npm run privacy
export function privacyText(en) {
  const items = en
    ? [
        [
          'Who controls the data?',
          'Daftarino is a private ledger for teachers, made by Ahmed Hassan Abdallah. Teachers decide what to record and why. Only enter necessary details with permission, especially for minors. The developer does not receive your data and cannot open your ledger.',
        ],
        [
          'On your device',
          'Teacher, student and guardian details, attendance, marks, payments, settings and files stay on your device only, in a database encrypted with Android Keystore. Photos are optional, selected from files and used for profiles and cards, never for identification or attendance.',
        ],
        [
          'What the app does not collect',
          'The app has no internet permission, so it cannot send data to the developer or to anyone else. There is no account with the developer and no online sign-in, no advertising and no analytics. Users and PINs that you add stay on the same device. We do not collect, share or sell your data.',
        ],
        [
          'Backups',
          'Nothing is uploaded automatically. A backup is encrypted with a password that you choose and can include attachments and photos. When you ask to keep it on Google Drive, the Drive app opens and you choose the account and the folder. Google policies apply to its service. Keep the password separately. A backup cannot be opened without it.',
        ],
        [
          'Sharing is your choice',
          'You choose every file and every recipient. A WhatsApp draft passes the number and the message to WhatsApp. The call button opens the dialler with the number and you place the call. Printing goes through Android’s own window to the printer that you choose. An online lesson link opens outside the app. PDF, spreadsheets and shared copies may be unencrypted, and the app that receives them has its own policy.',
        ],
        [
          'Permissions',
          'Every permission is optional and asked for only when you use its feature. Microphone: Android turns your question into text on the device itself, and the app does not record, keep or send the sound. Bluetooth: printing on a printer paired with your phone. Notifications: reminders of your lessons. Fingerprint: Android checks it and the app only receives the result. The app does not ask for the camera. Only the optional answer sheet tool can open an external camera app, and the picture is deleted once it is read.',
        ],
        [
          'Children',
          'The app is made for adult teachers, not for children. A teacher records the details of students under age with the permission of their families, on the teacher’s own device, and they do not reach the developer.',
        ],
        [
          'Retention and deletion',
          'Data stays on your device until you delete it. Remove a photo from Edit. Archiving does not erase financial records. Uninstalling the app or clearing its storage deletes the ledger and its keys for good. Delete exports and Drive backups separately.',
        ],
        [
          'Contact',
          'Ahmed Hassan Abdallah, developer of Daftarino. WhatsApp <bdi>+20&nbsp;101&nbsp;542&nbsp;1255</bdi> or <bdi>+20&nbsp;101&nbsp;745&nbsp;2196</bdi>. Please do not send student information.',
        ],
      ]
    : [
        [
          'مسؤولية البيانات',
          'دفترينو دفتر خاص بالمدرّس، طوّره م. أحمد حسن عبدالله. المدرّس يحدد ما يسجّله وأسباب استخدامه. اكتفِ بالضروري واحصل على الموافقات اللازمة، خصوصًا لبيانات القاصرين وصورهم. لا يستلم المطوّر بياناتك ولا يستطيع فتح دفترك.',
        ],
        [
          'ما يُحفظ على الجهاز',
          'تبقى بيانات المدرّس والطلاب والأسر والحضور والدرجات والحسابات والإعدادات والمرفقات على جهازك فقط، في قاعدة بيانات مشفّرة بمفاتيح يحميها Android Keystore. صورة الطالب اختيارية من ملف، وتظهر في ملفه وكارنيهه دون تحليل الوجه أو إثبات الحضور بها.',
        ],
        [
          'ما لا يجمعه التطبيق',
          'التطبيق ليس له إذن الاتصال بالإنترنت، فلا يستطيع إرسال أي بيانات إلى المطوّر أو إلى أي جهة. لا يوجد حساب لدى المطوّر ولا تسجيل دخول عبر الإنترنت، ولا إعلانات ولا أدوات تتبّع. المستخدمون والرموز التي تضيفها تبقى على الجهاز نفسه. لا نجمع بياناتك ولا نشاركها ولا نبيعها.',
        ],
        [
          'النسخ الاحتياطي',
          'لا تُرفع أي نسخة تلقائيًا. النسخة مشفّرة بكلمة مرور تختارها، وقد تتضمن المرفقات والصور. عند طلب الحفظ على Google Drive يفتح تطبيق Drive لتختار الحساب والمجلد بنفسك، وتخضع خدمته لسياسة جوجل. احتفظ بكلمة المرور منفصلة، فلا تُفتح النسخة من دونها.',
        ],
        [
          'المشاركة باختيارك',
          'تحدد بنفسك كل ملف وكل مستلم. فتح مسودة واتساب يمرّر الرقم والنص إلى واتساب. زر الاتصال يفتح لوحة الهاتف بالرقم وأنت من يتصل. الطباعة تتم من نافذة أندرويد وعلى الطابعة التي تختارها. رابط الحصة الأونلاين يفتح خارج التطبيق. قد تكون ملفات PDF والجداول والنسخ المشتركة غير مشفّرة، وللتطبيق الذي يستلمها سياسته الخاصة.',
        ],
        [
          'الأذونات',
          'كل الأذونات اختيارية، ولا تُطلب إلا عند استخدام ميزتها. الميكروفون: يحوّل أندرويد سؤالك إلى نص على الجهاز نفسه، ولا يسجّل التطبيق الصوت ولا يحفظه ولا يرسله. البلوتوث: للطباعة على طابعة مقترنة بهاتفك. الإشعارات: لتذكيرك بمواعيدك. البصمة: يراجعها أندرويد ولا يستلم التطبيق إلا النتيجة. لا يطلب التطبيق إذن الكاميرا. أداة ورقة الإجابة الاختيارية وحدها قد تفتح تطبيق كاميرا خارجيًا، وتُحذف الصورة بعد قراءتها.',
        ],
        [
          'الأطفال',
          'التطبيق مصمّم للمدرّسين البالغين، وليس للأطفال. يسجّل المدرّس بيانات الطلاب القاصرين بموافقة أسرهم على جهازه هو، ولا تصل إلى المطوّر.',
        ],
        [
          'الاحتفاظ والحذف',
          'تبقى البيانات على جهازك حتى تحذفها أنت. يمكن تغيير الصورة أو حذفها من تعديل الطالب. الأرشفة لا تمحو السجلات المالية. إزالة التطبيق أو مسح بياناته يحذف الدفتر ومفاتيحه نهائيًا. احذف النسخ الخارجية وملفات Drive بشكل منفصل.',
        ],
        [
          'التواصل',
          'م. أحمد حسن عبدالله، مطوّر دفترينو. واتساب <bdi>01015421255</bdi> أو <bdi>01017452196</bdi>. لا ترسل بيانات طلاب.',
        ],
      ]
  return (
    (en ? '<small>Last updated: 25 December 2026</small>' : '<small>آخر تحديث: 25 ديسمبر 2026</small>') +
    items.map(([h, t]) => '<h3>' + h + '</h3><p>' + t + '</p>').join('')
  )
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
