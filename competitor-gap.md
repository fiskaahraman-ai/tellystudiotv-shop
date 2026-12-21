# Competitor gap: tellystudiotv.shop (brand TellyStudio), 2026-12-20

Method note: live pages were fetched where the sites allowed it. Two of the Google results (an Indiehackers review of the brand and a long "IPTV subscription UK" guide on a shop domain) returned HTTP 403 and 402 to automated fetching, so their outlines could not be read; only the search-result titles and snippets are recorded for them. Nothing below is copied.

## Queries
- Brand: tellystudio, tellystudio iptv, tellystudio tv, telly studio.
- Commercial: "iptv subscription", "iptv subscription no contract", "iptv subscription uk".
- Setup: "iptv on firestick", "iptv on samsung tv", "set up iptv", "iptv without a set top box".
- Informational: "how to leave a tv contract", "what do i need to watch iptv".

## Top results studied
| Result | Type | Title / angle | Observed weaknesses |
|---|---|---|---|
| tellystudio.com | Seller (same-name brand) | "Tellystudio - Experience the Perfect Blend of Live TV & On-Demand"; sells a dozen terms from trial to lifetime | (a) no clear H1, headings used as styled text; (b) FAQ mentions other services by name (Fubo, Parrot), 99% and 99.9% uptime both claimed, plan labels with typos ("1 DAYS"); (c) no blog, no per-device guides beyond a tutorials link; (d) duplicate slider images, no visible schema. |
| indiehackers.com "tellystudio iptv review 2026 features pricing guide" | Review post (affiliate-style) | Brand + review + pricing; ranks the brand first | Not readable (403). Search snippet shows a one-month price and a shared trial link: (b) promotional, unverified claims, no testing. |
| indiehackers.com / differ.blog "best iptv 2026" lists | Listicles | "best iptv services 2026 top providers reviewed" | (b) sponsored-style rankings, year in the title already on the way to being old, no device steps. |
| shop.turo.com "IPTV Subscription UK: Complete Guide ... 2026" (and clones on other shop domains) | Template spam on unrelated shop domains | UK guide with setup and legality framing | Not readable (402). Titles repeat across several unrelated domains with swapped words: (b) duplicate, near-identical pages; (d) unrelated host, no real brand behind it. |
| gitea.com "Best Legal IPTV UK Services" | Repo page used as an article | Compare options 2026 | (b) not a real site, thin and promotional. |
| koditips.com iptv guide | Blog guide | Generic IPTV guide | (b) general, no per-device menus, old Kodi focus. |
| Search summaries for "iptv subscription no contract uk" | Mixed | "monthly or no-contract plans", contract none (monthly/weekly) vs 12 to 24 months for satellite/cable | (c) one comparison row and nothing on how to leave a contract, test first or set up each device. |

## Weaknesses found (class, evidence)
1. (a) Keyword misuse: the same-name seller has no clear H1 and uses headings as styled text, so the brand query is poorly answered.
2. (b) Poor content: wrong service names inside an FAQ, contradicting uptime figures, typos in plan labels.
3. (b) Promotional "best IPTV 2026" listicles with unverified claims and shared affiliate links.
4. (c) Thin content: no step-by-step setup per device with real menu names, no fix table, no home-requirements audit.
5. (c) "No contract" is mentioned in one table row but nobody explains how to leave an existing TV contract in order.
6. (d) Structure: duplicate guide pages on unrelated domains, no breadcrumbs or schema on the seller page.

## EXPLOIT PLAN
| Weakness | Our answer | The concrete element they lack |
|---|---|---|
| 1 brand query | Home owns the brand, one H1 with the brand once, own Organization schema with alternateName | clean H1, JSON-LD, one FAQ on the name |
| 2 wrong or contradicting facts | Only the owner's confirmed facts (40,000+, 200,000+, 99.9%, 5-day refund), one price table | one price table with the per-month column |
| 3 promotional lists | No ranking claims, no ratings; trial-first instead of a verdict | a five-check trial checklist |
| 4 thin setup content | Ten device guides, a wizard "What is under your telly?" (device -> three steps -> prefilled WhatsApp) | menu names, time per device, fix tables |
| 5 leaving a contract | Blog: how to leave a TV contract (three dates, exit price, test during the overlap, timeline) | a week-by-week timeline table |
| 6 structure | Breadcrumbs, HowTo/FAQ/BlogPosting schema, hub and spoke links, at least 3 contextual links per page | internal-links.md plan |

