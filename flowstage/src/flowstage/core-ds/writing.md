# UX writing

Core UI copy is written in **English**, in a **concise, neutral** voice — like a tool: say exactly what is happening, with no small talk and no emotion.

## Principles

1. **As short as possible.** Cut every word that adds no information. "Saved", not "Your changes have been saved successfully!"
2. **Neutral.** No "please", no "oops", no exclamation marks, no emoji. Avoid "you/your" unless leaving it out makes the text unclear.
3. **Sentence case** everywhere: titles, buttons, nav, labels. Capitalize only proper nouns and acronyms (CSV, ID, API).
4. **Specific.** Name the object and the count: "Delete 3 requests?", not "Delete items?"

## By type of text

| Type | Rule | Do | Don't |
|---|---|---|---|
| Button | Verb (+ object) | Export CSV · Save · New request | OK · Submit · Click here |
| Nav, tab | 1–2 word noun | Requests · Reports | Manage your requests |
| Card title | Noun | Open requests | Here are your open requests |
| Field label | Noun, no colon | Due date | Due Date: |
| Placeholder | An example or an action | Search… · e.g. INV-2041 | Type something here |
| Hint | One short sentence | Shown in the request list. | This field is where you enter… |
| Checkbox | What happens when checked | Include archived requests | Do you want archived requests? |
| Menu item | Verb | Duplicate · Archive | Duplication |
| Status | Past participle, 1–2 words | Saved · Sent · Synced | Successfully saved! |
| Badge | Number + noun, or one word | 2 overdue · Draft | 2 Overdue Items |

## Messages

- **Error** = what happened + how to fix it. Never blame the user; never show a bare error code.
  - "Couldn't save. Check your connection and try again."
  - ~~"Error 500. Invalid input!"~~
- **Field validation** = how to fix it: "Enter a valid email address.", not "Invalid email".
- **Destructive confirmation**: the title is a question naming the object; the button repeats the verb.
  - Title "Delete 3 requests?" · Body "This can't be undone." · Buttons **Delete** / Cancel
- **Empty state** = state + next step: "No requests yet" + "New request".
- **Toast** = one line, with an action if it can be reversed: "Request archived · Undo".

## Numbers, dates, time

- Digits, with thousands separators: 1,284. Percentages with one decimal: 59.3%.
- Dates: `29 Nov 2026`; in dense tables `29/11/2026`. Time: 24-hour, `14:05`.
- Relative time under 7 days: "24 min ago", "Yesterday".
- Space between number and unit: `240 h`, `145.6 MB`. Missing value: "—".
- Allowed abbreviations: min, h, d, MB, ID, e.g.

## Avoid

"Please", "Oops", "Successfully", "Click here", "Are you sure?", exclamation marks, emoji, Title Case, ALL CAPS (except acronyms).
