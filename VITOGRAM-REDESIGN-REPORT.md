# VitoGram — update report (2026-12-23)

## Applied changes
- Removed the standalone Home item from the public navigation on index, Premium and Stars pages; the VitoGram logo remains the home link.
- Refined header spacing, desktop dropdown layering, mobile header arrangement and sticky behavior.
- Replaced the previous current-page-only search injection with an accessible glass search field. It suggests known public pages and matching headings on the current page; Enter opens the first result and Escape/outside click closes suggestions.
- Unified back-to-top behavior in the shared enhancement script and removed the duplicate home-page scroll handler.
- Disabled the redundant 3.4-second cinematic overlay on public pages. The home page retains its existing short document-ready loader; Premium and Stars now render without that blocking overlay.
- Kept the existing store, account, admin, support, theme and commerce code intact.
- Added per-page titles/descriptions/canonical URLs for public pages, plus sitemap.xml and a sitemap declaration in robots.txt.
- Added responsive search/header styles and safe-area-aware back-to-top positioning.

## Important boundaries
- The search is a local page/destination suggestion search, not a server-wide catalogue search API.
- Payment provider credentials were not present; no claim of real payment completion was added.
- Canonical/sitemap host is set to https://vitogram.ir based on the project’s published domain context. Confirm this is the final production hostname before deployment.
- No Lighthouse run or real mobile/browser visual QA can be claimed from this offline ZIP. Test after serving through the production-like Node server.

## Suggested verification
1. `npm start` and open `/`, `/premium.html`, `/stars.html`.
2. Test desktop dropdowns, mobile menu, search suggestions, Enter/Escape/outside click and back-to-top.
3. Confirm API checkout flows remain in request/pending state until a real payment callback is integrated.
4. Run Lighthouse on deployed HTTPS pages and submit `/sitemap.xml` in Google Search Console.
