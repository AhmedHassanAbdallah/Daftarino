#!/bin/bash
# Puts signed files in draft releases that only the repository's owner sees.
#   bash release/draft.sh 1.5.1             the app for phones, which the owner publishes, and the bundle for Google Play
#   bash release/draft.sh play folder       what Google Play Console asked for, made by release/play.sh
set -euo pipefail
put() {
  local tag=$1 title=$2 notes=$3 draft
  shift 3
  draft=$(gh release view "$tag" --json isDraft --jq .isDraft 2> /dev/null || echo none)
  case $draft in
    none) gh release create "$tag" "$@" --draft --target "$GITHUB_SHA" --title "$title" --notes-file "$notes" ;;
    true)
      gh release edit "$tag" --draft --target "$GITHUB_SHA" --notes-file "$notes"
      gh release upload "$tag" "$@" --clobber
      ;;
    *)
      echo "::error title=الإصدار::$tag منشور بالفعل. زوّد versionCode وversionName الأول."
      exit 1
      ;;
  esac
}
notes=$(mktemp)
if [[ "$1" == play ]]; then
  cat > "$notes" << 'TEXT'
ملفات لصفحة Play Console بس. متنشرهاش، وامسحها بعد ما جوجل تقبلها.

- proof.apk: ارفعه في خطوة إثبات ملكية اسم الحزمة.
- key-for-google.zip: ارفعه في إعداد توقيع التطبيق. محدش يقدر يفتحه غير جوجل.
TEXT
  put google-play-setup 'إعداد جوجل بلاي • مش للنشر' "$notes" "$2"/*
else
  awk '/^## الجديد في/ { on = 1; next } /^## / { on = 0 } on' README.md > "$notes"
  put "v$1" "دفترينو $1" "$notes" "Daftarino-$1.apk"
  echo 'الملف ده بيترفع في Play Console بس، ومبيتثبتش على الموبايل. متنشرش الإصدار ده.' > "$notes"
  put "play-v$1" "دفترينو $1 لجوجل بلاي • مش للنشر" "$notes" "Daftarino-$1.aab"
fi
echo "الملفات الموقّعة جاهزة كمسودات: $GITHUB_SERVER_URL/$GITHUB_REPOSITORY/releases" >> "$GITHUB_STEP_SUMMARY"
