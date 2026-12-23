"""Build app/manual/manualData.ts and public/manual/ from the PDF manual's HTML.

One source for both manuals, so the web page never falls behind the PDF:

    python scripts/build-manual-data.py <manual.html> <image folder>

Needs beautifulsoup4 and Pillow.
"""
import json
import re
import shutil
import sys
from pathlib import Path

from bs4 import BeautifulSoup, NavigableString
from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
SRC, IMAGES = Path(sys.argv[1]), Path(sys.argv[2])
IDS = {"00": "about", "✦": "whats-new", "01": "install", "02": "license", "03": "menu", "04": "setup", "05": "create",
       "06": "batch", "07": "track", "08": "publish", "09": "update", "10": "help", "11": "faq", "12": "history"}
used: set[str] = set()


def clean(text: str) -> str:
    return re.sub(r"\s+", " ", text)


def runs(node) -> list[dict]:
    out: list[dict] = []

    def add(run: dict) -> None:
        if out and run["t"] == "text" and out[-1]["t"] == "text":
            out[-1]["v"] = clean(out[-1]["v"] + run["v"])
        elif run["v"]:
            out.append(run)

    for child in node.children if hasattr(node, "children") else [node]:
        if isinstance(child, NavigableString):
            if type(child) is NavigableString:
                add({"t": "text", "v": clean(str(child))})
            continue
        cls = child.get("class") or []
        text = clean(child.get_text()).strip()
        if child.name == "br":
            add({"t": "text", "v": " "})
        elif child.name == "a":
            add({"t": "link", "v": text, "href": child["href"]})
        elif child.name in ("strong", "b"):
            if child.find(["span", "a"]):
                for run in runs(child):
                    add({"t": "bold", "v": run["v"]} if run["t"] == "text" else run)
            else:
                add({"t": "bold", "v": text})
        elif "ui" in cls:
            add({"t": "ui", "v": text, "o": "o" in cls})
        elif "path" in cls:
            add({"t": "path", "v": text})
        elif "mono" in cls or child.name in ("code", "kbd"):
            add({"t": "mono", "v": text})
        elif "k" in cls:
            add({"t": "k", "v": text})
        elif "v" in cls:
            add({"t": "ver", "v": text})
        elif "new-badge" in cls:
            add({"t": "badge", "v": text})
        else:
            for run in runs(child):
                add(run)
    if out and out[0]["t"] == "text":
        out[0]["v"] = out[0]["v"].lstrip()
    if out and out[-1]["t"] == "text":
        out[-1]["v"] = out[-1]["v"].rstrip()
    return [run for run in out if run["v"]]


def figure(img, caption: str, mode: str) -> dict:
    name = Path(img["src"]).name
    used.add(name)
    with Image.open(IMAGES / name) as picture:
        w, h = picture.size
    if mode == "full" and h > w * 1.1:
        mode = "mid" if h < w * 1.6 else "narrow"
    return {"src": f"/manual/{name}", "w": w, "h": h, "alt": img.get("alt", ""), "caption": caption, "sizeMode": mode}


