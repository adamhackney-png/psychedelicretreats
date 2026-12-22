## Development

When starting the dev server, use background mode:

```
astro dev --background
```

Manage the background server with `astro dev stop`, `astro dev status`, and `astro dev logs`.

## Documentation

Full documentation: https://docs.astro.build

Consult these guides before working on related tasks:

- [Adding pages, dynamic routes, or middleware](https://docs.astro.build/en/guides/routing/)
- [Working with Astro components](https://docs.astro.build/en/basics/astro-components/)
- [Using React, Vue, Svelte, or other framework components](https://docs.astro.build/en/guides/framework-components/)
- [Adding or managing content](https://docs.astro.build/en/guides/content-collections/)
- [Adding styles or using Tailwind](https://docs.astro.build/en/guides/styling/)
- [Supporting multiple languages](https://docs.astro.build/en/guides/internationalization/)

## Notes for Claude

Psychedelic Retreats Australia is an independent directory and information hub. README.md has the compliance
rules baked into the templates; CONTENT.md is the schema and formatting guide; PHOTOS.md covers photos;
`ops/voice.md` is the house voice; `ops/compliance-checklist.md` has the rules and decision log. This repo is
public: never write visitor, lead, subscriber or revenue numbers into it.

- **Byline:** the neutral `editorial-team` author, not a named person.
- **No "Photos courtesy of…" line** on listing galleries unless the operator asks for one.
- **TGA rules:** informational only, no efficacy claims, no "treats/cures/heals", neutral mode for Australian
  clinical listings, disclaimers and crisis notes stay in place.
- **Checking a deploy:** GitHub shows no runs or deployments for this repo; check the live site instead.

### Which skill to use

| Task | Use |
|---|---|
| New guide or destination page | `write-content`, then `eeat-audit`, then `humanizer` |
| Rewrite or refresh an existing page | `improve-content`, then `eeat-audit`, then `humanizer` |
| Trust check on any health-adjacent page | `eeat-audit` (always, on this site) |
| Collect first-hand material from an operator or practitioner | `expert-interview` |
| Any page or component work | read `DESIGN.md` first; `unslop` to polish a screen |
| SEO health check | `marketing:seo-audit` |
| Before opening a PR with code changes | gstack `/review` (or `/code-review`) |
| What's outstanding across the sites | `check-outstanding-tasks` |

- `write-content`, `improve-content`, `eeat-audit` and `humanizer` are copied into `.claude/skills/` so the cloud
  routines have them too. They come from the maintainer's personal skill set (taken 10 Dec 2026, with a "House
  rules" block added on top); if those change, copy them again. CONTENT.md, `ops/voice.md` and the compliance
  checklist win over any skill.
- Say which skill you used.
- Don't use gstack's `/gstack-ship` here: it bumps VERSION and CHANGELOG files this repo doesn't have.

### Research

- On the maintainer's Mac the **Firecrawl** MCP server (`firecrawl_search`, `firecrawl_scrape`) is available for
  reading operator sites, search results and competitor directories that WebFetch can't read. It's rate-limited
  (free tier) and the cloud routines don't have it.
- Legality and operator facts still come from primary sources (the operator's own site, the regulator, the
  legislation). Search excerpts are never a source.

### Coding rules

Adapted from multica-ai/andrej-karpathy-skills (MIT).

- Say what you're assuming. If a request has more than one reading, ask instead of picking one.
- Write the least code that does the job. No speculative options, abstractions or error handling for things
  that can't happen.
- Touch only what the task needs. Match the existing style and don't tidy unrelated code. Mention dead code
  rather than deleting it.
- Define how you'll know it works (build passes, the page renders, the form submits) and check it before
  saying done.

## How the site runs

Read `ops/autopilot.md`: who merges, what is held for Adam, the slop test and the build list.
