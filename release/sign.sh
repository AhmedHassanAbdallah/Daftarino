#!/bin/bash
# Checks the owner's signing key, then signs the release packages with it.
#   bash release/sign.sh                                    checks the key only
#   bash release/sign.sh in.apk out.apk [in.aab out.aab]    checks, signs, and reads the signature back
#   bash release/sign.sh --for-google public.pem out.zip    checks, then locks the key itself with Google's public
#                                                           key, so that Google Play signs with the same key
# KEYSTORE_B64 is the key file as Base64 text, and STORE_PASSWORD opens it. KEY_PASSWORD is only for a key that
# has a password of its own. Android refuses an update signed by any key but the first one, so this stops unless
# the key belongs to cert.pem, the certificate of the published app. Never prints the key or its password.
set -euo pipefail
stop() {
  echo "::error title=التوقيع::$1"
  exit 1
}
[[ -n "${KEYSTORE_B64:-}" ]] || stop 'القيمة KEYSTORE_B64 مش متسجلة في أسرار المستودع.'
[[ -n "${STORE_PASSWORD:-}" ]] || stop 'القيمة STORE_PASSWORD مش متسجلة في أسرار المستودع.'
# Pasted text can bring line breaks and invisible direction marks with it.
export STORE_PASSWORD="${STORE_PASSWORD//[$'\r\n']/}"
export KEY_PASSWORD="${KEY_PASSWORD:-$STORE_PASSWORD}"
work=$(mktemp -d)
trap 'rm -rf "$work"' EXIT
key=$work/key
printf '%s' "${KEYSTORE_B64##*base64,}" | sed '/-----/d' | LC_ALL=C tr -cd 'A-Za-z0-9+/=' |
  base64 --decode 2> /dev/null > "$key" || stop 'نص KEYSTORE_B64 ناقص. انسخه كله تاني.'

if ! list=$(keytool -J-Duser.language=en -list -v -keystore "$key" -storepass:env STORE_PASSWORD 2>&1); then
  [[ "$list" == *password* ]] && stop 'كلمة المرور STORE_PASSWORD مش بتفتح ملف التوقيع. اكتبها تاني.'
  stop 'النص المتسجل في KEYSTORE_B64 مش ملف توقيع سليم. جهّزه تاني من ملف التوقيع نفسه.'
fi
cert=$(openssl x509 -in "${CERT:-$(dirname "$0")/cert.pem}" -noout -fingerprint -sha256 | cut -d= -f2)
name=$(awk -v cert="$cert" '
  /^Alias name: / { name = substr($0, 13); private = seen = 0 }
  /^Entry type: PrivateKeyEntry/ { private = 1 }
  $1 == "SHA256:" && !seen++ && private && $2 == cert { print name; exit }' <<< "$list")
[[ -n "$name" ]] || stop 'ده مفتاح تاني غير مفتاح النسخة المنشورة، والتحديث بيه مش هيتثبّت فوقها.'
keytool -certreq -keystore "$key" -alias "$name" -storepass:env STORE_PASSWORD -keypass:env KEY_PASSWORD \
  > /dev/null 2>&1 || stop 'المفتاح جوه الملف له كلمة مرور تانية. سجّلها باسم KEY_PASSWORD.'
echo 'المفتاح سليم، وهو نفس مفتاح النسخة المنشورة.'
[[ $# -gt 0 ]] || exit 0

if [[ "$1" == --for-google ]]; then
  # Google's own tool. What it writes can only be opened with the private half of the public key given here.
  tool=https://www.gstatic.com/play-apps-publisher-rapid/signing-tool/prod/pepk.jar
  curl -fsSL --retry 3 -o "$work/pepk.jar" "$tool" || stop 'أداة جوجل للمفاتيح متنزلتش. شغّل الخطوة تاني.'
  if ! java -jar "$work/pepk.jar" --keystore="$key" --alias="$name" --keystore-pass="$STORE_PASSWORD" \
    --key-pass="$KEY_PASSWORD" --output="$3" --include-cert --rsa-aes-encryption --encryption-key-path="$2" \
    > "$work/said" 2>&1 < /dev/null || [[ ! -s "$3" ]]; then
    grep -vF -e "$STORE_PASSWORD" -e "$KEY_PASSWORD" "$work/said" | head -n 40 || true
    stop 'أداة جوجل رفضت المفتاح. راجع نص ملف جوجل وابعته كله.'
  fi
  echo "المفتاح اتقفل لجوجل بس: $3"
  exit 0
fi

apksigner=$(command -v apksigner || printf '%s\n' "$ANDROID_HOME"/build-tools/*/apksigner | sort -V | tail -1)
"$apksigner" sign --ks "$key" --ks-key-alias "$name" --ks-pass env:STORE_PASSWORD --key-pass env:KEY_PASSWORD \
  --v4-signing-enabled false --out "$2" "$1"
digest=$(tr -d : <<< "${cert,,}")
"$apksigner" verify --print-certs "$2" | grep -q "certificate SHA-256 digest: $digest" || stop 'توقيع ملف APK مش مظبوط.'
echo "اتوقّع: $2"
if [[ $# -gt 2 ]]; then
  jarsigner -keystore "$key" -storepass:env STORE_PASSWORD -keypass:env KEY_PASSWORD -digestalg SHA-256 \
    -sigalg SHA256withRSA -signedjar "$4" "$3" "$name" > /dev/null
  keytool -printcert -jarfile "$4" | grep -q "$cert" || stop 'توقيع ملف AAB مش مظبوط.'
  echo "اتوقّع: $4"
fi
