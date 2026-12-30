# Growth backlog

Standing ideas, highest expected impact first. The Monday routine pulls from here when the week's data
doesn't suggest something better, marks items `[planned YYYY-MM-DD]`, and adds new ideas it spots.
Constraints: the compliance checklist applies to everything (no efficacy claims, no promoting prescription
substances, legality stated for international content). Paid ads are not an option for this niche.

## Search (SEO)
- [ ] Titles and descriptions for every guide written for Australian search intent ("…for Australians", AUD, 2026), each under 60/155 characters.
- [ ] Structured data: Organization + WebSite on every page, BreadcrumbList, FAQPage where a page has `faq`, ItemList on retreat/clinic index pages, Article on guides/news. (pr — site code)
- [ ] Internal links: every guide lists 3–6 relevant listings via `relatedListings`; every listing links back to its destination and category guide.
- [ ] Refresh the stalest guides: re-verify facts and sources, update `lastReviewed`, add what changed in 2026. (pr)
- [ ] New guides for Australian questions not yet covered, e.g. "Is psilocybin legal in Australia? State-by-state (2026)", "What happens at a Netherlands truffle retreat", "Travel insurance and psychedelic retreats", "Integration support in Australia after a retreat". Check existing guides first to avoid overlap. (pr)
- [ ] Destination pages for every country that has listings, each linking to its listings. (pr)
- [ ] Image alt text and Open Graph images for guides and listings that lack them. (pr)
- [ ] Check Core Web Vitals / page weight on the 5 most-viewed pages and fix anything slow. (pr)

- [x] Search Console: request a recrawl for /guides/breathwork-retreats-in-australia/ and /guides/safety-screening-and-contraindications/ (done 2026-11-10, plus the legality and integration guides; both were 'Discovered – currently not indexed'), then check the Page indexing report for any other pages still marked noindex from their draft days. (adam — needs a browser session with Claude)

## AI answers
- [ ] An "About / editorial policy" section that states methodology clearly — AI answer engines favour clearly sourced, attributable content.
- [ ] A concise FAQ block on each guide answering the exact question in its title in the first 2–3 sentences.

## Email
- [ ] Monthly digest to the Newsletter group (new listings, legal/news roundup, one guide) — drafted in MailerLite on the first Monday of each month.
- [ ] [planned 2026-11-23] Newsletter signup placement: guides, listings, home and quiz shipped 2026-11-10; legality map and a specific offer line planned.
- [ ] Re-enable the retreat-match quiz as a lead magnet once traffic justifies it.

## Partnerships, links and revenue
- [x] [planned 2026-12-14] "Listed on Psychedelic Retreats Australia" badge + snippet operators can embed (backlink). (pr)
- [ ] [planned 2026-12-21] Claim-your-listing emails to the 10 listings with the most operator clicks. (draft — Adam sends from info@) — 2 drafts in done/2026-11-16.md; contacts found 2026-11-10: Elevated Mind = contact@elevatedmindretreats.com; Integrate Therapy = contact form only, https://integratetc.com.au/contact/.
- [x] Research affiliate/referral programs for platforms our listings book through (e.g. BookRetreats, Retreat Guru) and for operators directly; list terms and sign-up links for Adam. (adam) — done 2026-11-10, see ops/growth/affiliate-research.md.
- [ ] [planned 2026-11-02] Find 10 relevant resource/links pages (harm-reduction orgs, integration directories, Australian psychedelic research groups) that could reasonably link to the vetting checklist or legal guide; draft polite suggestions. (draft)
- [ ] Operator referral report: once operator clicks exist, a monthly per-operator click summary to use in partnership pitches. (auto, via the weekly report)

