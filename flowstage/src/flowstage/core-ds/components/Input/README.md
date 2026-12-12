# Input

A single-line text field (pill, 40px) with a label above and optional hint below; `ds-input--textarea` for multi-line.

## Anatomy
`ds-field` → `ds-field__label` (`label-sm`) → `ds-input` → `ds-field__hint` (`body-sm`, `text-secondary`). Label → input: `space-2`.

## States
| State | Treatment |
|---|---|
| Default | `bg-surface-raised` + `shadow-ring` |
| Hover | ring becomes `border-strong` |
| Focus | 1.5px inset ring in `accent-default` |
| Invalid (`.is-invalid` on the field) | 1.5px ring + hint in `status-danger-fg`; the hint says how to fix it |
| Disabled | 50% opacity, `not-allowed` cursor |

## Rules
- Always show a visible label; placeholder is an example, never the label.
- Leading icon (16px, `text-secondary`) only for search or a format hint.
- Textarea uses `radius-md`, min height 88px.
