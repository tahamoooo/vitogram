# VITOGRAM 2.7 — Main navigation and brand header

## Changes
- Replaced the public header on `index.html`, `stars.html`, and `premium.html` with one shared five-category navigation.
- Added dropdowns for introduction, features, Stars & Gifts, and Education & Help.
- Added the real local VitoGram logo (`assets/vitogram-logo.webp`) beside the VitoGram wordmark and slogan.
- Added responsive hamburger navigation, keyboard Escape support, accessible expanded states, glass dropdown styling, and touch-friendly submenu rows.
- Preserved `auth.html`, `admin.html`, `user.html`, `ai.html`, `server.js`, and the existing Stars/Gifts/Premium functionality.
- Menu links target existing page files and existing section anchors; no placeholder `href="#"` links were added.

## IRANSans font status
The source archive contains no `.woff`, `.woff2`, `.ttf`, or `.otf` font files. The new header uses the local-first `IRANSans, Tahoma, sans-serif` font stack and does not load a remote font. Actual IRANSans rendering requires the genuine font files to be added to `assets/fonts/`; this archive does not falsely claim that those files are present.

## Validation
- JavaScript syntax checks: `script.js` and `site-nav.js`.
- HTML menu links checked against existing page files and section IDs.
- CSS brace balance and responsive breakpoints checked.
- Full interactive browser visual QA was not available in this run.
