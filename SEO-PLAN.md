# STEM Gift Lab SEO plan

Goal from the growth plan: 80,000 visits in December 2027 and 8,000 email signups (gate 1), and 25 age and interest guides by Q4 2027. Guides earn the traffic; Lab Club turns it into a membership.

Search volumes below are not checked yet. Check them in Search Console once the site has impressions, and re-rank this list each quarter. Gift searches peak from late October to December, so new guides should be live by October 1 to be indexed in time.

## Done in the repo (Dec 16, 2026)
- Canonical tag, Open Graph and X share cards, and a share image on every page.
- Structured data: Organization, WebSite, WebPage and breadcrumbs everywhere; Article (author Michael Jordan) and an ItemList of the picks on each guide.
- sitemap.xml, robots.txt, llms.txt, privacy.html and 404.html.
- IndexNow: `.github/workflows/indexnow.yml` pings Bing and others after every Pages deploy, and skips pages that still have a noindex tag.

## Launch status (Dec 17, 2026)
Live at https://stemgiftlab.com on GitHub Pages, open to search engines. Buy buttons link to each maker's own product page until Amazon Associates links are added. codingrobotgifts.com and stemgiftguide.com forward here.

Still to do:
1. Search Console Domain property for stemgiftlab.com; Claude adds the TXT record in Porkbun. Submit the sitemap and request indexing for each guide.
2. Bing Webmaster Tools: import from Search Console.
3. GA4 through Google Tag Manager, as on whewbiks.com. Update privacy.html first.
4. Add STEM Gift Lab to the Amazon Associates account and swap the buy buttons to tagged links (LAUNCH-CHECKLIST.md step 5).
5. Add family notes ("Tested by our family") to products the kids have used.

## Recurring jobs (automation)
Running inside GitHub, no person needed:
- **IndexNow ping** (`.github/workflows/indexnow.yml`): after every deploy, tells Bing and others which pages changed.
- **Site check** (`.github/workflows/site-check.yml`, `tools/site-check.mjs`): every Monday and on every push. Fails, and GitHub emails the owner, when a page loses its title, description, canonical tag or H1, has a broken internal link or bad structured data, or drops out of the sitemap.

Run by Claude on a schedule (set up from the main chat). Each one prepares work for Michael and publishes nothing on its own:
- **Weekly draft (Mondays):** take the next guide from the content queue below, check every product's age range, specs and price on the maker's own page, and push it on a new branch with the page kept noindex, ready for Michael to review and add family notes.
- **Monthly fact check (1st of the month):** reopen each maker page a guide cites and flag products that are discontinued, renamed or changed in age range or price.
- **Quarterly scorecard:** once Search Console and GA4 are connected, compare clicks, buy-button clicks and emails with the growth plan's gate, and re-rank the queue.
- **Holiday prep (each September):** refresh every guide's picks and prices so they are indexed before searches rise in late October.

## On-page rules for every new guide
- Title pattern: "[Product type] for Kids Ages X to Y" or "Best [interest] Gifts for [age]". One guide per age band or interest.
- Every age range, spec and claim comes from the maker's own page, with the source and date read at the bottom.
- Family notes and photos (never showing the kids) are what set the site apart under Google's helpful content rules. Add them wherever you can.
- Each guide links to the age bands on either side and to two interest guides.

## Content queue (next 15 guides, in order)
| # | Guide | Why |
|---|-------|-----|
| 1 | Screen-free coding toys for ages 3 to 5 | Fills the youngest age band |
| 2 | Coding and robotics kits for teens 15 and up | Fills the oldest age band |
| 3 | Robotics kits for kids (all ages hub) | Hub page that links every age guide |
| 4 | Electronics and circuit kits for kids | Big interest category |
| 5 | Engineering and building kits | Big interest category |
| 6 | Science kits: chemistry, slime and crystals | Big interest category |
| 7 | Microscopes and telescopes for kids | High gift intent |
| 8 | STEM gifts under $25 | Budget search, stocking stuffers |
| 9 | STEM gifts under $50 | Budget search |
| 10 | STEM gifts for 8-year-olds (and one page per single age 5 to 12) | Single-age searches are common for gifts |
| 11 | LEGO robotics and coding sets compared | Brand-led searches |
| 12 | Coding games and apps that pair with robots | Supports the robot guides |
| 13 | Dash vs Botley vs Sphero: which first robot? | Comparison intent |
| 14 | STEM gifts for kids who love Minecraft | Interest crossover |
| 15 | Holiday STEM gift guide 2027 | Seasonal hub, refreshed every October |

## Earning links
- Offer the age guides to school PTA newsletters, coding clubs and homeschool groups as a free resource.
- A free weekly "project of the week" email builds the list that Lab Club launches to.

## Measurement (checked quarterly against the growth plan's gates)
- Search Console clicks by guide, especially from October to December.
- GA4: buy-button clicks and email signups per guide.
