# Dialog

A modal window over `bg-scrim`, for confirmations and short focused tasks.

## Anatomy
- Width `size-dialog-md` (440px), padding `space-6`, `radius-xl`, `bg-surface`, `shadow-lg`.
- Title `heading-md`; close icon button sm at top right.
- Body `body-md` in `text-secondary`; body → footer `space-6`.
- Footer actions right-aligned, gap `space-2`: secondary first, primary last.

## Rules
- Title is a specific question or task: "Delete 3 requests?", not "Are you sure?".
- The confirm button repeats the verb ("Delete"), never "OK" / "Yes".
- Destructive confirm uses `ds-button--destructive`; all others use `--primary`.
- Esc and scrim click close it, except while a form has unsaved input.
- Focus moves into the dialog on open and returns to the trigger on close.
