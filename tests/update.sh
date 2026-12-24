#!/bin/bash
# Installs the published app on a disposable emulator, records a student, a payment and a lesson in it, updates
# it to this version, and checks that every stored row is the same. Run tests/sign.sh with the built packages
# first. Never run this on a phone: it removes the app with its data at the end.
set -euo pipefail
cd "$(dirname "$0")/.."
[[ "$(adb get-serialno)" =~ ^emulator-[0-9]+$ ]] || exit 2
app=app.lessonbook.tutor
packages=build/rehearsal
smoke() {
  adb shell am force-stop $app
  adb shell am instrument -w -e uiOnly true -e "$1" true $app.test/app.lessonbook.local.Smoke | tee "$packages/log"
  grep -q "$2" "$packages/log"
}
version() {
  adb shell dumpsys package $app > "$packages/log"
  grep -F "versionName=$1" "$packages/log"
}
ledger() { grep -o 'ledger [0-9a-f]*' "$packages/log"; }

adb install "$packages/old.apk"
adb install "$packages/test.apk"
version 1.3.1
smoke freshFlow 'PASS Android WebView'
smoke reopen 'PASS Android cold'
before=$(ledger)
adb install -r "$packages/new.apk"
version "$(sed -n "s/.*versionName '\(.*\)'/\1/p" app/build.gradle)"
smoke reopen 'PASS Android cold'
[[ "$(ledger)" == "$before" ]] || { echo 'FAIL the update changed the ledger'; exit 1; }
adb uninstall $app.test
adb uninstall $app
echo 'PASS update from the published 1.3.1, same ledger row for row'
