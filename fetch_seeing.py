# Software created by Giorgos Kontos via Python
# Reads the free seeing forecast for the ready places of the website from meteoblue.com and saves seeing.json (Index 1 and 2 per hour).
# Data by meteoblue.com: non-commercial use only, and the website must credit it with a direct link.
# Run by GitHub Actions once a day, or manually: python fetch_seeing.py
import json, re, sys, datetime, urllib.request

BASE = "https://www.meteoblue.com/en/weather/outdoorsports/seeing/"
PLACES = {"Rhodes, Greece": "rhodes_greece_400666", "Monolithos, Rhodes": "36.129N27.730E",
          "Rhodes Observatory": "36.327N28.212E"}   # the names must match SPOTS in index.html
# Index 1 and Index 2 are the first two coloured cells of the row that hold a number from 1 to 5
pair = re.compile(r'<td class="coloured"[^>]*>\s*([1-5])\s*</td>\s*<td class="coloured"[^>]*>\s*([1-5])\s*</td>')

def read(url):
    """Returns the hours of one place: "2026-12-07 18" (Greek local time) -> [index1, index2]."""
    req = urllib.request.Request(url, headers={"User-Agent": "astronomy-hobby-site/1.0", "Accept-Language": "en"})
    html = urllib.request.urlopen(req, timeout=30).read().decode("utf-8", "ignore")
    dates = re.findall(r"(\d{4}-\d\d-\d\d)\s*<pre>sunrise", html)   # one date per forecast day, in order
    # every hour of the table starts with: <tr class="hour-row ..." data-day="0" data-hour="18">
    parts = re.split(r'<tr class="hour-row[^"]*"\s+data-day="(\d+)"\s+data-hour="(\d+)"', html)
    hours = {}
    for day, hour, row in zip(parts[1::3], parts[2::3], parts[3::3]):
        m = pair.search(row)
        if m and int(day) < len(dates):
            hours[f"{dates[int(day)]} {int(hour):02d}"] = [int(m.group(1)), int(m.group(2))]
    print(len(hours), "hours of seeing found:", url)
    if len(hours) < 24:
        print("Could not read the seeing table. Page size:", len(html)); sys.exit(1)   # makes the Action fail visibly
    return hours

def keep(old, new, today):
    """Adds the saved hours since yesterday: meteoblue drops past hours, but the website shows last night until sunrise."""
    since = (today - datetime.timedelta(days=1)).isoformat()
    return {**{h: v for h, v in old.items() if h >= since}, **new}

# self-check: old hours go, last night stays, new values win
assert keep({"2026-12-28 23": [1, 1], "2026-12-29 20": [2, 2], "2026-12-30 05": [3, 3]}, {"2026-12-30 05": [4, 4]},
            datetime.date(2026, 12, 30)) == {"2026-12-29 20": [2, 2], "2026-12-30 05": [4, 4]}

try:
    saved = json.load(open("seeing.json", encoding="utf-8"))["places"]
except (OSError, ValueError, KeyError):
    saved = {}   # no usable file yet: start with the new hours only
places = {name: keep(saved.get(name, {}), read(BASE + path), datetime.date.today()) for name, path in PLACES.items()}
out = {"updated": datetime.date.today().isoformat(), "places": places}
open("seeing.json", "w", encoding="utf-8").write(json.dumps(out, separators=(",", ":")))
