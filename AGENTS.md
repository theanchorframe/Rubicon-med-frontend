# Architecture rules

- Keep shared search metadata and structured-data generation in `site-seo.mjs`; prerendering uses it so published pages retain consistent identities and self-referencing URLs.
- Preserve the source robots.txt during prerendering; replacing it would discard crawler exclusions.
- Keep the existing static prerender pipeline and mounted animation guards; search improvements must not alter form integrations or page appearance.