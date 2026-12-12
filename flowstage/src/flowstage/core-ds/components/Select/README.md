# Select

Picks one value from a list. Same field shell as Input (pill, 40px) with a 16px `caret-down` icon on the right; the open list is a Menu.

- Placeholder: "Select a {noun}" in `text-secondary`.
- Open state: field gets the focus ring; the Menu opens 4px below, same width as the field.
- The selected option shows a `check` icon at the right.
- More than ~10 options → add a search input at the top of the menu.
- Fewer than 4 options that are always visible → consider a SegmentedControl.
