# Software created by Giorgos Kontos via Python
# Reads the free 3 day seeing forecast for Rhodes from meteoblue.com and saves seeing.json (Index 1 and 2 per hour).
# Data by meteoblue.com: non-commercial use only, and the website must show the credit and link.
# Run by GitHub Actions once a day, or manually: python fetch_seeing.py
import json, re, sys, datetime, urllib.request

URL = "https://www.meteoblue.com/en/weather/outdoorsports/seeing/rhodes_greece_400666"
req = urllib.request.Request(URL, headers={"User-Agent": "astronomy-hobby-site/1.0", "Accept-Language": "en"})
html = urllib.request.urlopen(req, timeout=30).read().decode("utf-8", "ignore")

dates = re.findall(r"(\d{4}-\d\d-\d\d)\s*<pre>sunrise", html)   # one date per forecast day, in order
# every hour of the table starts with: <tr class="hour-row ..." data-day="0" data-hour="18">
parts = re.split(r'<tr class="hour-row[^"]*"\s+data-day="(\d+)"\s+data-hour="(\d+)"', html)
# Index 1 and Index 2 are the first two coloured cells of the row that hold a number from 1 to 5
pair = re.compile(r'<td class="coloured"[^>]*>\s*([1-5])\s*</td>\s*<td class="coloured"[^>]*>\s*([1-5])\s*</td>')

hours = {}   # "2026-12-07 18" (Greek local time) -> [index1, index2]
for day, hour, row in zip(parts[1::3], parts[2::3], parts[3::3]):
    m = pair.search(row)
    if m and int(day) < len(dates):
        hours[f"{dates[int(day)]} {int(hour):02d}"] = [int(m.group(1)), int(m.group(2))]

print(len(hours), "hours of seeing found")
if len(hours) < 24:
    print("Could not read the seeing table. Page size:", len(html)); sys.exit(1)   # makes the Action fail visibly
out = {"updated": datetime.date.today().isoformat(), "source": URL, "hours": hours}
open("seeing.json", "w", encoding="utf-8").write(json.dumps(out, separators=(",", ":")))
