# Theme log (v2)

Log of the changes and pending requests for `app/styles/namirial-theme.css` that came out of the docs work. Roberto: use this list to apply the correct additions to the theme. Update it whenever a docs change depends on the theme.

Source of truth: Figma "Design System 2026". Last updated: 2026-12-14.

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

## Pager: tokens and classes missing from the theme (2026-12-14)

The Pager page is written from the skill and Figma (node 3207:9300). The theme has no `nav-element/*` tokens or pager classes. The demos use docs-only rules (`.pager*` in `docs-showcase.css`) that reuse the dropdown item tokens (`--nm-dropdown-item-hover-bg`, `--nm-dropdown-item-active-bg`, `--nm-dropdown-item-active-fg`), `--theme-background`, `--theme-border` and `--theme-background-secondary`; the four controls are ghost icon-only Buttons.

To add if the component ships: `--nm-nav-element-*` (or `--nm-pager-*`) tokens (foreground, border, hover bg/border/fg, selected bg/border/fg), a `.nm-pager` class with the five sizes (item height 24/32/40/48/56, radius, text, icon, gap) and `.nm-pager__page` with hover and selected states, and the page footer (64px, `--theme-background-secondary`).
- Pager shape (Figma node 3207:9579): page items are separate boxes with a gap; only the outer corners of the first (left) and the last (right) item are rounded with the size radius, middle items are square. Item sizes (W×H): xs 20×20, sm 32×30, md 40×40, lg 48×44, xl 56×48. Controls are square buttons (24/32/40/48/56), grouped in pairs with no gap.

## Tabs

The theme has no tabs tokens or classes. The docs page uses docs-only `.tabs*` rules (docs-showcase.css) built from existing tokens.

- Figma `nav-element/*` (shared with Pager): `nav-element/border` (neutral-100/800), `nav-element/hover/background` (neutral-100/800), `nav-element/selected/background` (neutral-50/950), `nav-element/foreground`. The demos map them to `--theme-border`, `--nm-dropdown-item-hover-bg` and `--nm-dropdown-item-active-bg/fg`, which resolve to the same palette steps.
- Geometry to turn into classes: item 44px high, padding `spacing/2xs`, inner row 32px high with 4×24 select indicator, 24px icon, gap `spacing/xs`, right padding `spacing/sm`, radius `radius/lg` on the top corners only, bottom border `border/bold`. Icon-only item 60px wide.
- States: default Regular; hover SemiBold, fill = border = hover background, 4×4 indicator; selected Bold, accent-900/50 label and bottom border.
- Open point: overflow behavior with many tabs is not drawn in Figma, so the page does not describe it.

## Table

The theme has no table tokens or classes. The docs page uses docs-only `.tbl*` rules (docs-showcase.css) on semantic palette steps.

- Tokens to add (Figma `table/*`): `table/border` (surface-300/700), `table/header` (surface-200/800), `table/header-secondary` (subtitle row, surface-100/800), `table/row/hover/background` (surface-200/800), `table/row/locked/background` (surface-100/900). Then `--nm-table-*` component tokens.
- Geometry for the classes: container radius `radius/xl` and 1px border, header and rows 56px, subtitle row 32px, cell padding `spacing/md`, checkbox column 56px, header 16px SemiBold, main text 14px SemiBold, secondary 12px Regular, hover indicator 4×4 about 6px from the left.
- Figma notes: the empty search state has a typo ("No search search result"); the old hex #E9EBF9 in a note is ignored.
- Open point: the hover rule (only rows that lead to a detail page) comes from a Figma note and is written on the page; confirm it.

## Tree view

The theme has no tree classes. The docs page composes the rows from existing classes plus docs-only `.tree*` rules (docs-showcase.css): ghost xs Buttons for the arrow (24×24, 16px icon) and the label (12px SemiBold, `--radius-full`), a solid primary xs Button for the active label, and `nm-badge--secondary` for the count (checked: it resolves to Figma badge/background neutral-50/800, foreground neutral-950/50, border white/surface-950).

- Classes to add: tree item row (24px high, 16px indent per level, leaf keeps the 24px arrow space), arrow, label (active and not active), badge slot (right-aligned, at least 28px from the label).
- Not verified in Figma: exact indent per level (16px measured on the screenshot), hover state, active state in dark, focus ring, open/close animation, long labels.

## Collapse

The theme has no collapse classes. The docs page uses docs-only `.acc*` rules (docs-showcase.css). Do not name the class `.collapse`: Tailwind defines `.collapse { visibility: collapse }` and the item disappears.

