# LexFilters

Four locally maintained lists for LexVeil. Core blocks ads, Privacy covers tracking, Annoyances targets widgets, and Unbreak supplies scoped compatibility exceptions.

Edit the four text files, then run `node publish.mjs --check` with Node 22. Pull requests run validation. Pushes to main publish a validated JSON snapshot to the lexveil-feed branch. The browser downloads data only. New scriptlets require an extension release.

Use one lowercase DNS name per rule, with an optional literal path. Prefix comments with !. Examples use reserved domains.

    ||ads.example.org^
    ||cdn.example.org/ads/pixel.js^
    @@||cdn.example.org/widget.js^$script,domain=shop.example.org

Core accepts simple slot and sponsor markers. Target tracking paths on shared services. Test exceptions on both the intended site and an unrelated origin. Revert the source commit to publish a rollback.

Annoyances accepts !#login followed by comma-separated exact DNS domains, ## and a native CSS selector. These cosmetic rules apply on the named sites and their subdomains in the main frame. Older clients ignore the directives. Use explicit regional domains. Test normal login, media and scrolling before publishing.
