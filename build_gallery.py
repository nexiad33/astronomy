# Software created by Giorgos Kontos via Python
# Usage: put folders of images inside gallery/ then run: python build_gallery.py
# Each folder becomes one album. Writes gallery.json next to index.html.
# Before and after: a "raw" folder inside an album holds the unprocessed frames. A raw file with the same
# name as a photo (any extension) is linked to it, e.g. gallery/Deep Sky/raw/M8-final.jpg for gallery/Deep Sky/M8-final.png
import json, pathlib, re
root = pathlib.Path(__file__).parent
EXT = {".jpg", ".jpeg", ".png", ".webp", ".gif"}
# numbers compare as numbers, so M8 < M16 < M101 (plain text order would put M101 first)
natural = lambda f: [int(t) if t.isdigit() else t.lower() for t in re.split(r"(\d+)", f.name)]
pics = lambda folder: sorted((f for f in folder.iterdir() if f.is_file() and f.suffix.lower() in EXT), key=natural)
rel = lambda f: f.relative_to(root).as_posix()
data = {}
for folder in sorted((root / "gallery").iterdir()):
    if folder.is_dir():
        raw = {f.stem.lower(): f for f in pics(folder / "raw")} if (folder / "raw").is_dir() else {}
        files = [{"src": rel(f), "raw": rel(raw[f.stem.lower()])} if f.stem.lower() in raw else rel(f) for f in pics(folder)]
        if files:
            data[folder.name] = files
(root / "gallery.json").write_text(json.dumps(data, ensure_ascii=False, indent=1), encoding="utf-8")
print("Albums:", {k: len(v) for k, v in data.items()}, "with raw frames:", sum(isinstance(x, dict) for v in data.values() for x in v))
