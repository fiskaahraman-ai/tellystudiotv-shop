# tellystudiotv.shop: new project

- Status: **new project**, built by the domain pipeline (see ../../CLAUDE.md).
- Brand (domain without extension): **tellystudiotv**. Write it as a readable brand name (for example "exampleiptv" becomes "Example IPTV") and use exactly that spelling everywhere, and as the <Brand> argument of qa-check.
- Domain: **tellystudiotv.shop**. Canonical URL: **https://www.tellystudiotv.shop** (always www, playbook §13).
- WhatsApp number: **+212753936672** (wa.me link: https://wa.me/212753936672). Never show the number as visible text (QA rule); use it only in WhatsApp links.
- Number given on 2026-12-20 from numbers.md.
- Movie & series posters section: **YES, as a small horizontal auto-scrolling strip** (about 75% of sites have it, so they don't all look alike).
- Images: mix freely from the whole pool (C:\pr\aagent atoumiotn\images and all its subfolders, C:\pr\aagent atoumiotn\design-library, the public/ image folders of the projects in C:\pr\aagent atoumiotn\bases and C:\pr\aagent atoumiotn\finished-sites), a mix no other site has; be creative in the design.
- Channel/player screenshots: a horizontal scrolling strip with smaller images (never a big grid), lightbox on click.
- Training file: C:\pr\aagent atoumiotn\IPTV-SITE-PLAYBOOK.md
- Pipeline folder (<PIPELINE_DIR>): C:\pr\aagent atoumiotn

## Main session assignments (Dec 20 2026 run)
- Language: English (British spelling: colour, programme, favourite; "telly" is welcome in body copy). Prices: owner's normal list in USD ($35 / $49 / $69 for 1 screen; 2 screens $63 / $88.20 / $124.20; 3 screens $105 / $147 / $207; lowest $5.75/mo), 40,000+ channels, 200,000+ VOD.
- Brand: research it (owner's sheet says "tellystudio", variants tellystudio, tellystudio iptv); likely main spelling "TellyStudio TV" or "TellyStudio": decide from brand-check + search and record it in seo-keywords.md. Another seller uses a red TV-antenna "TELLYSTUDIO IPTV" logo (images\Tellystudio.png): NEVER use, copy or imitate that logo, its red, or its antenna shape.
- Theme: LIGHT (the run's only light site): page #F4F1EA, alt section #EAE5DA, text #1A1D24, main cobalt #2D4BC4, accent tangerine #F28C28 (small touches only). Fonts: Bricolage Grotesque (headings, variable: no weight array) + Inter Tight (body).
- Hero: real Pexels/Unsplash photo (no player capture exists), SPLIT layout: text + 2 buttons on the left, the photo as a framed rounded card on the right (not full-width), facts row under the buttons. Photo idea: one or two people relaxing with the remote in a bright daytime living room (a different shoot from every hero in hero-used.md: no father/son popcorn, no friends cheering a match). Reserve it in hero-used.md at once.
- Posters: YES (generic Pexels/Unsplash scene photos as "poster" tiles, never real posters, no titles/logos).
- Creative signature (pick 1-2, note the final choice here): View Transitions between the steps of the setup wizard + CSS scroll-driven "on air" progress line in guides; or container-query device cards.
- Port: 3101.

## Marketing DNA
- Audience: UK-minded viewers leaving a long Sky/Virgin-style contract, who want their usual telly on the device they already own, without an engineer visit.
- Promise + proof: your telly running on the device you already own, set up in minutes, with no contract (proof: step-by-step guide per device with screenshots, plans start at 3 months, nothing to install at home).
- Enemy: 18-24-month contracts, engineer appointments and extra boxes.
- Levers: ease (minutes, not appointments), freedom (no contract, 3-month entry), authority (exact device steps).
- Framework: PAS (problem: the contract and the box; agitation: the renewal price; solution: the app on your own TV). Secondary: FAQ by device.
- Voice: friendly British presenter. Rules: plain British English, sentences under 20 words; one light touch of wit per page at most, never jokes in prices or legal; name the device and the button ("press Home on the Fire Stick remote"). Example lines: "Your telly already has the hard part built in." "Pick the device under your TV and follow three steps."
- Offer framing: no-contract entry (3 months $35) with the 12-month value per month beside it ($5.75).
- Signature conversion element: Device setup wizard ("What's under your telly?"): choose the device -> the exact 3-step path, the app to install and the time it usually takes, with a WhatsApp button prefilled with that device. On home (short) and /setup/ (full).
- CTA style: practical and calm: "Set it up on my TV", "Pick your device", "Ask us on WhatsApp"; one primary CTA per section.
- Content angle: setup-led and switching-led (leaving a contract, device steps, what you need at home).
- Visual mood: bright editorial TV studio: warm paper, cobalt, a tangerine dot, Bricolage Grotesque + Inter Tight, daylight living-room photo in a framed card.
- Snippet flavour: setup/no-contract-led ("on the TV you already own", "no contract", "set up in minutes") with the price.

## Builder notes (final, Dec 20 2026)
- Main spelling: **TellyStudio** (see seo-keywords.md). Next.js 16.5.3, React 19.3.1, JavaScript, static export, class prefix `tt-`.
- Creative signature (final): (1) React `<ViewTransition>` swaps in the setup wizard result and the price cards (class `tt-swap`, slide + fade); (2) CSS scroll-driven animation: an "on air" tangerine progress bar on blog posts and a line that fills along the numbered steps in guides (`animation-timeline: scroll()/view()`, only under @supports and no-preference motion).
- Signature conversion element: "What is under your telly?" device wizard (src/components/Wizard.jsx): home (short) and /setup/ (full, with the have-ready list).
- Hero: Pexels 7155739 (bright daytime sofa, remote and tea), framed 4:3 card on the right, AVIF + WebP, preloaded; tiles strip uses six generic Pexels scenes, cobalt multiply grade, no posters or logos.
- No images from C:\pr\websits or images\ were used; every image is a fresh Pexels download (IDs in assets/source names only; sources in hero-used.md).
- Blog: how-to-leave-a-tv-contract, what-do-i-need-to-watch-iptv, iptv-without-a-set-top-box.

## Dec 21 2026 changes
- Blog gap pass (owner request): only /blog/how-to-leave-a-tv-contract/ got new content, a section "Three UK rules worth knowing before you ask" (Ofcom end-of-contract notice, Citizens Advice 14-day cooling-off, price rises and fee waivers), updated 2026-12-21. The other two posts had no addable gap (see competitor-gap.md).
- src/lib/rich.jsx now renders [label](https://...) as an external link (new tab, rel noopener noreferrer).
- src/lib/seo.js webpage() takes an optional `modified`; the blog page passes the post's `updated`, so the WebPage node and BlogPosting agree with the sitemap lastmod (sitemap-check needed it).
- Words licence/licensing are blocked by seo-review, so the UK TV licence rule could not be added to the home-requirements post.

## Dec 21 2026 focus keyword fix
- Titles now follow MARKETING-DNA §6: keyword + no-contract or own-kit hook, then " — TellyStudio" (em dash, brand last). All 26 indexable titles rewritten; flagged metas and the support H1 rewritten. Before/after in BEFORE-AFTER.md; candidates in snippets.md.
- Focus keywords unchanged. Added per page: an H2 with the keyword, a closing-section use, a keyword in the hero alt (home), exact keyword in the first 100 words (guides, posts), and 2+ contextual anchors with the keyword or a variant (recorded in internal-links.md).
- Guide template now has per-guide `label`, `walk` and `end` fields (src/data/guides.js) so each of the ten guides has its own H2 and closing sentence.
- `updated` set to 2026-12-21 on every changed page, guide and post.
