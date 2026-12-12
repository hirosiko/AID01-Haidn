# Naming

Naming rules for Core tokens and components. Every name is **kebab-case**, lowercase, in English.

## Color tokens — two tiers

**Tier 1 · Primitive** — raw values, `{hue}-{step}`.
- `neutral-0` … `neutral-1000` (steps of 50; higher = darker)
- `green-*`, `red-*`, `amber-*`, `blue-*` for signal colors
- Components never use primitives directly. Primitives are referenced only by semantic tokens.

**Tier 2 · Semantic** — `{category}-{role}-{variant}`.

| Category | Meaning | Examples |
|---|---|---|
| `bg` | Backgrounds and surfaces | `bg-canvas`, `bg-surface-raised`, `bg-scrim` |
| `text` | Text and icon color | `text-primary`, `text-on-inverse` |
| `border` | Borders, dividers | `border-subtle`, `border-strong` |
| `accent` | The system accent | `accent-default`, `accent-hover` |
| `status` | Signals | `status-danger-fg`, `status-danger-bg` |
| `data` | Chart series | `data-1`, `data-2` |

- `on-{x}` = used **on top of** background x (`text-on-accent`, `border-on-inverse`).
- Interaction states are the last segment: `-hover`, `-active`, `-disabled`.
- Status pairs: `-fg` (text, icon) and `-bg` (fill).

## Typography — `{role}-{size}`

Roles: `display` · `heading` · `body` · `label`. Sizes: `lg` · `md` · `sm` · `xs`.
- `display-*` = figures and page titles. `heading-*` = titles. `body-*` = reading text. `label-*` = text on controls (weight 500–600).
- Never name a style after where it is used (`kpi-value`, `card-title`) — put that in `usage`.

## Spacing — `space-{n}`

Value = **n × 4px** (`space-4` = 16px). Use only the steps in the scale; never add `space-4.5`.

## Size — `size-{target}-{scale}`

`size-control-xs/sm/md/lg` (24/32/40/48), `size-avatar-sm/md/lg`, `size-icon-sm/md`, `size-dialog-md`, `size-content-max`.

## Radius — `radius-{scale}`

`radius-sm/md/lg/xl/full`.

## Shadow — `shadow-{role}`

`shadow-ring` (inset edge), `shadow-sm`, `shadow-lg` (elevation), `shadow-accent` (primary button).

## Motion — CSS variables

`--ease-{curve}`, `--duration-{speed}`: `--ease-out`, `--duration-fast`, `--duration-base`.

## Components — CSS classes

Prefix `ds-`, BEM style:

| Pattern | Example |
|---|---|
| Block `ds-{component}` | `ds-stat-card` |
| Part `ds-{component}__{part}` | `ds-stat-card__value` |
| Variant `ds-{component}--{variant}` | `ds-button--primary`, `ds-button--sm` |
| State `is-{state}` | `is-active`, `is-checked`, `is-invalid`, `is-disabled` |

- Component names in docs are PascalCase (`StatCard`); in classes, kebab-case (`ds-stat-card`).
- Variants describe a role (`--primary`, `--danger`, `--inverse`), never a color (`--black`, `--red`).
- Parts are named by content (`__label`, `__value`, `__hint`), never by position (`__top`, `__left`).
- Icons: `ds-icon ds-icon--{size}`; Phosphor names stay as-is (`caret-down`, `dots-three`).
