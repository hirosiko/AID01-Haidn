# Core

A monochrome design system for internal tools — compact, clear, every control a pill.

## Principles

- **Monochrome first.** The accent is ink (`accent-default`). Hierarchy comes from lightness — black → grey → stone → white. `status-*` colors appear only when they signal something.
- **Three surface layers.** `bg-canvas` (page) → `bg-surface` (cards) → `bg-surface-raised` (controls). The steps are small, so no borders are needed.
- **Inverse for emphasis.** At most 1–3 `bg-inverse` blocks per screen, for what needs attention most.
- **Edges are rings.** Surfaces use `shadow-ring` (1px inset) plus a soft, long `shadow-sm`.
- **Every control is a pill.** Buttons, tabs, inputs, badges and toasts use `radius-full`; cards use `radius-lg`.
- **Desktop, medium density.** Default control height is 40px on a 4pt grid.

## Color

Two tiers — see **Naming** for the rules.

| Group | Tokens |
|---|---|
| Background | `bg-canvas` · `bg-surface` · `bg-surface-sunken` · `bg-surface-raised` · `bg-inverse` · `bg-overlay-hover` · `bg-track` · `bg-scrim` |
| Text | `text-primary` · `text-secondary` · `text-on-inverse` · `text-on-inverse-secondary` · `text-on-accent` |
| Border | `border-subtle` · `border-strong` · `border-on-inverse` |
| Accent | `accent-default` · `accent-hover` · `accent-subtle` |
| Status | `status-{success,warning,danger,info}-{fg,bg}` |
| Data | `data-1` · `data-2` · `data-3` |

**Dark theme** (`data-theme="dark"`) remaps every semantic token; primitives never change. Text meets 4.5:1 on its intended background in both themes.

## Typography

One family: **Space Grotesk** (Google Fonts, 300–700), falling back to `system-ui`. All numbers use `tabular-nums`. Line heights sit on the 4pt grid.

| Style | Size / line / weight | Use for |
|---|---|---|
| `display-lg` | 48 / 52 / 600 | Hero figures |
| `display-md` | 32 / 40 / 600 | Page title |
| `heading-lg` | 24 / 32 / 600 | StatCard value, prominent titles |
| `heading-md` | 20 / 28 / 600 | Section and dialog titles |
| `heading-sm` | 16 / 24 / 600 | Card titles |
| `body-md` | 14 / 20 / 400 | Default text, table cells |
| `body-sm` | 12 / 16 / 400 | Descriptions, metadata, hints |
| `label-md` | 14 / 20 / 500 | Buttons, nav, inputs, menu items |
| `label-sm` | 12 / 16 / 500 | Small buttons, field labels, table headers |
| `label-xs` | 11 / 16 / 600 | Badges, counts, initials |

Negative letter-spacing from `heading-md` up; default spacing below.

## Spacing and layout

**4pt grid**; `space-{n}` = n × 4px: `space-1` 4 · `space-2` 8 · `space-3` 12 · `space-4` 16 · `space-5` 20 · `space-6` 24 · `space-8` 32 · `space-10` 40 · `space-12` 48 · `space-16` 64.

| Where | Token |
|---|---|
| Gutter between cards | `space-4` |
| Card padding | `space-5` |
| StatCard padding | `space-4` |
| Dialog padding | `space-6` |
| Page side margins | `space-8` |
| Page title → content | `space-10` |
| Page bottom margin | `space-12` |

12-column grid, max width `size-content-max` (1440px). Reference layout: top bar (logo · NavTabs · search + actions) → page title → row of 4 StatCards → main card (8 cols) + side card (4 cols) → row of 3 cards or a Table.

Control heights: `size-control-xs` 24 · `sm` 32 · `md` 40 · `lg` 48.

## Radius

`radius-sm` 10 · `radius-md` 14 · `radius-lg` 24 · `radius-xl` 28 · `radius-full` 999.

## Motion

Motion only confirms feedback; it never decorates.

| Variable | Value | Use for |
|---|---|---|
| `--ease-out` | `cubic-bezier(.22, 1, .36, 1)` | All transitions |
| `--duration-fast` | 120ms | Press, hover |
| `--duration-base` | 200ms | State changes, opening menus and popovers |

- Press: `scale(.97)`. Overlays: fade + 4px slide. Dragged items: `shadow-lg`.
- Not used: magnetic effects, bounce, parallax, looping animation. Respect `prefers-reduced-motion`.

## Iconography

**Phosphor Icons — Regular** (MIT). Components embed the SVG paths inline (`viewBox 0 0 256 256`, `fill: currentColor`), class `ds-icon ds-icon--{xs|sm|md|lg}`.

- Sizes: `md` 20px (button md, nav, icon button, toast) · `sm` 16px (button sm, labels, badges, menu items) · `xs` 12px (badges, sort carets) · `lg` 24px (empty state).
- Color follows text (`currentColor`). Icons come before labels with a `space-2` gap.
- Regular weight only — no mixing with Bold or Fill. One exception: the selected state of a toggle may use Fill.
- A standalone icon needs an `aria-label`.

## Components

| Group | Components |
|---|---|
| Actions | Button · IconButton |
| Navigation | NavTabs · SegmentedControl |
| Forms | Input · Select · Checkbox |
| Data display | Badge · StatCard · Avatar · Table · TimelineBar · ProgressBar · Chart |
| Layout | Card |
| Overlays | Menu / Popover · Dialog |
| Feedback | Toast · EmptyState |

Only `tokens.css` + `components/bundle.css` are needed (plain HTML/CSS). Class naming is in **Naming**; copy rules are in **UX writing**.

**Not yet included:** Radio, Switch, Date picker, Tabs (in-page), Tooltip, Pagination, Skeleton.
