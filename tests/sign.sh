#!/bin/bash
# Rehearses release/sign.sh with throwaway keys: what an owner may paste, every mistake that must stop it, and
# signed packages. Leaves the published app, this version and the test runner under one throwaway key in
# build/rehearsal for tests/update.sh. Those packages are for disposable emulators, never for a phone.
#   bash tests/sign.sh [unsigned.apk unsigned.aab androidTest.apk]
set -euo pipefail
cd "$(dirname "$0")/.."
work=$(mktemp -d)
trap 'rm -rf "$work"' EXIT
mkdir "$work/tmp"
readonly SECRET='Throw away $1 #key'
export TMPDIR=$work/tmp STORE_PASSWORD=$SECRET OTHER='Second $2 password'
make() {
  keytool -genkeypair -storetype "$2" -keystore "$work/$1" -alias "$3" -keyalg RSA -keysize 2048 -validity 30 \
    -dname "CN=$1" -storepass:env STORE_PASSWORD -keypass:env "$4" 2> /dev/null
}
make mine PKCS12 upload STORE_PASSWORD
make stranger PKCS12 upload STORE_PASSWORD
make old JKS 'my key' OTHER
for name in mine old; do
  keytool -exportcert -rfc -keystore "$work/$name" -alias "$([[ $name == old ]] && echo 'my key' || echo upload)" \
    -storepass:env STORE_PASSWORD 2> /dev/null > "$work/$name.pem"
done
text() { base64 -w0 "$work/$1"; }
run() {
  local status=0
  bash release/sign.sh "$@" > "$work/log" 2>&1 || status=$?
  # The log is public. Neither the password nor the key may reach it, and no copy of the key may stay behind.
  ! grep -qF -e "$SECRET" -e "$OTHER" -e "$(text mine | head -c 60)" "$work/log" || { echo 'LEAK'; exit 1; }
  [[ -z "$(ls -A "$TMPDIR")" ]] || { echo 'KEY LEFT BEHIND'; exit 1; }
  return $status
}
accept() {
  local what=$1
  shift
  run "$@" || { echo "FAIL should accept: $what"; cat "$work/log"; exit 1; }
  echo "ok accepts $what"
}
refuse() {
  if run; then echo "FAIL should refuse: $1"; exit 1; fi
  grep -qF "$2" "$work/log" || { echo "FAIL wrong reason: $1"; cat "$work/log"; exit 1; }
  echo "ok refuses $1"
}
export CERT=$work/mine.pem KEYSTORE_B64
KEYSTORE_B64=$(text mine)
accept 'the right key'
KEYSTORE_B64=$'\xe2\x80\x8f'$(base64 -w76 "$work/mine" | sed 's/$/\r/')$'\n '
accept 'text with line breaks, spaces and direction marks'
KEYSTORE_B64=$(printf -- '-----BEGIN CERTIFICATE-----\r\n%s\r\n-----END CERTIFICATE-----' "$(base64 -w64 "$work/mine")")
accept 'text made by certutil on Windows'
KEYSTORE_B64=data:application/octet-stream\;base64,$(text mine)
accept 'a data address'
KEYSTORE_B64=$(text mine)
STORE_PASSWORD+=$'\r\n' accept 'a password with a line break after it'
STORE_PASSWORD=wrong-password refuse 'a wrong password' 'STORE_PASSWORD مش بتفتح'
STORE_PASSWORD='' refuse 'a missing password' 'STORE_PASSWORD مش متسجلة'
KEYSTORE_B64=$(text stranger) refuse 'another key' 'مفتاح تاني'
KEYSTORE_B64=$(base64 -w0 "$work/mine.pem") refuse 'the public certificate' 'مش ملف توقيع'
KEYSTORE_B64=$(text mine | head -c 1200) refuse 'half of the text' 'KEYSTORE_B64'
KEYSTORE_B64=hello refuse 'something else' 'KEYSTORE_B64'
KEYSTORE_B64='' refuse 'a missing key' 'KEYSTORE_B64 مش متسجلة'
CERT=$work/old.pem KEYSTORE_B64=$(text old)
refuse 'an inner password that is not saved' 'KEY_PASSWORD'
KEY_PASSWORD=$OTHER accept 'an older file with an inner password'

out=build/rehearsal
rm -rf "$out"
mkdir -p "$out"
CERT=$work/mine.pem KEYSTORE_B64=$(text mine)
accept 'the published app, signed again' release/Daftarino-1.3.1.apk "$out/old.apk"
if [[ $# -gt 0 ]]; then
  accept 'the new packages' "$1" "$out/new.apk" "$2" "$out/new.aab"
  accept 'the test runner' "$3" "$out/test.apk"
fi
echo 'PASS signing rehearsal'
