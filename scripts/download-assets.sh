#!/usr/bin/env bash
# Download all peerlist.io assets for the clone
set -euo pipefail

CDN="https://dqy38fnwh4fqs.cloudfront.net/website"
DEST="/home/rnbsov/Projects/peerlist-clone-via-template/public/images"

mkdir -p "$DEST/logos" "$DEST/sections" "$DEST/avatars" "$DEST/footer"

echo "📥 Downloading logos..."
curl -sL "$CDN/peerlist-logo-full-light.svg" -o "$DEST/logos/peerlist-logo-full-light.svg"
curl -sL "$CDN/peerlist-logo-full-dark.svg" -o "$DEST/logos/peerlist-logo-full-dark.svg"

UA="Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36"
REF="https://peerlist.io/"

echo "📥 Downloading section images (light variants)..."
for name in thumbnail integrations resume collections article custom-domain scroll job-hunt project; do
  curl -sL -H "Referer: $REF" -H "User-Agent: $UA" "$CDN/landing/${name}-light.webp" -o "$DEST/sections/${name}-light.webp" &
done

echo "📥 Downloading section images (dark variants)..."
for name in thumbnail integrations resume collections article custom-domain scroll job-hunt project; do
  curl -sL -H "Referer: $REF" -H "User-Agent: $UA" "$CDN/landing/${name}-dark.webp" -o "$DEST/sections/${name}-dark.webp" &
done

echo "📥 Downloading footer assets..."
curl -sL -H "Referer: $REF" -H "User-Agent: $UA" "$CDN/mobile-app-download-footer.webp" -o "$DEST/footer/mobile-app-download-footer.webp"
curl -sL -H "Referer: $REF" -H "User-Agent: $UA" "$CDN/assets/app-qrcode.webp" -o "$DEST/footer/app-qrcode.webp"
curl -sL -H "Referer: $REF" -H "User-Agent: $UA" "$CDN/assets/peerlist-full-name-logo.png" -o "$DEST/footer/peerlist-full-name-logo.png"

# Wait for all background downloads
wait

echo "📥 Downloading favicon..."
curl -sL "https://peerlist.io/favicon.ico" -o "/home/rnbsov/Projects/peerlist-clone-via-template/public/favicon.ico"

echo "✅ Asset download complete!"
echo "📁 Files saved to: $DEST"
ls -la "$DEST/logos/" "$DEST/sections/" "$DEST/footer/"
