# VitoGram Stars & Premium refresh

- Reworked `stars.html` with the supplied gold star artwork, four starter packages, custom quantity pricing, responsive cards, and visible API loading/error/empty states.
- Reworked `premium.html` to use the supplied neon Premium artwork, added benefit cards, and clearly marks unpriced durations as coming soon.
- Added public read access for `GET /api/store/stars` so the storefront can load its catalog without requiring a signed-in session.
- Added server-side custom Stars order validation and pricing. Default unit rate is 500 toman per Star. The API reads the centrally managed `star_price_irr` setting (editable through the existing admin settings API) and calculates both displayed package prices and order amounts server-side.
- Fresh installs seed 100, 500, 1,000, and 5,000 Star packages. The untouched original starter catalog is migrated to these four packages; customized admin catalogs are preserved.
- Existing order endpoints still require authentication. Order submission does not claim that a bank payment succeeded. The bank gateway remains disabled until provider credentials and verified callbacks are configured.
- The Premium Stars option uses the existing server-side balance check and queues manual activation; bank payment remains disabled.

No header, navigation, footer, or unrelated pages were intentionally redesigned.
