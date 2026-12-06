#!/usr/bin/env python3
"""
Manu · Mac server (Python 3, standard library only: nothing to install)
=======================================================================
  python3 server/manu_server.py            -> opens http://localhost:5173

What it does
  1. serves the app (dist/)
  2. GET  /api/health  -> {"ai": bool, "tts": bool}            the app asks once at start
  3. POST /api/ask     {text, options:{id: description}, ctx} -> {"id": "<one of options>" | "off_topic" | null}
                       The AI only CHOOSES which of Manu's scripted answers fits. It never writes the answer:
                       every word Manu says stays in src/services/script.ts (from the owner's manual).
  4. POST /api/tts     {id, text} -> audio/mpeg   (ElevenLabs; cached in voice-cache/, so every line is paid once)

Keys stay on this Mac, in a file called .env next to this folder's README (never commit it):
  ANTHROPIC_API_KEY=...        turns /api/ask on   (optional; without it the app uses its own matcher)
  MANU_AI_MODEL=claude-haiku-5-5
  ELEVENLABS_API_KEY=...       turns /api/tts on   (optional; only when MANU_TTS_LIVE=1, see below)
  ELEVENLABS_VOICE_ID=...
  MANU_TTS_LIVE=1              let the app make missing clips live. Leave it off and record once with
                               tools/make_voice.py when the script is final (no credits spent twice).
The ESP32 is not handled here: run manu_bridge.py (manu-demo repo, USB serial <-> ws://localhost:8765).
"""
import hashlib, hmac, http.server, json, os, re, secrets, sys, threading, time, urllib.parse, urllib.request, webbrowser
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
DIST = ROOT / "dist"
CACHE = ROOT / "voice-cache"
PORT = int(os.environ.get("MANU_PORT", "5173"))

def load_env():
    f = ROOT / ".env"
    if f.exists():
        for line in f.read_text(encoding="utf-8").splitlines():
            line = line.strip()
            if line and not line.startswith("#") and "=" in line:
                k, v = line.split("=", 1); os.environ.setdefault(k.strip(), v.strip().strip('"').strip("'"))
load_env()
AI_KEY, TTS_KEY = os.environ.get("ANTHROPIC_API_KEY", ""), os.environ.get("ELEVENLABS_API_KEY", "")
VOICE = os.environ.get("ELEVENLABS_VOICE_ID", "")
TTS_LIVE = os.environ.get("MANU_TTS_LIVE", "") == "1" and bool(TTS_KEY and VOICE)

# ---------- safety ----------
# * By default the server only listens on this Mac (127.0.0.1). "--lan" (Manu sul telefono.command) opens it to the Wi-Fi:
#   then the paid helpers (/api/ask, /api/tts) need a secret that is only in the address printed in the Terminal,
#   so other people on the same network cannot use your AI or ElevenLabs credits.
# * Every POST must be JSON from the app's own page (no other website can make your browser call these helpers).
# * At most 40 helper calls a minute per device, and text written to the Terminal is cleaned first.
LAN = "--lan" in sys.argv
TOKEN = secrets.token_urlsafe(12)
_calls, _calls_lock = {}, threading.Lock()
def rate_ok(ip, limit=40):
    now = time.time()
    with _calls_lock:
        q = [t for t in _calls.get(ip, []) if now - t < 60]
        ok = len(q) < limit
        if ok: q.append(now)
        _calls[ip] = q
    return ok
CTRL = re.compile(r"[\x00-\x1f\x7f-\x9f]")

