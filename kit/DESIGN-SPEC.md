# Design spec

Written version of `brand-manual.html` for developers and AI assistants. The code is in `css/brand-system.css` and `js/brand-system.js`; each effect sits between `@effect name` and `@end` comments.

## Tokens

The only file to edit is `tokens/brand-tokens.css`. Never write a color code or a font name anywhere else. Pure white, black and transparent are allowed inside mixes.

| Token | Use |
|---|---|
| `--brand-primary` | Main brand color. Buttons, links, active states. Needs 4.5:1 against white |
| `--brand-ink` | All titles. A deep version of the brand hue, never pure black |
| `--brand-accent` | Second color. Live dots, progress lines, success, one side of each gradient |
| `--brand-accent-2` | Third color. Used rarely: one card, one glow, one chart series |
| `--brand-neutral` | Body text. Dark gray tinted toward the primary. Needs 7:1 against the page |
| `--brand-page` | Page background. A soft near white, never flat white |
| `--brand-night` | Dark mode page and dark bands. The primary hue at 8 to 12% lightness |
| `--brand-warn` | Warning |
| `--brand-danger` | Negative only: errors, risk. Never decoration |
| `--brand-font-head` | Titles, buttons, labels, numbers. A geometric sans, weights 500 to 700 |
| `--brand-font-text` | Reading text. A soft humanist sans, weights 400 to 700 |
| `--brand-font-mono` | Small readouts, day counters, sources |
| `--brand-font-quote` | Real quotes only. A thin handwritten face, weight 300 |

Calculated tokens start with `--bk-`. Override one in the token file only when the calculated value does not fit the brand.

Color roles: `data-tone="1"` (primary), `"2"` (accent), `"3"` (accent 2) on a card, tile, chip, figure or icon.
Dark: `data-theme="dark"` on `<html>`, or class `bk-deep` on one band. `BK.theme()` switches and remembers the choice.

## Type and shape

| Element | Value |
|---|---|
| Hero title | head 700, clamp(36px, 4.9vw, 64px), line 1.17, tracking -0.025em |
| Section title | head 700, clamp(29px, 3.6vw, 48px), line 1.17, tracking -0.02em |
| Card title | head 600, 21 px, line 1.28 |
| Lead | text 400, clamp(18px, 1.5vw, 20.5px), 60 characters a line |
| Text | text 400, 17 px, line 1.62 |
| Small text | 15 px |
| Readout | mono, 13 px, tabular figures |
| Quote | quote 300, clamp(22px, 2.2vw, 30px), line 1.42 |
| Corners | 10, 14, 20, 26, 36 px, pill |
| Spaces | 4, 8, 12, 16, 22, 28, 40, 56, 72, 124 px |
| Section space | clamp(72px, 8.6vw, 124px), 56 px on phones |
| Content width | 1240 px, side margin 24 px, 20 px on phones |
| Curves | default .2,.75,.2,1; glide .3,.7,.2,1; settle .16,1,.3,1; wipe .76,0,.18,1; spring .3,1.35,.45,1 |

## Gradients are light, not paint

Large surfaces stay quiet. Color arrives as a glow, a tint or one living ribbon, and it fades out before it reaches an edge.

### Glow section (`@effect glow-section`)

Hero and every second section. Two soft lights sit at opposite corners and the top and bottom melt into the page, so no edge is visible.

- Light 1: glow at 34%, right, 50% by 60%
- Light 2: accent at 15%, lower left, 44% by 50%
- Edges: fade to the page over the last 22 to 36%

### Deep band (`@effect deep-band`)

One dark moment per page. It floats inside the page with rounded corners and is never a full-width stripe.

- Base: night
- Light 1: primary light at 46%, top right
- Light 2: accent at 26%, bottom left
- Radius: 36 px

### White to tint (`@effect tint-card`)

Cards that carry a color quietly. The first 45% stays white.

- Angle: 165 degrees
- White until: 45%
- Tint: 8 to 9% of the color role

### Color tile (`@effect color-tile`)

Summary blocks. A light in the corner moves toward the center under the pointer and the shadow takes the color of the tile.

- Fill: 140 degrees, 22% to 7% of the color
- Corner light: 34% of the color, moves in 900 ms
- Hover: 6 px lift, colored shadow at 48%

### Light blobs (`@effect light-blobs`)

The color behind glass. Three blurred circles that drift slowly, one for each brand color.

- Blur: 56 px
- Opacity: 60% light, 34% dark
- Drift: 24 by 18 px in 14, 18 and 22 s

### Living current (`@effect current`)

The signature gradient. The three colors run through a ribbon that sways like coral in slow water. Behind a team, a private page or a hero picture.

- Speed: one sway in about 12 s
- Frames: 30 a second, at 60% resolution
- Banding: removed with a fine noise
- Modes: full, or "glow" that fades to the page

