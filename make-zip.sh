#!/usr/bin/env bash
# Creates wahat-al-dhaid-website.zip (source + assets, no node_modules) inside the project directory.
cd "$(dirname "$0")/.." || exit 1
rm -f wahat-al-dhaid/wahat-al-dhaid-website.zip
zip -rq wahat-al-dhaid/wahat-al-dhaid-website.zip wahat-al-dhaid -x "wahat-al-dhaid/node_modules/*" "wahat-al-dhaid/*.zip" "wahat-al-dhaid/.vite/*"
echo "ZIP: $(pwd)/wahat-al-dhaid/wahat-al-dhaid-website.zip ($(du -h wahat-al-dhaid/wahat-al-dhaid-website.zip | cut -f1))"
