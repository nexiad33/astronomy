# Software created by Giorgos Kontos via Python
# Fetches astronomy headlines from the official timeanddate.com RSS feed and saves news.json (titles, dates, links only).
# The feed may be used on websites: https://www.timeanddate.com/information/rss-feeds.html
# Run by GitHub Actions once a day, or manually: python fetch_news.py
import json, sys, datetime, urllib.request
import xml.etree.ElementTree as ET
from email.utils import parsedate_to_datetime

URL = "https://rss.timeanddate.com/news-astronomy.rss"
NEWS = "https://www.timeanddate.com/news/astronomy/"

req = urllib.request.Request(URL, headers={"User-Agent": "astronomy-hobby-site/1.0"})
xml = urllib.request.urlopen(req, timeout=30).read()

found = []
for it in ET.fromstring(xml).iter("item"):
    title, url = (it.findtext("title") or "").strip(), (it.findtext("link") or "").strip()
    if title and url.startswith(NEWS):
        found.append((parsedate_to_datetime(it.findtext("pubDate")), title, url))
found.sort(key=lambda f: f[0], reverse=True)   # newest first
items = [{"title": t, "url": u, "date": f"{d:%b} {d.day}, {d.year}"} for d, t, u in found[:10]]   # with the archive link that makes 11 cards, which fill the grid
print(len(items), "headlines found")
if not items:
    print("No headlines parsed. Feed size:", len(xml)); sys.exit(1)   # makes the Action fail visibly
items.append({"title": "All Astronomy News", "url": NEWS + "archive", "date": ""})   # last card
out = {"updated": datetime.date.today().isoformat(), "items": items}
open("news.json", "w", encoding="utf-8").write(json.dumps(out, ensure_ascii=False, indent=1))
