# 05 · Glass

Glass is the signature surface of every menu and control: the navigation bar, dropdowns and mega panels, segmented switches, selectors, map and chart controls, chips, tooltips, the password field, the step pane in diagrams. Think of a pane of frosted glass held in front of soft colored light: you see the light through it, blurred, and a fine bright edge where the glass catches it.

## 1. The anatomy of every glass surface

Every recipe below is made of the same five layers. Keep all five; dropping one is what makes glass look cheap.

1. **Fill**: white (or the dark surface in dark mode) at low opacity, often as a 135 to 165 degree gradient so one corner is brighter than the other.
2. **Blur and saturation**: `backdrop-filter: blur(N px) saturate(1.4 to 1.7)`. Saturation keeps the colors behind the glass alive instead of graying them. Always write the `-webkit-` prefix too.
3. **Edge**: a 1 px border in white at 55 to 90% (light mode) or white at 10 to 12% (dark mode).
4. **Top highlight**: `inset 0 1px 0` white at 60 to 90%: the glass catching light on its top edge.
5. **Depth**: a long, soft, low-opacity shadow tinted with the brand (primary or ink at 14 to 40%, negative spread so it hugs the shape).

## 2. The golden rule: glass needs something behind it

Glass only over a gradient, a texture, light fields, color blobs or a photo. Never over flat white: on flat white it reads as a gray box. When a section is flat, add the ambient light fields (doc 03) or color blobs (`.bk-blobs` with `.bk-blob` children: three 38% circles, blurred 60 px, at 55% opacity, in the soft colors of characters A, C and B) behind the glass.

Technical trap: `backdrop-filter` only blurs what is behind the element's **backdrop root**. Any ancestor with a filter, opacity below 1, a transform kept by an animation (`animation-fill-mode: forwards/both`) or `will-change` becomes the backdrop root, and a dropdown inside it shows the page unblurred (it looks see-through). Fix: entrance animations on glass containers use `animation-fill-mode: backwards`, and never leave a filter or transform on an ancestor of a glass panel.

## 3. Recipes

All values below are what the code uses. Colors are tokens.

### 3.1 Glass panel (`.bk-glass`, code/system/css/effects/glass.css)
- Fill `--bk-surface-glass` (white at 58%); border 1 px white at 85%; radius 22 px.
- `backdrop-filter: blur(22px) saturate(1.4)`.
- Shadow `--bk-shadow-glass`: `0 24px 60px` primary at 14%, plus `inset 0 1px 0` white at 90%.
- Dark: fill white at 6%, border `--bk-border-line` (white at 12%).

### 3.2 Glass control (`.bk-glass-ctl`)
Every control (segmented switch, map view switch, event chips, zoom buttons, tooltips): same fill and edge, `blur(18px) saturate(1.5)`. **The selected option takes the color of the character or measure it selects.**

- Segmented switch `.bk-seg`: inline flex, gap 2 px, padding 4 px, pill radius. Buttons 8 by 14 px, head font 600 13 px, muted. Selected (`aria-pressed="true"`): card-white fill, title color, soft shadow. Transition 200 ms on background, color and shadow.
- Glass chip `.bk-glass-chip`: pill, padding 8 by 16 px, head 600 13.5 px, link color; hover lifts 1 px.
- Sticky glass bar `.bk-glass-nav`: the same glass as a full-width sticky bar with only a bottom hairline (used inside apps and tools).

### 3.3 Brief navigation bar (`.b-nav`, code/briefs/single-scroll/page.css, also `code/system/css/components/navbar.css`)
A floating glass pill, not a full-width bar.

