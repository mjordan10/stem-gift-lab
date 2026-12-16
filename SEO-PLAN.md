# STEM Gift Lab SEO plan

Goal from the growth plan: 80,000 visits in December 2027 and 8,000 email signups (gate 1), and 25 age and interest guides by Q4 2027. Guides earn the traffic; Lab Club turns it into a membership.

Search volumes below are not checked yet. Check them in Search Console once the site has impressions, and re-rank this list each quarter. Gift searches peak from late October to December, so new guides should be live by October 1 to be indexed in time.

## Done in the repo (Dec 16, 2026)
- Canonical tag, Open Graph and X share cards, and a share image on every page.
- Structured data: Organization, WebSite, WebPage and breadcrumbs everywhere; Article (author Michael Jordan) and an ItemList of the picks on each guide.
- sitemap.xml, robots.txt, llms.txt, privacy.html and 404.html.
- IndexNow: `.github/workflows/indexnow.yml` pings Bing and others after every Pages deploy, and skips pages that still have a noindex tag.

## Before indexing (go-live switch)
1. Amazon Associates links on the buy buttons (LAUNCH-CHECKLIST.md step 5), or the buttons point to each maker's product page until then.
2. Replace or remove each "Author's note needed" box. Mark products your family has used with "Tested by our family".
3. Remove the noindex tag and the draft banner from every page.
4. Search Console Domain property for stemgiftlab.com (DNS TXT record in Porkbun), submit the sitemap, request indexing for each guide.
5. Bing Webmaster Tools: import from Search Console.
6. GA4 through Google Tag Manager, as on whewbiks.com. Update privacy.html first.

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