def choose_answer(text, options):
    """AI classifier: returns one option id, "off_topic", or None (= not in the manual). Plug another model here."""
    if not AI_KEY:
        return None
    listing = "\n".join(f"- {k}: {v}" for k, v in options.items())
    prompt = ("A driver asked Manu, a car assistant that only explains the Tesla Model Y driver assistance from the owner's manual:\n"
              f"\"{text}\"\n\nWhich of these prepared answers fits? Reply with the id only.\n{listing}\n"
              "- off_topic: the question is not about the car\n- none: about the car, but none of these fits")
    body = json.dumps({"model": os.environ.get("MANU_AI_MODEL", "claude-haiku-5-5"), "max_tokens": 12,
                       "messages": [{"role": "user", "content": prompt}]}).encode()
    req = urllib.request.Request("https://api.anthropic.com/v1/messages", data=body, headers={
        "x-api-key": AI_KEY, "anthropic-version": "2023-06-01", "content-type": "application/json"})
    with urllib.request.urlopen(req, timeout=8) as r:
        out = json.load(r)["content"][0]["text"].strip().split()[0].strip(".,'\"")
    return out if out in options or out == "off_topic" else None

def tts(line_id, text):
    """ElevenLabs text-to-speech, cached by line id + text (a changed line is made again, an unchanged one never)."""
    CACHE.mkdir(exist_ok=True)
    f = CACHE / f"{line_id}-{hashlib.sha1(text.encode()).hexdigest()[:8]}.mp3"
    if f.exists():
        return f.read_bytes()
    body = json.dumps({"text": text, "model_id": os.environ.get("ELEVENLABS_MODEL", "eleven_multilingual_v2")}).encode()
    req = urllib.request.Request(f"https://api.elevenlabs.io/v1/text-to-speech/{VOICE}", data=body,
                                 headers={"xi-api-key": TTS_KEY, "content-type": "application/json", "accept": "audio/mpeg"})
    with urllib.request.urlopen(req, timeout=30) as r:
        data = r.read()
    f.write_bytes(data)
    return data

