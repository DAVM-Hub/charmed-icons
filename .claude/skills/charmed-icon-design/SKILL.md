---
name: charmed-icon-design
description: Use when designing, adding, or redesigning an icon for the Charmed Icons VS Code theme (this repo), especially when copying or adapting a brand logo or a reference icon from another icon set (Simple Icons, Catppuccin, Seti) into the Charmed style.
---

# Charmed Icon Design

## Overview

Charmed Icons is a VS Code icon theme. Every icon is a **16×16 SVG** painted with **hardcoded hex colors from a fixed palette**. The build (`scripts/generate.ts` → `replaceSvgColors`) produces the Light / Soft / Warm theme variants by doing a literal find-and-replace of each base-palette hex.

**The central rule:** an icon's colors MUST be exact hex values from `basePalette` in `scripts/palettes.ts`. A color that is not in the palette will NOT recolor in the other variants and will look broken. Never use `currentColor`, CSS variables, gradients, or raw brand colors.

## When to use

- Adding a new file or folder icon under `icons/`.
- Redesigning an existing icon.
- Copying/adapting a brand logo or an icon from another set into Charmed's style.

## Visual grammar (quick reference)

| Aspect | Rule |
|--------|------|
| Root element | `<svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">` |
| Colors | Exact hex from `basePalette` only — read `scripts/palettes.ts` for authoritative values |
| Style | Soft, rounded, friendly geometry; bezier curves over sharp corners |
| Rounded rects | `rx="0.5"` |
| Keyline | Keep artwork within a ~1px margin (paths roughly span 1–15) |
| Depth | Layer paths; `opacity="0.7"`/`"0.8"` for secondary shapes; lighter `*FolderAlt` tints for highlights |
| Lines | Stroke-style icons use `stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"` — but most icons are filled, not stroked |
| File names | Files: `kebab-case.svg`. Folders: a PAIR — `folder_<name>.svg` + `folder_<name>_open.svg` |

**Palette hues** (confirm exact hex in `scripts/palettes.ts`): `blue`, `teal`, `purple`, `green`, `seafoam`, `orange`, `yellow`, `red`, `magenta`, `pink`, `peach`, `gray`, `white`. Each has `*Folder` / `*FolderAlt` companions for folder icons (base shape uses `*Folder`, highlight uses `*FolderAlt`).

## Sourcing a reference

### Brand icons → check Simple Icons first
1. Look up the brand on **Simple Icons**: https://simpleicons.org (search box) or the repo https://github.com/simple-icons/simple-icons — the glyph is at `icons/<slug>.svg`, and the official brand `hex` color + `source` URL live in `data/simple-icons.json`. Use `WebFetch`/`WebSearch` (or the browser MCP) to fetch the glyph and the brand color.
2. If the brand is not in Simple Icons, web-search the official logo SVG and the brand-guideline color.
3. **Use the brand color only to choose the nearest Charmed palette hue — do NOT paint with the raw brand hex.** Example: Docker's brand blue `#2496ED` → Charmed's `docker.svg` is drawn in `teal #5CBAFD`.
4. Simple Icons glyphs are monochrome 24×24 single paths. Use them as the *silhouette* reference, then redraw at 16×16 in Charmed's rounded language (simplify detail, round corners, add palette color + depth).

## Workflow

1. Obtain the reference and identify its silhouette and brand hue (see above).
2. Draw `icons/<name>.svg`: 16×16 canvas, palette hex only, Charmed geometry. For folders, create BOTH `folder_<name>.svg` and `folder_<name>_open.svg`.
3. Register the association (entries are alphabetical — respect the `/// keep-sorted` marker at the top of each map):
   - **File icon** → add an entry to `fileIcons` in `src/defaults/file-icons.ts` (`languages` / `names` / `extensions`).
   - **Folder icon** → add an entry to `folderIcons` in `src/defaults/folder-icons.ts` (array of folder-name patterns).
   - The derived maps and `defaultConfig` in `src/defaults/index.ts` update automatically.
4. `bun run check-duplicates` — confirm no association collisions.
5. `bun run preview` — regenerates the variants and renders preview images. Open the generated icon under `dist/themes/{base,light,soft,warm}/icons/` and confirm it recolors in each variant (this proves you used real palette hexes).
6. `bun run typecheck`.

## Common mistakes

| Mistake | Fix |
|---------|-----|
| Non-palette hex or `currentColor` / gradient | Use exact `basePalette` hex so the icon recolors across variants |
| Painted the raw brand color | Map the brand color to the nearest palette hue |
| Wrong size or missing `fill="none"` on root | Always a 16×16 `viewBox` with `fill="none"` on the `<svg>` |
| Forgot the association | Add to `file-icons.ts` or `folder-icons.ts` |
| Broke alphabetical order | Preserve the `/// keep-sorted` ordering |
| Folder icon missing the `_open` variant | Always ship the closed + open pair |

## Example — filled icon, palette colors, layered depth

`icons/folder_assets.svg`: base shape in `yellowFolder #FF9B20` at `opacity="0.8"`, highlight in `yellowFolderAlt #FFC076`. Two stacked paths give the icon depth; both colors are palette entries so all four variants recolor cleanly.

```svg
<svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
<path opacity="0.8" d="M9 3H11C12.4 3 13.1 3 13.6 3.27 …" fill="#FF9B20"/>
<path d="M9.35 7.125C9.64 6.625 10.36 6.625 …" fill="#FFC076"/>
</svg>
```

(Path data abbreviated — see `icons/folder_assets.svg` for the full geometry, and `icons/docker.svg` for the rect-based, brand→palette remap example.)
