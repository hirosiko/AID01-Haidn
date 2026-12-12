# Card

The main content container: `radius-lg`, `space-5` padding, edged by `shadow-ring` + `shadow-sm` — never a real border.

## Variants
- **Surface** (`ds-card`): `bg-surface`. The default.
- **Inverse** (`ds-card--inverse`): `bg-inverse`, black in both themes. One or two per screen, for what needs attention most.
- **Inset** (`ds-card__inset`): a nested block inside an inverse card, `radius-md`.

## Header
`ds-card__title` (`heading-sm`) + `ds-card__description` (`body-sm`) on the left; actions on the right (SegmentedControl, button sm, icon button sm). Header → content: `space-4`.

## Layout
12-column grid, `space-4` gutter, `size-content-max` max width, `space-8` side margins, `space-12` bottom margin.
