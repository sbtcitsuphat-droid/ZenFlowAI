"""Writes the Christmas pictures to app/season/*.webp. Needs: pip install playwright pillow."""
import base64, functools, http.server, io, pathlib, sys, threading
from PIL import Image
from playwright.sync_api import sync_playwright

HERE = pathlib.Path(__file__).resolve().parent
OUT = HERE.parents[1] / "app" / "season"
QUALITY = {"garland": 82, "tree": 80, "forest": 78, "snowcap": 88}


class Quiet(http.server.SimpleHTTPRequestHandler):
    extensions_map = {**http.server.SimpleHTTPRequestHandler.extensions_map, ".js": "text/javascript"}

    def log_message(self, *args):
        pass


OUT.mkdir(exist_ok=True)
server = http.server.ThreadingHTTPServer(("127.0.0.1", 0), functools.partial(Quiet, directory=str(HERE)))
threading.Thread(target=server.serve_forever, daemon=True).start()
only = sys.argv[1:] or ["garland", "tree", "forest", "snowcap"]
with sync_playwright() as p:
    browser = p.chromium.launch()
    page = browser.new_page()
    page.goto(f"http://127.0.0.1:{server.server_port}/render.py")
    for kind in only:
        pictures = page.evaluate(
            """async (kind) => {
              const m = await import('/draw.js');
              return Object.fromEntries(Object.entries(m[kind]()).map(([k, c]) => [k, c.toDataURL('image/png')]));
            }""",
            kind,
        )
        for name, url in pictures.items():
            image = Image.open(io.BytesIO(base64.b64decode(url.split(",", 1)[1])))
            target = OUT / f"{name}.webp"
            image.save(target, quality=QUALITY.get(name, 60), alpha_quality=80, method=6)
            print(name, image.size, f"{target.stat().st_size // 1024} KB")
    browser.close()
