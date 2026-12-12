# StatCard

A metric card: label (`label-sm`, 16px icon) → value (`heading-lg`, tabular) → meta line or badges.

- Padding `space-4`, radius `radius-lg`, gap between cards `space-4`.
- The first card in a row may be `--inverse` for emphasis — one inverse card per row at most.
- Wrap units in `ds-stat-card__unit` ("/ 240 h").
- Label is a noun ("Open requests"). Meta explains the number ("72% of capacity").
