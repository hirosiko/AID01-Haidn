# Badge

A 24px pill label in `label-xs` for quick counts, status and file types.

- Neutral: `bg-surface-raised` + `shadow-ring`.
- Status: `--success / --warning / --danger / --info` = `status-*-bg` fill with `status-*-fg` text. The system is monochrome, so color stands out — use it only for real signals.
- Copy: number + noun ("2 overdue") or a single status word ("Done", "Draft"). No all caps except file extensions (PDF, CSV).
