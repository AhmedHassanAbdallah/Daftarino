#!/bin/bash
# Rehearses release/play.sh with throwaway keys: the two files that Google Play Console can ask for, opened again as
# Google opens them, and every mistake that must stop it.
set -euo pipefail
cd "$(dirname "$0")/.."
work=$(mktemp -d)
trap 'rm -rf "$work"' EXIT
mkdir "$work/tmp"
readonly SECRET='Throw away $1 #key'
export TMPDIR=$work/tmp STORE_PASSWORD=$SECRET CERT=$work/mine.pem KEYSTORE_B64 SNIPPET GOOGLE_KEY
for name in mine stranger; do
  keytool -genkeypair -storetype PKCS12 -keystore "$work/$name" -alias upload -keyalg RSA -keysize 4096 -validity 30 \
    -dname "CN=$name" -storepass:env STORE_PASSWORD 2> /dev/null
done
keytool -exportcert -rfc -keystore "$work/mine" -alias upload -storepass:env STORE_PASSWORD 2> /dev/null > "$CERT"
KEYSTORE_B64=$(base64 -w0 "$work/mine")
# Google's side of the lock.
openssl genpkey -quiet -algorithm RSA -pkeyopt rsa_keygen_bits:4096 -out "$work/google.key"
openssl pkey -in "$work/google.key" -pubout -out "$work/google.pem"
run() {
  local status=0
  rm -rf "$work/out"
  bash release/play.sh "$work/out" > "$work/log" 2>&1 || status=$?
  # The log is public. Neither the password nor the key may reach it, and no copy of the key may stay behind.
  ! grep -qF -e "$SECRET" -e "$(head -c 60 <<< "$KEYSTORE_B64")" "$work/log" || { echo 'LEAK'; exit 1; }
  [[ -z "$(ls -A "$TMPDIR")" ]] || { echo 'KEY LEFT BEHIND'; exit 1; }
  return $status
}
accept() {
  run || { echo "FAIL should accept: $1"; cat "$work/log"; exit 1; }
  echo "ok accepts $1"
}
refuse() {
  if run; then echo "FAIL should refuse: $1"; exit 1; fi
  grep -qF "$2" "$work/log" || { echo "FAIL wrong reason: $1"; cat "$work/log"; exit 1; }
  echo "ok refuses $1"
}
apksigner=$(command -v apksigner || printf '%s\n' "$ANDROID_HOME"/build-tools/*/apksigner | sort -V | tail -1)
aapt=$(command -v aapt || printf '%s\n' "$ANDROID_HOME"/build-tools/*/aapt | sort -V | tail -1)

line='CDEFGHIJKL+mno/pqrstuv=='
SNIPPET=$'\xe2\x80\x8f'"  $line"$' \r\n' GOOGLE_KEY=''
accept 'the line that proves who owns the app'
[[ "$(ls "$work/out")" == proof.apk ]]
[[ "$(unzip -p "$work/out/proof.apk" assets/adi-registration.properties)" == "$line" ]]
"$aapt" dump badging "$work/out/proof.apk" > "$work/badging" 2> /dev/null
grep -q "^package: name='app.lessonbook.tutor'" "$work/badging"
mine=$(openssl x509 -in "$CERT" -noout -fingerprint -sha256 | cut -d= -f2 | tr -d : | tr A-F a-f)
"$apksigner" verify --print-certs "$work/out/proof.apk" | grep -q "certificate SHA-256 digest: $mine"
echo 'ok proof.apk is the app, with the line in it, signed with the key'
SNIPPET='' GOOGLE_KEY=''
refuse 'an empty form' 'سطر إثبات الملكية'
SNIPPET='' GOOGLE_KEY='not a key at all'
refuse 'a text that is not a key' 'مش مفتاح جوجل العام'
SNIPPET=$line GOOGLE_KEY='' KEYSTORE_B64=$(base64 -w0 "$work/stranger")
refuse "another person's key" 'مفتاح تاني'
KEYSTORE_B64=$(base64 -w0 "$work/mine")

# A form on GitHub makes one line of the file.
SNIPPET='' GOOGLE_KEY=$(tr '\n' ' ' < "$work/google.pem")
accept 'the public key of Google in one line'
[[ "$(ls "$work/out")" == key-for-google.zip ]]
unzip -q "$work/out/key-for-google.zip" -d "$work/opened"
ls -l "$work/opened"
# Inside is an AES key that only the other half of Google's key opens, and the signing key that the AES key opens.
node - "$work/google.key" "$work/opened/encryptedPrivateKey" "$work/key.der" << 'JS'
const { privateDecrypt, constants, createDecipheriv } = require('node:crypto')
const { readFileSync, writeFileSync } = require('node:fs')
const [google, locked, out] = process.argv.slice(2)
const data = readFileSync(locked)
const open = (oaepHash) => {
  const padding = constants.RSA_PKCS1_OAEP_PADDING
  const aes = privateDecrypt({ key: readFileSync(google), padding, oaepHash }, data.subarray(0, 512))
  const lock = createDecipheriv('id-aes256-wrap-pad', aes, Buffer.from('A65959A6', 'hex'))
  return Buffer.concat([lock.update(data.subarray(512)), lock.final()])
}
let key
for (const hash of ['sha1', 'sha256'])
  try {
    key = open(hash)
    console.log('the lock is RSA-OAEP with ' + hash + ', and AES')
    break
  } catch {}
if (!key) throw Error('Google could not open this file')
writeFileSync(out, key)
JS
openssl pkey -inform DER -in "$work/key.der" -pubout > "$work/opened.pem"
openssl x509 -in "$CERT" -noout -pubkey | cmp - "$work/opened.pem"
cmp <(openssl x509 -in "$work/opened/certificate.pem" -outform DER) <(openssl x509 -in "$CERT" -outform DER)
echo 'ok Google opens the same key, with its certificate'
echo 'PASS rehearsal of what Google Play Console asks for'
