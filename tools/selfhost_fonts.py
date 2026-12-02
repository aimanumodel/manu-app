#!/usr/bin/env python3
"""Self-host the web fonts of a built site, so visitors' phones never contact Google (privacy, GDPR).

  python3 tools/selfhost_fonts.py <site folder>      e.g. dist  (needs internet once; GitHub Pages runs it on every publish)

Reads the Google Fonts @import at the top of <site>/app.css, downloads the woff2 files into <site>/fonts/web/,
writes them into <site>/fonts.css, removes the @import and drops Google from the page's Content-Security-Policy.
"""
import re, sys, urllib.request, hashlib
from pathlib import Path

site = Path(sys.argv[1] if len(sys.argv) > 1 else "dist")
css_path = site / "app.css"
css = css_path.read_text(encoding="utf-8")
m = re.search(r'@import url\("(https://fonts\.googleapis\.com/[^"]+)"\);?', css)
if not m:
    sys.exit("no Google Fonts @import in app.css: nothing to do")
UA = "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36"  # asks for woff2
get = lambda u: urllib.request.urlopen(urllib.request.Request(u, headers={"User-Agent": UA}), timeout=30).read()
gcss = get(m.group(1)).decode()
out = site / "fonts" / "web"; out.mkdir(parents=True, exist_ok=True)
def local(mm):
    url = mm.group(1)
    if not url.startswith("https://fonts.gstatic.com/"): raise SystemExit("unexpected font host: " + url)
    name = hashlib.sha1(url.encode()).hexdigest()[:16] + ".woff2"
    (out / name).write_bytes(get(url))
    return f"url(fonts/web/{name})"
gcss = re.sub(r"url\((https://[^)]+)\)", local, gcss)
fonts = site / "fonts.css"
fonts.write_text("/* self-hosted by tools/selfhost_fonts.py (Google Fonts, SIL Open Font License) */\n" + gcss, encoding="utf-8")
css_path.write_text(css.replace(m.group(0), ""), encoding="utf-8")
idx = site / "index.html"
h = idx.read_text(encoding="utf-8").replace(" https://fonts.googleapis.com", "").replace(" https://fonts.gstatic.com", "")
idx.write_text(h, encoding="utf-8")
print(f"{len(list(out.glob('*.woff2')))} font files -> {out}")