- Classes to add: header (min 48px, padding spacing/xs, gap spacing/xs; optional leading and trailing 24px slots; eyebrow and subtitle 12px Regular in `--theme-foreground-secondary`, header 16px SemiBold), chevron (down closed, up open), body (padding spacing/sm, gap spacing/xs), stack (2px gap, `spacing/4xs`, no border or line). Fill `--theme-background`, square corners.
- Not fixed by the component: hover and focus (header and body accept any content; the header may be fully clickable or have its own actions), single vs multiple open (depends on the case). Animation not defined.

## Filters

The theme has no filter classes. The docs page uses docs-only `.flt*` rules (docs-showcase.css) on the secondary Button tokens; Add filter is a secondary sm Button with a leading `sliders-horizontal` icon, Reset a ghost primary sm Button.

- Classes to add: filter chip (32px high, padding spacing/xs, gap 6px, 14px Regular, 1px border, chevron 16px; default, hover and active fills = `--nm-button-secondary-default/hover/active-bg`; applied = active fill), list layout (flex-wrap, 2px gap between filters, 4px between wrapped lines; first filter left corners and last filter right corners `radius/xs` 10px, corners facing another filter `radius/5xs` 2px, a lone filter all 10px; Add filter and Reset sit at the end of the list, Reset only when at least one filter is applied), filter dropdown footer (48px, ghost "Clear selection" + count) and date quick ranges (secondary sm buttons, selected = active fill + check), applied value slot (Tag primary, Badge primary "+1" for multiple choices).
- Applied value: in Figma the Tag instance has the variable modes Component intent = Primary and double-dimension = sm, and the Badge has Component intent = Primary. In code: `nm-tag nm-tag--primary` (default size) and `nm-badge nm-badge--primary`. The Figma "Position=Middle/Right" corner radius reads 2px on the top-left corner only.

## Card and Action card

- Pages: `content/docs/v2/components/wrapper/card.mdx` and `action-card.mdx` (two pages). Figma nodes: Card 5206-2260 (Default 5206-2225, With Cover 7460-18976, Compact 5744-2798), Action card 5263-11264, nested_card_element 5196-11323.
- Card classes to add: optional border (all three variants, a modifier) 1px, color by intent: `--callout-{primary|accent|info|positive|negative|warning}-additional` (secondary is the same as primary, so it is not documented) (Figma `callout-alt/additional`, not `theme/border`; primary = dark neutral is the default), shadow `0 4px 16px --theme-shadow`, fill `--theme-background`; Default 246px, radius `radius/xl`, padding `spacing/md`, header 56px, footer 64px, lines between parts `--theme-border`; With cover = 120px image slot instead of the header; Compact 230px, radius `radius/lg`, padding 8px, header 40px, footer 48px, no lines between parts (the Figma header and footer have no strokes).
- Action card classes to add: Expanded 528px / Compact (icon over title), radius `radius/xs`, padding 16px, states default / hover / selected / active, action element slot (Radio or Click2go arrow, 24px). Figma strokes: default and hover `theme/border`, selected `checkbox/yes/border`, active `theme/foreground-highlight`; fills: `theme/background`, `theme/background-emphasis`, `theme/background`, `theme/background-accent`.
- Action card behaviors: Radio (select, then a submit button; Active is also the selected card under the pointer, "Selected hover") and Click2go (one click goes to the next step: hover and active as a button, no selected state). Compact works as a hidden radio (with submit) or as Click2go (without), the action details slot accepts extra content.
- Token mismatch to check: Figma uses `theme/background-emphasis` for the hover fill, but `namirial-theme.css` has `--theme-background-highlight` with the same values (neutral-50 light, neutral-950 dark). The docs use `--theme-background-highlight`.
- The description under the card title (hidden by default) is documented as optional without a size (not read).

## Drawer

- Page: `content/docs/v2/components/wrapper/drawer.mdx` (replaces the placeholder). Figma section 5263-12159: 8 variants (right, left, top, bottom × Default, Large).
- Classes to add: drawer panel anchored to an edge, full height (right/left) or full width (top/bottom); width `--size-layout-md` 480 / `--size-layout-xl` 800, height `--size-layout-sm` 320 / `--size-layout-lg` 560; square corners; fill `--theme-background`, border and lines `--theme-border`, shadow `shadow/first-floor`; header 58px (padding `spacing/md`, title `font-size-xl` SemiBold, close icon 24px), content slot (padding `spacing/lg`, 14px `--theme-foreground-muted`, scrolls), footer 56px (buttons sm, secondary + primary, gap 12px, right aligned, up to three); blanket `--theme-blanket` over the whole window.
- Header and footer are outside the content slot, so only the content scrolls. The enter/leave animation is not defined in Figma (no duration or curve). Closing from the blanket depends on the case (not with unsaved changes).
- The docs demos show the window mock scaled with CSS `zoom`.
