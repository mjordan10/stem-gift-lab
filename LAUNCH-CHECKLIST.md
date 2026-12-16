# Launch checklist (owner-only steps)

These are steps only the site owner can do. Nothing here has been done yet.

## 1. Domain

- [x] Site name chosen: STEM Gift Lab (Dec 14, 2026).
- [x] (Dec 16) Buy stemgiftlab.com (main site), codingrobotgifts.com and stemgiftguide.com.
- [x] (Dec 16) At the registrar, set codingrobotgifts.com and stemgiftguide.com to forward (301) to https://stemgiftlab.com. GitHub Pages serves one custom domain per repo.
- [ ] Turn on domain privacy and auto-renew.

## 2. GitHub Pages

- [ ] Push this repo to GitHub.
- [ ] Note: GitHub Pages on a **private** repo needs a paid GitHub plan (Pro, Team or Enterprise). On a free plan, make the repo **public** to use Pages.
- [ ] In the repo: Settings > Pages > Source: deploy from branch `main`, folder `/ (root)`.
- [ ] Add the custom domain in Settings > Pages. GitHub creates a `CNAME` file in the repo.
- [ ] At the registrar, add the DNS records GitHub's Pages docs list for an apex domain and for `www`.
- [ ] After DNS works, tick "Enforce HTTPS".

## 3. Author details

- [x] (Dec 16) Name set to Michael Jordan. Still to do: bio and contact. Replace every `AUTHOR_NAME` with your name or pen name:
  `grep -rn AUTHOR_NAME --include=*.html .`
- [ ] Write the short bio on about.html (replace the owner-input box). Do not name your children.
- [ ] Add a contact method to disclosure.html.

## 4. Owner notes on products

- [ ] For each product card, replace the `owner-input` box with your own note, or delete it if your family hasn't used the product.
- [ ] Add `<span class="badge-family">Tested by our family</span>` to products your family has used.
- [ ] Re-check every product against its maker page and update the "read" dates.

## 5. Amazon Associates

- [ ] Apply to the Amazon Associates program yourself. Check the current Operating Agreement and program policies, including the rules on how links and disclosures must appear.
- [ ] Amazon reviews new accounts after they make qualifying sales within a set window. Check the current terms so the account isn't closed before review.
- [ ] Commission for Toys was 3% per Amazon's rate page when this draft was made: https://affiliate-program.amazon.com/help/node/topic/GRXPHT8U84RAYDXZ/ . Rates can change.
- [ ] Replace each `href="#"` buy button with your Associates link, and remove `data-affiliate="TODO"`. Keep `rel="sponsored nofollow"`.
- [ ] Do not add prices to the pages unless you follow Amazon's rules for showing them.
- [ ] Keep the statement "As an Amazon Associate I earn from qualifying purchases." on the site (it's in every footer and on disclosure.html).

## 6. Go live

- [ ] Remove `<meta name="robots" content="noindex">` from every page:
  `grep -rln 'name="robots" content="noindex"' --include=*.html .`
- [ ] Remove the yellow "Draft" banner from every page.
- [ ] Remove the draft-only click handler in assets/site.js once all buy buttons have real links.
- [x] (Dec 16) Add a `sitemap.xml` and a `robots.txt` that points to it.

## 7. Google Search Console

- [ ] Add the domain as a property in Search Console and verify it (DNS TXT record is simplest).
- [ ] Submit the sitemap.
- [ ] Use URL Inspection on the home page and each guide to request indexing.

## 8. Google Analytics 4

- [ ] Create a GA4 property and web data stream.
- [ ] Add the GA4 tag to every page. This adds an external script, so update the README note on external scripts.
- [x] (Dec 16) privacy.html added; update it before analytics or ads go on. Add a privacy policy page that covers analytics, cookies and affiliate links, and add a cookie notice if your audience or laws require one.

## 9. Later: display ads

- [ ] Apply to an ad network once traffic meets its minimums.
- [ ] Update disclosure.html and the privacy policy when ads go live.


SEO setup and the content queue are in SEO-PLAN.md.
