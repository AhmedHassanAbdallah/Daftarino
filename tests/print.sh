#!/bin/bash
# Opens Android's own print window for an exam, certificates, cards, a receipt and a report, and checks that every
# page of the design is one sheet of paper. Keeps pictures of the windows, and the reports drawn by the app, for a
# person to look at. The log holds a small copy of them too, as text, for a reader who cannot open the files.
# Run only on disposable emulators, after the app and its tests are installed.
set -euo pipefail
out=${1:?Supply a folder for the pictures}
[[ "$(adb get-serialno)" =~ ^emulator-[0-9]+$ ]] || exit 2
app=app.lessonbook.tutor
mkdir -p "$out"
adb shell am force-stop $app
adb shell wm size 1080x2160
adb shell wm density 420
adb shell am instrument -w -e uiOnly true -e printing true $app.test/app.lessonbook.local.Smoke | tee "$out/log" || true
adb shell wm size reset
adb shell wm density reset
for file in $(adb shell run-as $app ls files | tr -d '\r' | grep -E '^(print-.*[.](png|jpg)|reports[.]zip)$');do
  adb exec-out run-as $app cat "files/$file" > "$out/$file"
done
echo '::group::Small copies of the pictures, in base64'
for file in "$out"/*.jpg "$out"/*.zip;do
  [ -f "$file" ] || continue
  echo "FILE $file"
  base64 -w 2000 "$file"
  echo 'END'
done
echo '::endgroup::'
grep -q 'PASS Android printing' "$out/log"
