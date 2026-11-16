# appscape-website

Official corporate website of Appscape Inc. — https://appscape.io

Static HTML/CSS/JS. No framework, no build step.

## Structure

```
public/              # deployed directory (Cloudflare Pages build output)
  index.html         # English: Home · About · Products · Contact
  privacy.html       # /privacy — website privacy policy
  ko/                # Korean versions (/ko/, /ko/privacy) — keep in sync with English
  _routes.json       # limits the Pages Function to the four HTML pages
  404.html
  assets/            # styles.css, main.js, product images
  _headers           # security + cache headers (Cloudflare Pages)
  robots.txt, sitemap.xml, favicon.svg
functions/_middleware.js  # language routing: KR visitors → /ko/, others → English;
                          # ?lang=en|ko sets a `lang` cookie that overrides country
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
