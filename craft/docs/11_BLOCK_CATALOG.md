# 11 · Canonical block catalog

When two blocks do the same job, one is canonical and is used everywhere; it is never rebuilt. Each block lives in `code/blocks/<id>/` with `source.html` (placeholder copy, original structure), `source.css` (tokens only), `source.js` when it moves, and `manifest.json` (behavior notes). Copy text into a block; never change its mechanics without a reason the user approves.

Class prefixes inside blocks are the source's own (`b-` brief parts, `n-` case story parts, `tp-` selector, `nav` navbar, `fm-` forms). Keep them; they do not collide.

| Block | Job | Canonical behavior |
|---|---|---|
| `page-shell` | Chalk page, ambient layout, light fields, frosted variant, light and dark | doc 03 |
| `navbar` | Website navigation | doc 05, 3.4 and 3.5; doc 10, 2 |
| `hero-split` | Brief hero | doc 08, 1 |
| `moments-cards` | What people experience, as photo cards | four photo cards, image zoom 1.03 on hover, a line icon per card in its character color |
| `how-it-works` | The mechanism in steps | four steps: mono number, icon, title, one line; network or partner chips under the steps; on websites the scroll-driven version (the product shown outside, then inside, steps lighting as you scroll) |
| `value-cards` | What each side gains | tint cards per party with icon lists; three across or two rows |
| `kpi-row` | Proof figures | four measure tiles (doc 12), count up in view; a real quote under them set apart by a hairline |
| `map-footprint` | Where it is live (country scale) | discrete small dots (about 1.7 px) with a soft glow per region color; no relief or mountain shading; dots light in after the heading is read |
| `map-city` | Where it is live (city scale) | a real street map, dot positions offset a few dozen meters for privacy, no location names; glass zoom and view controls |
| `chart-explorer` | Data over time | measure tiles are the filter; the chart takes the selected measure's color; no box around the chart; numbered event pins; a rule-based key takeaway under it |
| `fit-check` | Does it fit? | three questions, glass yes / not sure switches, a meter and a plain result; nothing preselected; "not sure" opens a specific next step (a link to the answer, or a prefilled message to book a call); never a dead end |
| `timeline-gantt` | Activation or process plan | see 11.1 |
| `security-lanes` | Trust, isolation, layers | see 11.2 |
| `glass-selector` | Choose an audience or type | doc 05, 3.6 |
| `network-path` | Paths through a network | to be redrawn before reuse; follow the left (existing systems) and right (brand lane) rule |
| `quote` | A real person's words | doc 04, 6 |
| `faq` | Questions | doc 07, 6 |
| `closing-cta` | Next step | doc 07, 12 |
| `intake-forms` | Three lead forms (location review, partner application, third-party meeting) | doc 07, 11; sending is done by a shared site script; previews send nothing |
| `footer` | Website footer | doc 10, 6 |
| `gate` | Password screen | doc 07, 14 (code in `code/system/`) |

`site_shared/` holds the shared site scripts some website blocks lean on (icons, timeline drawing, form sending, font variables).

## 11.1 Timeline (Gantt)

- Rows are stages (for example quick check, approval, setup, live and ongoing), each with its character color, icon, a title and one line. Phase columns have 20 px side padding so neighboring labels never read as one line.
- In view, the bars grow in sequence while a day counter (mono, in a small glass readout) runs from day 0 to go-live in about 3.4 s, with a glowing "now" line.
- After the run, the counter reads "Day N · live for M days"; the live bar keeps going past the page edge in solid color with a slow, quiet shimmer; extra week labels fade out.
- Scrolling (briefs) or a 1.7 s autoplay (slides, `slide-variant.js`) steps through the stages: the current row stays bright, the others dim, the counter names the stage.
- Hovering a stage label jumps to its start; hovering the track moves the "now" line to that day.
- Chips under the chart separate what is live today from what is targeted, marked as targets, not commitments.
- Code: `code/blocks/timeline-gantt/` and the timeline sections of `code/briefs/single-scroll/page.css` and `page.js`.

## 11.2 Security steps (layered lanes)

- A diagram of the customer's network as nested layers (the whole network, its segments, an isolated segment, the brand's lane), each layer with one color, its icon and its label; four steps listed on the left.
- Everything is visible from the start; no scroll-driven reveal and no pinned scroll room.
- When the block is 45% in view, step 1 is selected, then the next step every 2 s, holding on step 4; leaving upward resets it.
- Step 1: the network frame gets a strong outline and everything inside is dimmed (opacity .22, desaturated). Each step brings its layer to full strength; layers still to come stay dimmed; the zone of the current step glows softly in its color.
- A glass pane glides between the steps (doc 05, 3.7).
- Hover or click on a step selects it and stops the timer.
- No section glow behind this block.
- Code: `code/blocks/security-lanes/` and the security sections of the single scroll page layer.

## 11.3 Adding or replacing a canonical block

1. Gather every version of that block type across current pages.
2. Show them side by side (working samples, not pictures) in this order: the most recent flagship pieces first, then the rest, newest first.
3. The user picks. Record the pick with the date and the reason in the block's manifest; move the old version to an archive, never delete it.
4. Strip copy to placeholders, convert colors to tokens, keep the mechanics.
