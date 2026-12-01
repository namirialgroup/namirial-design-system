# namirial-theme.css — Protected Reference File

`app/styles/namirial-theme.css` is the official token file of the latest documentation version (today v2) and must be treated as read-only, exactly like `namirial-theme-v1.css` (see `namirial-theme-v1.md`).

File naming: `namirial-theme.css` is always the latest version; previous versions keep a version suffix (`namirial-theme-v1.css`).

## Mandatory rules

- NEVER modify `namirial-theme.css`.
- NEVER delete, rename, move, overwrite, reformat, regenerate, or replace `namirial-theme.css`.
- NEVER apply automated formatting, lint fixes, migrations, refactors, or cleanup operations to `namirial-theme.css`.
- NEVER include `namirial-theme.css` among files changed as part of a task.
- You MAY read and inspect `namirial-theme.css`.

## Reference behavior

`namirial-theme.css` is the canonical reference for v2 tokens. It is synced from the Figma library "Design System 2026". Token names are the Figma variable paths with `/` replaced by `-` (e.g. `theme/foreground-muted` → `--theme-foreground-muted`). It keeps the three-level token architecture:

- primitives (Figma "Primitives"): the only raw values. Colours `--color-*`; dimensions `--spacing-*`, `--radius-*`, `--size-element-*`, `--size-block-*`, `--size-layout-*`, `--border-*`; typography `--font-family`, `--font-size-*`, `--font-weight-*`, `--font-line-height-*`, `--font-style-*`;
- semantics: `--palette-*` (Figma "Semantic") reference primitives; the light/dark groups `--theme-*`, `--callout-*` and `--tag-badge-*` (Figma "Theme") reference `--palette-*`. Figma `theme/visual/*` is not synced yet;
- components (`--nm-*`): references to semantics only. Component rules use the dimension and typography primitives, with the scale the Figma component collections bind (radius for corners, spacing for padding/gap, size-element for icons and control heights).

The Figma "Component …" collections, Interaction and Local Colors are not exported: they only resolve each component's values.

When creating or modifying other CSS for v2, reuse its tokens and follow its conventions; never introduce raw colour or dimension values where a token exists.

The docs load each theme only on its own version's pages (`namirial-theme-v1.css` with `not (docs-version: v2)`, `namirial-theme.css` with `(docs-version: v2)` in `app/global.css`), so the v2 file must be complete on its own: it cannot rely on v1 rules. Tailwind is imported with `theme(inline)` because the primitives share Tailwind's namespaces (`--color-*`, `--radius-*`, `--font-weight-*`); docs CSS must not read those names through `var()` for its own chrome.

`archived/_namirial-theme-v2.css` is the archived previous version, kept only for comparison. It is not imported; do not use it as a reference.

## Conflict resolution

If a task appears to require modifying `namirial-theme.css`, DO NOT modify it.

Instead:
1. Leave `namirial-theme.css` unchanged.
2. Implement the required change elsewhere when possible.
3. Inform the user if the requested task cannot be completed without changing `namirial-theme.css`. Changes to it happen only when the user explicitly asks for them in the conversation.
