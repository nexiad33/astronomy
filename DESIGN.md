---
name: Nexiad Astro
description: Frosted glass over a real night sky, calm and full of awe.
colors:
  logo-gold: "#e2bb6a"
  on-gold: "#1c1403"
  pleiades-blue: "#93b8ff"
  night: "#050814"
  panel-night: "#0d1427"
  inset-night: "#080e1e"
  line-night: "#212d4b"
  selected-night: "#1b2036"
  starlight: "#e9eefb"
  muted-starlight: "#9ba8c6"
  glass-night: "rgba(13,21,44,.56)"
  glass-edge: "rgba(160,190,255,.15)"
  day-gold: "#80590c"
  on-day-gold: "#ffffff"
  day-blue: "#2952a8"
  day-sky: "#eef2fa"
  day-panel: "#ffffff"
  day-line: "#d3dbec"
  day-selected: "#fbf1da"
  day-ink: "#121a30"
  day-muted: "#4c5978"
  signal-good: "#5fd38d"
  signal-fair: "#ffb36b"
  signal-poor: "#ff5470"
  day-good: "#177a47"
  day-fair: "#a85800"
  day-poor: "#c8203f"
  night-vision-red: "#ec0000"
typography:
  display:
    fontFamily: "Literata, Georgia, serif"
    fontSize: "clamp(2.8rem, 8.5vw, 6.6rem)"
    fontWeight: 400
    lineHeight: 1
    letterSpacing: "0.02em"
  headline:
    fontFamily: "Literata, Georgia, serif"
    fontSize: "clamp(2rem, 4.2vw, 3rem)"
    fontWeight: 500
    lineHeight: 1.15
    letterSpacing: "-0.015em"
  title:
    fontFamily: "Literata, Georgia, serif"
    fontSize: "1.5rem"
    fontWeight: 500
    lineHeight: 1.15
  reading:
    fontFamily: "Literata, Georgia, serif"
    fontSize: "clamp(1.1rem, 1.7vw, 1.35rem)"
    fontWeight: 400
    lineHeight: 1.8
  body:
    fontFamily: "Commissioner, system-ui, Segoe UI, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Commissioner, system-ui, Segoe UI, sans-serif"
    fontSize: "0.85rem"
    fontWeight: 400
    lineHeight: 1.6
  page-title:
    fontFamily: "Literata, Georgia, serif"
    fontSize: "2rem"
    fontWeight: 500
    lineHeight: 1.15
  subtitle:
    fontFamily: "Literata, Georgia, serif"
    fontSize: "1.1rem"
    fontWeight: 500
    lineHeight: 1.15
  control:
    fontFamily: "Commissioner, system-ui, Segoe UI, sans-serif"
    fontSize: "0.95rem"
    fontWeight: 600
    lineHeight: 1.6
  fine:
    fontFamily: "Commissioner, system-ui, Segoe UI, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 400
    lineHeight: 1.35
  readout:
    fontFamily: "Literata, Georgia, serif"
    fontSize: "1.35rem"
    fontWeight: 500
    lineHeight: 1.6
    fontFeature: "tnum"
rounded:
  tile: "10px"
  cell: "14px"
  card: "18px"
  stage: "20px"
  panel: "24px"
  pill: "99px"
spacing:
  grid-tight: "6px"
  grid: "10px"
  row: "16px"
  gutter: "clamp(16px, 4vw, 40px)"
  panel-pad: "clamp(18px, 3vw, 36px)"
  section: "48px"
components:
  button-primary:
    backgroundColor: "{colors.logo-gold}"
    textColor: "{colors.on-gold}"
    rounded: "{rounded.pill}"
    padding: "8px 20px"
    height: "42px"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.starlight}"
    rounded: "{rounded.pill}"
    padding: "8px 20px"
    height: "42px"
  nav-link:
    textColor: "{colors.muted-starlight}"
    rounded: "{rounded.pill}"
    padding: "7px 13px"
  nav-link-active:
    backgroundColor: "{colors.selected-night}"
    textColor: "{colors.starlight}"
    rounded: "{rounded.pill}"
    padding: "7px 13px"
  glass-panel:
    backgroundColor: "{colors.glass-night}"
    textColor: "{colors.starlight}"
    rounded: "{rounded.panel}"
    padding: "{spacing.panel-pad}"
  day-cell:
    backgroundColor: "{colors.glass-night}"
    textColor: "{colors.starlight}"
    rounded: "{rounded.cell}"
    padding: "10px"
  input-search:
    backgroundColor: "{colors.inset-night}"
    textColor: "{colors.starlight}"
    rounded: "{rounded.pill}"
    padding: "8px 18px"
    height: "42px"
  chip:
    textColor: "{colors.starlight}"
    rounded: "{rounded.pill}"
    padding: "1px 8px"
