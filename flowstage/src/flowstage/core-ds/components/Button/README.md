# Button

A pill-shaped control that runs an action, in three sizes: `size-control-sm / md / lg` (32 / 40 / 48px).

## Variants
| Class | Use for |
|---|---|
| `ds-button--primary` | The main action of a region. `accent-default` fill with `shadow-accent`. One primary per card or dialog. |
| `ds-button` | Secondary actions. `bg-surface-raised` + `shadow-ring`. |
| `ds-button--ghost` | Tertiary actions, Cancel. `border-strong` outline. |
| `ds-button--danger` | Combine with ghost for delete actions. `status-danger-fg` text. |
| `ds-button--destructive` | Filled red; only as the confirm button of a destructive Dialog. |
| `ds-button--on-inverse`, `--on-inverse-ghost` | Only on `bg-inverse`. |

## Rules
- Phosphor Regular icon before the label: 20px on md/lg, 16px on sm. Gap `space-2`.
- Label is a verb in sentence case: "Export CSV", not "CSV export" or "EXPORT".
- Pressed: `scale(.97)`, `--duration-fast`, `--ease-out`. No magnetic or bounce effects.
- Focus: 2px `text-primary` outline, 2px offset.
