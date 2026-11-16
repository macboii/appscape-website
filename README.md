# appscape-website

Official corporate website of Appscape Inc. — https://appscape.io

Static HTML/CSS/JS. No framework, no build step.

## Structure

```
public/              # deployed directory (Cloudflare Pages build output)
  index.html         # Home · About · Products · Contact
  privacy.html       # /privacy — website privacy policy
  404.html
  assets/            # styles.css, main.js, product images
  _headers           # security + cache headers (Cloudflare Pages)
  robots.txt, sitemap.xml, favicon.svg
wrangler.toml        # Pages project config
```

## Preview locally

```sh
python3 -m http.server 8788 -d public
# open http://localhost:8788
```

## Deploy

Cloudflare Pages project `appscape-website`, connected to this repo.
Pushing `main` deploys production. Build command: none. Output directory: `public`.

## Adding a product

Copy an `<article class="product-card">` block in `public/index.html` (#products).
