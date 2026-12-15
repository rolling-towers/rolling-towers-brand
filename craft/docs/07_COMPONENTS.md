# 07 · Components

Code: `code/system/css/components/*.css`, effects in `code/system/css/effects/`, brief variants in `code/briefs/single-scroll/page.css`. Everything reads tokens.

## 1. Buttons

Three kinds. At most two per block (one primary, one ghost), side by side, left aligned. Compact and subtle; impact comes from placement.

### 1.1 Pill button with arrow chip (canonical in briefs and website heroes, `.b-btn`)
- Pill (`border-radius: 999px`), head font 600, 14 px, min-height 42 px, padding `4px 4px 4px 18px`, gap 9 px.
- Primary `.b-btn--p`: white label on `linear-gradient(180deg, primary-light, primary 55%, primary-deep)`; `inset 0 1px 0` white at 35% (a glassy top edge); shadow `0 10px 24px -12px` primary at 80% (90% and 14 px deeper on hover).
- The **arrow chip** `.b-go`: a 32 px circle at the right end inside the pill, white at 16% with a 1 px white inner ring at 25%, holding a 15 px arrow (stroke 1.8). On hover the chip slides 3 px right. On press the whole button scales to .97.
- Ghost `.b-btn--g`: padding 4 by 16 px, title-color label, white at 40% fill with `blur(10px)` (glass), 1 px strong border, hover border primary at 45%, a trailing arrow icon that slides 3 px on hover.
- Small soft variant `.b-btn--sm.b-btn--p` (inside content, under cards): min-height 32 px, 13 px, label in link color on glint at 14% with a primary 18% inner ring, chip 26 px in primary at 12%; hover glint 22%, no lift.
- In the nav: min-height 38 px (32 when scrolled), 13.5 px, chip 30 px (26).
- Hero: padding-inline 26 px, gap 14 px between the two, margin 28 px above.
- Dark: primary gradient from primary-light to the dark-mode button color; ghost white at 6%.

### 1.2 System button (`.bk-btn`, flat; apps, forms, formal pages)
- Flat primary fill, white label, radius 10 px, padding 13 by 22 px, head 600 15 px, shadow primary at 25%; hover brand ink and lift 2 px. Lock fill and label color so a scoped link color can never hide the label.
- Ghost: white fill, primary label, `inset 0 0 0 1.5px` line; hover strong line.
- Small: padding 10 by 16 px, 14 px. Disabled: 50% opacity.
- Gradient pill `.bk-btn--pill` variant: for the hero and the booking action in navigation only.

### 1.3 Rules
- The gleam never goes on a button. No gold, no glow pulse on buttons.
- One direct action label everywhere and one destination (a booking link), opened in a new tab.
- Transitional actions ("See how it works", "Check compatibility") are quiet ghosts.
- Inside dark bands the booking button becomes a white pill (never dark on dark).
- Card buttons sit on the card's bottom line (`margin-top: auto`).

## 2. Cards

