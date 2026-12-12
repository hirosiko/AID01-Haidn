# Chart

Bar and line charts drawn in the monochrome data palette. Charts live inside a Card with a title and description.

## Marks
- Series: `data-1` (main), `data-2` (comparison), `data-3` (third, light — needs an outline). Never more than three series; beyond that, use a table.
- Bars: 16px wide, 4px top corners, 2px gap within a group.
- Lines: 2px, round joins; target/benchmark lines dashed in `data-2`. Area fill `data-1` at 6% under the main line only.
- Points: only on hover or the latest value — 4px radius, `bg-surface` fill, `data-1` stroke.

## Axes and grid
- Horizontal grid only, `border-subtle`; no vertical grid, no axis lines.
- Axis labels `11px` in `text-secondary`; dates `1 Nov`, numbers without units (unit goes in the description).

## Legend and tooltip
- Legend below the chart, 8px square swatches, `body-sm`.
- Tooltip: inverse, `radius-md`, value first then context ("5.1 d · 26 Nov").

## Accessibility
`role="img"` + `aria-label` summarizing the chart; series differ by lightness and dash, not hue alone.
