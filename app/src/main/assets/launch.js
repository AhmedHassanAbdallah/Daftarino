// Older Android images ship Chromium 74, which cannot parse optional chaining.
const version = /Chrome\/(\d+)/.exec(navigator.userAgent)
const legacy = version && +version[1] < 90
if (version && +version[1] < 84) document.documentElement.classList.add('legacyGap')
if (!Blob.prototype.arrayBuffer) {
  Blob.prototype.arrayBuffer = function () {
    return new Response(this).arrayBuffer()
  }
}
import(legacy ? './compat.js' : './ui.js').catch(() => {
  const root = document.getElementById('app')
  root.textContent =
    'تعذّر فتح الدفتر. حدّث Android System WebView وأعد تشغيل التطبيق. لا تحذف التطبيق أو بياناته.'
})
