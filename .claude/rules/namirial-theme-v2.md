# namirial-theme-v2.css — Protected Reference File

`app/styles/namirial-theme-v2.css` is the official token file of documentation version 2 and must be treated as read-only, exactly like `namirial-theme.css` (see `namirial-theme.md`).

## Mandatory rules

- NEVER modify `namirial-theme-v2.css`.
- NEVER delete, rename, move, overwrite, reformat, regenerate, or replace `namirial-theme-v2.css`.
- NEVER apply automated formatting, lint fixes, migrations, refactors, or cleanup operations to `namirial-theme-v2.css`.
- NEVER include `namirial-theme-v2.css` among files changed as part of a task.
- You MAY read and inspect `namirial-theme-v2.css`.

## Reference behavior

`namirial-theme-v2.css` is the canonical reference for v2 tokens. It is synced from the Figma library "Design System 2026" and keeps the three-level token architecture:

- primitives (`--color-*`): the only raw colour values;
- semantics (`--palette-*`, including the light/dark groups `--palette-callout-*` and `--palette-tag-badge-*`): references to primitives or other semantics;
- components (`--nm-*`): references to semantics only.

When creating or modifying other CSS for v2, reuse its tokens and follow its conventions; never introduce raw colour values where a token exists.

`_namirial-theme-v2.css` is the archived previous version, kept only for comparison. It is not imported; do not use it as a reference.

## Conflict resolution

If a task appears to require modifying `namirial-theme-v2.css`, DO NOT modify it.

Instead:
1. Leave `namirial-theme-v2.css` unchanged.
2. Implement the required change elsewhere when possible.
3. Inform the user if the requested task cannot be completed without changing `namirial-theme-v2.css`. Changes to it happen only when the user explicitly asks for them in the conversation.
