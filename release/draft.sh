#!/bin/bash
# Puts the signed app in a draft release that only the repository's owner sees. The owner publishes it.
#   bash release/draft.sh 1.5.0
set -euo pipefail
tag=v$1
app=Daftarino-$1.apk
notes=$(mktemp)
awk '/^## الجديد في/ { on = 1; next } /^## / { on = 0 } on' README.md > "$notes"
draft=$(gh release view "$tag" --json isDraft --jq .isDraft 2> /dev/null || echo none)
case $draft in
  none) gh release create "$tag" "$app" --draft --target "$GITHUB_SHA" --title "دفترينو $1" --notes-file "$notes" ;;
  true)
    gh release edit "$tag" --draft --target "$GITHUB_SHA" --notes-file "$notes"
    gh release upload "$tag" "$app" --clobber
    ;;
  *)
    echo "::error title=الإصدار::$1 منشور بالفعل. زوّد versionCode وversionName الأول."
    exit 1
    ;;
esac
echo "الملف الموقّع جاهز كمسودة: $GITHUB_SERVER_URL/$GITHUB_REPOSITORY/releases" >> "$GITHUB_STEP_SUMMARY"
