# namirial-theme-v1.css — Protected Reference File

`app/styles/namirial-theme-v1.css` is the token file of documentation version 1 and must be treated as read-only.

File naming: `namirial-theme.css` is always the latest version (today v2, see `namirial-theme.md`); previous versions keep a version suffix (`namirial-theme-v1.css`).

## Mandatory rules

- NEVER modify `namirial-theme-v1.css`.
- NEVER delete, rename, move, overwrite, reformat, regenerate, or replace `namirial-theme-v1.css`.
- NEVER apply automated formatting, lint fixes, migrations, refactors, or cleanup operations to `namirial-theme-v1.css`.
- NEVER include `namirial-theme-v1.css` among files changed as part of a task.
- You MAY read and inspect `namirial-theme-v1.css`.

## Reference behavior

`namirial-theme-v1.css` is the canonical reference for v1 tokens and for what the v1 documentation pages describe. The docs load it only on v1 pages (`not (docs-version: v2)` in `app/global.css`).

When creating or modifying CSS that serves v1 pages:

- Inspect `namirial-theme-v1.css` first when its conventions are relevant.
- Follow its conventions, structure, organization, naming patterns, formatting, selector style, property ordering, and general implementation approach.
- Do not copy code mechanically when it is not appropriate; use it as the authoritative implementation and style guideline for v1.

New CSS for the current version follows `namirial-theme.css` instead.

## Conflict resolution

If a task appears to require modifying `namirial-theme-v1.css`, DO NOT modify it.

Instead:
1. Leave `namirial-theme-v1.css` unchanged.
2. Implement the required change elsewhere when possible.
3. Inform the user if the requested task cannot be completed without changing `namirial-theme-v1.css`.

Protection of `namirial-theme-v1.css` takes precedence over normal refactoring, formatting, cleanup, migration, or implementation instructions.