- Position fixed, top 12 px, centered, `width: min(1180px, 100% - 24px)`, radius 18 px, padding `5px 5px 5px 16px`, z-index 80.
- Fill white at 22%; edge white at 55%; shadow `0 8px 24px -20px` ink-deepest at 40%, plus `inset 0 1px 0` white at 70%; `blur(22px) saturate(1.7)`.
- **Scrolled (`.is-stuck`)**: top 8 px, narrower `min(1080px, 100% - 24px)`, padding `2px 2px 2px 14px`, fill the page color at 42%, edge `--bk-border-line` at 55%, shadow `0 6px 22px -20px` at 30%. Logo 21 to 18 px, links shrink to 13 px with 5 px vertical padding, button min-height 32 px. Everything transitions: top .35 s, width .45 s, background, padding, shadow, border .35 s with ease-out. Text stays clearly legible when scrolled (raise the link color to the title color if the page behind is busy).
- **Links**: head 500 13.5 px, body color, padding 7 by 12 px, radius 10 px. Hover: title color.
- **Active link** (`.is-on`, scroll-spy): title color, white at 60% fill, white at 80% edge, shadow `0 3px 10px -6px` ink at 35%.
- **Gliding pill** (`.b-glide`): one absolute element behind the links (z-index 0) that slides to the hovered link: white at 35%, radius 10 px, transitions left and width .35 s ease-out, opacity .2 s. It fades out when the pointer leaves.
- **Reading progress**: a 1 px line along the bottom edge (inset 18 px), accent to accent-bright gradient, `transform: scaleX(var(--p))` from the left, 70% opacity.
- **Right side**: theme toggle (sun and moon), the booking pill button with its arrow chip, and on phones a 40 px menu button (two 1.5 px lines that cross into an X).
- **Phone sheet**: full-screen sheet under the bar with the section links, opened by the menu button.
- Dark: fill page color at 55%, edge `--bk-border-line`, shadow at 80%; active link white at 10%.

### 3.4 Website navigation bar (canonical, `code/blocks/navbar/`)
The same floating pill, richer, with mega panels.

- Fixed, top 12 px, `width: min(1320px, 100% - 24px)`, radius 20 px, padding `5px 5px 5px 14px`, z-index very high. Drops in on load (`navDrop`: from opacity 0 and -14 px).
- Fill: `linear-gradient(135deg, white 24%, white 4% at 55%, white 12%)` (percentages are opacities): a brighter top-left corner, a clear middle, a soft bottom-right. Edge white at 60%. Inset top highlight.
- Gliding hover pill: top 4 px, `height: 100% - 8px`, radius 10 px, white at 35%, `inset 0 0 0 1px` white at 60%, its own `blur(8px)`; transitions .35 s.
- **Scrolled**: top 8 px, `width: min(1220px, 100% - 24px)`; fill gradient 42% / 18% / 30%; edge white at 50%; shadow `0 10px 26px -18px` ink at 34%; links switch to the darker ink and 13.5 px; on hover or focus inside, fill white at 55%.
- **Over a photo or dark block while scrolled** (`.ondark`): the glass gets more body so text stays readable: gradient white 72% to 58%, edge 65%; hover 78%.
- **Dark hero state** (`.overdark`, before scrolling over a dark hero): fill gradient white 10% / 2% / 6%, edge white at 22%, a faint radial highlight in the top-left, light ink links (white at 86%), the logo turned white (`filter: brightness(0) invert(1)`), the active item white at 12%. It returns to the standard glass once the page scrolls or the phone menu opens.
- **Reading progress** born in the rounded corner: an absolutely positioned copy of the bar's outline (`inset: -1px`, `border-radius: inherit`, 2 px transparent border with an accent bottom border), revealed with `clip-path: inset(0 calc((1 - var(--p)) * 100%) 0 0)` and a 2 px accent-bright drop-shadow glow; only visible once scrolled.
- **Theme button**: 32 px circle, white at 16% with a white 55% edge and inset highlight; icons cross-fade and rotate in .35 s.
- **Booking button**: small pill (min-height 34 px), primary gradient (primary-light to primary), white label, a 28 px round arrow chip (white at 10% with a white 16% inner ring) that slides 3 px right on hover.
- **Dark mode**: gradient of the dark surface at 62% / 42% / 55%, edge white at 12%, shadow black at 70%; scrolled over dark at 86% / 78%.

