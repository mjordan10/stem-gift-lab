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

- [x] (Dec 17) Empty owner-input boxes removed at launch. Add your own note to any product your family has used.
- [ ] Add `<span class="badge-family">Tested by our family</span>` to products your family has used.
- [ ] Re-check every product against its maker page and update the "read" dates.

## 5. Amazon Associates

- [ ] Apply to the Amazon Associates program yourself. Check the current Operating Agreement and program policies, including the rules on how links and disclosures must appear.
- [ ] Amazon reviews new accounts after they make qualifying sales within a set window. Check the current terms so the account isn't closed before review.
- [ ] Commission for Toys was 3% per Amazon's rate page when this draft was made: https://affiliate-program.amazon.com/help/node/topic/GRXPHT8U84RAYDXZ/ . Rates can change.
- [x] Replace each buy button's link with your Associates link (Dec 21: 19 hardware buttons now go to Amazon with tag stemgiftlab-20 (own tracking ID since Dec 22, so earnings split from whewbiks); Osmo uses an Amazon search link until its iPad listing is confirmed. Subscription boxes still point to makers until Impact/CJ approve; find them with `grep -rn 'data-affiliate="maker"' .`).
- [ ] Do not add prices to the pages unless you follow Amazon's rules for showing them.
- [ ] Keep the statement "As an Amazon Associate I earn from qualifying purchases." on the site (it's in every footer and on disclosure.html).

## 6. Go live

- [x] (Dec 17) Remove `<meta name="robots" content="noindex">` from every page:
  `grep -rln 'name="robots" content="noindex"' --include=*.html .`
- [x] (Dec 17) Remove the yellow "Draft" banner from every page.
- [x] (Dec 17) Remove the draft-only click handler in assets/site.js.
- [x] (Dec 16) Add a `sitemap.xml` and a `robots.txt` that points to it.

## 7. Google Search Console

- [ ] Add the domain as a property in Search Console and verify it (DNS TXT record is simplest).
- [ ] Submit the sitemap.
- [ ] Use URL Inspection on the home page and each guide to request indexing.

## 8. Google Analytics 4

- [x] (Dec 18) Create a GA4 property and web data stream. Property "STEM Gift Lab", G-CH1HRZYWJ3.
- [x] (Dec 18) Add the GA4 tag to every page, with a consent banner for EU/UK/CH. README note updated.
- [x] (Dec 16) privacy.html added; update it before analytics or ads go on. Add a privacy policy page that covers analytics, cookies and affiliate links, and add a cookie notice if your audience or laws require one.

## 9. Later: display ads

- [ ] Apply to an ad network once traffic meets its minimums.
- [ ] Update disclosure.html and the privacy policy when ads go live.


SEO setup and the content queue are in SEO-PLAN.md.
