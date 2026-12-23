# Site changes log

Big changes to the live site that could move traffic, engagement or referrals, so the
weekly report can compare before and after. Newest first. Times are Melbourne time.

| Go-live (Melbourne) | Change | What to compare | Link |
| --- | --- | --- | --- |
| PENDING (PR opened 2026-12-23) | Map redesign: the triangle pattern now draws real country maps; new homepage hero and copy, homepage tally of what retreats publish, directory as a sortable comparison list, new listing header, destination and legality maps, larger small text. URLs, titles, meta descriptions and schema unchanged. /retreats/ayahuasca/ keeps its title, description and intro (test still running) but its layout changes. | Operator clicks (outbound_click) per listing view, listing views per session, newsletter joins. Organic search should be flat. The ayahuasca title test now has a layout change inside its window: read it with that in mind. | (this PR) |
| On merge (PR opened 2026-12-02) | /retreats/ayahuasca/: title, meta description and intro restored to the pre-17 Nov wording ("Ayahuasca Retreats — Legal Retreat Directory"). The legal-status box and FAQs from 17 Nov stay. | Search Console for /retreats/ayahuasca/: position and clicks for "ayahuasca australia", "ayahuasca in australia", "ayahuasca retreat australia" (position ~37 and 7 clicks in 20 Oct–9 Nov; ~55 and 1 click in 10–30 Nov). Small numbers: judge after 3–4 weeks, and leave this page's title, description and intro alone until then. | (this PR) |
| 2026-11-13 07:41 AEDT (PR merged 07:40; first seen live 07:41) | Full visual redesign ("Plate & Field"): new palette, Gloock + Schibsted Grotesk type, generated triangle-pattern artwork, new header/footer/cards/homepage. Copy, URLs, titles, meta descriptions and schema unchanged. | Engagement (engaged sessions, pages per session, avg engagement time), operator clicks (outbound_click), newsletter joins, enquiries. Organic search should be flat; a drop would point to a technical problem rather than the design. | https://github.com/adamhackney-png/psychedelicretreats/pull/44 |

If a row ever says PENDING, take the go-live time from the merge commit of that PR
(`git log -1 --format=%cd --date=iso-local` on the merge commit, converted to Melbourne time).
