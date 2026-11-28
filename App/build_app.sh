#!/bin/bash
# Build "Asset Library.app" — a double-clickable macOS app bundle.
# Usage: ./build_app.sh   (from anywhere; output lands in the project root)
set -e
cd "$(dirname "$0")"

APP_NAME="Asset Library"
BUNDLE="../$APP_NAME.app"
BINARY="AssetLibrary"

echo "== Building release =="
swift build -c release -q

echo "== Packaging $APP_NAME.app =="
rm -rf "$BUNDLE"
mkdir -p "$BUNDLE/Contents/MacOS" "$BUNDLE/Contents/Resources"
cp ".build/release/$BINARY" "$BUNDLE/Contents/MacOS/$BINARY"

cat > "$BUNDLE/Contents/Info.plist" <<'PLIST'
<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0">
<dict>
    <key>CFBundleExecutable</key><string>AssetLibrary</string>
    <key>CFBundleIdentifier</key><string>com.catoo.assetlibrary</string>
    <key>CFBundleName</key><string>Asset Library</string>
    <key>CFBundleDisplayName</key><string>Asset Library</string>
    <key>CFBundlePackageType</key><string>APPL</string>
    <key>CFBundleShortVersionString</key><string>1.0</string>
    <key>CFBundleVersion</key><string>1</string>
    <key>LSMinimumSystemVersion</key><string>14.0</string>
    <key>NSHighResolutionCapable</key><true/>
    <key>NSPrincipalClass</key><string>NSApplication</string>
</dict>
</plist>
PLIST

if [ -f "Resources/AppIcon.png" ]; then
    echo "== Building app icon =="
    ICONSET="AppIcon.iconset"
    rm -rf "$ICONSET"; mkdir -p "$ICONSET"
    for size in 16 32 128 256 512; do
        sips -z "$size" "$size" Resources/AppIcon.png --out "$ICONSET/icon_${size}x${size}.png" >/dev/null
        double=$((size * 2))
        sips -z "$double" "$double" Resources/AppIcon.png --out "$ICONSET/icon_${size}x${size}@2x.png" >/dev/null
    done
    iconutil -c icns "$ICONSET" -o "$BUNDLE/Contents/Resources/AppIcon.icns"
    rm -rf "$ICONSET"
    /usr/libexec/PlistBuddy -c "Add :CFBundleIconFile string AppIcon" "$BUNDLE/Contents/Info.plist"
fi

codesign --force --sign - "$BUNDLE" >/dev/null 2>&1 || true
echo "Done: $(cd .. && pwd)/$APP_NAME.app"