### 3.5 Mega panels and dropdowns
- Panel: absolute, 10 px under the bar, radius 20 px, `blur(18px)`, hairline border, shadow `0 30px 60px -30px` ink at 45% plus inset white highlight, padding 16 by 12 px. Opens from `opacity 0, translateY(-6px), scale(.985)` to rest. Items stagger in (`navItem`, .45 s, from 8 px below, 35 ms apart, starting at 60 ms).
- Columns by count: one column up to 5 items, two up to 8, three beyond.
- Item: 10 by 12 px padding, radius 14 px; a 40 px icon tile (radius 11 px, `linear-gradient(165deg, white 30%, <character tint>)`, hairline, soft primary shadow), a title and an optional one-line description. A small arrow appears on hover (from -6 px, fades in). The panel heading is 11 px uppercase, tracking .14em, in the item's character color.
- Panels and their icons wear the character color of the menu (`--pc` strong, `--pct` tint); otherwise primary.
- **Website dropdowns** (glass version): fill white at 70% to 60% gradient, `blur(40px)`, hairline edge; dark: the dark surface at 80% to 74%. Open with a fluid fade and 6 px rise.
- Phone sheet: full screen, groups as `<details>` with a "+" that rotates 45 degrees, each sub-item with a 38 px icon tile; rows fade up 12 px when the sheet opens; booking pill at the bottom; a language and theme row.

### 3.6 Gliding glass selector (canonical "glass selector", `code/blocks/glass-selector/`)
A vertical list of options on the left and a glass content panel on the right; a glass pill glides behind the selected option.

- Tabs container: padding 8 px, radius 24 px, white at 45%, edge white at 80%, inset highlight at 90%, shadow `0 10px 30px -18px` ink at 25%, `blur(14px) saturate(1.4)`.
- Glide: absolute, radius 18 px, `linear-gradient(160deg, white 95%, white 70%)`, edge in the selected character color at 45%, a 3 px halo of that color at 14% plus a colored drop shadow `0 14px 30px -16px` at 60%, inset white highlight. Moves with transform, width and height .55 s `cubic-bezier(.2,.8,.2,1)`.
- Each option: 48 px icon tile, title (600 16 px) and a small line; the selected option's icon tile fills with its character color and white icon; an arrow fades in.
- Content panel: radius 26 px, padding 34 by 36 px, `linear-gradient(160deg, white 82% at 40%, <character tint> 85%)`, edge white at 90%, inset highlight, shadow tinted by the character, `blur(18px) saturate(1.5)`, plus a radial glow of the character color at 18% bleeding from the top-right. Panels swap with a .6 s fade (`tpIn`).
- Phones: options become a two-column grid (one column under 560 px), descriptions hidden.
- Never auto-advances; rests on the first option.

### 3.7 Glass step pane (security block, `code/blocks/security-lanes/`)
A glass pane glides behind the current step in a vertical list: inset 6 px, radius 10 px, card fill at 62% mixed with the zone color at 10%, edge in the zone color at 32%, inset highlight, a soft colored drop shadow, `blur(10px) saturate(1.5)`. Moves with transform and height .55 s glide easing; color crossfades .45 s. The current step's own background is removed so only the pane shows.

### 3.8 Glass buttons and fields
- Ghost pill button: white at 40%, 1 px strong border, `blur(10px)`; hover border primary at 45%; dark: white at 6%.
- Password field (gate): pill, 46 px tall, `--bk-surface-glass`, `blur(16px) saturate(150%)`, edge primary at 12%, inset highlight, shadow primary at 8%; on focus the edge goes to 34% with a 5 px primary halo at 7%. Typed characters appear as dots that pop in; a wrong password only nudges the dots a few pixels.

### 3.9 Glass cards over gradients (websites)
Case and story cards sit as glass over a textured gradient band: the frosted card recipe (white at 55%, blur 14 px, saturate 140%, white edge at 80%, inset highlight, shadow primary at 5%; hover shadow primary at 10% and 16 px deeper). Never over flat white.

### 3.10 Small glass readouts
Day counters, map HUDs, chart tooltips: `--bk-surface-glass` fill, hairline, small radius, mono figures.

## 4. Dark glass

In dark mode, glass inverts its logic: the fill is the dark surface (or white at 5 to 10%) and the light comes from the edge. Edge white at 10 to 12%, inset top highlight white at 7 to 8%, shadows black at 40 to 80%. Keep the blur. The selected element in a glass control gets white at 10% with a white 10 to 16% inner ring.

## 5. Checklist for any new glass element

- Is there color or texture behind it? If not, add light fields or blobs.
- Fill, blur with saturation, white edge, top highlight, tinted long shadow: all five present?
- Is the text on it at 4.5:1 in both the scrolled and unscrolled state, over the busiest part of the page?
- Does it have a dark mode rule?
- Is any ancestor creating a backdrop root (filter, transform kept by an animation, opacity)?
- Does the selected option wear its character or measure color?
