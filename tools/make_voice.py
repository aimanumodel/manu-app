#!/usr/bin/env python3
"""
Record Manu's voice ONCE, when the script is final (each line costs ElevenLabs credits).
  node tools/export_script.mjs      # script.ts -> public/voice/script.json
  python3 tools/make_voice.py         # -> public/voice/<id>.mp3 + public/voice/index.json   (skips lines already made)
  npm run build                       # copies them into dist/
Needs ELEVENLABS_API_KEY and ELEVENLABS_VOICE_ID in .env (stays on this Mac, never committed).
For Manu's speaker, copy the same mp3 files to the ESP32's SD card (/audio/<id>.mp3).
"""
import hashlib, json, os, sys, urllib.request
from pathlib import Path
ROOT = Path(__file__).resolve().parent.parent
env = ROOT / ".env"
if env.exists():
    for l in env.read_text().splitlines():
        if "=" in l and not l.strip().startswith("#"): k, v = l.split("=", 1); os.environ.setdefault(k.strip(), v.strip().strip('"'))
KEY, VOICE = os.environ.get("ELEVENLABS_API_KEY"), os.environ.get("ELEVENLABS_VOICE_ID")
if not KEY or not VOICE: sys.exit("Put ELEVENLABS_API_KEY and ELEVENLABS_VOICE_ID in .env first.")
out = ROOT / "public/voice"; lines = json.loads((out / "script.json").read_text())["lines"]
made = json.loads((out / "made.json").read_text()) if (out / "made.json").exists() else {}
for l in lines:
    h = hashlib.sha1(l["text"].encode()).hexdigest()[:10]; f = out / f"{l['id']}.mp3"
    if made.get(l["id"]) == h and f.exists(): continue
    print("recording", l["id"])
    req = urllib.request.Request(f"https://api.elevenlabs.io/v1/text-to-speech/{VOICE}", headers={"xi-api-key": KEY, "content-type": "application/json", "accept": "audio/mpeg"},
        data=json.dumps({"text": l["text"], "model_id": os.environ.get("ELEVENLABS_MODEL", "eleven_multilingual_v2")}).encode())
    with urllib.request.urlopen(req, timeout=60) as r: f.write_bytes(r.read())
    made[l["id"]] = h
(out / "made.json").write_text(json.dumps(made, indent=1))
(out / "index.json").write_text(json.dumps({"clips": sorted(made)}))
print("done:", len(made), "clips")
