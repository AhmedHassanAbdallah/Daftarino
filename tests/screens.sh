#!/bin/bash
# Opens the app on the Android version that it is made for. The clock has to be readable on the page, light and dark, and a
# phone that is unfolded, turned and folded keeps the page and what is being typed on it. Keeps pictures for a person to
# look at, and a small copy of them in the log, as text.
# Run only on disposable emulators, after the app and its tests are installed.
set -euo pipefail
out=${1:?Supply a folder for the pictures}
[[ "$(adb get-serialno)" =~ ^emulator-[0-9]+$ ]] || exit 2
app=app.lessonbook.tutor
mkdir -p "$out"
adb shell am force-stop $app
adb shell wm size 1080x2400
adb shell wm density 420
adb shell am instrument -w -e uiOnly true -e screens true $app.test/app.lessonbook.local.Smoke | tee "$out/screens.log" || true
adb shell wm size reset
adb shell wm density reset
for file in $(adb shell run-as $app ls files | tr -d '\r' | grep -E '^screen-.*[.](png|jpg)$');do
  adb exec-out run-as $app cat "files/$file" > "$out/$file"
done
echo '::group::Small copies of the pictures, in base64'
for file in "$out"/screen-*.jpg;do
  [ -f "$file" ] || continue
  echo "FILE $file"
  base64 -w 2000 "$file"
  echo 'END'
done
echo '::endgroup::'
grep -q 'PASS Android screens' "$out/screens.log"