def blocks(parent, faq: bool = False) -> list[dict]:
    out: list[dict] = []
    for el in parent.children:
        if isinstance(el, NavigableString):
            if type(el) is NavigableString and el.strip():
                raise SystemExit(f"loose text: {el.strip()[:80]}")
            continue
        cls = el.get("class") or []
        if "chapter-head" in cls or (el.name == "span" and "t" in cls):
            continue
        if el.name == "h3":
            out.append({"kind": "h3", "runs": runs(el)})
        elif el.name == "h4":
            out.append({"kind": "h4", "runs": runs(el), "faq": faq})
        elif el.name == "p":
            out.append({"kind": "p", "runs": runs(el)})
        elif el.name in ("ul", "ol"):
            items = [runs(li) for li in el.find_all("li", recursive=False)]
            out.append({"kind": "list", "ordered": el.name == "ol", "steps": "steps" in cls, "items": items})
        elif el.name == "figure":
            cap = el.find("figcaption")
            mode = next((m for m in ("mid", "narrow") if m in cls), "full")
            out.append({"kind": "figure", "img": figure(el.find("img"), clean(cap.get_text()).strip() if cap else "", mode)})
        elif el.name == "table":
            headers, rows = [], []
            for tr in el.find_all("tr"):
                if tr.find("th"):
                    headers = [clean(th.get_text()).strip() for th in tr.find_all("th")]
                    continue
                rows.append([{"tone": {"y": "ok", "n": "muted"}.get((td.get("class") or [""])[0], "normal"), "runs": runs(td)}
                             for td in tr.find_all("td")])
            out.append({"kind": "table", "headers": headers, "rows": rows})
        elif "box" in cls:
            title = el.find("span", class_="t", recursive=False)
            tone = next(t for t in ("tip", "warn", "note") if t in cls)
            out.append({"kind": "box", "tone": tone, "title": clean(title.get_text()).strip() if title else "", "blocks": blocks(el)})
        elif "flow" in cls:
            out.append({"kind": "flow", "items": [{"num": d.b.get_text(), "title": d.strong.get_text(), "desc": clean(d.span.get_text())}
                                                  for d in el.find_all("div", recursive=False)]})
        elif "wizard-strip" in cls:
            items = []
            for d in el.find_all("div", recursive=False):
                num = d.b.extract().get_text()
                items.append({"num": num, "label": clean(d.get_text(" ")).strip()})
            out.append({"kind": "wizard", "items": items})
        elif "chips" in cls:
            out.append({"kind": "chips", "items": [s.get_text() for s in el.find_all("span", recursive=False)]})
        elif "menu-map" in cls:
            items = []
            for d in el.find_all("div", recursive=False):
                title = d.b.extract().get_text()
                items.append({"title": title, "runs": runs(d)})
            out.append({"kind": "menumap", "items": items})
        elif "news" in cls:
            cards = [{"title": clean(d.find(["h4", "h3"]).get_text()).strip(), "items": [runs(li) for li in d.find_all("li")]}
                     for d in el.find_all("div", recursive=False)]
            out.append({"kind": "news", "cards": cards})
        elif "two" in cls or "side" in cls:
            cols = [blocks(c) if c.name == "div" and not c.get("class") else blocks(BeautifulSoup(f"<div>{c}</div>", "html.parser").div)
                    for c in el.find_all(True, recursive=False)]
            out.append({"kind": "grid", "variant": "side" if "side" in cls else "two", "cols": cols})
        elif "end" in cls:
            out.append({"kind": "end", "title": el.h3.get_text(), "paragraphs": [runs(p) for p in el.find_all("p")]})
        else:
            raise SystemExit(f"unknown element: {str(el)[:120]}")
    return out


html = SRC.read_text(encoding="utf-8")
soup = BeautifulSoup(html, "html.parser")
chapters = []
for section in soup.select("section.chapter"):
    head = section.find(class_="chapter-head")
    no = head.find(class_="num").get_text().strip()
    chapters.append({"id": IDS[no], "no": no, "title": clean(head.h2.get_text()).strip(),
                     "summary": clean(head.p.get_text()).strip() if head.p else "",
                     "blocks": blocks(section, "faq" in (section.get("class") or []))})
overview = figure(soup.select_one(".shot img"), "", "full")

target = ROOT / "app" / "manual" / "manualData.ts"
old = target.read_text(encoding="utf-8")
types = old[old.index("export type InlineRun"):old.index("export const MANUAL_OVERVIEW_IMAGE")]
version = re.search(r"v\d+\.\d+\.\d+", soup.select_one(".cover .foot").get_text()).group()


def ts(value) -> str:
    return json.dumps(value, ensure_ascii=False, indent=2)


target.write_text(f"// Built by scripts/build-manual-data.py from {SRC.name} ({version}). Do not edit by hand.\n{types}"
                  f"export const MANUAL_OVERVIEW_IMAGE: ManualFigure = {ts(overview)};\n\n"
                  f"export const MANUAL_CHAPTERS: ManualChapter[] = {ts(chapters)};\n", encoding="utf-8", newline="\n")
folder = ROOT / "public" / "manual"
for name in sorted(used):
    shutil.copyfile(IMAGES / name, folder / name)
stale = sorted(p.name for p in folder.glob("*.jpg") if p.name not in used)
for name in stale:
    (folder / name).unlink()
print(f"{version}: {len(chapters)} chapters, {len(used)} pictures, removed {len(stale)} old pictures: {' '.join(stale)}")