## Glass needs color behind it

Menus, tabs, fields and floating panels are glass. Over flat white it looks like a gray box, so place light, color or a photo behind it.

### Glass panel (`@effect glass-panel`)

The base recipe for panels over light, color or a photo. Keep the five layers: fill, blur with saturation, bright edge, top highlight, tinted shadow.

- Fill: white at 58%, dark mode 7%
- Blur: 22 px, saturation 1.5
- Edge: 1 px white at 80%
- Top highlight: inset 1 px white at 90%
- Shadow: 0 24 60 px, primary at 16%

### Tabs with a sliding thumb (`@effect glass-tabs`)

Every tab and switch. A brighter piece of glass slides to the choice with a small spring. A thin line can show the time left when tabs turn by themselves, and a click stops the turning.

- Thumb: 550 ms, spring (.3, 1.35, .45, 1)
- Track: 16 px blur, 5 px padding
- Turning: every 5 s, pauses under the pointer

### Floating bar (`@effect glass-nav`)

Site navigation. The bar at the top of this page is the live version: a pill of light follows the pointer, the bar gets smaller and quieter after 24 px of scroll, and a thin line shows the reading progress.

- Width: 1320 px, then 1220 px
- Shrink: 350 to 450 ms
- Light pill: 350 ms
- Blur: 22 px, saturation 1.7

### Menu that opens like liquid (`@effect glass-menu`)

Dropdowns and large menus. Stronger blur than the bar, so text stays readable. Items arrive one after another.

- Blur: 40 px, saturation 1.6
- Open: 350 ms from 98.5% size
- Items: 450 ms each, 35 ms apart

### Glass field (`@effect glass-field`)

Private pages, search and short sign-ups. Focus adds a soft halo. A wrong entry only nudges the field.

- Height: 48 px
- Halo: 5 px, primary at 9%
- Nudge: 6 px, 500 ms

## Content arrives in reading order

An entrance plays once, when the block reaches the screen. The hero is the exception and plays on load.

### Word by word (`@effect words`)

Main headlines. Each word rises out of a light blur with a slight turn.

- From: 0.55 em below, 2 degrees, 7 px blur
- Time: 750 ms
- Between words: 46 ms

### Rise, slide and zoom (`@effect rise`)

Text, buttons and rows. Left column from the left, right column from the right.

- Rise: 26 px, 700 to 800 ms
- Slide: 34 px
- Zoom: from 94%
- Blur version: 34 px and 6 px blur in 1 s
- Between items: 80 ms

### Cards that settle (`@effect settle`)

Groups of cards and tiles. They travel further and land very softly.

- From: 64 px below, 94% size
- Time: 1150 ms, curve (.16, 1, .3, 1)
- Between cards: 120 ms

### Photo unveil (`@effect unveil`)

The hero picture. It opens from a smaller rounded frame.

- From: 96.5% size, cropped 12% and 7%
- Time: 1200 ms

### Light scan (`@effect scan`)

Section titles in presentations and story pages. A soft band of light crosses each line and the letters sharpen just behind it. One line at a time.

- Band: 120 px, primary 16% to glow 42%
- Speed: about 1 px per ms, 380 to 950 ms a line
- Letters: 8 px blur to sharp in 420 ms

### Guided reading order (`@effect guided`)

Long text. Items appear in the order they are read and a longer text holds the next one back a little more. Fast scrolling shortens the wait.

- Time: 640 ms + 5 ms a word, 1050 ms at most
- Hold: 160 ms + 13 ms a word, 950 ms at most
- Fast scroll: hold drops to 70, 40 or 18%

### Numbers that count (`data-bk-count`, `@effect count` in the script)

Key figures. The number runs up once and keeps its width, so nothing around it moves.

- Time: 1300 ms, fast start
- Digits: tabular

## Ambient motion stays slow

Loops run between 2 and 84 seconds. One strong loop per screen is enough.

### Gleam (`@effect gleam`)

One key phrase in a title. A band of light crosses a resting gradient. Two gleams on one screen never move together. In slides it runs once.

- Cycle: 11 s, constant speed
- Band: 36 em wide, light in the middle 20%
- Limit: one phrase per title, never on a button

### Ripple field (`@effect ripple-field`)

Closing block with text only. Rings start under the pointer and small marks light up as they pass. The marks are cut away behind the text.

- Ring: 3.4 s, two at a time
- Marks: every 62 px, 46 px on phones
- Follow: 5% of the distance per frame

### Moving row (`@effect marquee`)

Logos, pills and short lists. One row, constant speed, edges that fade. It stops under the pointer.

- Speed: 34 to 84 s a loop
- Edge fade: 9% on each side
- Rule: a list of pills never takes two rows

### Light on a line (`@effect traveler`)

Lists that show something flowing or running. A short light runs along the lower edge of each row.

