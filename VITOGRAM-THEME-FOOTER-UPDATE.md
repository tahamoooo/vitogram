# VitoGram theme and footer update

- Reworked the header day/night control as an animated two-position switch.
- Kept the existing `vitogram-theme` localStorage key and added cross-page theme synchronization for the other HTML pages.
- Added responsive footer social cards for Instagram, Rubika, Telegram, and email with direct links and inline vector icons.
- Added dark/light-aware footer styling and reduced-motion handling.

Validation performed:
- `node --check` passed for `script.js`, `site-nav.js`, and `theme-sync.js`.
- Verified all four requested destinations, social heading, persistence key, and responsive CSS are present.
