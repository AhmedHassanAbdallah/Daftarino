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
          'No advertising or analytics. You choose exports and communications. PDF, spreadsheets and shared copies may be unencrypted. A WhatsApp draft shares the number and message with WhatsApp. The call button opens the dialler with the number and you place the call. An online lesson link opens outside the app when you tap it. Device permissions support reminders, dictation, Bluetooth printing and system biometrics. Only the optional answer sheet tool can open an external camera app.',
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
          'لا توجد إعلانات أو أدوات تتبّع. تحدد بنفسك الملفات والمستلمين. قد تكون ملفات الطباعة والجداول والنسخ المؤقتة غير مشفّرة. فتح مسودة واتساب يمرّر الرقم والنص إلى الخدمة. زر الاتصال يفتح لوحة الهاتف بالرقم وأنت من يتصل، ورابط الحصة الأونلاين يفتح خارج التطبيق عند ضغطك عليه. الأذونات الاختيارية للتنبيهات والإملاء والطباعة بالبلوتوث وقفل النظام. أداة ورقة الإجابة وحدها قد تفتح تطبيق تصوير خارجي.',
        ],
        [
          'الاحتفاظ والحذف',
          'يمكن تغيير الصورة أو حذفها من تعديل الطالب. الأرشفة لا تمحو السجلات المالية. مسح بيانات التطبيق يحذف الدفتر المحلي ومفاتيحه. احذف النسخ الخارجية وملفات Drive بشكل منفصل. يمكنك تسجيل الخروج أو إلغاء الإذن من حساب جوجل. للتواصل افتح «عن المطوّر» ولا ترسل بيانات طلاب.',
        ],
      ]
  return (
    '<small>24 December 2026</small>' + items.map(([h, t]) => '<h3>' + h + '</h3><p>' + t + '</p>').join('')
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
