# Theme log (v2)

Log of the changes and pending requests for `app/styles/namirial-theme.css` that came out of the docs work. Roberto: use this list to apply the correct additions to the theme. Update it whenever a docs change depends on the theme.

Source of truth: Figma "Design System 2026". Last updated: 2026-12-22.

## Already applied to `namirial-theme.css` (on request of the design lead)

| Date | What | Why |
|------|------|-----|
| 2026-12-14 | `.nm-toast--secondary / --accent / --info / --positive / --negative / --warning`: `--nm-toast-bg` is now `var(--theme-background)` (was `var(--callout-<intent>-background)`) | In Figma the toast fill is `theme/background` for every intent. Border, icon and text stay intent-colored (`callout-alt/*`) |


To review: check that the toast action buttons (`.nm-toast--<intent> .nm-button--ghost…`) still have enough contrast on `--theme-background`.

## Pending: not applied

### 1. Upload (new component, no tokens or classes in the theme yet)

The Upload docs page ([content/docs/v2/components/form/upload.mdx](content/docs/v2/components/form/upload.mdx)) is built from existing tokens, with docs-only classes in `app/styles/docs-showcase.css` (`.upload-drop*`, `.upload-files*`, `.upload-file*`). Figma nodes: "Upload-drag-n-drop" and "Upload File List Behaviour". Proposed theme additions, by Figma value:

- **Drop area** (`nm-upload` or similar): dashed `--border-regular` border in `--nm-input-border`, radius `--radius-xl`, fill `--theme-background`. Hover: `--nm-input-bg-hover`. Active (file dragged over): 2px ring in `--nm-input-active-ring`. Read-only: `--nm-input-bg-readonly`. No disabled state.
- **File list**: container fill `--theme-background`, border `--theme-border`, radius `--radius-lg`, padding `--spacing-sm`; rows 40px high with `--spacing-sm` gap; read-only fill `--theme-background-secondary`.
- **Row states**: warning and error use the Input feedback colors in Figma (`input/feedback-border` and the matching warning and error colors of Input). The docs currently use `--theme-foreground-warning` / `--theme-foreground-negative`. Both families already have light and dark values in the theme (700 in light, 200 in dark), so only the choice of token is open: pick one and use it for the new classes.
- **Warning tooltip**: Figma uses callout warning tokens (background warning-50, border warning-700, text warning-950, `shadow/first-floor`). Not shown in the docs demos yet.
- Typography: file name 16px, size 12px. Use Noto Sans (one Figma list style is bound to Open Sans by mistake).

When the classes exist: replace the docs-only rules in `docs-showcase.css` and update the "Implementation" and "Token reference" sections of the page, which today say the classes are not available.

### 2. Tag remove icon, hover

Figma has no hover state for the X (it uses `tag/foreground`). The CSS and the docs both keep `--nm-tag-remove-hover-fg` and the `:hover` rule, by decision of the design lead (2026-12-14). Nothing to do unless the decision changes.

### 3. Dialog shadow names

`--nm-dialog-shadow-2` exists in the CSS (modal, Figma `shadow/second-floor`) and `--nm-dialog-shadow` is the confirmation shadow (Figma `shadow/first-floor`). Both are `var(--theme-shadow)`. The docs now show both names. Optional: align the CSS names with Figma (`-first-floor` / `-second-floor`); this would also change the docs.

### 4. Close and toggle buttons: use the ghost icon-only Button

The X of Alert, Toast and Dialog and the collapse toggle of Dialog must be the ghost icon-only Button, size `xs` (24×24px), with the intent of the component (`secondary` for the `neutral` intent, `primary` for components without an intent):

```html
<button type="button" class="nm-button nm-button--ghost nm-button--{intent} nm-button--xs nm-button--icon-only" aria-label="Dismiss">
```

- **To remove from `namirial-theme.css`:** `.nm-alert__close`, `.nm-toast__close`, `.nm-dialog__close` and `.nm-dialog__toggle`, with their `svg`, `:hover` (opacity 0.7) and `:active` (opacity 0.5) rules. Button covers size, shape, color and states.
- The docs pages no longer use these four classes. Do not add them back next to the Button classes: they override the corner radius and icon size and add the opacity on top of the ghost hover.
- The extra `margin-inline-start` of the Alert close goes away with the rule: the Alert's own `gap` is enough.
- The icon goes from 24px to 16px (`--size-element-sm`), the `xs` Button icon size.
- No new tokens: the existing `--nm-button-ghost-{intent}-fg` and `--nm-button-{intent}-hover-*` / `-active-*` / `-fg` tokens apply.

### 5. Tag remove button: no hover style

`.nm-tag__remove` is a button that exists only as a child of Tag (not the Button component) and has no hover style.

- **To remove from `namirial-theme.css`:** the `.nm-tag__remove:hover` rule, its `transition: color` on `.nm-tag__remove`, and the `--nm-tag-remove-hover-fg` token (light, dark and `nm-tag--secondary`).
- Until then the docs cancel the hover in `app/styles/docs-showcase.css`; remove that override afterwards.

### 6. Neutral Alert and Message

New `.nm-alert--neutral` and `.nm-message--neutral` classes, built on the secondary callout tokens. No new tokens: they reassign the component tokens as below. The docs define them in `app/styles/docs-showcase.css`; remove that block once they are in the theme.

