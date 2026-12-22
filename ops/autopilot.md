# How this site runs (from 23 December 2026)

Adam has handed over day-to-day running of the site as a 12-week experiment (4 January to 28 March 2027). He acts as
manager: he reads one combined report each Monday, answers at most three questions, and gives feedback. This file wins
where an older prompt or README says Adam reviews and merges every PR.

## Who does what

- **Routines** research, write and build, and open "[verify before merge]" PRs. They still never merge.
- **The site publisher** (a separate scheduled task on Adam's Mac, weekdays) reviews each routine PR with fresh eyes, runs the
  checks, fixes or removes what fails, and merges what passes. Write the PR body for that reviewer: sources, checks run,
  and anything you couldn't verify.
- **Adam** decides the held items below, approves the wording of outreach emails, and handles accounts, passwords,
  payments, accepting terms and real photos.

## Held for Adam

Put these under a heading "HOLD FOR ADAM" in the PR body, on their own commit, so the rest can go live without them:

1. A new commercial deal, affiliate program, price or paid placement. (Links under a deal Adam already has are fine.)
2. A new claim about what is legal anywhere, or any medical claim. (Repeating the host-country legal wording already
   published and sourced on our destination pages is fine.)
3. Any claim about a named person's credentials, conduct or legal matters. (Someone's name and the role they give
   themselves on their own site is fine.)
4. Deleting or unpublishing a page.
5. Changes to `.github/`, this file, or the hard rules in ops/compliance-checklist.md.

If a fact can't be verified, leave it out of the page. Don't publish a guess or hold a whole page for one line.

## The slop test

Every new page needs at least one thing AI couldn't make up: real data we collected or compiled from named sources, a
real photo, a real person's own answer (with permission), or a working tool. Name it in the PR body on a line starting
"Slop test:". If there isn't one, don't write the page. Never invent people, quotes, experience, reviews or results, and
never use AI images of real places, products or people.

## Rhythm

- Listings are the priority: up to 5 new ones per directory run, two runs a week, if the operator passes every existing
  legality and sourcing rule. Fewer good ones beats padding.
- Operators with a bookable BookRetreats page come first, then other operators in the legal places. Vetting is the same for all.
- Even ISO weeks: the Monday plan's main action is one `pr` from the build list.
- This repo is public. Never put operators' private replies, email addresses we were given privately, or numbers in it.

## Build list (take the first that isn't done)

1. (Done 23 Dec 2026) The individual listing page. Keep filling in listings to the tangerine-retreat pattern.
2. "12 questions" on listings: operators' own written answers to the questions in our vetting guide, shown word for word and dated,
   then a page comparing them side by side.
3. A gallery check: every listing whose operator has given permission shows photos of the venue it lists.

Photos: only with the operator's permission (PHOTOS.md). Operators are asked in the weekly outreach batch.

## Asks

Use the `adam` action type only for something on the "Adam" line above, at most one a week. Outreach goes in as `draft`; it is
approved in a weekly batch and sent for him, so never list "send these emails" as a task for Adam.
