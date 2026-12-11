# Software created by Giorgos Kontos via Python
# Usage: put folders of images inside gallery/ then run: python build_gallery.py
# Each folder becomes one album. Writes gallery.json next to index.html.
# Before and after: a "raw" folder inside an album holds the unprocessed frames. A raw file with the same
# name as a photo (any extension) is linked to it, e.g. gallery/Deep Sky/raw/M8-final.jpg for gallery/Deep Sky/M8-final.png
# Fast loading: for every photo it also saves two lighter copies in gallery-cache/ (needs Pillow: pip install pillow)
#   thumb: 720 px on the long side, for the mosaic and the thumbnails
#   large: 2048 px on the long side, for the big photo in the Exhibit view
# The originals are only downloaded when a visitor zooms in full screen. Each copy's name ends with a short fingerprint
# of the photo, so a photo you replace with the same name gets new copies (and browsers never show the old one).
import hashlib, json, pathlib, re
try:
    from PIL import Image, ImageOps
    Image.MAX_IMAGE_PIXELS = None
except ImportError:
    Image = None
    print("Pillow is not installed, so no light copies are made (pip install pillow). The site still works with the originals.")

root = pathlib.Path(__file__).parent
cache = root / "gallery-cache"
EXT = {".jpg", ".jpeg", ".png", ".webp", ".gif"}
SIZES = {"thumb": (720, 78), "large": (2048, 86)}   # long side in pixels, JPEG quality
# numbers compare as numbers, so M8 < M16 < M101 (plain text order would put M101 first)
natural = lambda f: [int(t) if t.isdigit() else t.lower() for t in re.split(r"(\d+)", f.name)]
pics = lambda folder: sorted((f for f in folder.iterdir() if f.is_file() and f.suffix.lower() in EXT), key=natural)
rel = lambda f: f.relative_to(root).as_posix()
made, kept = 0, set()

def copies(f):
    """Makes the thumb and large copies of one photo, returns their paths and the photo's width and height."""
    global made
    if Image is None:
        return {}
    out = {}
    try:
        with Image.open(f) as im:
            im = ImageOps.exif_transpose(im)
            out["w"], out["h"] = im.size
            tag = hashlib.sha1(f.read_bytes()).hexdigest()[:8]
            for kind, (side, quality) in SIZES.items():
                dest = cache / kind / f.relative_to(root / "gallery").parent / f"{f.stem}.{tag}.jpg"
                kept.add(dest)
                out[kind] = rel(dest)
                if dest.exists():
                    continue
                dest.parent.mkdir(parents=True, exist_ok=True)
                small = im.convert("RGB")
                if max(small.size) > side:
                    small.thumbnail((side, side), Image.LANCZOS)
                small.save(dest, "JPEG", quality=quality, progressive=True, optimize=True)
                made += 1
    except Exception as e:
        print("Could not make light copies of", rel(f), "->", e)
    return out

data = {}
for folder in sorted((root / "gallery").iterdir()):
    if folder.is_dir():
        raw = {f.stem.lower(): f for f in pics(folder / "raw")} if (folder / "raw").is_dir() else {}
        files = []
        for f in pics(folder):
            entry = {"src": rel(f), **copies(f)}
            if f.stem.lower() in raw:
                entry["raw"] = rel(raw[f.stem.lower()])
            files.append(entry)
        if files:
            data[folder.name] = files

# copies of photos that were deleted or renamed are removed too
if Image is not None and cache.exists():
    for old in cache.rglob("*.jpg"):
        if old not in kept:
            old.unlink()

(root / "gallery.json").write_text(json.dumps(data, ensure_ascii=False, indent=1), encoding="utf-8")
print("Albums:", {k: len(v) for k, v in data.items()}, "with raw frames:", sum("raw" in x for v in data.values() for x in v), "new light copies:", made)
