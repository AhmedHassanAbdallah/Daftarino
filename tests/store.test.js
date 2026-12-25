import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import brand from '../app/src/main/assets/brand.js'
import { page } from '../development/privacy.js'

const read = (file) => readFileSync(new URL('../' + file, import.meta.url), 'utf8')
const main = 'app/src/main/'

test('the privacy page on the web says what the app says', () => {
  for (const file of ['docs/privacy.html', 'PRIVACY.html'])
    assert.equal(read(file), page(), 'run: npm run privacy')
})
test('the app asks for no permission that the privacy policy does not explain', () => {
  const asked = [
    ...read(main + 'AndroidManifest.xml').matchAll(/uses-permission[^>]*"android\.permission\.(\w+)"/g),
  ]
  // No INTERNET: the policy and the answers given to Google Play say that nothing leaves the phone by itself.
  assert.deepEqual(asked.map((x) => x[1]).sort(), [
    'BLUETOOTH',
    'BLUETOOTH_CONNECT',
    'POST_NOTIFICATIONS',
    'RECORD_AUDIO',
    'USE_BIOMETRIC',
  ])
})
test('the window behind the clock has the colours of the page', () => {
  const [, dark, light] = /paper = dark \? 0xFF(\w{6}) : 0xFF(\w{6})/.exec(
    read(main + 'java/app/lessonbook/local/MainActivity.java'),
  )
  const pages = [...read(main + 'assets/style.css').matchAll(/--bg: #(\w{6})/g)].map((x) =>
    x[1].toUpperCase(),
  )
  assert.deepEqual(pages, [light, dark])
})
test('what Android itself says has an English version beside the Arabic one', () => {
  for (const file of ['MainActivity', 'Printer', 'VisitReminder', 'Reports', 'Vault', 'WholePages', 'Look']) {
    const code = read(main + 'java/app/lessonbook/local/' + file + '.java').replace(
      /^\s*(\/?\*|\/\/).*$/gm,
      '',
    )
    // In Java that is formatted, the English text follows the Arabic one after a comma.
    for (const [text, next] of [...code.matchAll(/"[^"\n]*[\u0600-\u06ff][^"\n]*"(\s*,\s*"[A-Z])?/g)].map(
      (x) => [x[0], x[1]],
    ))
      assert.ok(next, file + ': ' + text)
  }
})
test('the icon on the phone is the mark of the brand', () => {
  for (const file of ['icon_front.xml', 'icon_plain.xml'])
    for (const path of [brand.symbol, brand.rings])
      assert.ok(read(main + 'res/drawable/' + file).includes(path), file)
  assert.ok(read(main + 'res/drawable/icon_front.xml').includes(brand.mark))
})
