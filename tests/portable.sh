#!/bin/bash
# Run only on disposable emulators with the debug APK and test runner installed.
# save expects the single synthetic account from tests/android.sh.
# restore expects an empty installation. Never deletes a user's ledger.
set -euo pipefail
serial=${1:?Supply emulator serial}
mode=${2:?Supply save or restore}
fixture=${3:?Supply local path to the test backup}
[[ "$serial" =~ ^emulator-[0-9]+$ ]] || exit 2
function lab_device() { adb -s "$serial" "$@"; }
package=app.lessonbook.tutor
remote=files/test-fixture.lbk
if [[ "$mode" == restore ]];then
  test -s "$fixture"
  lab_device shell run-as "$package" mkdir -p files
  lab_device shell -T run-as "$package" tee "$remote" <"$fixture" >/dev/null
  lab_device exec-out run-as "$package" cat "$remote" | cmp - "$fixture"
elif [[ "$mode" == save ]];then
  test ! -e "$fixture"
else
  exit 2
fi
response=$(lab_device shell am instrument -w -e uiOnly true -e portable "$mode" "$package.test/app.lessonbook.local.Smoke")
echo "$response"
grep -q "PASS Android portable backup $mode" <<< "$response"
if [[ "$mode" == save ]];then
  umask 077
  lab_device exec-out run-as "$package" cat "$remote" > "$fixture"
  test -s "$fixture"
else
  lab_device shell am force-stop "$package"
  lab_device shell am instrument -w -e uiOnly true -e reopen true "$package.test/app.lessonbook.local.Smoke" |grep 'PASS Android cold'
fi
