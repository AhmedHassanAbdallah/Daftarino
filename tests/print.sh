#!/bin/bash
# Prints an exam, certificates, cards, a marks list, a receipt and a report through Android, to a file and in its own print
# window. Checks that every page of the design fills one sheet of paper and that no question moves on it. Keeps pictures
# of the sheets and the windows, and the reports drawn by the app, for a person to look at. The log holds a small copy of
# them too, as text, for a reader who cannot open the files.
# Run only on disposable emulators, after the app and its tests are installed.
set -euo pipefail
out=${1:?Supply a folder for the pictures}
[[ "$(adb get-serialno)" =~ ^emulator-[0-9]+$ ]] || exit 2
app=app.lessonbook.tutor
mkdir -p "$out"
adb shell am force-stop $app
adb shell wm size 1080x2160
# Older versions of Android give less than they are asked for, so the density follows the size that they gave: a phone
# that is 360 points wide, like most small ones.
width=$(adb shell wm size | tr -d '\r' | sed -n 's/.* size: \([0-9]*\)x.*/\1/p' | tail -n 1)
adb shell wm density $((width * 160 / 360))
adb shell am instrument -w --no-hidden-api-checks -e uiOnly true -e printing true \
  $app.test/app.lessonbook.local.Smoke | tee "$out/log" || true
adb shell wm size reset
adb shell wm density reset
for file in $(adb shell run-as $app ls files | tr -d '\r' | grep -E '^(print-.*[.](png|jpg)|reports-.*[.]zip)$');do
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
