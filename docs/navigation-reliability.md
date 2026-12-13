# Navigation reliability investigation

Investigated December 8, 2026.

## Confirmed failures

Two controlled browser reproductions matched the reported white-screen symptom:

1. Hold the About page's JavaScript request while navigating from Home. The previous `Suspense` fallback was an empty white element, so the navigation and content disappeared while the request remained pending.
2. Fail the same request. React reported an uncaught dynamic-import error and there was no page error boundary to provide usable content.

These prove failure paths in the application. They do not establish which request failed during the user's particular visits. A tab opened before a production deployment can also request an old hashed page file after that file has been replaced. Vite documents this deployment scenario in its [load-error guidance](https://vite.dev/guide/build#load-error-handling).

The entrance observer was also reviewed. Its CSS defaults keep content visible while waiting for observation; it was not the source of the two reproduced failures.

## Changes

- Route updates run as React transitions. The current page and its menu stay visible while a new page component is pending, with an unobtrusive status and a native link to open the destination directly.
- Scroll restoration happens when the destination commits. Portfolio category links still preserve scroll, and section links continue to resolve through the existing section-navigation handler.
- Every lazy page uses the same recovery loader. A failed import, or an import pending longer than 15 seconds, can request a fresh copy of the destination document. This preserves its query string and fragment.
- The automatic refresh is limited to once per destination path per tab session, using guarded session storage. Offline browsers and browsers that block storage receive the recovery view without automatic refreshes. A request abandoned for another destination cannot refresh that newer page.
- A page error boundary catches import and rendering errors and offers native retry, homepage, portfolio, and contact links. These links do not depend on the failed page's code.
- The initial loading fallback contains useful content and navigation instead of a blank white screen. Existing prerendered pages remain available before JavaScript runs.

The changes follow React's guidance on [keeping existing content visible during transitions](https://react.dev/reference/react/useTransition#preventing-unwanted-loading-indicators) and [handling rendering errors with boundaries](https://react.dev/reference/react/Component#catching-rendering-errors-with-an-error-boundary).

## Validation

Initial page loading also resolves the requested page module before attaching React to the existing document. Previously, a delayed initial module could expose the full-page Suspense fallback during startup, even though the HTML already contained the page. The browser now uses the same resolved initial component as prerendering and keeps the original document visible during the wait. Routes sharing that initial page template continue to reuse it, including portfolio category changes.

Startup uses the shared bounded loader, so its timeout and one-refresh recovery still apply. If the initial module fails and automatic recovery is unavailable, the existing error boundary is mounted as a client-rendered recovery view rather than trying to hydrate mismatched error content over the original page. Browser regressions cover delayed cold loads for the homepage, About, and a portfolio category, preservation of the original heading node, and initial failure with blocked storage.

Run a public build, then `pnpm check` and `pnpm check:navigation`. The browser suite starts a separate local production preview. Network interception reproduces slow and failed module requests without changing production or adding test-only application behavior.

The scenarios cover delayed imports, missing deployment chunks with query/fragment preservation, persistent failures and manual recovery, blocked session storage, offline navigation, a stalled request reaching the loading deadline, a rendering exception, rapid changes of destination, failure of an abandoned request, and existing portfolio-scroll/About-anchor behavior.

The production workflow runs the browser suite before publishing. Playwright is a development-only dependency; its browser automation code is not included in the public application bundle.

## Limits

No session replay or production error telemetry was added, so the historical incident cannot be attributed to an individual network request. Recovery cannot make an unavailable network deliver a page. The application now keeps useful content or recovery navigation visible during the tested failures, and bounds automatic refreshes rather than repeatedly reloading.


## Production bundle consistency

GitHub Actions builds stamp every generated JavaScript filename with the release commit, in addition to its bundler hash. Shared data chunks therefore get new URLs for a new release even when their source text is unchanged. This prevents a cached shared module from being combined with import aliases from another build. The SSR build keeps its standard server entry filename for prerendering.

After building with the production Ollie endpoint, CI runs `node --test scripts/production-hydration.browser.mjs`. This opens the actual production output, checks hydration on representative routes, and exercises an in-page Ollie starter with a mocked API response. It makes no paid model calls. Keep this check after the AI-enabled build; the local-guide browser checks exercise a different configuration.
