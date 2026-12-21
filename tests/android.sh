#!/bin/bash
set -euo pipefail
adb install -r app/build/outputs/apk/debug/app-debug.apk
adb install -r app/build/outputs/apk/androidTest/debug/app-debug-androidTest.apk
adb shell am instrument -w -e freshFlow true app.lessonbook.tutor.test/app.lessonbook.local.Smoke | tee /tmp/lessonbook-native-test
grep -q 'PASS Android' /tmp/lessonbook-native-test
adb shell am force-stop app.lessonbook.tutor
adb shell am instrument -w -e uiOnly true -e reopen true app.lessonbook.tutor.test/app.lessonbook.local.Smoke | tee /tmp/lessonbook-cold-test
grep -q 'PASS Android cold' /tmp/lessonbook-cold-test