- **Base** `.bk-card`: card white, 1 px line, radius 12 px (`--bk-radius-md`), soft shadow, padding 22 px, grid with 8 px gap. `.bk-card--lg`: radius 16, padding 28. Hover variant `.bk-card--hover`: lift 2 px, lift shadow, strong border.
- Website card (LATAM style): radius 18 px, soft border, white to tint background.
- **Tint card** `.bk-card--tint`: `linear-gradient(165deg, card white 45%, <character or measure tint>)`, set with `data-bk-character` or `--bk-card-tint`. Carries a character quietly.
- **Ambient (brief canon)**: cards lose the box and become open blocks with a top hairline (doc 03).
- **Frosted**: glass cards over light fields (doc 05, 3.9).
- **Photo card** ("moments"): image 4:3 on top with rounded corners (16 px), zooms 1.03 on hover; text 16 px padding below; a small line icon in the card's character color before the title. Four across, two on tablets, one row-card (image 38% left) on phones. Two rows maximum.
- **Value card** ("what each side gains"): tint card per party, a title, then an icon list (thin line icons in the party's color). Three across or two rows.
- **Never**: accent bars, colored edges, a tilted or rotating icon, one card taller than its siblings for content reasons, a featured card that only differs by a stripe.

## 3. Icons

- One line family (Lucide or equivalent): 24 viewBox, `fill: none`, `stroke: currentColor`, round caps and joins, stroke 1.5 to 1.6 (1.3 at 30 px). Color only from CSS.
- Sizes: 22 px in cards, 19 px in lists, 16 to 18 px in buttons, pills and chips, 14 px inline.
- **Icon tile** `.bk-icon-tile` (system): 44 px, radius 12, character tint background, character color icon. No glow, halo, ring or pulse.
- **Website and ambient canon**: icons stand directly on the background, no tile, no border, no shadow.
- Benefits use icons, never numbers; numbers mean a sequence (process steps keep "01, 02").
- The same entity always has the same icon (characters, measures).

## 4. Chips and pills

- `.bk-chip`: inline flex, gap 6 px, head 600 13 px, padding 7 by 11 px, pill, character tint background and title color (or `--bk-chip-color`), nowrap, 14 px icon.
- `--live`: a 7 px accent dot with a 3 px ring before the label. `--soon`: muted on soft. `--bad`: bad color on an 8% tint. `--mono`: mono figures, small radius.
- Status pills for partners or availability: live = white with a primary outline at 35%, upcoming = gray with a date.
- Time pills: primary on primary tint, 12.5 px, padding 5 by 11.

## 5. Tabs and segmented controls

- `.bk-tabs`: track on soft, padding 4 px, radius 12 px, gap 4, horizontal scroll with hidden scrollbar (with a fade and chevron when more is off-screen). `.bk-tab`: head 600 14 px, muted, min-height 36 px, radius 8; selected = card white, title color, soft shadow. Optional mono count.
- Segmented glass switch `.bk-seg` (doc 05, 3.2) for view switches and fit-check answers.
- Custom dropdowns only, never native selects: rounded 11 px border, brand focus ring, head-font labels, soft shadow panel; when filtering, live result counts per option, zero-result options disabled, faceted counts, a visible Reset.
- Date fields: one approved picker that accepts typing ("Mar 2028") and jumps by month and year; never a native date input.

## 6. FAQ rows

`<details class="bk-faq">`: 1 px line, radius 12, card fill; summary head 600 15 px, title color, padding 12 by 14, a "+" that rotates 45 degrees when open; hover or open border goes strong (or accent). Rows 8 px apart. Ambient: hairline-separated open rows, summary padding 18 px 0, body-size summary.

## 7. Quotes

`.bk-quote` (doc 04, section 6): quote font 19 to 23 px, title color, name bold in head font in the person's character color, place small and muted. In the canon it sits under the KPI row, set apart by a top hairline and 28 px padding, max-width 1040 px.

## 8. Stats and KPI tiles

- `.bk-stat`: figure in head 800 46 px tabular, title color; label 15 px muted. 34 px on phones.
- KPI tile (canonical "measure tile", row of four; doc 12): an icon chip in the measure's tint, the figure in the measure's color, the label; counts up in view; open figure with top hairline in ambient; on the website hero, figures blend into the hero with no cards (icon on top, no tile, no dividers).
- No metrics in hero copy; numbers live in the stats row below. Every figure has a footnote.

## 9. Tooltips

`.bk-tip`: a hover or focus target (an 18 px circled "i" in strong line) opening a small brand-ink panel (white 13 px text, line-height 1.45, padding 8 by 11, radius 8, lift shadow, max 260 px) 8 px above, fading and rising 4 px. Keyboard reachable; never the only home of essential information. Short labels, detail on demand.

## 10. Tables

- Top header row always frozen; first column frozen on wide tables.
- `position: sticky` on `th` fails inside `overflow-x: auto`; use `overflow: clip` on the wrapper (keeps rounded corners without creating a scroll box), header sticky under any sticky filter bar (`top:` the measured bar height). One scroll only: the page.
- Filters collapse behind a "Filters" button on phones so the frozen bar stays one line.
- Every number in a dashboard opens the filtered list behind it; common fields edit inline on the row.

## 11. Forms

- Fields: rounded (11 to 12 px), hairline, focus border primary with a soft primary halo, head-font labels, a 16 px minimum input font on phones.
- Choice chips and checkboxes: custom boxes that fill with primary when checked.
- A honeypot field, a thank-you state, and a short privacy line directly under the submit control linking to the privacy policy.
- Canonical intake forms (three variants) in `code/blocks/intake-forms/`.

## 12. Closing call to action and contact

- Canonical closing block (`.b-cta2`, `code/blocks/closing-cta/`): its own section (padding clamp(56px, 7vw, 104px)), set apart by space and two hairlines (top and bottom), not a box. Grid: a 67 px round photo of the presenter (soft shadow) on the left; one line in head 700 clamp(19px, 1.75vw, 24px) title color, a muted line, an optional short bio (14.5 px, max 720 px); two buttons on the second row. On phones the photo shrinks to 52 px and the buttons take the full width.
- Generic (no named person): the brand's 3D or flat icon at about 150 px, transparent, no backing plate; the brand name only; the website link.
- A contact person appears once, in the final section, never in the hero. Headshots carry a white plus accent double ring where a ring is used, and the contact card may breathe with the slow accent glow.

## 13. Logo strip

Logos without containers, similar visual weight, dark logos on light (light on dark), a slow marquee with soft faded edges, pause on hover. Logos with white boxes get the white knocked out. A small "Case study" pill on logos that have one. In dark mode logos turn white (`filter: grayscale(1) brightness(0) invert(1)`, 70% opacity, 100% on hover).

## 14. Password gate (private pages)

Canonical gate (`code/system/css/components/gate.css`, `js/gate.js`, `templates/login-gate.html`): chalk page with soft ambient glows that drift with the pointer, "This page is private" in head 500, a small glass pill field (doc 05, 3.8) with dots, an eye toggle and a round arrow button (fills with primary when something is typed, spinner while checking, accent with a check when right; a wrong password only nudges the dots), the logo and a privacy line at the bottom, light and dark with a floating theme switch, quiet typing effect. Never a white card with a big button. No names, instructions or reply-to text on it. Encrypt the whole page (styles and scripts included) and let it initialize itself after unlock.

## 15. Footer (website)

Canonical (`code/blocks/footer/`): a floating rounded card at the container width (not full bleed), light and alive (brand glows, a dot texture, a "live" chip, icon headings, small hover arrows), one link column per navigation section in nav order, regular-weight links, the booking button, a legal line. Region or sub-brand label beside the logo in its own approved color.
