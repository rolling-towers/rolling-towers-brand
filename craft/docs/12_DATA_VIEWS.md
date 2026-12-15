# 12 · Data views: measures, KPI tiles, charts, maps

Code: `code/system/css/data/*.css` (kpi, chart-frame, insight, rail, rank, heat, map, delta, lens-bar), behaviors in `code/system/js/`, blocks `kpi-row`, `chart-explorer`, `map-*`.

## 1. Measures are characters

Every number the brand reports has one color, one icon, one label and one personality sentence, identical on the website, in briefs, in reports and in apps. A reader learns them once.

| Token name | Typical meaning (adapt) | Reference intent |
|---|---|---|
| `volume` | how much moved | primary, arrows up and down |
| `activity` | how often something happened | accent-2 (a purple), a pulse line |
| `reach` | how many people or devices were served (a daily average, never summed across days) | a cyan blue, a phone |
| `value` | money, shown only where approved | a deep green-teal, a dollar in a circle |
| `places` | where it happened | slate, a building or pin |

Each measure has four tiers: `strong` (marks and large figures), `text` (figures under 18 px, passes 4.5:1), `soft` (dark surfaces), `tint` (tile backgrounds). Set `data-bk-measure="<name>"` on a wrapper; tiles, chart lines, heat maps, legends and the takeaway strip take that color through `--bk-m`, `--bk-m-text`, `--bk-m-soft`, `--bk-m-tint`.

Rules: color never travels alone (always icon and label); when a view switches measure, everything switches color with it; third-party brand colors appear only in charts about those third parties, never as a measure color.

## 2. KPI tiles (canonical row of four)

Icon chip (24 px, radius 7, measure color on measure tint), the label, the figure (head 800, tabular, measure color), an optional delta. Count up in view. In ambient briefs they are open figures with a top hairline; in reports they are tiles; on the website hero they blend in with no card. Four across, two on tablets, one on small phones.

## 3. Charts

- The measure tiles are the filter. The chart takes the selected measure's color. No container box around the chart.
- Comparison period (previous week or month): a platinum gray. Averages and trends: gray dashed. Dashed lines only for averages and the crosshair on time series; bar comparisons carry no dashed reference lines.
- Crosshair: dashed chart ink at about 55% opacity; the hover band follows the hovered period.
- Events: numbered pins on the chart, with their labels listed in date order under it, never free text in the plot.
- Legend marks and tooltip rows use the same mark as the plotted series.
- Labels and axes in the neutral chart ink, never a measure color. Figures in the heading font with tabular numerals; ticks and timestamps in mono.
- A rule-based "Key takeaway" sits under the chart, in the measure color.
- Interactive data sections fit one viewport.

## 4. Maps

- Live locations are separate, discrete dots with a small gap, so clusters read as clusters. No blobs. A soft glow is allowed on the country-scale footprint map, small dots (about 1.7 px).
- Country maps show borders (and major rivers when useful), no relief. City maps use a real street map with positions offset a few dozen meters for privacy and no names.
- Glass controls for zoom and view. Dots light in after the heading is read (about 3.5 s), then counters run.
- Light and dark map palettes are tokens (`--bk-data-map-*`).

## 5. Data reports (documents)

One conclusion per viewport; an action title per panel (the sentence the reader should take away); one chart or table as evidence; a "so what" strip; a source line; a left section rail; brand colors only for the brand's own figures; always private. The data register: state changes of 200 to 300 ms only, no gleam, no entrances.

## 6. App screens

Frozen panes (page header and filter bar pinned, table header sticky under it, first column fixed), full filters and sorting synced to the URL with a Reset, every number opens the list behind it, inline edits on rows, comfortable but not oversized controls, people shown with their photo in a circle next to their name.
