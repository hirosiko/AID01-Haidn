# TimelineBar

A 32px pill that represents an item with a duration on an hour or day axis.

- Width = duration (computed by the consumer). A type icon sits in a 24px circle on the left.
- States: **active** = `accent-default`; **draft** = `bg-surface-raised` + `border-strong` outline; **done** = `bg-track`, `text-secondary`.
- Axis grid uses `border-subtle`; dependency connectors use `border-strong`.
- Drag and drop: the dragged item gets `shadow-lg`.
