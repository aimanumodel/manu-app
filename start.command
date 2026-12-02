#!/bin/bash
# Manu app: double-click on a Mac. Opens the app in the browser (no install needed: dist/ is prebuilt).
# Optional: a .env file next to this one turns on the AI and the ElevenLabs voice (see server/manu_server.py).
cd "$(dirname "$0")" || exit 1
# If the ESP32 bridge from the manu-demo repo sits next to this folder, start it too (USB <-> ws://localhost:8765).
for B in "../manu-demo/bridge/manu_bridge.py" "bridge/manu_bridge.py"; do
  if [ -f "$B" ]; then echo "Starting the ESP32 bridge: $B"; python3 "$B" >/tmp/manu_bridge.log 2>&1 & BR=$!; break; fi
done
python3 server/manu_server.py
[ -n "$BR" ] && kill "$BR" 2>/dev/null
