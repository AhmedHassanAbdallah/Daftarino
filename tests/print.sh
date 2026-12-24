#!/bin/bash
# Opens Android's own print window for an exam, certificates, cards, a receipt and a report, and checks that every
# page of the design is one sheet of paper. Keeps pictures of the windows, and the reports drawn by the app, for a
# person to look at. Run only on disposable emulators, after the app and its tests are installed.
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
for file in $(adb shell run-as $app ls files | tr -d '\r' | grep -E '^(print-.*[.]png|reports[.]zip)$');do
  adb exec-out run-as $app cat "files/$file" > "$out/$file"
done
grep -q 'PASS Android printing' "$out/log"