| CSS token | Figma name it points to | Value | Light | Dark |
| --- | --- | --- | --- | --- |
| `--nm-alert-bg` | callout/secondary/background | `--callout-secondary-background` | neutral-50 | neutral-800 |
| `--nm-alert-border` | callout/secondary/additional | `--callout-secondary-additional` | neutral-800 | neutral-50 |
| `--nm-alert-fg` | callout/secondary/foreground | `--callout-secondary-foreground` | neutral-800 | neutral-50 |
| `--nm-message-additional` | callout/secondary/additional | `--callout-secondary-additional` | neutral-800 | neutral-50 |
| `--nm-message-fg` | callout/secondary/foreground | `--callout-secondary-foreground` | neutral-800 | neutral-50 |

- A plain `.nm-link` inside them, and inside a primary (default) or `.nm-toast--secondary` toast, takes the `--nm-link-neutral-*` tokens.
- Close button of the neutral Alert: ghost icon-only Button, `secondary` (as in Figma).

### 7. Links in Alert and Message: use the Link

Alert, Message and Toast use `.nm-link`, which takes the color of the component.

- **To remove from `namirial-theme.css`:** `.nm-alert__link` and `.nm-message__link`, with their `:hover` rules.
- **To add with `.nm-link`:** a reset for `button.nm-link` (no appearance, background, border or padding; inherited font size and line height), the button styled as a link, for components that can't visually take a Button as a child (actions such as Undo in Alert and Message).

## Docs-only changes already made (no theme impact, for reference)

- Tag and Badge: dark theme text, index colors (`--tag-badge-index-N-soft/solid`, `--tag-badge-foreground-alt`, `--theme-foreground`), as in Figma.
- Toast: page text aligned with Figma (fill `--theme-background`, border intent-colored).
- Dialogs: shadow tables corrected and Figma names added.

## Input and Code: open points found while checking the docs (2026-12-14)

- **Input status icon:** docs and sandbox use `.nm-input__icon-status`, but the theme has no rule for it (it exists only in `archived/_namirial-theme.css`). Only `.nm-input__icon-leading` / `.nm-input__icon-trailing` are styled. Add `.nm-input__icon-status` (same size per input size, color `--nm-input-icon`) or change the docs.
- **Input icon colors with intent:** `.nm-input--error / --warning / --success` reassign `--nm-input-icon`, and leading, trailing and clear icons use it, so they change color with the intent. Docs and the skill say they stay neutral (`--nm-input-text`). Decide which is right; if neutral, give the status icon its own token.
- **Code cell size:** the theme matches Figma for the cell (`.nm-code` sm 32x40, `.nm-code--lg` 40x48). The docs page said 32px at every size and is now fixed.
- **Code digit text (lg):** `.nm-code--lg` sets `--nm-code-text: var(--font-size-175)` (28px), but in Figma the lg instance (node 10162:17585) renders 20px, bound to `stone/code-input/text`. The variable `input/code/text` (lg = 28) is not the one applied. Align the theme to 20px, or confirm that 28 is intended. The docs say 20px on both sizes.
- **Code cell radius:** Figma binds `radius/xs` (10px) on both sizes; the theme and the docs use `--radius-2xs` (8px). To check with the design lead.
- **Phone input:** it is an Input group in Figma (`Input-group`: Input+Button, Button+input, Button+input+button). The theme has the `.nm-input__container--combo` base. The docs have no Input group section yet.

## Message and Alert: only four intents (2026-12-14)

Decision of the design lead: Message and Alert have only four intents (`info`, `positive`, `warning`, `negative`). The seven Figma variants (primary, secondary, accent too) exist only because Figma cannot make components with fewer variants. Toast keeps seven intents. The docs now say four for Message and Alert, and that the intent class is required (no variant without an intent). The theme still defines all seven classes for `.nm-alert--*` and `.nm-message--*`, and the base `.nm-alert` and `.nm-message` rules still render a style when no modifier is set. Decide whether to remove `primary`, `secondary` and `accent` for these two components and whether to keep a style for the bare class.

## Sidenav: tokens and classes missing from the theme (2026-12-14)

The Sidenav page is written from the skill and Figma (node 1710:18563). The theme has no side-nav tokens or classes, so the demos use docs-only rules (`.sidenav*` in `docs-showcase.css`) that reuse existing tokens. The token reference on the page is correct and carries no note: this note is for Rob.

Reused today (same palette steps as Figma `side-nav-element/*`): `--nm-dropdown-item-hover-bg` (hover fill and border), `--nm-dropdown-item-active-bg` (selected fill, open group, flyout), `--nm-dropdown-item-active-fg` (selected label, icon, indicator), `--theme-border`, `--theme-foreground`, `--theme-foreground-muted`, `--theme-shadow-layout`, `--theme-shadow`, `--logo-tag-background`, `--logo-tag-foreground`.

To add to the theme if the component ships:

