"""Multiverse Atlas — renders Open Graph images (1200x630 JPEG) and PNG icons with a headless browser.
Run after `node build.mjs`. Reads og-jobs.json (kept outside dist/ so it is never published) and deletes it when done."""
import json, html, os, sys, base64
from playwright.sync_api import sync_playwright

ROOT = os.path.dirname(os.path.abspath(__file__))
DIST = os.path.join(ROOT, "dist")
JOBS = os.path.join(ROOT, "og-jobs.json")
spec = json.load(open(JOBS))
FONTS = spec["fonts"]

def face(fam, w, f):
    data = base64.b64encode(open(os.path.join(FONTS, f), "rb").read()).decode()
    return f'@font-face{{font-family:"{fam}";font-weight:{w};src:url(data:font/woff2;base64,{data}) format("woff2")}}'

CSS = "\n".join([
    face("Big Shoulders Display", 800, "big-shoulders-display-latin-800-normal.woff2"),
    face("IBM Plex Sans", 500, "ibm-plex-sans-latin-500-normal.woff2"),
    face("IBM Plex Mono", 600, "ibm-plex-mono-latin-600-normal.woff2"),
]) + """
*{box-sizing:border-box}html,body{margin:0}
body{width:1200px;height:630px;overflow:hidden;background:#070912;color:#eef0f8;font-family:"IBM Plex Sans",sans-serif;position:relative}
.stars{position:absolute;inset:0;background-image:radial-gradient(1.4px 1.4px at 30px 40px,rgba(255,255,255,.5),transparent 60%),radial-gradient(1px 1px at 150px 120px,rgba(255,255,255,.3),transparent 60%),radial-gradient(1.6px 1.6px at 330px 280px,rgba(255,255,255,.35),transparent 60%);background-size:400px 400px}
.lines{position:absolute;right:-60px;top:0;width:540px;height:630px}
.wrap{position:absolute;left:72px;top:64px;right:72px;bottom:64px;display:flex;flex-direction:column}
.kick{font:600 22px/1.3 "IBM Plex Mono",monospace;letter-spacing:.12em;text-transform:uppercase;color:var(--c)}
h1{margin:22px 0 0;max-width:640px;font:800 var(--fs)/0.95 "Big Shoulders Display",sans-serif;text-transform:uppercase;letter-spacing:.01em}
.sub{margin-top:22px;max-width:620px;font:500 26px/1.35 "IBM Plex Sans",sans-serif;color:#c4c9de}
.brand{margin-top:auto;display:flex;align-items:center;gap:14px;font:800 30px/1 "Big Shoulders Display",sans-serif;letter-spacing:.05em;text-transform:uppercase}
.brand svg{width:46px;height:46px}
.bar{position:absolute;left:0;top:0;bottom:0;width:12px;background:var(--c)}
"""
LOGO = '<svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="17" fill="none" stroke="#e8b647" stroke-width="2.5"/><ellipse cx="20" cy="20" rx="17" ry="7" fill="none" stroke="#2ec4d6" stroke-width="2" transform="rotate(-28 20 20)"/><ellipse cx="20" cy="20" rx="17" ry="7" fill="none" stroke="#e5484d" stroke-width="2" transform="rotate(32 20 20)"/><circle cx="20" cy="20" r="4.5" fill="#3fcf7e"/></svg>'
LINES = '''<svg class="lines" viewBox="0 0 560 630">
<g fill="none" stroke-width="10" stroke-linecap="round" opacity=".9">
<path d="M40 120 H300 V250 H560" stroke="#e5484d"/><path d="M80 210 H360 V310 H560" stroke="#e8b647"/>
<path d="M20 330 H560" stroke="#2ec4d6"/><path d="M60 430 H340 V350 H560" stroke="#4f7cff"/><path d="M120 520 H420 V390 H560" stroke="#ff8a3d"/></g>
<g fill="#070912" stroke="#eef0f8" stroke-width="5"><circle cx="140" cy="120" r="12"/><circle cx="200" cy="210" r="12"/><circle cx="180" cy="330" r="12"/><circle cx="420" cy="330" r="12"/><circle cx="210" cy="430" r="12"/><circle cx="280" cy="520" r="12"/></g>
<circle cx="500" cy="330" r="26" fill="#3fcf7e"/></svg>'''

def page(j):
    t = j["title"]; n = len(t)
    fs = 112 if n <= 18 else 96 if n <= 30 else 80 if n <= 44 else 66
    return f'''<!doctype html><html><head><meta charset="utf-8"><style>{CSS}</style></head>
<body style="--c:{j['color']};--fs:{fs}px"><div class="stars"></div>{LINES}<div class="bar"></div>
<div class="wrap"><div class="kick">{html.escape(j['kicker'])}</div><h1>{html.escape(t)}</h1><div class="sub">{html.escape(j['sub'])}</div>
<div class="brand">{LOGO}<span>{html.escape(j['brand'])}</span></div></div></body></html>'''

with sync_playwright() as p:
    b = p.chromium.launch()
    pg = b.new_page(viewport={"width": 1200, "height": 630})
    for i, j in enumerate(spec["jobs"]):
        out = os.path.join(DIST, j["file"]); os.makedirs(os.path.dirname(out), exist_ok=True)
        pg.set_content(page(j)); pg.evaluate("document.fonts.ready")
        pg.screenshot(path=out, type="jpeg", quality=82)
    icon = open(os.path.join(DIST, "favicon.svg")).read()
    for name, size in [("favicon-32.png", 32), ("apple-touch-icon.png", 180), ("icon-192.png", 192), ("icon-512.png", 512)]:
        pi = b.new_page(viewport={"width": size, "height": size})
        pi.set_content(f'<html><body style="margin:0;background:#070912">{icon.replace("<svg ", f"<svg width=\"{size}\" height=\"{size}\" ", 1)}</body></html>')
        pi.screenshot(path=os.path.join(DIST, name), omit_background=False); pi.close()
    b.close()
os.remove(JOBS)
print(f"og images: {len(spec['jobs'])} + 4 icons")
