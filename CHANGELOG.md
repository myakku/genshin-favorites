# Genshin Favorites — changelog

This records the local project history reconstructed from the development conversation and the current source. Dates are approximate where several changes were delivered together. Prepared updates were handed to the owner for manual upload; an entry does not independently confirm a public deployment.

## 2026-12-13 — Philosopher name font

- Replaced the local proprietary font experiment with the approved Philosopher Bold, a 110 KB font with Cyrillic and Latin under SIL OFL 1.1. Includes the original license text and keeps lazy loading and the shared preview/PNG renderer. The prior proprietary font update is superseded and should not be published.

## 2026-12-13 — Game-style name font (superseded local experiment)

- Applied the approved SDK_SC_Web Heavy font from the local Genshin installation only to optional character names. Load it when the checkbox is enabled and await the font before rendering the shared preview/PNG canvas. System fallback remains if loading fails.
- Confirmed Russian and English labels in a local browser; unchanged original TTF is 11.58 MB. Public redistribution authorization is unverified (Hanyi licensing: https://www.hanyi.com.cn/en/license). This is a local prepared update.

## 2026-12-13 — Optional character names

- Added one localized character-name switch shared across all collage modes, default off and saved in existing localStorage. When enabled, each populated panel displays the localized name on a subtle lower gradient in preview and exported PNG. Category labels and empty/unavailable states remain visible.
- Tested legacy preferences, RU/EN, all three modes, 1920×1080 PNG encoding, persistence across reload and mobile wrapping in the local browser.

## 2026-12-12 — Primogem favicon

- Added the approved Primogem item icon as a local transparent 64×64 favicon. Source: https://ghost.mwb.moe/en/genshin/material/201 . The browser title and page heading are unchanged.

## 2026-12-12 — Game-specific title

- Changed the visible page heading to Genshin Impact Favorites, preserving the existing serif styling and gold italic accent. Retained the original browser title Genshin Favorite Character Maker.

## 2026-12-12 — WebP portrait optimization

- Converted all 126 character portraits to WebP quality 95, retaining the original PNGs locally. The portrait files shrank from 4.58 MB to 3.63 MB (20.7% smaller).
- All 126 WebPs decoded with identical dimensions and alpha; original PNG hashes match. The catalog generator and conversion script now prefer WebP for both art and portraits. Character metadata, crop values and other assets are unchanged.
- Verified all seven element grids use local .webp portrait paths, all three modes, outfit switching and PNG encoding in a local Edge fixture. Publication of this portrait update is not yet verified.

## 2026-12-12 — WebP quality 95 optimization

- Converted the 126 active original splash PNGs and 30 active alternate PNGs to local WebP at quality 95. Kept the existing owner-supplied unmasked Varesa WebP unchanged. All 157 active art paths now use WebP; portraits and category icons retain their original formats.
- All 156 converted assets decoded in Edge with identical dimensions and alpha values. SHA-256 hashes verified all 157 local art PNGs (including the unused older Varesa alternative) were preserved.
- Reduced the converted assets from 194.22 MB to 62.67 MB (67.7% smaller); initial seven default splashes from 10.39 MB to 3.14 MB. These are file sizes, not measured network times.
- Added scripts/webp-art.mjs and updated the catalog generator to prefer local WebP. Catalog records, IDs, classification, crop values, and outfit metadata were preserved.
- Verified all three collage modes with WebP, language labels, switching Mona's converted costume and the existing unmasked Varesa variant, localStorage outfit choice, and 1920×1080 PNG encoding in a local Edge fixture. Deployment is unverified.

## 2026-12-12 — Yatta asset verification

- Checked both Yatta pre-release character cards. Their rendered splash WebPs are 2048×1024, the same size and identical alpha as the owner's supplied PNGs; RGB values differ due to compression, so the PNGs are retained.
- Replaced the two manually cropped icons with the 256×256 game portraits from the Yatta character list, decoded losslessly into the project's existing PNG paths. The supplied Anastasya WebP matched the CDN copy byte for byte.
- Source cards: https://gi.yatta.moe/ru/archive/avatar/10000149TC/anastasya and https://gi.yatta.moe/ru/archive/avatar/10000147TC/danica. Their image source is https://api.lunaris.moe/data/assets/ . The local path and crop settings are unchanged.

## 2026-12-12 — Version 7.3 advance update

- Added the two officially announced 7.3 characters: Anastasya (Cryo, Bow, Snezhnaya) and Danica (Electro, Claymore, Snezhnaya); the release is scheduled for December 16, 2026, so this is a pre-release roster update. Catalog contains 126 records.
- Both use the owner's supplied 2048×1024 transparent splash PNGs and locally derived square portraits. Individual crops were checked in all three modes.
- Added an announced metadata supplement to the existing override-driven parser so the new records survive regeneration with genshin-db 5.2.15 until the upstream release catches up. The previous 124 records matched the published catalog and remained identical after regeneration.
- Updated the displayed game version to 7.3. Local Edge fixture verified selection in all six applicable categories/mode combinations, local rendering, RU/EN labels, and export size 1920×1080. This update has not been published.
- Official announcement: https://www.gamespress.com/Genshin-Impact-Version-73-No-Turning-Back-as-Teyvats-Final-Battle-Begi . Source splash files were supplied by the owner; no independent redistribution permission was verified.

## 2026-12-12 — Maintenance documentation

- Added AGENTS.md and this changelog to support continued work in future chats without relying on the old conversation.

## 2026-12-09 — Default language

- On a fresh visit, use Russian if the browser's primary language is Russian; English otherwise. Retain a valid stored RU/EN preference.
- Local JavaScript checks covered eight language and saved-preference cases.

## 2026-12-08 — Alternative Varesa art and cross-project navigation

- Added a Varesa masked/unmasked choice to the existing art selector. The final unmasked file is the user's transparent Varesa_Profile.webp, stored as assets/outfits/varesa-unmasked.webp; adjusted its crop.
- Tested switching, saved choice, transparency and 1920×1080 PNG in a local browser. Earlier experimental Varesa alternatives were superseded.
- Added WUWA FAVORITES after ZZZ FAVORITES in the header, linking to https://myakku.github.io/wuwa-favorites/.

## 2026-12-07–08 — Design and feature refinements

- Added alternate costume/art selector with individual default framing and saved per-art adjustments. Reviewed framing of outfits (including Yelan) and original splash arts.
- Bundled character portraits and splash assets locally; retained external fallbacks. Prepared smaller updates and browser-upload batches because large individual files and bulk uploads can fail.
- Added current game version in the footer and HSR/ZZZ links in the header, with wider navigation spacing.
- Used provided SVG element icons and changed element order to Pyro, Hydro, Anemo, Electro, Dendro, Cryo, Geo.
- Used region emblems and weapon-type icons; removed weapon text blocks, corrected the Nod-Krai emblem and made it white, aligned No region label with other labels. Set Zibai to Liyue.
- Adopted calm backgrounds, dark outer canvas, separated rounded panels, revised icon placement, subtly increased art saturation/sharpness and preserved icon clarity. Added site URL watermark in the bottom-right; removed additional fan-work watermark and unrelated source link.
- Improved default face framing, exposed manual position and scale controls by default, and preserved per-character adjustments.

## 2026-12-07 — Initial generator

- Static GitHub Pages generator with RU/EN, responsive interface, localStorage, choosing favorite characters, transparent splash arts, per-category selection and export PNG 1920×1080.
- Expanded from seven elements to region and weapon modes (9 and 5 panels), with independent selections and crop settings.
- Historical data snapshot as described by START-HERE.txt: game 7.2, 124 catalog entries including two Travelers, genshin-db package 5.2.15; image/source limitations documented there.
- Local browser and image-export checks were conducted during development. Public deployment synchronization, complete coverage on every browser/hardware, and artwork redistribution rights were not independently established by this history.

## Open maintenance items

- Verify and add currently released playable characters and their local images when the game updates; the static catalog does not refresh automatically.
- User reported on Reddit that some splash images appear too large or closely cropped. Different composition and transparent margins can affect perceived scale. No crop change was requested after that report; investigate only when requested, with visual evidence.
- Compare the latest published repository with this local working copy before a new release.