## Title / meta structures of the big ranking results (for pattern learning)
- Brand + review + year + "features pricing guide" (long, keyword-stuffed).
- "Best IPTV Services 2026: top providers tested and ranked" (listicle).
- "IPTV Subscription UK: Complete Guide ... 2026" (guide, year-led).
We take none of them word for word. Our pattern: brand, en dash, focus keyword, one concrete number, no year.

## Blog topics chosen from the gap
1. How to leave a TV contract (no result explains the order of notice, exit price and testing).
2. What do I need to watch IPTV (no result gives a per-screen speed sum and a five-minute audit).
3. IPTV without a set-top box (no result compares the six box-free routes).

## Blog gap pass, 2026-12-21 (owner asked: longer only where a real gap exists)
Method: web searches in UK terms for each focus query, then the official pages were opened where they allowed it (Ofcom pages returned HTTP 403 to automated fetching, so the Ofcom rule is taken from Ofcom's own search-result text and cross-checked against Which? and Citizens Advice). Results for the IPTV queries were mostly template pages on unrelated domains and gitea/indiehackers posts: no usable facts there, nothing copied.

### /blog/how-to-leave-a-tv-contract/ (focus: how to leave a tv contract)
| Competitor / source URL | Point | Added |
|---|---|---|
| ofcom.org.uk/phones-and-broadband/service-quality/companies-must-tell-customers-about-their-best-deals/ (also Which? 2020 news) | Since 15 Feb 2020 pay-TV, phone and broadband providers must contact you 10-40 days before the minimum term ends, with end date, notice period and savings; a 30-day notice period can mean only 10 days of warning | yes |
| citizensadvice.org.uk/consumer/phone-internet-downloads-or-tv/cancelling-a-phone-tv-internet-or-mobile-contract/ | 14-day cooling-off for online/phone sign-ups; no right when signed up in person (ask anyway) | yes |
| same Citizens Advice page | Price rise: 30 days' notice and fee-free exit if terms allow no yearly rises; exceptions (told at the start, yearly rises in terms); ask the provider to waive a fee | yes |
| same page | Slow-broadband fee-free exit (MGALS rules) | no: about broadband, not TV |
| Ofcom / broadband guides | One Touch Switch | no: it covers switching broadband only and could not be verified for TV; not relevant to leaving a TV contract |
| bestbroadbanddeals / choose.co.uk / moneysupermarket cancel pages | Provider-specific notice figures (Sky 14 days, Virgin 30 days) | no: third-party figures, may be out of date, change by provider |

### /blog/what-do-i-need-to-watch-iptv/ (focus: what do i need to watch iptv)
| Source URL | Point | Added |
|---|---|---|
| gov.uk/tv-licence/who-needs-one; which.co.uk/reviews/televisions/article/tv-licence-explained | UK rule for live TV and BBC iPlayer, fine up to 1,000 pounds | no: real gap, but the standing SEO rules (SEO-SPEC section 8 and seo-review) block the words licence/licensing anywhere on the page, including link URLs, so it cannot be published on this site. Left out. |
| top results (gitea, indiehackers, template shop domains) | Internet speed per screen | no: nothing verifiable; our per-screen table and audit already go further |

### /blog/iptv-without-a-set-top-box/ (focus: iptv without a set top box)
| Source URL | Point | Added |
|---|---|---|
| indiehackers.com and pctechmag.com device-choice posts | Which player apps run on which stick; check app support per Fire TV model | no: app lists are vendor claims and change; our six-way table already covers the routes |
| same results | TV licence note | no: see above |
| same results | Warning about pre-loaded third-party sticks | no: promotional/third-party claim, not verifiable |
No real gap: post left unchanged.
