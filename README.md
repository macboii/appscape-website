# appscape-website

Official corporate website of Appscape Inc. — https://appscape.io

Static HTML/CSS/JS. No framework, no build step.

## Structure

```
public/              # deployed directory (Cloudflare Pages build output)
  index.html         # English: Home · About · Products · Contact
  privacy.html       # /privacy — website privacy policy
  zero-translator/   # Zero Translator: product page, privacy, terms, support
  ko/                # Korean versions of every page — keep in sync with English
  _routes.json       # limits the Pages Function to the localized HTML pages
  404.html
  assets/            # styles.css, main.js, product images, og/ share images
  _headers           # security + cache headers (Cloudflare Pages)
  robots.txt, sitemap.xml, llms.txt, favicon.svg
functions/_middleware.js  # language routing: KR visitors → /ko/, others → English;
                          # ?lang=en|ko sets a `lang` cookie that overrides country;
                          # search and AI crawlers are never redirected
wrangler.toml        # Pages project config
```

## Preview locally

```sh
wrangler pages dev public --port 8789   # includes language routing
# or, static only: python3 -m http.server 8788 -d public
```

## Deploy

Cloudflare Pages project `appscape-website`, connected to this repo.
Pushing `main` deploys production. Build command: none. Output directory: `public`.

## Adding a product

Copy an `<article class="product-card">` block in `public/index.html` and `public/ko/index.html` (#products).

## Zero Translator

On the App Store since 2026-12-17 (app ID `6847429872`). The Korean page links the
Korean store, the English page the US store:
https://apps.apple.com/kr/app/id6847429872 · https://apps.apple.com/us/app/id6847429872

`/zero-translator/privacy` and `/zero-translator/support` are registered in App Store
Connect — never move them.

## SEO / AI search checklist

When a page changes:

- Update `<lastmod>` in `sitemap.xml`.
- Keep title, description (≤160 chars), canonical, hreflang and `og:image` on every page.
- Keep JSON-LD in sync with the visible text (product page: MobileApplication, FAQPage,
  BreadcrumbList; support: FAQPage; home: Organization).
- Update `llms.txt` when product facts change.
- If the stylesheet changes, bump `styles.css?v=` on every page.
- Add `aggregateRating` to the app's JSON-LD only once it has real App Store ratings.

## amongAI

Chrome extension ("amongAI: Cross AI Session Manager"), live on the Chrome Web Store:
https://chromewebstore.google.com/detail/amongai-cross-ai-session/iegpkncmkfkpeedgeonkmbaffbibbpnd
(item ID `iegpkncmkfkpeedgeonkmbaffbibbpnd`).
`/amongai/privacy` is the privacy policy URL for the Chrome Web Store listing — never move it.
`/amongai/terms` holds the Terms of Use and refund policy (`#refunds`) for amongAI Pro, sold through Polar.
Pro is shown as "coming soon" (the extension's `PAYWALL` is still off). When it launches: change
"coming soon" in the pricing section, privacy section 4 and llms.txt, add the Polar checkout link,
and update the Chrome Web Store description and privacy disclosures.
