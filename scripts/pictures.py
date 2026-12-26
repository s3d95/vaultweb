"""Makes the web pictures: pictures/<name>.(webp|png|jpg) -> public/work/<name>-<width>.webp + src/data/pictures.json
Run from the project folder:  py -3 scripts/pictures.py   (needs Pillow)"""
import json
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "public" / "work"
WIDTHS = (640, 1080, 1800)

def make(src):
    im = Image.open(src)
    im = im.convert("RGBA" if im.mode in ("RGBA", "LA", "P") else "RGB")
    widths = sorted({min(w, im.width) for w in WIDTHS})
    for w in widths:
        out = OUT / f"{src.stem}-{w}.webp"
        same = src.suffix == ".webp" and w == im.width
        if same:
            out.write_bytes(src.read_bytes())
        else:
            im.resize((w, round(im.height * w / im.width)), Image.LANCZOS).save(out, quality=84, method=5)
    return src.stem, {"w": im.width, "h": im.height, "sizes": widths}

OUT.mkdir(parents=True, exist_ok=True)
for old in OUT.glob("*.webp"):
    old.unlink()
files = sorted(p for p in (ROOT / "pictures").iterdir() if p.suffix in (".webp", ".png", ".jpg"))
with ThreadPoolExecutor(6) as pool:
    data = dict(pool.map(make, files))
(ROOT / "src" / "data" / "pictures.json").write_text(json.dumps(data, indent=1) + "\n", encoding="utf-8")
print(len(data), "pictures")