class Handler(http.server.SimpleHTTPRequestHandler):
    protocol_version = "HTTP/1.1"  # keep-alive: a phone loads ~200 pictures over a few connections instead of 200
    extensions_map = {**http.server.SimpleHTTPRequestHandler.extensions_map, ".glb": "model/gltf-binary", ".webmanifest": "application/manifest+json",
                      ".js": "text/javascript", ".mjs": "text/javascript", ".css": "text/css", ".json": "application/json", ".png": "image/png", ".mp3": "audio/mpeg"}
    def __init__(self, *a, **k): super().__init__(*a, directory=str(DIST), **k)
    def log_message(self, *a): pass
    def list_directory(self, path):  # never show folder listings
        self.send_error(404); return None
    def _local(self): return self.client_address[0].startswith("127.") or self.client_address[0] == "::1"
    def _allowed(self, post):
        """Helpers: same-origin only; on the Wi-Fi only with the secret from the Terminal."""
        origin = self.headers.get("Origin")
        if origin and urllib.parse.urlsplit(origin).netloc != self.headers.get("Host", ""):
            return False
        if post and not (self.headers.get("Content-Type", "").startswith("application/json")):
            return False
        if LAN and not self._local():
            cookie = self.headers.get("Cookie", "")
            m = re.search(r"(?:^|;\s*)manu_k=([A-Za-z0-9_-]+)", cookie)
            if not (m and hmac.compare_digest(m.group(1).encode(), TOKEN.encode())):
                return False
        return rate_ok(self.client_address[0])
    def end_headers(self):
        self.send_header("X-Content-Type-Options", "nosniff")
        self.send_header("Referrer-Policy", "no-referrer")
        self.send_header("X-Frame-Options", "SAMEORIGIN")
        self.send_header("Permissions-Policy", "camera=(), geolocation=(), payment=()")
        if getattr(self, "_set_cookie", None):
            self.send_header("Set-Cookie", self._set_cookie); self._set_cookie = None
        p = self.path.split("?")[0]
        # pictures, models and fonts never change under the same name: the phone may keep them; the app itself is always fresh
        self.send_header("Cache-Control", "public, max-age=86400" if p.startswith(("/assets/", "/models/", "/fonts/")) else "no-store")
        super().end_headers()
    def _json(self, code, obj):
        data = json.dumps(obj).encode(); self.send_response(code)
        self.send_header("Content-Type", "application/json"); self.send_header("Content-Length", str(len(data))); self.end_headers(); self.wfile.write(data)
    def _send(self, code, ctype, data):
        self.send_response(code); self.send_header("Content-Type", ctype); self.send_header("Content-Length", str(len(data))); self.end_headers(); self.wfile.write(data)
    def _body(self):
        n = min(int(self.headers.get("Content-Length") or 0), 20000)
        try: return json.loads(self.rfile.read(n) or b"{}")
        except ValueError: return {}
    def do_GET(self):
        q = urllib.parse.parse_qs(urllib.parse.urlsplit(self.path).query)
        if LAN and q.get("k", [""])[0] and hmac.compare_digest(q["k"][0].encode(), TOKEN.encode()):  # the address from the Terminal: remember this phone
            self._set_cookie = f"manu_k={TOKEN}; Path=/; HttpOnly; SameSite=Strict; Max-Age=43200"
        if self.path.split("?")[0] == "/fonts.css" and FONTS:  # the Mac's Geist / Newsreader, so a phone looks like the Mac
            return self._send(200, "text/css", fonts_css().encode())
        if self.path.startswith("/fonts/") and self.path[7:].split("?")[0] in FONTS:
            f = FONTS[self.path[7:].split("?")[0]]
            return self._send(200, "font/otf" if f.suffix.lower() == ".otf" else "font/ttf", f.read_bytes())
        if self.path.startswith("/api/") and not self._allowed(False):
            return self._json(403, {"error": "not allowed"})
        if self.path.startswith("/api/health"):
            return self._json(200, {"ai": bool(AI_KEY), "tts": TTS_LIVE})
        return super().do_GET()
    def do_POST(self):
        if not self._allowed(not self.path.startswith("/api/log")):  # the self-check is sent as a beacon (text/plain)
            return self._json(403, {"error": "not allowed"})
        if self.path.startswith("/api/log"):  # the phone's self-check (src/runtime/diag.ts)
            n = min(int(self.headers.get("Content-Length") or 0), 4000)
            try: text = str(json.loads(self.rfile.read(n) or b"{}").get("text", ""))
            except ValueError: text = ""
            ip = self.client_address[0]
            print(f"  [{'this Mac' if ip.startswith('127.') else 'phone ' + ip}] {CTRL.sub(' ', text)[:1500]}", flush=True)
            return self._json(200, {"ok": True})
        if self.path.startswith("/api/ask"):
            m = self._body(); opts = {str(k)[:40]: str(v)[:200] for k, v in list(dict(m.get("options") or {}).items())[:80]}
            try: return self._json(200, {"id": choose_answer(str(m.get("text", ""))[:300], opts)})
            except Exception as e: return self._json(502, {"error": str(e)[:200]})
        if self.path.startswith("/api/tts"):
            if not TTS_LIVE: return self._json(501, {"error": "live voice is off (MANU_TTS_LIVE)"})
            m = self._body(); lid, text = str(m.get("id", ""))[:60], str(m.get("text", ""))[:600]
            if not lid.replace("_", "").isalnum() or not text: return self._json(400, {"error": "bad line"})
            try: data = tts(lid, text)
            except Exception as e: return self._json(502, {"error": str(e)[:200]})
            self.send_response(200); self.send_header("Content-Type", "audio/mpeg"); self.send_header("Content-Length", str(len(data))); self.end_headers(); self.wfile.write(data); return
        self.send_error(404)

# ---------- fonts: the app is drawn in Geist and Newsreader (Figma). If they are installed on this Mac, serve them, so a phone
# (which does not have them) shows exactly the same type as the Mac.
WEIGHTS = {"thin": 100, "extralight": 200, "ultralight": 200, "light": 300, "regular": 400, "book": 400, "medium": 500,
           "semibold": 600, "demibold": 600, "bold": 700, "extrabold": 800, "black": 900, "heavy": 900}
