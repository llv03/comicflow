# ComicFlow website (Jekyll)

Static site for comicflow.site, rebuilt from the Figma "comicflow.site, Website" frames
(Home, API, Pricing, Forum). Runs on GitHub Pages with the `github-pages` gem. No custom plugins.

## Run locally

```bash
bundle install
bundle exec jekyll serve
```

Then open http://127.0.0.1:4000

## Publish on GitHub Pages

1. Push this folder to a repo and, in **Settings > Pages**, set Source to **Deploy from a branch** (branch `main`, folder `/ (root)`).
2. GitHub builds it with Jekyll automatically. For a custom domain, add a `CNAME` file containing the domain and point DNS at GitHub Pages.

## Edit content

| What | Where |
|---|---|
| Mac download link (currently `#`) | `_config.yml` > `mac_download_url` |
| Web / developers / docs links | `_config.yml` > `web_url`, `developers_url`, `docs_url` |
| Nav + footer links | `_data/nav.yml` |
| Pricing headline, Free card features, FAQ | `_data/pricing.yml` |
| Forum page (hero, real forum screenshot, caption) | `forum/index.html` |
| API page (base URL, auth, endpoints, examples, rate limits) | `api/index.html` |
| Header / footer | `_includes/header.html`, `_includes/footer.html` |
| Inline SVG icons (Lucide-style) | `_includes/icon.html` |
| Styles | `assets/css/site.css` |

## Download for Mac visibility

`_layouts/default.html` has a tiny inline script that adds `no-mac-dl` to `<html>` on
iPhone, iPod, iPad, iPadOS (desktop UA + `navigator.maxTouchPoints > 1`) and Android
phones/tablets. CSS then hides every `.mac-dl` element (nav, hero, CTA band, Free tier,
mobile menu). On those devices the Free tier shows a "Read online" button instead.
Windows/Linux desktops still see "Download for Mac".

## Layout

```
_config.yml        site settings + links
_layouts/default.html
_includes/         header, footer, icon, mac-dl, read-online
_data/             nav.yml, pricing.yml
index.html         Home
api/index.html     API
pricing/index.html Pricing
forum/index.html   Forum
assets/css|js|img|fonts   (fonts self-hosted: DM Sans, Playfair Display, JetBrains Mono)
```