## Added by sprint 2026-10-26
- [ ] [planned 2026-11-02] Retry "Is psilocybin legal in Australia? State-by-state" once page fetch works (needs primary state legislation). [carried from G-20261026-4] (pr)
- [ ] Rendered titles get a " | Psychedelic Retreats" suffix (+22 chars); consider a shorter suffix or dropping it on long titles. (pr — code)
- [x] Verify which Australian breathwork operators are on BookRetreats before pursuing its affiliate programme. (adam) — 2026-11-11: none of our breathwork listings, but 4 overseas listings are (Beckley, Tangerine, MycoMeditations, Evolute); see affiliate-research.md.
- [ ] Add `lastReviewed` re-verification pass for the 10 guides (none have lastReviewed set). (pr)
- [ ] Add a "Find an operator" next step on retreat index pages [planned 2026-11-02] (pr)
- [ ] Confirm sitemap submission and indexing in Search Console [planned 2026-11-02] (adam)

## Added by sprint 2026-11-02
- [ ] Legal-guide sources: ask Adam to drop PDFs/links for the NSW, QLD, WA, SA, TAS, ACT, NT drug acts and the TGA position, since fetch is blocked for NSW/TGA (legislation.vic.gov.au works). (adam)
- [ ] Newsletter signup on listing pages and the retreat-match results (the guide placement shipped in the 2026-11-02 PR). (pr)
- [ ] [planned 2026-11-16] Track which guide the newsletter join came from (e.g. a hidden source field in MailerLite) instead of relying on `page_path` in Analytics. (pr)
- [ ] [planned 2026-11-23] Follow-up on the 10 link-suggestion targets in done/2026-11-02.md: note who replied, replace targets 3 and 8 with better ones. (draft)