- Light: 80 by 2.5 px
- Time: 4.6 s, 1.1 s between rows

### Live dot (`@effect live-dot`)

Marks what is active now. One group per view.

- Dot: 8 px
- Ring: 3 to 9 px in 2 s

### Breathing highlight (`@effect breathe`)

The one card that matters most on a page.

- Halo: 22 to 38 px, 12 to 28% accent
- Time: 4 s

## Every response is small and quick

Hover is a cue, not a bounce. Icons grow a little and never tilt.

### Pill button (`@effect button`)

One primary and one ghost at most, side by side. The arrow chip moves 3 px on hover and the button gives a little on press.

- Height: 42 px, 44 px on touch
- Fill: 120 degrees, primary to primary deep
- Hover: 2 px lift, 250 ms
- Press: 97% size

### Card (`@effect card`)

Plain card with a line icon and no tile behind it. Never a colored stripe on an edge.

- Radius: 20 px
- Hover: 3 px lift in 300 ms, icon 107%
- Padding: 24 px

### Curved photo change (`@effect wipe`)

Photo changes in heroes. The new photo arrives behind a curved edge while the old one slides back and dims. The outline icons below fill up while their photo shows.

- Edge: 1250 ms, curve (.76, 0, .18, 1)
- New photo: moves 22%, from 122% size
- Old photo: moves 14%, dims to 72%
- Each photo: 5.6 s

### Genie window (`@effect genie`)

Case studies and galleries. The current window pours into its small photo and the next one pours out. The row of photos grows under the pointer.

- Close: 390 ms
- Open: 430 ms
- Current and next: 76% and 21% of the width
- Row: grows up to 155%

### Carousel to drag (`@effect swipe`)

Every carousel follows the finger or the mouse, with soft resistance at both ends. Arrows and arrow keys also work.

- Move: 600 ms
- Resistance: 35% at the ends
- Threshold: 12% of the width, 45 px at least

### Typed choice (`@effect autocomplete`)

Every choice in a form is typed, filtered and completed. No system dropdowns. Arrow keys, Enter and Escape work.

- Open: 250 ms, from 98% size
- Direction: opens upward when there is no room
- Strict list: puts back the last valid choice

### Question rows (`@effect faq`)

Open rows with one thin line. The plus turns into an x.

- Turn: 135 degrees in 350 ms
- Answer: rises 8 px

## Scroll

- Lit sentence (`.bk-scrub`): words go from 17% to full opacity as the page moves.
- Process line (`.bk-steps`): the line fills with the scroll; a step turns on at 64% of the screen height.
- Pinned scene (`.bk-scene`, items with `data-at="start end"` from 0 to 1): items arrive 26 px lower and out of a 6 px blur. Three screens of scrolling at most, one scroll effect per scene.

## Rules

### Color

- Titles use the ink token, never pure black.
- Text uses three grays at most, each with 4.5:1 contrast or better.
- The danger color marks errors and risk only.
- A color role keeps its icon and its label. Color never explains something alone.
- No colored stripe on the edge of a card.

### Gradients and glass

- A gradient never stops at a hard edge. It fades into the page.
- No visible bands or steps. Check on a large screen.
- Glass sits over light, color or a photo, never over flat white.
- A parent with a filter, opacity or kept transform turns the blur off. End entrances with fill mode "backwards".

### Motion

- Movement starts when the block reaches the screen.
- One scroll effect per scene, three screens of scrolling at most.
- Tabs that turn by themselves stop when someone chooses.
- A story with text moves with the scroll, so the reader sets the speed.
- With reduced motion on, nothing moves and nothing stays hidden.

### Layout

- No two blocks on a page look alike.
- A section fits one laptop screen.
- Body text goes under its title, never beside it.
- The last line of a paragraph has four words or more.
- Dark bands and panels keep rounded corners and a margin to the screen edge.

### Photos and icons

- No text or logo on top of a photo.
- Text on the left and photo on the right in the hero.
- Line icons from one family, with no tile, glow or shadow behind them.
- Numbers mean a process. Benefits use icons.
- No check marks as bullets.

### Buttons and forms

- One primary and one ghost button at most in a block.
- The gleam never goes on a button.
- The main action keeps one label and one destination across the site.
- Choices in forms are typed, never a system dropdown.

## Before publishing

- The page reads well on a 360 px phone, a laptop and a large screen, in light and dark.
- With reduced motion on, nothing moves and nothing is hidden.
- Text contrast is 4.5:1 or better. The token panel in the manual checks the main pairs.
- A search for `#` color codes outside `brand-tokens.css` finds only white and black.
- Product names that must not split across lines are set right after the script loads, for example `BK.keep = ["Product Name"]`.

Icons in the manual and the starter page follow the Lucide line style (ISC license). Use one icon family across the brand.
