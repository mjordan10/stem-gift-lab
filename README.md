# STEM Gift Lab

Draft static site: gift guides for kids' coding robots, STEM kits and AI learning kits, sorted by age. It is built to earn from Amazon Associates (Toys category) and, later, display ads.

**Status: draft.** Every page has `<meta name="robots" content="noindex">`. No affiliate links or ad code are in place yet.

## Layout

```
index.html                                   Home page, links to each guide
guides/coding-robots-ages-5-7.html           Guide: 6 picks
guides/coding-robots-ages-8-10.html          Guide: 5 picks
guides/ai-and-coding-kits-ages-11-14.html    Guide: 5 picks
how-we-pick.html                             Selection and writing rules
disclosure.html                              Amazon Associates statement and FTC-style disclosure
about.html                                   Author (AUTHOR_NAME placeholder), how AI helps, family testing
assets/style.css                             All styles (system fonts, light and dark)
assets/site.js                               Mobile menu, draft-only buy button notice, footer year
README.md, CONTENT-PIPELINE.md, LAUNCH-CHECKLIST.md
```

Plain HTML, CSS and vanilla JS. No build step, no CDN, no external fonts; the only external script is the Google Analytics tag (G-CH1HRZYWJ3). `index.html` sits at the repo root so GitHub Pages can serve it directly.

Each page repeats the same header and footer. If you change the nav, change it on every page.

## Preview locally

From the repo root:

```
python3 -m http.server 8000
```

Then open http://localhost:8000 in a browser. Stop the server with Ctrl+C.

## Editing a guide

Each product is an `<article class="product">` with:

- Name, maker and the maker's stated age range, all taken from the maker's official product page.
- "What the maker says": features from that page only.
- An owner slot: `<div class="owner-input">Author's note needed: ...</div>`. Replace it with your own note, or delete it if your family hasn't used the product. Do not name your children.
- A buy button: `<a class="buy" href="#" data-affiliate="TODO" rel="sponsored nofollow">Check current price</a>`. Replace `href="#"` with your Amazon Associates link and remove `data-affiliate="TODO"` once the link is real. Keep `rel="sponsored nofollow"`.
- A source line with the maker URL and the date read. Each guide also ends with a full sources list.

To mark a product your family has used, add this as the first line inside its `<article>`:

```html
<span class="badge-family">Tested by our family</span>
```

Rules for content (also on how-we-pick.html):

- No prices on the page. Use "Check current price".
- No invented specs, ratings, reviews or quotes.
- If a maker's page no longer shows the product, or it looks discontinued, remove it.
- Update the "Last checked" date and the "read" dates when you re-check sources.

## Find what still needs the owner

```
grep -rn "AUTHOR_NAME\|data-affiliate=\"TODO\"\|owner-input\|noindex" --include=*.html .
```

See LAUNCH-CHECKLIST.md for the steps before going live.
