# Software created by Giorgos Kontos via Python
# Fetches astronomy headlines from timeanddate.com and saves news.json (titles, dates, links only).
# Run by GitHub Actions once a day, or manually: python fetch_news.py
import json, re, sys, time, datetime, urllib.request
from html.parser import HTMLParser

URL = "https://www.timeanddate.com/news/astronomy/"
BASE = "https://www.timeanddate.com"
HEADERS = {
    "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124 Safari/537.36",
    "Accept": "text/html,application/xhtml+xml",
    "Accept-Language": "en-US,en;q=0.9",
}

class P(HTMLParser):
    """Collects every link to /news/astronomy/<slug> with its text pieces."""
    def __init__(self):
        super().__init__(); self.items = {}; self.href = None; self.parts = []
    def handle_starttag(self, tag, attrs):
        h = dict(attrs).get("href") or ""
        m = re.match(r"^(?:https://www\.timeanddate\.com)?(/news/astronomy/[\w\-]+)/?(?:[?#].*)?$", h)
        if tag == "a" and m:
            self.href = BASE + m.group(1); self.parts = []
    def handle_data(self, d):
        if self.href and d.strip(): self.parts.append(" ".join(d.split()))
    def handle_endtag(self, tag):
        if tag == "a" and self.href:
            text = " ".join(self.parts)
            date = re.search(r"Published:\s*([A-Z][a-z]{2} \d{1,2}, \d{4})", text)
            title = next((x for x in self.parts if len(x) > 12 and not x.startswith("Published")), "")
            if title and self.href not in self.items:
                self.items[self.href] = {"title": title, "url": self.href, "date": date.group(1) if date else ""}
            self.href = None

html = urllib.request.urlopen(urllib.request.Request(URL, headers=HEADERS), timeout=30).read().decode("utf-8", "ignore")
p = P(); p.feed(html)
def when(it):
    """The publish date as a date, or None for links without one (like the news archive)."""
    try: return datetime.datetime.strptime(it["date"], "%b %d, %Y")
    except ValueError: return None
# The page does not list stories strictly by date, so sort them: newest first, links without a date at the end.
found = list(p.items.values())
dated = sorted((i for i in found if when(i)), key=when, reverse=True)
undated = [i for i in found if not when(i)][:1]          # keeps the "All Astronomy News" archive link as the last card
items = dated[:12 - len(undated)] + undated
print(len(items), "headlines found")
if not items:
    print("No headlines parsed. Page size:", len(html)); sys.exit(1)   # makes the Action fail visibly
def og_image(url):
    """Reads the article page and returns its thumbnail (og:image), or empty text."""
    try:
        h = urllib.request.urlopen(urllib.request.Request(url, headers=HEADERS), timeout=20).read(300000).decode("utf-8", "ignore")
        m = re.search(r'<meta[^>]+property=["\']og:image["\'][^>]+content=["\']([^"\']+)', h) or re.search(r'<meta[^>]+content=["\']([^"\']+)["\'][^>]+property=["\']og:image', h)
        return m.group(1) if m else ""
    except Exception:
        return ""
for it in items:
    it["image"] = og_image(it["url"]); time.sleep(1)
print(sum(1 for i in items if i["image"]), "thumbnails found")
out = {"updated": datetime.date.today().isoformat(), "items": items}
open("news.json", "w", encoding="utf-8").write(json.dumps(out, ensure_ascii=False, indent=1))
