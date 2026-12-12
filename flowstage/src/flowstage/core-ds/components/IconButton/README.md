# IconButton

A round, icon-only button (40px; sm 32px), plus the Search field at the same height for the top bar.

- Default: `bg-surface-raised` + `shadow-ring`. `--primary` uses `accent-default` (e.g. notifications).
- Count: `ds-icon-button__count`, with a 2px `accent-default` ring.
- Search: placeholder "Search…", shortcut in `ds-search__kbd`.
- Always set `aria-label` to the action ("Toggle theme"), not the glyph ("Moon").