---

# Design System: Nexiad Astro

## Overview

**Creative North Star: "The Observatory Window"**

The visitor stands behind glass and looks at a real night sky. A photograph of the Milky Way stays fixed behind the whole page while the content moves over it on frosted panels. Each panel lets a little of the sky through, so even the calendar and the weather feel like part of the same night.

The mood is calm and full of awe. The sky does the impressing and the interface stays out of its way. Serif titles give the page the voice of a person who has spent long nights outside. A single gold accent, taken from the logo, marks what matters now.

It must never look like neon sci-fi and never like an old hobby page with busy backgrounds, mixed fonts and link banners.

**Key Characteristics:**
- One real sky photograph behind everything. Its sky turns slowly and its observatories stand still.
- Frosted glass panels with a thin light edge on top.
- Gold for action and for now, blue for links and for darkness.
- Literata for titles and stories, Commissioner for everything you operate.
- Dark by default, with a light theme and a red night vision mode.

## Colors

A deep blue night with two lights in it: the gold of the logo and the blue of the Pleiades.

### Primary
- **Logo Gold** (#e2bb6a, `--accent`): main buttons, today's calendar cell, hover borders, the current time line, the countdown and the selected photo. Text on it is near black (#1c1403). In the light theme it becomes Day Gold (#80590c) with white text.

### Secondary
- **Pleiades Blue** (#93b8ff, `--blue`): links, the focus ring, constellation lines and the countdown once the sky is fully dark. In the light theme it becomes Day Blue (#2952a8).

### Neutral
- **Night** (#050814, `--bg`): the page and footer. Over the photo it appears as a veil at 66% (`--veil`) behind each section.
- **Glass Night** (rgba(13,21,44,.56), `--glass`): the body of every panel.
- **Panel Night** (#0d1427, `--panel`): solid surfaces, such as the mobile menu and the city list.
- **Inset Night** (#080e1e, `--inset`): wells inside a panel, such as the search field and the data tiles.
- **Line Night** (#212d4b, `--line`): borders and dividers.
- **Selected Night** (#1b2036, `--sel`): the active menu link and the selected day.
- **Starlight** (#e9eefb, `--text`): text. 17.2 to 1 on Night.
- **Muted Starlight** (#9ba8c6, `--muted`): secondary text and labels. 8.4 to 1 on Night.

### Signals
- **Good** (#5fd38d), **Fair** (#ffb36b) and **Poor** (#ff5470): cloud and seeing only, shown as a small dot or bar next to words (`--good`, `--fair`, `--poor`). In the light theme they become #177a47, #a85800 and #c8203f.
- **Event dots:** meteor showers (#ff8a3d), eclipses (#ff5470), seasons (#4fd1c5), planets and other events (#b794f6) and the main Moon phases (#e6b450), as `--ev-meteor`, `--ev-eclipse`, `--ev-season`, `--ev-planet` and `--ev-moon`. In the light theme they become #bf4a05, #c8203f, #0c766e, #7447c9 and #806000.
- **Twilight band:** the real Sun height drawn from dusk (rgb(214,140,92)) through blue twilight (rgb(88,104,168) and rgb(38,54,106)) to full darkness (rgb(6,10,26)).

### Named Rules
**The Two Lights Rule.** Gold means act or now. Blue means link, focus or darkness. No third interface accent is added. Signal colours carry data and never decorate.

**The Red Light Rule.** Night vision mode covers the whole page with one red multiply layer (#ec0000), so an observer keeps dark adaptation. It always uses the dark theme, whatever the visitor chose. Every new feature must stay readable in it and nothing may sit above that layer.

## Typography

**Display Font:** Literata (with Georgia, serif)
**Body Font:** Commissioner (with system-ui, Segoe UI, sans-serif)

Literata brings the warmth of a printed book and Commissioner keeps numbers and controls clear. Both cover Greek and Latin, which the site needs everywhere.

### Hierarchy
- **Display** (400, clamp(2.8rem, 8.5vw, 6.6rem), 1): the site name on the home screen only, in capitals with slight tracking (0.02em).
- **Headline** (500, clamp(2rem, 4.2vw, 3rem), 1.15): one per section. Stellarium, Sky Map and the lead news story use a fixed 2rem (`--t-h2`).
- **Title** (500, 1.5rem, `--t-h3`): blocks inside a section, such as Tonight, the month and the photo name.
- **Subtitle** (500, 1.1rem, `--t-l`): news cards, weather days, the website list and the popup.
- **Reading** (400, clamp(1.1rem, 1.7vw, 1.35rem), 1.8): the About and Donations texts, up to 56ch wide, about 70 letters a line. On computers the About text adapts to the screen height but never goes below 1rem.
- **Body** (400, 1rem, 1.6): everything else. Section introductions stay within 50ch, about 70 letters a line.
- **Control** (0.95rem, `--t-m`): buttons (600) and menu links (400).
- **Label** (400, 0.85rem, `--t-s`): captions, units and weather rows, in Muted Starlight.
- **Fine** (0.75rem, `--t-xs`): chips and fine print. Nothing on the page is smaller, apart from labels drawn inside the sky map.
- **Readout** (Literata 500, 1.35rem, `--t-num`, tabular figures): times and day numbers. The countdown uses 1.5rem.

### Named Rules
**The One Size, One Job Rule.** Text sizes come from the `--t` variables at the top of the styles. Only symbols on round buttons and the fluid headings have their own size.

**The Steady Numbers Rule.** A number that updates while you watch it, or that lines up with others, is set in Literata with tabular figures. Commissioner, as Google serves it, has no fixed width digits, so it would shift.

**The Two Alphabets Rule.** A font is allowed only if it covers Greek and Latin equally well. Check every layout with the longer Greek labels.

## Layout

One long page with a fixed menu (68px). Content sits in a 1240px column with a fluid side gutter (clamp(16px, 4vw, 40px)). Every section has the same space above and below (48px), so the rhythm stays even. The home and About sections fill the screen. The Stellarium and Sky Map frames fill what remains under the menu.

Grids are dense inside and generous outside. Calendar days sit 6px apart, weather cards 10px apart in columns of at least 250px, news cards 18px by 28px with the newest story at double width. The gallery offers a stage with a 360px information panel, a mosaic with rows of equal height and a sky map.

Breakpoints are written in em, so larger text gets the roomier layout sooner. At normal text size the main ones are 1200px (the menu folds into a button), 1000px (compact calendar, two news columns), 900px (the gallery stacks) and 620px (phones). About stacks at 760px.

## Elevation & Depth

Depth comes from glass and not from heavy shadows. Panels blur the sky behind them (14px, with 1.35 saturation), catch light on the top edge and cast one soft shadow far below.

### Shadow Vocabulary
- **Glass panel** (`inset 0 1px 0 rgba(255,255,255,.07), 0 18px 40px -22px rgba(0,0,0,.8)`): every frosted surface.
- **Dialog** (`0 18px 60px rgba(0,0,0,.55)`): defined for the day popup, currently replaced by the glass panel shadow.
- **Photo lift** (`drop-shadow(0 18px 40px rgba(0,0,0,.65))`): the photo on the gallery stage.
- **Now light** (`0 0 10px` in gold): the line that marks the current time in the Tonight card.
- **Countdown light** (`0 0 22px` at 45%): gold while waiting, blue in darkness. Removed in the light theme.

### Named Rules
**The Few Lights Rule.** Glow belongs only to live time and the selected photo. A dark site has very few lights and so does this page.

## Shapes

Soft and round, like an eyepiece. Controls are full pills (99px) or circles. Surfaces get rounder as they get larger: data tiles (10px), calendar cells and photos (14px), cards and frames (18px), the gallery stage (20px), panels (24px). Borders are always one thin line (1px). The Moon, the logo and the round buttons repeat the circle.

## Components

### Buttons
Quiet pills that wait to be used.
- **Primary:** Logo Gold with near black text, weight 600, at least 42px high, padding 8px 20px. Hover brightens it by 10%.
- **Ghost:** transparent with a Line Night border. Hover turns the border gold. On the home screen it gets a dark fill so it stays readable over the photo.
- **Round controls:** 34px to 48px circles for gallery arrows, the photo viewer and popups. Hover turns the border gold.
- **Focus:** a 2px Pleiades Blue ring, 3px away from the element. The ring is the same almost everywhere. The before and after handle uses gold so it shows on photos.

### Chips
Small pills with a coloured dot (7px) before bold text (0.72rem). The words always carry the meaning and the dot repeats it. Below 760px only the dot remains on the day and a list under the calendar gives each event its date and full name.

### Glass Panels
The signature surface of the site. A faint highlight from the top left corner over Glass Night, a blurred sky behind, a blue white edge (rgba(160,190,255,.15)) and generous inner space (clamp(18px, 3vw, 36px)). Popups and dropdowns use a gold edge to come forward.

### Inputs
The location search is a pill in Inset Night with a Line Night border, at least 42px high. Its suggestions open in a solid Panel Night list with a gold edge, because glass inside glass does not blur and the calendar would show through the names.

### Navigation
A fixed glass bar (blur 14px) with the round logo, the section links and the tools for language, night vision and theme. Links are Muted Starlight and turn to Starlight on hover. The current section sits in a pill. Below 1200px the links open in a solid panel under the bar.

### Tonight Card
The heart of the home screen. It shows the real night as a colour band from sunset to sunrise, a strip for the hours the Moon is up, a gold line for the current time, a live countdown to darkness and the four key times.

### Calendar Day
A glass cell with a serif date, a rendered Moon with its phase, rise and set times and event chips. Today has a gold border. The selected day is filled with Selected Night.

### Gallery
The photo is always the brightest thing in view. The stage fills its background with a blurred copy of the same photo. Mosaic tiles zoom slightly (1.06) and reveal their caption on hover. On touch screens captions always show.

### Motion
Slow and settling, as eyes adapt to the dark. Motion shows where something came from or went. Arrivals use cubic-bezier(.2,.65,.2,1) and never bounce.

- **The one authored moment:** night falls once over the Tonight card. The twilight band and the Moon line are drawn from sunset to sunrise (1.1s) and each time appears as the night reaches it. It is complete about 1.5s after the card arrives and it does not restart when the weather comes in.
- **The turning sky:** the Milky Way turns 14 degrees behind the observatories in 80s and then back, like a time lapse. It is slow enough to ignore while reading. Nothing else in the background may move faster except a shooting star.
- **Continuity:** a photo flies from its mosaic tile to the exhibit stage (0.42s). Months, days and photos come from the side of their direction (0.22s to 0.32s). The day popup grows out of its day and travels with it.
- **State:** the light, dark and night vision screens change with a short cross fade (0.22s). Popups open in 0.24s and close in 0.14s.
- **Feedback:** buttons change colour in 0.15s and press in slightly (0.96).
- **Sections:** blocks rise 12px once (0.5s, at most 60ms apart), so nobody waits for content.
- **Reduced motion:** nothing travels or grows. Only short fades of opacity and colour stay.

## Do's and Don'ts

### Do:
- **Do** keep the sky photograph visible behind the content. Panels are glass and not solid blocks.
- **Do** use the CSS variables at the top of `index.html`, so a change reaches both themes.
- **Do** use gold only for action, selection and now.
- **Do** write a word next to every signal colour.
- **Do** check each change in the dark theme, the light theme, night vision mode and Greek.
- **Do** keep controls for touch at 42px high or more where space allows.
- **Do** give every new animation a still version for reduced motion.

### Don't:
- **Don't** add neon purple or cyan glows, gradient text or futuristic game styling.
- **Don't** bring in a third font, link banners or a second background image.
- **Don't** put a glow on ordinary cards, buttons or titles.
- **Don't** place text directly on the photograph outside the home screen. Use the veil or a glass panel.
- **Don't** place tinted filters over the visitor's view of the gallery photos, except in night vision mode.
- **Don't** write new hex values into scripts when a variable already exists.
