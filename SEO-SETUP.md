# VITOGRAM SEO deployment notes

## Important: public hosting is required
Search engines cannot index a Localhost-only site. SEO metadata and crawl files are prepared, but public indexing begins only after deployment to a stable HTTPS domain. No ranking or indexing date is guaranteed.

## Configure the canonical origin
Set `PUBLIC_SITE_URL` to the verified production origin, without a trailing slash, for example `https://your-real-domain.example`. Do not use the example literally. Restart the server. The server will then emit canonical URLs, `hreflang` alternates for available language pages, and a sitemap using that exact origin.

## Language status
The supplied project contains Persian public pages only. No English translation was invented or published. Add reviewed English equivalents before adding `hreflang` alternates; declaring a missing translation can confuse search engines.

## Search Console
1. Verify the deployed HTTPS domain in Google Search Console (Domain property via DNS is preferred).
2. Open Sitemaps and submit `/sitemap.xml`.
3. Inspect the homepage and request indexing if appropriate.
4. Check Page indexing, HTTPS, Core Web Vitals and enhancements over time.
5. Repeat verification in Bing Webmaster Tools and submit the same sitemap.

## Claims and limitations
`auth.html`, `user.html`, and `admin.html` are marked noindex. No private dashboard data is exposed in the sitemap. Stars and Premium copy retains the existing disclosure that online payment is not active. The project does not provide confirmed app-store URLs for all platforms; no download claims were added beyond existing links.

## Performance follow-up
Images already use lazy loading in many below-the-fold sections. The supplied video is large; keep `preload=metadata` and consider hosting an optimized rendition. Run Lighthouse/PageSpeed against the deployed site and address measured LCP, INP and CLS issues rather than guessing.
