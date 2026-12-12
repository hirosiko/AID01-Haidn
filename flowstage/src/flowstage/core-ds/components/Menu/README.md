# Menu / Popover

Floating layers anchored to a trigger. Both use `bg-surface-raised`, `radius-md`, `shadow-ring` + `shadow-lg`.

## Menu
- Container padding `space-1`, min width 200px.
- Item 32px (`size-control-sm`), `label-md`, 16px icon in `text-secondary`, `radius-sm` hover in `bg-overlay-hover`.
- Optional section label (`label-xs`, `text-secondary`) and divider (`border-subtle`).
- Shortcut right-aligned in `body-sm`.
- Destructive item last, after a divider, in `status-danger-fg`.
- Item labels are verbs ("Duplicate", "Archive").

## Popover
- Padding `space-4`, max width 280px. For short explanations or small forms; not for navigation.
- Opens on click; closes on outside click or Esc. Motion: fade + 4px slide, `--duration-base`.
