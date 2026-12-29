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

Plain HTML, CSS and vanilla JS. No build step, no CDN, no external fonts; the only external script is Google Tag Manager (GTM-WDGV22PM), which loads Google Analytics (G-CH1HRZYWJ3). See Analytics below. `index.html` sits at the repo root so GitHub Pages can serve it directly.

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

## Analytics

Every page's head pushes the page facts (`site_name`, `page_type`, `content_group`, `page_language`, and `calculator_name` on calculators) to the dataLayer and loads Google Tag Manager container GTM-WDGV22PM (GTM account "Whewbiks"). The container's Google tag sends to GA4 G-CH1HRZYWJ3; consent defaults (ads off everywhere, analytics off in the EU/UK/CH until they agree) are set before GTM loads. Every custom event carries the page facts, so event reports can be split by `page_type`. GA4's automatic `page_view` arrives without them (tested Dec 22, 2026), so split page views by page path. `?notrack=1` turns tracking off for a browser (`?notrack=0` turns it back on), and automated browsers (`navigator.webdriver`) are never counted.

`assets/analytics.js` (same file on Vesting Math, STEM Gift Lab and AI Stack Review; change all three together) pushes these events: `affiliate_click` (store or partner link: `affiliate_program`, `product_name`, `link_domain`, `link_location`), `outbound_click`, `internal_link_click`, `generate_lead` (Kit signup form sent), `sign_up` (confirmed page), `signup_view`, `product_view`, `calculator_start`, `calculator_result`, `scroll_depth` (25/50/75/90), `article_complete` and `faq_open`. It never sends what a visitor types. `product_name` comes from, in order: the `PRODUCTS` list of known link addresses at the top of `productName()` (checked first on AI Stack Review, where each site is one tool), `data-product`, a hidden "for X" label, the heading of the link's `article.product` card, the `PRODUCTS` list, "Try X" style wording, then the link text. It never uses a section heading such as "Verdict" or "Short answer". Add each new affiliate program's address to `PRODUCTS`; `tools/i18n.mjs` reads the same list.

Key events in GA4: `affiliate_click`, `generate_lead`, `sign_up` (and `calculator_result` on Vesting Math).

New page: copy the head tag block from an existing page and set its `page_type`, and keep `<script src="/assets/analytics.js" defer></script>` before `</body>`.

New event or parameter: add it to `EVENTS`/`KEYS` in the analytics file, run `node tools/make-gtm-container.cjs stemgiftlab.com G-CH1HRZYWJ3 assets/analytics.js tools/gtm-container.json`, then in Tag Manager use Admin > Import container (Merge) and publish.


## Blog
Posts live in `blog-src/posts/<slug>.html` (JSON front matter, then the body). Run `node tools/build-blog.mjs` after adding or editing one: it writes `/blog/<slug>.html`, the `/blog/` index, `/blog/feed.xml` and the blog entries in `sitemap.xml`, and fails without writing anything if a post breaks a rule (see the top of `tools/build-blog.mjs`). Then run `node tools/site-check.mjs`. `tools/build-blog.mjs` is the same file on Vesting Math, STEM Gift Lab and AI Stack Review; edit all three together.
- Tracking: every blog page copies this site's GTM block with `page_type` `blog_post` (or `blog_index`) and `content_group` `blog`, and loads the shared analytics file. Clicks on the post's call-to-action boxes report `link_location` `blog_cta`, related-post links `related_posts`.
- One target query per post (`keyword`); the build refuses two posts with the same one. Each post links to at least one money page and carries two call-to-action boxes.

## IndexNow (Bing, Copilot, DuckDuckGo, Yandex and others)
New and changed pages are sent to IndexNow automatically. There is nothing to run by hand after a publish.
- `.github/workflows/indexnow.yml` runs after every successful GitHub Pages deploy (about a minute after a push to `main`). It runs `node tools/indexnow-ping.mjs --since <sha of the previous deploy>`, which sends every page listed in `sitemap.xml` whose file changed in that push. Pages with a noindex tag are never sent.
- The key file is `/a625cc30b0c02e96d8f86d52de60cf89.txt` at the site root. Keep it there: IndexNow checks it on every submission. If it changes, every page is resent.
- Check a publish: Actions > IndexNow ping > the newest run should end with `IndexNow answered 200 OK` (202 is also fine). `0 indexable page(s)` means nothing in the sitemap changed.
- Resend everything: Actions > IndexNow ping > Run workflow, tick "all". Or locally: `node tools/indexnow-ping.mjs --all` (add `--dry-run` to see the list without sending).
- `tools/indexnow-ping.mjs` and the workflow are the same files on Vesting Math, STEM Gift Lab and AI Stack Review; edit all three together.

## Languages

The site is published in English plus 10 languages, the same list as whewbiks.com with German added: Chinese (`/zh/`, hreflang `zh-Hans`), Hindi (`/hi/`), Spanish (`/es/`), Arabic (`/ar/`, right to left), French (`/fr/`), Bengali (`/bn/`), Portuguese (`/pt/`, Brazilian), Russian (`/ru/`), Indonesian (`/id/`) and German (`/de/`). Each translated page has the English page's path under its language folder.

English pages at the root are the source. `tools/i18n.mjs` (same file on all three sites) does the rest:

- `node tools/i18n.mjs extract` writes `i18n/strings.json`, every piece of English on the pages and in the scripts, by id.
- Translations live in `i18n/<lang>.json` as `{"<id>": {"en": "<English it was made from>", "t": "<translation>"}}`.
- `node tools/i18n.mjs status` shows which pages are fully translated in each language.
- `node tools/i18n.mjs build` writes the `/<lang>/` folders (never edit them by hand), the hreflang links and language switcher on every page, the language alternates in `sitemap.xml` and the "Other languages" block in `llms.txt`. `tools/build-blog.mjs` runs it at the end, so the daily post needs no extra step.

A page is built in a language only when all of its text has a translation made from the current English, so editing an English page takes it out of the other languages (their links fall back to English) until its new text is translated: run extract, translate the new ids, then build. Blog pages are the exception: they're built when most of their text is translated, and a new post's entry stays in English and links to the English post.

Analytics: every page pushes `page_language` (`en`, `de`, `zh-Hans`...) with the other page facts, so every GA4 event can be split by language (custom dimension "Page language"). Page views split by the `/<lang>/` path prefix. Clicks in the switcher report `internal_link_click` with `link_location` `language_switcher`. Affiliate links on translated pages carry `data-product` with the English product name, so `product_name` is the same in every language. Calculator and score text that scripts write goes through `t()` and `window.I18N_STRINGS`.
