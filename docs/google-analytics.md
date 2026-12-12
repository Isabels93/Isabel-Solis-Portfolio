# Google Analytics

The site-wide Google tag uses measurement ID `G-349XQ67EK5`, configured in `.figma/make/site.json`. The shared Vite document-shell plugin injects the asynchronous `https://www.googletagmanager.com/gtm.js?id=G-349XQ67EK5` loader and the `dataLayer` / `gtag('js', new Date())` initialization into the head of every rendered page. Prerendering preserves the tag, and client-side navigation keeps the existing tag rather than loading it again.

This uses Google's current installation snippet, including its `gtm.js` endpoint. No additional manual `page_view` events or legacy `config` command are added. The tag's destinations and measurement options are managed in Google Analytics / Google Tag Manager.

For page-to-page navigation, enable **Enhanced measurement → Page views → Page changes based on browser history events** on this property's web data stream, along with page loads. This matches the portfolio router's History API navigation. Avoid adding another page-view tracker, which could double count visits.

After deployment, verify the tag with Tag Assistant and check the property's Realtime report or DebugView while navigating. Repository checks verify installation and initialization with Google network requests stubbed, so automated tests do not generate analytics visits. Property settings and actual reporting require access to the Analytics account and are not changed by repository code. No Ollie messages, drafts, or other custom conversation data are sent to Analytics by this integration.

References:
- https://developers.google.com/tag-platform/gtagjs
- https://developers.google.com/analytics/devguides/collection/ga4/single-page-applications
