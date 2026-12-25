#!/bin/bash
# Makes the two files that Google Play Console can ask the owner for. Each is made only when its text is given.
#   SNIPPET='...' GOOGLE_KEY='...' bash release/play.sh out-folder
# SNIPPET is the line that the Console shows to prove who owns the package name. Android has seen the app before
# Google Play did, so the Console wants an app signed with the same key and this line in it: proof.apk.
# GOOGLE_KEY is the text of encryption_public_key.pem from the Console. key-for-google.zip holds the signing key,
# locked so that only Google can open it. With it, phones that have the app already are updated by Google Play.
# The key itself comes from the environment, as release/sign.sh says.
set -euo pipefail
here=$(cd "$(dirname "$0")" && pwd)
stop() {
  echo "::error title=جوجل بلاي::$1"
  exit 1
}
out=${1:?Supply a folder for the files}
mkdir -p "$out"
work=$(mktemp -d)
trap 'rm -rf "$work"' EXIT
# Pasted text can bring spaces, line breaks and invisible direction marks with it.
line=$(printf '%s' "${SNIPPET:-}" | LC_ALL=C tr -cd '\41-\176')
google=$(printf '%s' "${GOOGLE_KEY:-}" | sed 's/-----[A-Z ]*-----//g' | LC_ALL=C tr -cd 'A-Za-z0-9+/=')
[[ -n "$line$google" ]] || stop 'حط سطر إثبات الملكية أو نص ملف المفتاح العام من Play Console.'

if [[ -n "$line" ]]; then
  cp "${APP:-$here/Daftarino-1.3.1.apk}" "$work/app.apk"
  mkdir "$work/assets"
  printf '%s' "$line" > "$work/assets/adi-registration.properties"
  (cd "$work" && zip -q app.apk assets/adi-registration.properties)
  zipalign=$(command -v zipalign || printf '%s\n' "$ANDROID_HOME"/build-tools/*/zipalign | sort -V | tail -1)
  "$zipalign" -p 4 "$work/app.apk" "$work/aligned.apk"
  bash "$here/sign.sh" "$work/aligned.apk" "$out/proof.apk"
  [[ "$(unzip -p "$out/proof.apk" assets/adi-registration.properties)" == "$line" ]] || stop 'السطر متحطش في الملف.'
  echo "ملف إثبات الملكية جاهز: $out/proof.apk"
fi

if [[ -n "$google" ]]; then
  { echo '-----BEGIN PUBLIC KEY-----'; fold -w 64 <<< "$google"; echo '-----END PUBLIC KEY-----'; } > "$work/google.pem"
  openssl pkey -pubin -in "$work/google.pem" -noout 2> /dev/null ||
    stop 'النص ده مش مفتاح جوجل العام. افتح ملف encryption_public_key.pem وانسخه كله.'
  bash "$here/sign.sh" --for-google "$work/google.pem" "$out/key-for-google.zip"
fi
