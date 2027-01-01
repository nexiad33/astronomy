# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Greek and international visitors with an interest in astronomy. They come for two jobs:

1. Plan an observation: check tonight's darkness, weather, seeing and Moon, then the calendar and the sky.
2. See the astrophotography gallery.

## Product Purpose

Nexiad Astro is the personal astronomy website of Giorgos, an amateur astronomer in Rhodes, Greece. It is a personal showcase and an observation companion that also invites donations.

Success means visitors can plan a night under the sky, enjoy the photos and, if they wish, support the site on Ko-fi.

## Positioning

One amateur's own photos and real observing practice in Rhodes, next to free tools for planning your own night, in English and Greek.

## Operating Context

- Visitors can change the location; Rhodes is the default and Monolithos, Rhodes and Rhodes Observatory are the other ready choices.
- The owner's favourite observing spot is Monolithos, Rhodes (Bortle 3).
- The owner adds photos to the `gallery/` folders and replaces `skymap.pdf` under the same name.

## Capabilities and Constraints

- Sections: Tonight, Calendar (events and weather), Research (astronomy websites), Stellarium, Sky Map (PDF), Glossary (its own page in `glossary/`: astronomy terms with moving pictures, in Greek, English and Swedish), Space News, Gallery (with a map of where each object is in the sky), Donations, About me.
- Static site on GitHub Pages with no backend. GitHub Actions scripts refresh news and seeing data and build the gallery.
- Every visible text exists in both English and Greek, with a switch in the navigation.
- Visitor statistics use GoatCounter only. Do not add other trackers.
- The sky map PDF must not trigger a download unless the visitor presses the download button.
- External services in use: Stellarium, Open-Meteo (ECMWF model), Windy cloud map, BigDataCloud, timeanddate.com news, pdf.js from cdnjs.

## Brand Commitments

- Name: Nexiad Astro. Logo: `logo.png`.
- Existing copy speaks in the first person, warmly, and closes with "Clear skies!" ("Καλούς ουρανούς!").
- Everything is free and will stay free. A donation is never presented as necessary.
- The gallery photos belong to Giorgos and stay credited. Never mix in stock or generated astrophotos.

## Evidence on Hand

- Real photos in `gallery/`: Comets, Deep Sky, Planets, Stars.
- Owner's story in the About text in `index.html`, in both languages.
- Donations page: https://ko-fi.com/nexiad
- `background.jpg` (and the `sky-*` and `land-*` layers made from it) is not the owner's photo. It is by CTIO/NOIRLab/NSF/AURA/T. Slovinský under CC BY 4.0, so its footer credit must stay while it is used.
- Constellation lines and art come from Stellarium and their credit must stay.
- There are no social channels at the moment. Do not add social links, follower counts, testimonials or press quotes.

## Product Principles

1. The photos and the live sky information come first.
2. Planning a night must work for any location, not only Rhodes.
3. Greek and English are equal; neither is a partial translation.
4. Ask for support gently and never put anything behind it.
5. Show only real photos, real data and proper credits.

## Accessibility & Inclusion

No formal standard has been chosen yet. The site already respects reduced motion settings; keep that.