- `--nm-side-nav-*` tokens: foreground, hover (bg, border, fg), selected (bg, border, fg).
- Classes for: panel (full height, anchored left, expanded 256px / collapsed 88px, `shadow/layout`), logo area and tag, collapse/expand toggle (40x40, absolute, 68px from the top, 14px inside the right edge), item (40px, indicator slot 4x24, radius `--radius-xs`), group (one container for parent and sub-items; the parent is never selected, its label is Bold), sub-item (32px), divider with label, collapsed tooltip and flyout (pointer on the left).
- Indicator: one element, absolute, 8px from the left edge of an item and 12px for a sub-item; 4x4 on hover, 2x24 selected, 0.3s transition. Only one item is selected and only one is hovered at a time; in the collapsed view the parent icon of a selected sub-item looks selected.
- Back to main: only in a deeper sidenav; it is a plain ghost Button, no sidenav class needed.
- Logo: the Figma logo is filled with `theme/visual/logo/neutral`, which is not synced to the theme (the `theme/visual/*` group is not exported yet). The demos use `--theme-foreground` (same value in light, #090908). Check the dark value before adding a token.
- Tokens to add (Figma `side-nav-element/*`, Component collection, so `--nm-side-nav-element-*` referencing `--palette-*`; light / dark):

  | Token | Figma variable | Light | Dark |
  |---|---|---|---|
  | `--nm-side-nav-element-foreground` | side-nav-element/foreground | surface-900 | surface-50 |
  | `--nm-side-nav-element-hover-foreground` | side-nav-element/hover/foreground | surface-900 | surface-50 |
  | `--nm-side-nav-element-hover-background` | side-nav-element/hover/background | neutral-100 | neutral-800 |
  | `--nm-side-nav-element-hover-border` | side-nav-element/hover/border | neutral-100 | neutral-800 |
  | `--nm-side-nav-element-selected-foreground` | side-nav-element/selected/foreground | accent-900 | accent-50 |
  | `--nm-side-nav-element-selected-background` | side-nav-element/selected/background | neutral-50 | neutral-950 |
  | `--nm-side-nav-element-selected-border` | side-nav-element/selected/border | neutral-100 | neutral-800 |

## Pager: tokens and classes missing from the theme (2026-12-14)

The Pager page is written from the skill and Figma (node 3207:9300). The theme has no `nav-element/*` tokens or pager classes. The demos use docs-only rules (`.pager*` in `docs-showcase.css`) that reuse the dropdown item tokens (`--nm-dropdown-item-hover-bg`, `--nm-dropdown-item-active-bg`, `--nm-dropdown-item-active-fg`), `--theme-background`, `--theme-border` and `--theme-background-secondary`; the four controls are ghost icon-only Buttons.

To add if the component ships: `--nm-nav-element-*` (or `--nm-pager-*`) tokens (foreground, border, hover bg/border/fg, selected bg/border/fg), a `.nm-pager` class with the five sizes (item height 24/32/40/48/56, radius, text, icon, gap) and `.nm-pager__page` with hover and selected states, and the page footer (64px, `--theme-background-secondary`).
- Pager shape (Figma node 3207:9579): page items are separate boxes with a gap; only the outer corners of the first (left) and the last (right) item are rounded with the size radius, middle items are square. Item sizes (W×H): xs 20×20, sm 32×30, md 40×40, lg 48×44, xl 56×48. Controls are square buttons (24/32/40/48/56), grouped in pairs with no gap.
- Tokens to add: the `nav-element/*` set, shared with Tabs (see the Tabs entry).

## Tabs

The theme has no tabs tokens or classes. The docs page uses docs-only `.tabs*` rules (docs-showcase.css) built from existing tokens.

- Figma `nav-element/*` (shared with Pager): `nav-element/border` (neutral-100/800), `nav-element/hover/background` (neutral-100/800), `nav-element/selected/background` (neutral-50/950), `nav-element/foreground`. The demos map them to `--theme-border`, `--nm-dropdown-item-hover-bg` and `--nm-dropdown-item-active-bg/fg`, which resolve to the same palette steps.
- Geometry to turn into classes: item 44px high, padding `spacing/2xs`, inner row 32px high with 4×24 select indicator, 24px icon, gap `spacing/xs`, right padding `spacing/sm`, radius `radius/lg` on the top corners only, bottom border `border/bold`. Icon-only item 60px wide.
- States: default Regular; hover SemiBold, fill = border = hover background, 4×4 indicator; selected Bold, accent-900/50 label and bottom border.
- Open point: overflow behavior with many tabs is not drawn in Figma, so the page does not describe it.
- Tokens to add (shared by Tabs and Pager; Figma `nav-element/*`, Component collection, so `--nm-nav-element-*` referencing `--palette-*`; light / dark):

  | Token | Figma variable | Light | Dark |
  |---|---|---|---|
  | `--nm-nav-element-foreground` | nav-element/foreground | surface-900 | surface-50 |
  | `--nm-nav-element-border` | nav-element/border | neutral-100 | neutral-800 |
  | `--nm-nav-element-hover-foreground` | nav-element/hover/foreground | surface-900 | surface-50 |
  | `--nm-nav-element-hover-background` | nav-element/hover/background | neutral-100 | neutral-800 |
  | `--nm-nav-element-hover-border` | nav-element/hover/border | neutral-100 | neutral-800 |
  | `--nm-nav-element-selected-foreground` | nav-element/selected/foreground | accent-900 | accent-50 |
  | `--nm-nav-element-selected-background` | nav-element/selected/background | neutral-50 | neutral-950 |
  | `--nm-nav-element-selected-border` | nav-element/selected/border | accent-900 | accent-50 |

## Table

The theme has no table tokens or classes. The docs page uses docs-only `.tbl*` rules (docs-showcase.css) on semantic palette steps.

- Tokens to add (Figma `table/*`): `table/border` (surface-300/700), `table/header` (surface-200/800), `table/header-secondary` (subtitle row, surface-100/800), `table/row/hover/background` (surface-200/800), `table/row/locked/background` (surface-100/900). Then `--nm-table-*` component tokens.
- Full list (Figma `table/*`, Theme collection, so a semantic group `--table-*` referencing `--palette-*`; light / dark):

  | Token | Figma variable | Light | Dark |
  |---|---|---|---|
  | `--table-border` | table/border | surface-300 | surface-700 |
  | `--table-header` | table/header | surface-200 | surface-800 |
  | `--table-header-secondary` | table/header-secondary | surface-100 | surface-800 |
  | `--table-row-hover-background` | table/row/hover/background | surface-200 | surface-800 |
  | `--table-row-locked-background` | table/row/locked/background | surface-100 | surface-900 |
- Geometry for the classes: container radius `radius/xl` and 1px border, header and rows 56px, subtitle row 32px, cell padding `spacing/md`, checkbox column 56px, header 16px SemiBold, main text 14px SemiBold, secondary 12px Regular, hover indicator 4×4 about 6px from the left.
- Figma notes: the empty search state has a typo ("No search search result"); the old hex #E9EBF9 in a note is ignored.
- Open point: the hover rule (only rows that lead to a detail page) comes from a Figma note and is written on the page; confirm it.
- Open point: `table/row/hover/background` is also used by the List. Decide whether to generalize it to a shared `row/hover/background` (see the List entry).

## Tree view

The theme has no tree classes. The docs page composes the rows from existing classes plus docs-only `.tree*` rules (docs-showcase.css): ghost xs Buttons for the arrow (24×24, 16px icon) and the label (12px SemiBold, `--radius-full`), a solid primary xs Button for the active label, and `nm-badge--secondary` for the count (checked: it resolves to Figma badge/background neutral-50/800, foreground neutral-950/50, border white/surface-950).

- Classes to add: tree item row (24px high, 16px indent per level, leaf keeps the 24px arrow space), arrow, label (active and not active), badge slot (right-aligned, 16px gap `--spacing-md` to the label in Figma).
- Verified in Figma: indent is `--spacing-md` (16px) per level (level 2 is `--spacing-xl`, 32px). Not verified: hover state, active state in dark, focus ring, open/close animation, long labels.
- Tokens to add: none. It reuses the ghost and primary Button tokens and the Badge tokens.

## Collapse

The theme has no collapse classes. The docs page uses docs-only `.acc*` rules (docs-showcase.css). Do not name the class `.collapse`: Tailwind defines `.collapse { visibility: collapse }` and the item disappears.

- Classes to add: header (min 48px, padding spacing/xs, gap spacing/xs; optional leading and trailing 24px slots; eyebrow and subtitle 12px Regular in `--theme-foreground-secondary`, header 16px SemiBold), chevron (down closed, up open), body (padding spacing/sm, gap spacing/xs), stack (2px gap, `spacing/4xs`, no border or line). Fill `--theme-background`, square corners.
- Not fixed by the component: hover and focus (header and body accept any content; the header may be fully clickable or have its own actions), single vs multiple open (depends on the case). Animation not defined.
- Tokens to add: none. It uses `--theme-background`, `--theme-foreground` and `--theme-foreground-secondary`. The card variant also uses `--theme-border` and `--radius-lg`, which exist.

  | Token | Figma variable | Light | Dark | State |
  |---|---|---|---|---|
  | `--theme-background` | theme/background | surface-50 | surface-900 | exists (fill) |
  | `--theme-foreground` | theme/foreground | surface-900 | surface-50 | exists (text, chevron) |
  | `--theme-foreground-secondary` | theme/foreground-secondary | neutral-700 | neutral-300 | exists (eyebrow, subtitle) |
  | `--theme-border` | theme/border | neutral-100 | neutral-800 | exists (card variant border) |
  | `--radius-lg` | radius/lg | 20px | same | exists (card variant corners) |

- Card variant (from the Wallet "Collapse" instance): 1px `theme/border` border and `radius/lg` corners, used by itself and not stacked. To check in the Figma library: whether it is a variant of the component or an override on the Wallet instances. The Figma code gives 16px as a fallback value for `radius/lg`, but the theme value is 20px.

## Filters

The theme has no filter classes. The docs page uses docs-only `.flt*` rules (docs-showcase.css) on the secondary Button tokens; Add filter is a secondary sm Button with a leading `sliders-horizontal` icon, Reset a ghost primary sm Button.

- Classes to add: filter chip (32px high, padding spacing/xs, gap 6px, 14px Regular, 1px border, chevron 16px; default, hover and active fills = `--nm-button-secondary-default/hover/active-bg`; applied = active fill), list layout (flex-wrap, 2px gap between filters, 4px between wrapped lines; first filter left corners and last filter right corners `radius/xs` 10px, corners facing another filter `radius/5xs` 2px, a lone filter all 10px; Add filter and Reset sit at the end of the list, Reset only when at least one filter is applied), filter dropdown footer (48px, ghost "Clear selection" + count) and date quick ranges (secondary sm buttons, selected = active fill + check), applied value slot (Tag primary, Badge primary "+1" for multiple choices).
- Applied value: in Figma the Tag instance has the variable modes Component intent = Primary and double-dimension = sm, and the Badge has Component intent = Primary. In code: `nm-tag nm-tag--primary` (default size) and `nm-badge nm-badge--primary`. The Figma "Position=Middle/Right" corner radius reads 2px on the top-left corner only.
- Tokens to add: none. It reuses the secondary Button, Dropdown, Tag, Badge and Input tokens.

## Card and Action card

- Pages: `content/docs/v2/components/wrapper/card.mdx` and `action-card.mdx` (two pages). Figma nodes: Card 5206-2260 (Default 5206-2225, With Cover 7460-18976, Compact 5744-2798), Action card 5263-11264, nested_card_element 5196-11323.
- Card classes to add: optional border (all three variants, a modifier) 1px, color by intent: `--callout-{primary|accent|info|positive|negative|warning}-additional` (secondary is the same as primary, so it is not documented) (Figma `callout-alt/additional`, not `theme/border`; primary = dark neutral is the default), shadow `0 4px 16px --theme-shadow`, fill `--theme-background`; Default 246px, radius `radius/xl`, padding `spacing/md`, header 56px, footer 64px, lines between parts `--theme-border`; With cover = 120px image slot instead of the header; Compact 230px, radius `radius/lg`, padding 8px, header 40px, footer 48px, no lines between parts (the Figma header and footer have no strokes).
- Action card classes to add: Expanded 528px / Compact (icon over title), radius `radius/xs`, padding 16px, states default / hover / selected / active, action element slot (Radio or Click2go arrow, 24px). Figma strokes: default and hover `theme/border`, selected `checkbox/yes/border`, active `theme/foreground-highlight` (Active text stays `theme/foreground` / `theme/foreground-secondary`: green only on the border and the radio bullet); fills: `theme/background`, `theme/background-emphasis`, `theme/background`, `theme/background-accent`.
- Action card behaviors: Radio (select, then a submit button; Active is also the selected card under the pointer, "Selected hover") and Click2go (one click goes to the next step: hover and active as a button, no selected state). Compact works as a hidden radio (with submit) or as Click2go (without), the action details slot accepts extra content.
- Token mismatch to check: Figma uses `theme/background-emphasis` for the hover fill, but `namirial-theme.css` has `--theme-background-highlight` with the same values (neutral-50 light, neutral-950 dark). The docs use `--theme-background-highlight`.
- The description under the card title (hidden by default) is documented as optional without a size (not read).
- Tokens to add: none. Everything exists in the theme (`--callout-*-additional`, `--theme-*`, `--nm-checkbox-checked-border`, `--nm-button-ghost-accent-fg`). Only the naming mismatch above (`theme/background-emphasis` vs `--theme-background-highlight`) needs a decision.

## Drawer

- Page: `content/docs/v2/components/wrapper/drawer.mdx` (replaces the placeholder). Figma section 5263-12159: 8 variants (right, left, top, bottom × Default, Large).
- Classes to add: drawer panel anchored to an edge, full height (right/left) or full width (top/bottom); width `--size-layout-md` 480 / `--size-layout-xl` 800, height `--size-layout-sm` 320 / `--size-layout-lg` 560; square corners; fill `--theme-background`, no border around the panel (only the header bottom line and the footer top line, `--theme-border`), shadow `shadow/first-floor`; header 58px (padding `spacing/md`, title `font-size-xl` SemiBold, close icon 24px), content slot (padding `spacing/lg`, 14px `--theme-foreground-muted`, scrolls), footer 56px (buttons sm, secondary + primary, gap 12px, right aligned, up to three); blanket `--theme-blanket` over the whole window.
- Header and footer are outside the content slot, so only the content scrolls. The enter/leave animation is not defined in Figma (no duration or curve). Closing from the blanket depends on the case (not with unsaved changes).
- The docs demos show the window mock scaled with CSS `zoom`.
- Tokens to add: none. It uses `--size-layout-sm/md/lg/xl`, `--theme-blanket`, `--theme-background`, `--theme-border`, `--theme-shadow`, `--theme-foreground`, `--theme-foreground-muted`, `--spacing-*` and `--font-size-xl`, which all exist.

## Steps

- Page: `content/docs/v2/components/process/steps.mdx`. Figma section "Steps" 2622-3381 (components Step 2604-8250, Steps 5326-527).
- Tokens: the theme has NO process tokens. Figma has ten `process/*` variables (Theme collection): `process/rest`, `process/active`, `process/step/{active,done,next,hover}/{background,border}`. Values in the page's token table (light/dark palette steps). They need to be added to `namirial-theme.css` (e.g. `--process-*`) when the user asks; the docs demos map them to `--palette-*` in `docs-showcase.css` (`.stp-list`).
- Tokens to add to `namirial-theme.css` (semantic group `--process-*`, name = Figma path with `/` replaced by `-`, each referencing a `--palette-*` token, light / dark):

  | Token | Figma variable | Light | Dark |
  |---|---|---|---|
  | `--process-rest` | process/rest | `--palette-neutral-200` | `--palette-neutral-500` |
  | `--process-active` | process/active | `--palette-accent-700` | `--palette-accent-300` |
  | `--process-step-active-background` | process/step/active/background | `--palette-accent-300` | `--palette-accent-700` |
  | `--process-step-active-border` | process/step/active/border | `--palette-accent-800` | `--palette-accent-100` |
  | `--process-step-done-background` | process/step/done/background | `--palette-accent-50` | `--palette-accent-950` |
  | `--process-step-done-border` | process/step/done/border | `--palette-accent-600` | `--palette-accent-400` |
  | `--process-step-next-background` | process/step/next/background | `--palette-neutral-200` | `--palette-neutral-900` |
  | `--process-step-next-border` | process/step/next/border | `--palette-neutral-900` | `--palette-neutral-100` |
  | `--process-step-hover-background` | process/step/hover/background | `--palette-accent-100` | `--palette-accent-900` |
  | `--process-step-hover-border` | process/step/hover/border | `--palette-accent-800` | `--palette-accent-200` |

  The Timeline uses `process/rest` and `process/active` too (no other new tokens).
- Classes to add: step list (vertical / horizontal), step with badge 24px (radius full, 1px border), title 18px (Bold when current), description 16px `--theme-foreground-muted`, line 2px with flexible length (it follows the height or the width of the step; the last step has no line). Vertical: gap 12px between badge and text. Horizontal: badge + title + line on one row (gap 8px), description below with 32px left indent.
- States: current, done (shows the number, no check mark), next, hover (only for done and next, only when the wizard allows going back and forth). Content variants: number only, number and title, complete.
- Open: full-width horizontal Steps (long connecting lines) is left as a free choice of the product.

## Timeline

- Page: `content/docs/v2/components/process/timeline.mdx` (replaces the placeholder). Figma: component Timeline 2636-4004 and nested_timeline-item 2603-8040 (states Done, Current, Next, Ellipsis, Icon), in the "Steps" section 2622-3381.
- Tokens to add: none beyond the Steps ones. The Timeline uses only `process/rest` (`--process-rest`) and `process/active` (`--process-active`), listed in the Steps entry, plus `--theme-background`, `--theme-foreground`, `--theme-foreground-muted`.
- Classes to add: item (row, gap `spacing/sm` 12px), timestamp (12px SemiBold, optional), marker column with dot 12px (`size/element/xs`, radius full, 1.5px ring) or icon 16px, line 2px (`size/element/4xs`, flexible, `process/rest`), content (gap `spacing/3xs`, padding-bottom `spacing/sm`; timestamp padding-bottom `spacing/md`): title 16px (SemiBold when Done), description 14px `--theme-foreground-muted`, slot "Alternative content". Ellipsis: title 14px muted, no description. Current: ring `process/active` + inner dot 4px (`size/element/3xs`).
- Verified in Figma: the last item has no Line node (also an Ellipsis at the end). Ellipsis is a group that stands for several items when there are many (confirmed by the design lead): first items, Ellipsis, then the items around the current one and the last one.
- Ellipsis marker is a dashed ring (dash 2, gap 2). Ellipsis title is the count of grouped items (Figma example "+3"). Not verified in Figma: hover/focus. Timestamp and content columns are as wide as their widest content (CSS grid with subgrid, so all items share the column widths).
- Ring thickness: Figma uses 1.5px; the docs use 2px (the design lead found 1.5px too thin). Decide whether to align Figma or keep 2px in the theme. The line overlaps the top of its dot by 2px (Figma Done has gap -2) and ends exactly where the next dot starts.

## Progress

- Page: `content/docs/v2/components/process/progress.mdx` (replaces the placeholder). Figma frame 10236-539 ("Progress"): a draft, not a component: two unnamed frames (light and dark background) with two bars each, 0% and 20%.
- Figma facts: bar 12px high, radius full (`radius/full`), 1px inside border, track fill `palette/neutral/neutral-50`, border `color/basic/basic-900-50`, fill `palette/accent/accent-600` (rectangle clipped by the bar, so the right end is straight; hidden at 0%), label 14px Regular `theme/foreground`, gap `spacing/xs` (8px). The bar takes the width left by the label.
- It is NOT themed in Figma: the dark frame uses the same primitives (no dark values, only the label follows `theme/foreground`). The bars are bound to primitives, there is no semantic variable. The docs reproduce this.
- Tokens to add: the theme has no Progress tokens. Decision needed from the design lead before adding any: either keep primitives (no new token) or define semantic `--process-progress-*` variables (track, border, fill) with dark values. Not invented here. `color/basic/basic-900-50` is not in the theme (only `--color-basic-900`); the docs approximate it with `--palette-surface-900` at 50% (`color-mix`). The real value was not read.
- Classes to add: `.progress` row (gap 8px), bar 12px (track, 1px border, fill), label 14px.
- Not in Figma, written in the page as docs guidance: do/don't (value next to the bar), accessibility (progressbar role). No indeterminate state, no other values or sizes, no intents (error, success) in Figma.

## Avatar

- Page: `content/docs/v2/components/data-display/avatar.mdx` (replaces the placeholder). Figma section "Avatar component" 10295-171 (component Avatar 10295-156, states Default, hover, Active, Read-only; light and dark frames).
- Figma facts: 40px circle (`size/element/2xl`, `radius/full`), horizontal padding 8px, one initial, Noto Sans 20px SemiBold (`size/3xs`). Active adds a 2px ring in `input/active` (same as `--nm-input-active-ring`). One size only.
- Tokens to add to `namirial-theme.css` (semantic group `--avatar-*`, name = Figma path with `/` replaced by `-`, each referencing a `--palette-*` token, light / dark; checked against the hex values Figma reports for each mode):

  | Token | Figma variable | Light | Dark |
  |---|---|---|---|
  | `--avatar-background` | avatar/background | `--palette-accent-900` | `--palette-accent-100` |
  | `--avatar-foreground` | avatar/foreground | `--palette-accent-200` | `--palette-accent-800` |
  | `--avatar-hover-background` | avatar/hover/background | `--palette-accent-950` | `--palette-accent-50` |
  | `--avatar-active-background` | avatar/active/background | `--palette-accent-800` | `--palette-accent-200` |
  | `--avatar-read-only-background` | avatar/read-only/background | `--palette-neutral-100` | `--palette-neutral-900` |
  | `--avatar-read-only-foreground` | avatar/read-only/foreground | `--palette-accent-900` | `--palette-accent-100` |

- Classes to add: `.nm-avatar` (40px, `--radius-full`, padding `--spacing-xs`, 20px SemiBold, centered initial), states hover and active (active: 2px ring `--nm-input-active-ring`), `.nm-avatar--readonly` (no hover, active or pointer cursor). The docs use docs-only `.avt*` rules (docs-showcase.css) that map the tokens above locally; replace them when the classes exist, and update the "Implementation" and "Token reference" sections of the page.
- Sizes (Figma, 2026-12-15): `xs` 24, `sm` 32, `md` 40 (default), `lg` 48, `xl` 56; initial font size from the Figma variable `avatar/font-size` = 12, 18, 24, 28, 32 (`--font-size-xs`, `-lg`, `-150`, `-175`, `-200`). Classes to add: `.nm-avatar--xs/--sm/--lg/--xl` (md is the base). The docs describe the usage of `xs`, `sm` and `md` only; `lg` and `xl` are listed without usage guidance, by decision of the design lead.
- Radius: Figma binds `button/full-radius/corner` (999px) instead of `radius/full`; same value as `--radius-full`, which the docs and the theme's full-radius buttons use. The theme has no separate token for it.
- Width is fixed (not hug): one or two letters are allowed. The docs drop the 8px horizontal padding of Figma so two letters stay centered.
- Signed-in user (user menu, from the Design System LAB file, section "User menu - Final" 690-138833): docs-only `.avt-user*` rules. The menu uses the default (md, 40px) avatar. No new tokens.
- Not in Figma: focus ring (the docs use `--theme-focus`), image avatars, other sizes.

## List

- Page: `content/docs/v2/components/data-display/list.mdx` (replaces the placeholder). Not taken from a Figma frame yet: it follows the Ant Design Listy model (rows with free content, groups with sticky headers) and the decisions of the design lead. The docs use docs-only `.lst*` rules (docs-showcase.css); the theme has no list classes.
- Tokens: the list needs **one token that is not in `namirial-theme.css` yet**, the row hover fill. The others already exist.

  | Token | Figma variable | Light | Dark | State |
  |---|---|---|---|---|
  | `--table-row-hover-background` | table/row/hover/background | surface-200 | surface-800 | **to add** (already listed in the Table entry) |
  | `--theme-border-soft` | theme/border-soft | surface-300 | surface-700 | exists (divider) |
  | `--theme-background` | theme/background | surface-50 | surface-900 | exists (rows, group header) |
  | `--theme-foreground` | theme/foreground | surface-900 | surface-50 | exists (text) |
  | `--theme-foreground-muted` | theme/foreground-muted | see theme CSS | see theme CSS | exists (second line, group header label) |
  | `--spacing-md` | spacing/md | 16px | same | exists (side padding, default vertical padding, gap before the end slot) |
  | `--spacing-xs` | spacing/xs | 8px | same | exists (compact vertical padding) |
  | `--theme-background-accent` | theme/background-accent | accent-50 | accent-950 | exists (flagged row fill) |
  | `--theme-border` | theme/border | neutral-100 | neutral-800 | exists (lines above and below the flagged row) |
  | Dot of the flagged row | badge/dot | see Badge | see Badge | exists as `--nm-badge-dot` (Badge `--dot` variant) |
  | `--spacing-3xs` | spacing/3xs | 4px | same | exists (gap between primary text and second line) |
  | `--radius-2xs` | radius/2xs | 8px | same | exists (outer border corners) |

- Open point, to decide with the design lead: **generalize the hover token**. The List reuses the Table value as is, so the token is not specific to the table. Proposal: one shared token `row/hover/background` in Figma (Theme collection, light surface-200, dark surface-800), which gives `--row-hover-background` in the theme, referenced by both the Table and the List (and by any future component with hoverable rows). The Table entry would then list `--row-hover-background` instead of `--table-row-hover-background`. Until it is decided, the List page names `--table-row-hover-background`.
- Not from Figma, to confirm: group header (SemiBold 12px label, `--spacing-xs` above and below, `--spacing-md` at the sides, same fill as the rows), divider only between rows (none above the first or below the last), and the hover indicator (4×4, same as the Table).
- Decided with the design lead: **row preset** = primary text (SemiBold 14px) + optional second line (12px, muted, text or status) + optional end slot (Tag, Button, link, Radio, Checkbox). **Two sizes**: default (`--spacing-md` above and below) and compact (`--spacing-xs`), taken from the Wallet (rows 16px), the Sign App (about 7px) and the ECM messages table (8px). **Border less** option: no outer border and no dividers, background kept. Default has the outer border (`--theme-border-soft`, `--radius-2xs`).
- **Flagged row** (from the ECM "Unread table" frame, header ignored): `--theme-background-accent` fill, `--theme-border` lines above and below, Badge dot in the end slot. The Figma frame also sets the text of the flagged rows in SemiBold and the others in Regular; the docs leave the text weight to the content. Open: hover on a flagged row, and the name (chosen with the design lead).
- Open points: the keyboard behavior of the "focusable row" option (principle only on the page, no keys), the outer border values (docs-only, not from Figma).

## Link

- Page: `content/docs/v2/components/navigation/link.mdx` (first page of Navigation). Not taken from a Figma frame: it follows the "Link test page" HTML of the design lead (SemiBold, underline stays and thickens from 1px to 2px on hover and active). The docs use docs-only rules in `app/styles/docs-showcase.css` (end of the file): the `--nm-link-*` tokens and the `.nm-link` and `.nm-link--standalone` classes. The theme has no link tokens or classes yet.
- **Weight:** SemiBold in regular text; in text that is already bold the link inherits the weight (`strong .nm-link`, `b .nm-link` and headings: `font-weight: inherit`), to add with `.nm-link`.
- **No visited state**: a visited link looks like any other (visited = Link, decided with the design lead), so there are no `-visited-fg` tokens. In the docs the states have the HTML/CSS names: Link, Hover, Active, Focus.
- **Three cases:** the base link is accent; `.nm-link--neutral` is for stand-alone exceptions such as "Forgot password?"; a link inside a component takes the color of the component (neutral and accent included). There is no primary or secondary link. The feedback colors (info, positive, warning, negative) exist only inside feedback wrappers.
- Tokens: the link needs **18 new tokens**, three states (link, hover, active) for each of the six intents (accent, neutral and the four feedback ones). The names are proposed (CSS name = Figma path with `/` replaced by `-`; the Figma variables are not created yet). All of them reference `--palette-*`, with different steps in light and dark.

  | Token | Figma variable (proposed) | Light | Dark | State |
  |---|---|---|---|---|
  | `--nm-link-accent-fg` | link/accent/link | accent-800 | accent-200 | **to add** |
  | `--nm-link-accent-hover-fg` | link/accent/hover | accent-950 | accent-50 | **to add** |
  | `--nm-link-accent-active-fg` | link/accent/active | accent-900 | accent-100 | **to add** |
  | `--nm-link-neutral-fg` | link/neutral/link | neutral-800 | neutral-200 | **to add** |
  | `--nm-link-neutral-hover-fg` | link/neutral/hover | neutral-950 | neutral-50 | **to add** |
  | `--nm-link-neutral-active-fg` | link/neutral/active | neutral-900 | neutral-100 | **to add** |
  | `--nm-link-info-fg` | link/info/link | info-800 | info-200 | **to add** |
  | `--nm-link-info-hover-fg` | link/info/hover | info-950 | info-50 | **to add** |
  | `--nm-link-info-active-fg` | link/info/active | info-900 | info-100 | **to add** |
  | `--nm-link-positive-fg` | link/positive/link | positive-800 | positive-200 | **to add** |
  | `--nm-link-positive-hover-fg` | link/positive/hover | positive-950 | positive-50 | **to add** |
  | `--nm-link-positive-active-fg` | link/positive/active | positive-900 | positive-100 | **to add** |
  | `--nm-link-warning-fg` | link/warning/link | warning-800 | warning-200 | **to add** |
  | `--nm-link-warning-hover-fg` | link/warning/hover | warning-950 | warning-50 | **to add** |
  | `--nm-link-warning-active-fg` | link/warning/active | warning-900 | warning-100 | **to add** |
  | `--nm-link-negative-fg` | link/negative/link | negative-800 | negative-200 | **to add** |
  | `--nm-link-negative-hover-fg` | link/negative/hover | negative-950 | negative-50 | **to add** |
  | `--nm-link-negative-active-fg` | link/negative/active | negative-900 | negative-100 | **to add** |

- Existing tokens used: `--font-weight-semibold`, `--border-regular` (underline 1px), `--border-bold` (2px: hover and active underline, focus outline and its offset), `--radius-5xs` (2px, corners of the focus outline), `--spacing-3xs` (underline offset 4px and icon gap), `--size-element-xs` (12px external link icon), `--size-element-3xl` and `--size-element-lg` (48px minimum width and 24px minimum height of `.nm-link--standalone`), `--theme-focus` (focus ring), `--font-family`. No raw values are left in the docs rules.
- **Feedback links are automatic**: a plain `.nm-link` inside `.nm-alert`, `.nm-toast` or `.nm-message` with the info, positive, warning or negative intent takes the matching tokens (no class to add). The docs do it with `.nm-<wrapper>--<intent> .nm-link` selectors. The existing `.nm-alert__link` and `.nm-message__link` (inherited color) are not used by the page.
- Focus: the standard focus ring (`--theme-focus`, 2px outline, 2px offset) on `:focus-visible`, as in the Focus ring page.
- The underline offset is 4px (`--spacing-3xs`), the nearest token to the 3px of the test page.
- **Standalone link**: `.nm-link--standalone` (inline-flex, centered, `min-width: var(--size-element-3xl)` 48px, `min-height: var(--size-element-lg)` 24px) for a link on its own line. It exists because a link goes somewhere and a button is an action, so a standalone control can be a link. The size follows WCAG 2.5.8 (24 × 24 px minimum), decided with the design lead (the test page had 44px).
- When the classes exist: delete the docs-only link rules in `docs-showcase.css` and update the "Implementation" section of the page, which today says the classes are not in the theme.