def find_fonts():
    out = {}
    for d in [Path.home() / "Library/Fonts", Path("/Library/Fonts"), ROOT / "public/fonts"]:
        if not d.is_dir(): continue
        for f in d.iterdir():
            n = f.name.lower()
            if f.suffix.lower() in (".ttf", ".otf", ".woff2") and (n.startswith("geist") or n.startswith("newsreader")):
                out.setdefault(f.name, f)
    return out
FONTS = find_fonts()

def fonts_css():
    rules = []
    for name, f in sorted(FONTS.items()):
        stem = f.stem.lower().replace("_", "-")
        fam = "Geist Mono" if "mono" in stem else ("Newsreader" if stem.startswith("newsreader") else "Geist")
        italic = "italic" in stem
        if "[" in stem or "variable" in stem or "vf" in stem.split("-"): weight = "100 900"
        else:
            tail = stem.split("-")[-1].replace("italic", "") or "regular"
            weight = str(WEIGHTS.get(tail, 400))
        rules.append(f'@font-face {{ font-family: "{fam}"; src: url("/fonts/{name}"); font-weight: {weight}; font-style: {"italic" if italic else "normal"}; font-display: swap; }}')
    return "\n".join(rules) + "\n"

def lan_ip():
    import socket
    s = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
    try: s.connect(("10.255.255.255", 1)); return s.getsockname()[0]  # no packet is sent
    except OSError: return "localhost"
    finally: s.close()

def main():
    if not (DIST / "index.html").exists():
        sys.exit("dist/ is missing: run npm run build first.")
    http.server.ThreadingHTTPServer.request_queue_size = 128  # many requests at once from a phone (default 5 drops some)
    http.server.ThreadingHTTPServer.daemon_threads = True
    class Server(http.server.ThreadingHTTPServer):
        def handle_error(self, request, client_address):  # a phone closing a connection early is normal: no traceback
            if not isinstance(sys.exc_info()[1], (BrokenPipeError, ConnectionResetError, TimeoutError)): super().handle_error(request, client_address)
    srv = Server(("127.0.0.1" if "--lan" not in sys.argv else "0.0.0.0", PORT), Handler)
    url = f"http://localhost:{PORT}/index.html"
    if "--lan" in sys.argv:  # phone on the same Wi-Fi: show the Mac's address and open it, so Chrome can make a QR code
        url = f"http://{lan_ip()}:{PORT}/index.html?k={TOKEN}"   # the app links to Manu's bridge on this Mac (ws://<this Mac>:8765) by itself
        print("\n  On your phone (same Wi-Fi as this Mac), open:\n\n      " + url + "\n")
        print("  If something looks wrong on the phone, open this one instead: it shows a self-check on screen and here:\n\n      " + url.replace("?k=", "?debug=1&k=") + "#03\n")
        print("  Tip: in Chrome on the Mac, click the share icon in the address bar and choose 'Create QR code'.")
        print("  The code after k= is a new secret every time: only devices that opened this address can use the AI and the voice.")
    print(f"Manu (build 2 Dec 19:40) is running at {url}")
    print(f"  Fonts for phones: {', '.join(sorted(FONTS)) or 'none found (install Geist and Newsreader on this Mac, or put them in public/fonts/)'}")
    print(f"  AI on the Mac: {'on' if AI_KEY else 'off (local matcher)'}   live voice: {'on' if TTS_LIVE else 'off'}")
    print("  ESP32: start manu_bridge.py (USB) to connect Manu's body. Close this window to stop.")
    if "--no-open" not in sys.argv: threading.Timer(1.0, lambda: webbrowser.open(url)).start()
    try: srv.serve_forever()
    except KeyboardInterrupt: pass

if __name__ == "__main__":
    main()
