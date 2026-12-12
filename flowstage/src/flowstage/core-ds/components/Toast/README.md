# Toast

A short, temporary message after an action. Inverse pill, 48px (`size-control-lg`), `shadow-lg`, bottom center of the viewport, `space-6` from the edge.

- Icon (20px) by type: success `check-circle`, danger `warning-circle`, info `info`. On inverse the icon uses the light signal primitive (`green-300`, `red-300`).
- One line of text, then an optional action (Undo, Retry), then a close button.
- Auto-dismiss after 5s; 8s if it has an action; errors stay until dismissed.
- One toast at a time; a new one replaces the old.
- Copy: past participle for success ("Request archived"), what + fix for errors.
