# EmptyState

Fills a card, table or page when there is nothing to show.

## Anatomy
48px icon well (`bg-surface-sunken`, 24px icon in `text-secondary`) → title `heading-sm` → description `body-sm` (max 320px) → one action. Padding `space-16` vertical.

## Variants by cause
| Cause | Title | Action |
|---|---|---|
| Nothing created yet | "No requests yet" | Primary: "New request" |
| Filters return nothing | "No results" | Ghost: "Clear filters" |
| Search returns nothing | "No results for “abc”" | none, or "Clear search" |
| Error loading | "Couldn’t load requests" | Secondary: "Retry" |

- One action at most. No illustrations — the icon is enough.