## Added by report 2026-11-02
- [x] [planned 2026-11-09, built in PR #39] New guide: Integration support in Australia after a retreat. (pr) — 2026-11-10: Adam chose to merge it into what-is-psychedelic-integration instead of a second page.
- [x] [planned 2026-11-09] Newsletter signup on listing pages and retreat-match results. (pr) — merged 2026-11-10 (PR #39).
- [ ] [planned 2026-11-09] Metadata for /guides/, psilocybin legal guide and ketamine guide from nearly-ranking queries. (auto)
- [x] [planned 2026-11-16] Fix the Cloudflare KV token used by the weekly report so enquiries and claims can be counted. (adam) — 2026-11-11: no PRA token existed in Cloudflare; new token "pra-report-kv-read" (Workers KV Storage: Read, account-scoped, no expiry) created by Adam and set as the api.cloudflare.com network secret (Authorization: Bearer) in the PRA reports environment. Confirm on the 2026-11-16 report that the leads section has counts, not an error.

## Added by sprint 2026-11-09
- [x] Merge or cross-link `what-is-psychedelic-integration` and the new integration-after-retreat guide to avoid cannibalising queries. (pr) — merged into one guide 2026-11-10.
- [x] Add verified Medicare mental-health-plan details to the integration guide once Adam supplies a source. (adam) — added 2026-11-10 from health.gov.au Better Access page (updated 6 Feb 2026).
- [ ] [planned 2026-12-07] Move metadata for index pages (/guides/, hubs) into a content file so `auto` can edit them. (pr — code)

## Added by report 2026-11-09
- [ ] [planned 2026-11-23] /retreats/ayahuasca/ is the top search-click page but ranks around position 34; strengthen its title, intro and internal links from the legal and cost guides. (pr)
- [x] /clinics/ketamine/ has the most impressions (65) at position ~69; decide whether to build it out or leave it, given compliance limits on promoting prescription substances. (adam) — decided 2026-11-11: modest neutral build-out (item below).
- [ ] /clinics/ketamine/: short factual intro on how ketamine and esketamine are prescribed and accessed in Australia (TGA scheduling, PBS listing for esketamine, prescriber requirements), sourced to TGA/PBS/legislation only; plus more neutral-mode Australian clinic listings. Rules 1, 2, 5, 6, 11: no outcomes, conditions-as-benefits, prices, CTAs or adjectives; legal-status notice and Lifeline pointer. (pr)
- [ ] AI Assistant referrals rose to 5 sessions: keep guides concise and sourced, and watch this channel. (auto)

## Added by sprint 2026-11-16
- [ ] [planned 2026-12-07] Listing pages: add a "next step" block linking to the destination page, category guide and 2–3 related listings (listings have no `relatedListings`), to push operator clicks. (pr — code)
- [x] When PR #37's listing-page signup merges, pass `source="listing"` to it. (pr) — done 2026-11-10 in PR #40 (the signup came from PR #39).
- [ ] [partly done 2026-12-22, see "Added by sprint 2026-12-28"] Re-verify cost-guide AUD figures with an "as of" date, then set `lastReviewed`. (adam/pr)

## Added by report 2026-11-16
- [x] [planned 2026-11-23] Title/description for the Peru vs Costa Rica vs Netherlands ayahuasca guide, from its safety and legality queries. (auto) — done 2026-11-16, live.
- [ ] [planned 2026-11-30] A reason to subscribe beyond the monthly digest: e.g. the vetting checklist as a printable one-pager sent on signup (needs a MailerLite welcome automation). (adam + pr)
- [ ] /guides/ index ranks near page one for "psilocybin retreat australia" and "psychedelic retreats australia" with no clicks: once the 2026-11-10 metadata has had 3-4 weeks, review its title/description and add a short intro naming those topics. (pr)
- [x] [planned 2026-12-28, live 2026-12-23] /retreats/ and /retreats/psilocybin/ get views but no operator clicks: check the "Find an operator" step is prominent after the redesign. (pr)
- [ ] [planned 2026-12-07: Netherlands truffle guide] New guides toward the pages-live target: "What happens at a Netherlands truffle retreat", "Travel insurance and psychedelic retreats". (pr)
- [ ] Plan dates run one week ahead of the calendar (the plan written on Monday 16 Nov is "week of 2026-11-23") because the sprint's guard keys on the done file name; harmless, but worth realigning by hand one week. (adam)

## Added by sprint 2026-11-23
- [ ] [planned 2026-11-30] Use the new `legalNote` slot (category-copy.ts) on /retreats/psilocybin/: a sourced host-jurisdiction note for the Netherlands, Jamaica and Oregon, plus Australian Schedule 8/9 status, and an SEO title for "psilocybin retreat australia" intent. (pr)
- [ ] If the legality-map signup gets views but few joins after 3-4 weeks, move it above the country list. (pr)
- [ ] Holotropic Sydney publishes no email, only a form; if its claim draft gets no reply, retry after its next workshop date is posted. (adam)

## Added by report 2026-11-23
- [ ] [planned 2026-11-30] Ketamine guide title/description for "ketamine infusion" (about position 6, no clicks), neutral wording only. (auto)
- [ ] [planned 2026-11-30] Psilocybin state-by-state guide title/description: about position 10 with no clicks. (auto)
- [ ] /guides/australians-legal-guide-to-psychedelic-retreats-2026/ still gets no clicks at about position 8, two weeks after its 10 Nov metadata change. If it still has none by mid-December, add a direct two-sentence answer at the top of the body and an FAQ. (pr)
- [ ] [planned 2026-12-07] /tools/legality-map/ shows at about position 16 with no clicks, and its metadata lives in page code. Fold it into the "index-page metadata in a content file" item so `auto` can edit it. (pr — code)
- [ ] Demand-gap sources are blocked by the cloud environment's network (suggestqueries.google.com and the competitor sites return proxy 403). Adam needs to add those hosts to the routine environment's allowed hosts, or STEP 3B stays empty. (adam)


## Added by sprint 2026-11-30
- [ ] [planned 2026-12-07, with G-20261207-1] Psilocybin hub intro names only the Netherlands and Jamaica; add Oregon so it matches the new legal box. (pr)
- [ ] Remove the answered TODO-ADAM about a printable version in the vetting checklist guide once Adam has seen /tools/vetting-checklist/. (pr)
- [ ] [planned 2026-12-07] Link the printable checklist from the homepage newsletter band and the /newsletter/ page as the concrete thing people get. (pr)
- [ ] The same `legalNote` treatment for /retreats/breathwork/ is not needed, but San Pedro has no sourced legal box yet; check whether any San Pedro listings exist before planning one. (pr)

## Added by report 2026-11-30
- [ ] [planned 2026-12-21, hub wording live 2026-12-23; check late January] /contact/ ranks about position 5 for "mushrooms retreat", which the psilocybin hub should own. Once the hub's 28 Nov legal box and title have had 3-4 weeks, check whether the hub has taken the query; if not, strengthen the hub's intro for it. (pr)
- [ ] The cost calculator ranks about position 6 for "how much does a private mental health retreat cost in australia?". That intent is broader than psychedelic retreats; if targeted, keep it to neutral cost information with no mental-health benefit framing (rules 1, 11). (pr)
- [ ] Demand-gap sources were blocked again on 2026-11-30 (autocomplete and all four competitor sitemaps: fetch failed). Still needs the hosts added to the routine environment (see the 2026-11-23 item). (adam)
- [ ] Guides index and hubs: once G-20261207-2 ships, review `/retreats/` and `/destinations/` metadata too (both get views but no operator clicks). (auto)

## Added by sprint 2026-12-07
- [ ] Adam: add `pages` to the metadata-edit regex in classify_routine_changes.py so `src/content/pages/` edits can auto-publish (see done/2026-12-07.md). (adam)
- [ ] Count `data-nextstep` link clicks on listing pages in the weekly report (GA4 event or link-click report) to judge the next-step block. (pr — analytics)
- [ ] Listings for retired or relocated operators (Atman Jamaica, Inspired Breath now in England) still show in "Compare with" blocks; once Adam decides retire/keep, exclude retired ones. (pr)
- [ ] Netherlands guide follow-ups: confirm the truffle sale age limit and the List II text from wetten.overheid.nl; add Smartraveller's Netherlands advice once its site responds. (pr)
- [ ] Travel insurance and psychedelic retreats guide (still in the new-guides item): check what major Australian insurers' PDSs say about drug-related exclusions, quoting the PDS wording. (pr)


## Added from PAA research 2026-12-02 (see ops/growth/paa-research-2026-12-02.md)
- [ ] `[in PR #58 2026-12-02]` New guide: "What happens at an ayahuasca retreat" for Australians: typical day, number and length of ceremonies, preparation and the diet before/after (MAOI and medication interactions, linking the safety guide), who should not go. Biggest uncovered PAA cluster (8 questions, 3 seeds); feeds /retreats/ayahuasca/ (top search-click page, ~position 34). Rule 4 legality statement; no efficacy, outcome or "what it feels like" benefit framing. (pr)
- [ ] `[in PR #58 2026-12-02]` FAQ additions in searchers' exact wording: safety guide "Who should not do psychedelic therapy?" + "Who should avoid ayahuasca?" (6 seeds); PAT guide "Who qualifies for psychedelic-assisted therapy in Australia?" + "Who can prescribe psilocybin in Australia?" (5 seeds); legal guide "Can I get ayahuasca in Australia?" + "Is DMT illegal in Australia?" (4 seeds); integration guide "What does a psychedelic integration coach do?". Sourced answers, existing facts only. (auto)
- [ ] `[in PR #58 2026-12-02]` Netherlands truffle guide (G-20261207-1, before merge): FAQ entries "Can I bring truffles home from Amsterdam?" and "Are truffles still legal in Amsterdam?". (pr)
- [ ] `[in PR #58 2026-12-02]` New page: Psychedelic clinical trials in Australia — neutral list of registered trials (ANZCTR / ClinicalTrials.gov): institution, substance, status, how to enquire, "as of" date; refresh quarterly. Describe trials, never outcomes (rules 1–2). (pr)
- [ ] Decide: "How much does psychedelic therapy cost in Australia?" (4 seeds). Rule 5 bars pricing on clinic content; option is one sourced FAQ line on the PAT guide citing publicly reported ranges with no clinic named, or leave it. (adam)
- [ ] Lower priority: guide to psychedelic-assisted therapy training in Australia (practitioner audience, possible links from training bodies). (pr)
- [ ] Travel insurance guide (in the new-guides item): PAA for "psychedelic retreat travel insurance" returned only stroke/pre-existing-condition questions, so demand looks weak; rank it below the items above. (note)

## Added by report 2026-12-07
- [x] [planned 2026-12-14] Newsletter signup with the checklist preview on /guides/ and the retreat directories (/retreats/, category hubs), which have none. (pr)
- [x] [planned 2026-12-14] Listing summaries (meta descriptions) for branded queries near page one with no clicks: Essence Institute, Alalaho, Etnikas. (auto)
- [x] [planned 2026-12-14] Definium LSD news post: title/description cut to 60/155 (position about 8, no clicks). (auto)
- [x] [planned 2026-12-14] Adam: review TODO-ADAMs and set `draft: false` on the three merged draft guides (Netherlands truffle, ayahuasca retreat, clinical trials). (adam)
- [ ] Destination pages take their title from code and their description from `legalStatus.summary`, so `auto` can't target queries like "is ayahuasca legal in costa rica" (Costa Rica page about position 17). Add optional `title`/`description` to the destinations schema and the classifier's allowed keys already cover them; then write Costa Rica's. (pr — code)
- [ ] Listing pages use the operator name alone as the title; consider "<Name> — <type> retreat, <country>" built in code so branded searches see what the page is. (pr — code)
- [ ] Demand-gap sources blocked a third week running (2026-12-07: autocomplete and all four competitor sitemaps "fetch failed"). Same fix as the 2026-11-23 item. (adam)


## Added by sprint 2026-12-14
- [x] [planned 2026-12-21] Once the badge (G-20261214-4) is merged, add one line about it to the claim-your-listing drafts, and offer it to the operators already sending clicks. (draft)
- [ ] Destination pages could also show the newsletter signup (they have none; /destinations/ gets views with no operator clicks). Judge after the hub placement has 3-4 weeks. (pr)
- [ ] The Essence Institute listing still omits a region because of venue conflicts, but its dates are all at Samaya (Werkhoven, near Utrecht). If the operator's FAQ now agrees, Adam could lift the 2026-11-15 "region omitted" decision. (adam)

## Added by report 2026-12-14
- [x] [planned 2026-12-21] Ketamine guide FAQ on access questions near the top of results ("department of veteran affairs ketamine", "ketamine pain clinic"), sourced to DVA/TGA/PBS only, no outcomes (rules 1, 2, 5, 11). (pr)
- [ ] The three December guides went live on 8 Dec with five TODO-ADAM comments still in their source (Netherlands truffle x2, ayahuasca retreat x2, clinical trials x1). Remove the ones Adam has answered, keep the rest. (pr)
- [ ] Listing titles: Essence Institute and Alalaho still show around positions 8-12 for their own names with no clicks; if the 8 Dec summaries don't move CTR in 3-4 weeks, do the "<Name> — <type> retreat, <country>" title idea from 2026-12-07. (pr — code)
- [ ] Demand-gap sources blocked a fourth week running (2026-12-14: autocomplete and all four competitor sitemaps "fetch failed", proxy 403). Same fix as the 2026-11-23 item. (adam)

## Added by sprint 2026-12-21
- [x] [planned 2026-12-28] The X Breath listing says "Byron Bay region", but the operator's home page (loaded again on 15 Dec) describes a Sydney-based practitioner with a Paddington clinic. Maintenance check of region and current offerings. (auto — listing edit)
- [x] [planned 2026-12-28] Wild Heart Psychotherapy listing was researched from search summaries only (Aug TODO-ADAM); the site now loads. Maintenance pass: practitioner name, services, registration body. (auto — listing edit, unless it adds a TODO)
- [ ] Guides in the `legal` cluster on mental-health topics (e.g. ketamine) don't get the Lifeline note from the template; consider a frontmatter flag (e.g. `crisisNote: true`) instead of inline lines. (pr — code)
- [ ] "ketamine pain clinic" ranks near page one, but the guide covers only mental-health access. A short, sourced line on how ketamine is used in hospital pain services (from a public hospital or ANZCA/FPM page, no clinic names) could serve it. (pr)

## Added by report 2026-12-21
- [ ] /guides/what-happens-at-an-ayahuasca-retreat/ sits around positions 13-17 for "ayahuasca retreat", "ayahuasca in australia" and "ayahuasca retreat safety" (no clicks yet, live since 8 Dec). Once it has 3-4 weeks of data, review its title/description and opening answer for those queries; coordinate with the /retreats/ayahuasca/ freeze so the two pages don't compete. (auto/pr)
- [ ] /tools/legality-map/ still has impressions but no clicks around position 24 after the 1 Dec metadata move. Its metadata is in src/content/pages/, which still goes to review until the classifier regex includes `pages` (see the 2026-12-07 item). Revisit in January. (pr)
- [ ] Demand-gap sources blocked a fifth week running (2026-12-21: autocomplete and all four competitor sitemaps "fetch failed", proxy 403 for suggestqueries.google.com). Same fix as the 2026-11-23 item. (adam)

## Added by report 2026-12-28
- [ ] [planned 2027-01-04] Data page counted from our own listing files: what retreats publish about price, screening and legal basis, by country. (pr)
- [ ] [planned 2027-01-04] Essence Institute listing: a section on what the operator publishes about safety and what we couldn't confirm, for "is essence institute netherlands legit and safe?" (around position 5, no clicks). If it earns clicks, repeat for other operators people search by name. (auto)
- [ ] Once the data page is live, draft suggestions to the link targets in done/2026-11-02.md that it would suit. Never paid, never swapped for a listing. (draft)
- [ ] Before any outreach draft goes out, check it against the live listing: the 23 Dec recheck made two waiting drafts wrong within days. (note)
- [ ] Analytics counts our own visits: views jump on days we test the site. Mark internal traffic in GA4 so before/after comparisons mean something. (adam: GA4 setting)
- [ ] Demand-gap sources blocked again (2026-12-28: autocomplete and all four competitor sitemaps "fetch failed"). Same fix as the 2026-11-23 item. (adam)

## Added by sprint 2026-12-28
- [ ] [planned 2027-01-04] Etnikas listing: the 7-day price differs on the operator's own site (US$1,700 home page, US$1,900 retreat page). Re-check and state both or the retreat page's. (auto — listing edit)
- [ ] Peru destination page's cost table (program A$4,500–9,000) is above current prices for shorter programs; bring it into line with the cost guide once that PR merges. (pr)
- [ ] Cost guide: re-check flight, insurance and hotel ranges and the Netherlands and Jamaica totals against sources, then set `lastReviewed`. (adam/pr)
- [ ] [planned 2027-01-04] /guides/breathwork-retreats-in-australia/ says we reviewed two operators, both near Byron Bay, and that neither publishes screening or pricing. We now list more, and The X Breath publishes both. Rewrite that section. (pr)
- [ ] Extend the listing strip to /retreats/ayahuasca/ once its title test is judged, and to the other hubs if it lifts clicks. (pr — code)

## Links and rankings (added 2026-12-28)

Links from other sites are now the main thing holding rankings back: Search Console shows no linking sites. Weekly plans should include one action
from this list until that changes. Never buy links, and never make a link a condition of being listed or featured.

- [ ] /retreats/ is the page for "psychedelic retreats" (retitled 2026-12-28). Leave its title, description and h1 alone for 6 weeks, then compare with ops/site-changes.md. (watch)
- [ ] A data page from our own listings: what the retreats we list publish about price, screening and legal basis, counted from the listing files, with the method and date. Same rules as the listings: what operators publish, not a safety rating. (pr)
- [ ] Offer the "Listed on" badge to operators once they've confirmed their listing is right. Optional, never a condition. (draft)
- [ ] Give the thinly linked pages more links from related pages: /guides/psychedelic-clinical-trials-in-australia/, /destinations/costa-rica/. (auto)
## Added by the growth sprint, 29 December 2026
- [ ] Altered States listing: the pages behind its "fully legal and drug-free" quote and its list of health conditions no longer load (404). The July 2027 page says medical questions are case by case and names Port Stephens and Newcastle airport. Re-check and rewrite the listing. (auto)
- [ ] Homepage tally: "Legal basis" counts breathwork providers as found even where the operator makes no legality statement, because breathwork needs none. The text beside it says "found" means the operator says so. Either leave breathwork out of that row or say so there. (pr)
- [ ] The X Breath: Festival of Joy ends 3 January 2027. Replace it in the listing with the next Power Within date. (auto)
- [ ] Once the published-details guide is live and indexed, offer it to journalists and researchers who write about retreat safety. (draft)
