# Software created by Giorgos Kontos via Python
# Usage: put folders of images inside gallery/ then run: python build_gallery.py
# Each folder becomes one album. Writes gallery.json next to index.html.
import json, pathlib
root = pathlib.Path(__file__).parent
EXT = {".jpg", ".jpeg", ".png", ".webp", ".gif"}
data = {}
for folder in sorted((root / "gallery").iterdir()):
    if folder.is_dir():
        files = sorted(f.relative_to(root).as_posix() for f in folder.iterdir() if f.suffix.lower() in EXT)
        if files:
            data[folder.name] = files
(root / "gallery.json").write_text(json.dumps(data, ensure_ascii=False, indent=1), encoding="utf-8")
print("Albums:", {k: len(v) for k, v in data.items()})
