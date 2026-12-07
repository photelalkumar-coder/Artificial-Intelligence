#!/usr/bin/env bash
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"
ROOT_DIR="$(cd "$SCRIPT_DIR/.." && pwd)"
APP_DIR="$SCRIPT_DIR/AI in Healthcare.app"

rm -rf "$APP_DIR"
mkdir -p "$APP_DIR/Contents/MacOS" "$APP_DIR/Contents/Resources"

SRC_ICON="$ROOT_DIR/public/icons/icon-512.png"
sips -s format icns "$SRC_ICON" --out "$APP_DIR/Contents/Resources/AppIcon.icns" >/dev/null

cat > "$APP_DIR/Contents/Info.plist" << 'PLIST'
<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0">
<dict>
  <key>CFBundleExecutable</key>
  <string>launch-app</string>
  <key>CFBundleIconFile</key>
  <string>AppIcon</string>
  <key>CFBundleIdentifier</key>
  <string>com.aihealthcare.macapp</string>
  <key>CFBundleName</key>
  <string>AI in Healthcare</string>
  <key>CFBundlePackageType</key>
  <string>APPL</string>
  <key>CFBundleShortVersionString</key>
  <string>1.0.0</string>
  <key>LSMinimumSystemVersion</key>
  <string>12.0</string>
  <key>NSHighResolutionCapable</key>
  <true/>
</dict>
</plist>
PLIST

cat > "$APP_DIR/Contents/MacOS/launch-app" << LAUNCHER
#!/usr/bin/env bash
set -euo pipefail
export PATH="/usr/local/bin:/opt/homebrew/bin:\$HOME/.nvm/versions/node/v18.20.8/bin:\$PATH"
ROOT_DIR="$ROOT_DIR"
APP_URL="http://localhost:3000"

if ! lsof -i :3000 >/dev/null 2>&1; then
  cd "\$ROOT_DIR"
  nohup npm run dev >/tmp/ai-healthcare-app.log 2>&1 &
  for _ in \$(seq 1 30); do
    if lsof -i :3000 >/dev/null 2>&1; then
      break
    fi
    sleep 0.5
  done
fi

if [ -d "/Applications/Google Chrome.app" ]; then
  open -na "Google Chrome" --args --app="\$APP_URL"
else
  open "\$APP_URL"
fi
LAUNCHER

chmod +x "$APP_DIR/Contents/MacOS/launch-app"
echo "Created macOS App bundle: $APP_DIR"
