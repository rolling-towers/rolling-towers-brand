# 10 · Websites

The website uses the same tokens and components in the **story** register (full motion), with a site shell: the canonical navbar, a light hero, soft page gradients, floating dark bands, glass cards, carousels and the canonical footer.

## 1. Shell

- Container: one width system. The scrolled nav, every rounded band and the footer card share `min(1342px, 100vw - 48px)`. The nav at the very top of the page is 10% wider (up to 1452 px). Full-bleed only for industry heroes that need it.
- Page background: a soft page gradient instead of alternating white and gray bands. Section edges blend into each other (soft fades, never a hard line).
- Mid-page dark bands are rounded floating panels at the container width (radius 28 px), with their own designed colors in both themes.
- `html` and `body` use `overflow-x: clip` (not hidden) so sticky and scroll-driven effects work.
- Every section fits one laptop viewport (doc 03, section 8).

## 2. Navbar (canonical, `code/blocks/navbar/`)

- Floating glass pill (doc 05, 3.4), wide at the top, narrower when scrolled, with a reading-progress line born in the rounded corner.
- Hover moves a glass glide behind the item; items with children open a **mega panel** (doc 05, 3.5): one column up to 5 items, two up to 8, three beyond; each item a 40 px icon tile, a title and an optional one-line description; panels wear the character color of the menu.
- Right side: language toggle when the site is bilingual, the theme switch (sun and moon, remembered, follows the system when nothing is saved), a secondary sign-in or app entry with its own icon when the brand has one, and the booking pill with the arrow chip. The booking pill uses the newest booking link and rewrites older ones on the page.
- Over a photo or dark block while scrolled: more glass body. Over a dark hero before scrolling: light ink and a white logo.
- Phone: a menu button opens a full-screen sheet with collapsible groups, icon tiles, the booking pill at the bottom and a theme row.
- Glass dropdowns use real blur (40 px) with a 70 to 60% white fill (dark: 80 to 74% of the dark surface). Watch the backdrop-root trap (doc 05, section 2).

## 3. Dark mode engine

A sun and moon button in the nav ("Dark mode / Light mode" in the phone menu). Light is the default; the choice is remembered per browser. Tokens switch with `data-bk-theme="dark"` (or the site's own theme attribute). For legacy content that is not tokenized, a header script recolors light surfaces to the brand's dark, dark text to light, and turns partner and venue logos white; logos that need a light background sit on a small white chip. Dark bands keep their own colors.

## 4. Page patterns

- **Hero**: the light website hero (doc 08, 3).
- **Metrics**: seamless and centered, icon on top with no tile, the number and label in the measure color.
- **Partners and platforms**: a featured partner as a quiet line or a spotlight (logo, a short label with a faint gleam, a "Details" link that opens a dialog with the canonical KPI tiles and share bars), the partner grid on the right, a logo strip under it. No outlined badge boxes.
- **Benefits**: line icons without tiles, never numbers.
- **Process**: the canonical timeline (Gantt) or numbered steps.
- **Proof**: glass story cards over a textured gradient (logo replaces the name when it carries it) and the venue logo strip in one block; carousels drift slowly when there are more cards than fit; small 34 px arrows in fixed positions.
- **Scroll entrances**: following blocks enter on scroll; in two-column rows the left column enters from the left and the right column from the right.
- **Calls to action**: the same booking label and link on every page; inside dark bands the button is a white pill.
- **Forms**: canonical intake forms with the privacy line under the submit button.

## 5. Selectors and explorers

The gliding glass selector (doc 05, 3.6) for audience or type pickers; the measure tiles as chart filters (doc 12). Both rest on the first option and never auto-advance.

## 6. Footer (canonical)

A floating rounded card at the container width; light and alive (brand glows, a dot texture, a "live" chip, icon headings, hover arrows); one column per navigation section in nav order; regular-weight links; the booking button; a legal line. No lighter bottom strip.

## 7. Mobile

h1 26 to 30 px, h2 21 to 23 px, h3 16 px, leads 15 px, body 14.5 px, section padding 36 px, hero photo 16:10, smaller product tiles, cards and logos. Gaps between stacked blocks cut to about a third of desktop.

## 8. Site builders

When the site runs on a page builder with global typography, scope page styles under the page ID with enough specificity (and `!important` for title sizes); never inline title sizes. Keep shared parts (nav, footer, layer CSS) in one global place so every page updates together.
