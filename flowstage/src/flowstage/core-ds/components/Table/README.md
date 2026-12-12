# Table

A data table inside a surface container (`radius-lg`, `shadow-ring` + `shadow-sm`).

## Anatomy
- Header row 40px, `label-sm` in `text-secondary`, bottom `border-subtle`.
- Body rows 48px (`size-control-lg`), `body-md`, `border-subtle` dividers. First/last cell padding `space-5`, others `space-3`.
- Hover: `bg-overlay-hover`. Selected (`tr.is-selected`): `accent-subtle`.

## Rules
- Numbers right-aligned, tabular (`ds-table__num`), consistent decimals. Missing value: "—".
- Sortable headers show `caret-up-down` (12px); the sorted column shows the active direction.
- Selection: Checkbox in the first column; header checkbox is indeterminate when some rows are selected.
- Row actions: a `dots-three` icon button in the last column opening a Menu.
- Status as Badge; people as Avatar sm + name; dates relative under 7 days, then `27 Nov 2026`.
- Empty table → EmptyState inside the container.
