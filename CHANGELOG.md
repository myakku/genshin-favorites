# Genshin Favorites — changelog

This records the local project history reconstructed from the development conversation and the current source. Dates are approximate where several changes were delivered together. Prepared updates were handed to the owner for manual upload; an entry does not independently confirm a public deployment.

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
