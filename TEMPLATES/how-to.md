# Sandwich Hedges & Tree Services - how-to article template contract

## Analytics, fonts and cookies (do not undo)

- This site has NO Google Analytics, NO gtag or dataLayer snippet, NO Google Fonts links and NO cookie banner or cookie-consent script. They were removed deliberately on 8 October 2026. Do not add any of them back, on any page, template, generator or sample snippet, and do not add any other third-party script, font, image host or tracker.
- Visit counting is NordAnalytics (first-party, cookieless). Every page loads `<script src="/assets/js/analytics.js?v=20261008" defer></script>` as the last element before `</body>`. That one file adds the footer links ("How we count visits", "Don't count my visits") and loads the counter. Copy the head, the footer and that script line from an existing page unchanged. Every new page must include it (redirect stubs with a meta refresh excepted).
- Fonts are self-hosted: pages link `<link rel="stylesheet" href="/assets/fonts.css">` where a Google Fonts link used to be. Copy it from an existing page.
- Audits: do NOT flag the absence of Google Analytics, a GA4 ID, gtag, consent mode or a cookie banner, and do NOT restore any of them. Older reports and notes that mention GA4 are out of date. DO flag and remove any page containing googletagmanager.com, gtag(, dataLayer, fonts.googleapis.com, fonts.gstatic.com or cookie-consent, and flag any non-redirect page missing the analytics.js script line.
- `/privacy.html` carries the approved "Website statistics" section (id `website-statistics`). Keep its wording unchanged.

> PUBLIC-COPY RULE (Richard, 2026-10-05) - OVERRIDES any older instruction below:
> Never write NordSys or NordSys Limited on any public page, JSON-LD, meta, llms.txt or sitemap file.
> Never write owner, founder, owned-by, run-by or operated-by statements, a company-ownership footer, or a surname-plus-company line.
> Never write network wording: no "Part of the Sandwich Hedges network", no "sister sites", no "hedge ring", no footer cross-links to other sites.
> Footer is: site name, copyright year, Privacy and Sitemap links, contact only. Do not name or credit the business owner by full name.
> JSON-LD Article `author` is `{"@type": "Organization", "name": "<this site's name>"}` (same as the publisher), never a Person named Richard Lim; do not add a `founder` entry.
> Where older text below says to use a Person author "Richard Lim" or to credit "Run by Richard Lim", ignore it.
> Never claim tree felling, and never state insurance amounts ("Fully insured" alone is fine).
> Editorial links in body copy to a neighbouring town's site are fine if they do not describe a network or common ownership.

Contract for every future `how-to/*.html` article shipped by the nightly SE-shape
content-ingestion routine on this repo.

Owner of the routine: Richard (his claude.ai/code account) - see `INGESTION.md`.
Owner of this contract: Jet (website fleet).

Version: 1.0 - 2026-08-11 (scaffolded direct from sandwichelectrical.co.uk's
contract, adapted for hedge care; no prior nightly pipeline existed on this site).

## Why this exists

This site had no nightly content pipeline before 2026-08-11 - every existing
`how-to/*.html` page (9 of them) was hand-authored, with a category-filter
system on the hub page (`data-howto-cat`). This contract exists so the new
routine ships articles that slot into that filter system correctly and match
the existing markup, and so future template changes are PR-able without
touching the routine's prompt on claude.ai/code.

If this file conflicts with the routine's prompt, this file wins - update the
prompt to match.

## Topics never to publish (owner rule, do not undo)

Do not write guides about removing a hedge, digging out hedge roots, stump grinding or stump removal, or emergency and 24-hour call-outs. These services are not offered. Do not link to such a guide or suggest hedge removal as the answer. If a hedge is beyond saving, cover renovation, gap filling or replanting instead. Keep the slugs of withdrawn guides in `config/ingestion.json` so they are not written again.

## Hard requirements (P1 - must be in every article)

### 1. Match the existing page anatomy exactly
Copy the head/body shape from an existing hand-authored article (e.g.
`how-to/when-to-trim-hedges.html`), not from a generic template. That means:
- `<title>` ending ` | Sandwich Hedges & Tree Services` (or similar Kent-suffixed form)
- `meta description`, `canonical`, OG (`og:type=article`, title, description,
  url, image), `twitter:card=summary_large_image`
- `theme-color` `#14573a`, geo meta block (`geo.region=GB-KEN`,
  `geo.placename=Sandwich, Kent`, `geo.position`, `ICBM`),
  `content-language=en-GB`
- Fonts: Inter + DM Serif Display (same `<link>` block as existing pages)
- Favicon: the inline SVG data URI already in use - do not invent a new one
- Analytics: none from Google. NordAnalytics (first-party, cookieless) is loaded by `/assets/js/analytics.js`, included at the end of every page (see the rule at the top of this file).
- Full site nav (Home / Services dropdown incl. Tree Services / Areas /
  How-To Guides / About / Contact / pensioner-discount badge / Call CTA
  button)
- Full footer (Services / Areas we cover / Company columns) - identical to
  every other page, do not shorten it
- JSON-LD uses the `@graph` pattern (`Article` + `BreadcrumbList` in one
  `<script>` block) as seen in existing articles - follow that shape, not
  SE's two-separate-`<script>` pattern.
- `<script src="../assets/js/main.js">` at the bottom, year script

### 2. Article + BreadcrumbList JSON-LD (this site uses `Article`, not `HowTo`)
Existing articles on this site use `@type: "Article"` (with `headline`,
`author: Organization`, `publisher` reference, `datePublished`,
`dateModified`, `mainEntityOfPage`, `inLanguage`) inside an `@graph` alongside
`BreadcrumbList` - not the `HowTo` step-schema SE and the lawnmowing sister
site use. **Keep using `Article`, not `HowTo`, to match the established
pattern on this site** - do not introduce a schema-type mismatch against the
existing 9 articles.

Exception: if a specific article is genuinely a numbered step-by-step
procedure (e.g. `trim-a-hedge-straight.html`-style), a `HowTo` type is
acceptable for that article specifically, but the site's general convention
remains `Article`. When in doubt, match `when-to-trim-hedges.html`.

### 3. datePublished + dateModified
```json
"datePublished": "YYYY-MM-DD",  // first-ship date, never mutate
"dateModified":  "YYYY-MM-DD"   // any edit updates this
```
Already present on existing articles - keep it on every new one.

### 4. FAQPage schema on procedural / calendar-style articles
Articles that answer a clear recurring question (timing, species care,
legality) MUST include a `FAQPage` JSON-LD block with 3-5 Q&A. Good defaults:
- "When can I legally cut this hedge?" (nesting-season framing)
- "Can I do this myself or do I need a professional?"
- "What happens if I damage an active nest by accident?"
- Article-specific ("How tall can my hedge legally be?", "What tools do I need?")

### 5. Open Graph image
Every article needs a real `og:image` - reuse an existing Zyrosite CDN image
if the topic overlaps an existing article, or use a suitable generic hero if
nothing matches yet. Do not ship a text-only share card.

### 6. Safety box before + after practical steps
Hedge work carries real hazards distinct from lawn care - ladders, powered
cutting tools, and a genuine legal dimension. Every article involving
practical trimming/cutting work MUST include:
- **"Before you start" box** - PPE (eye protection from flying debris, ear
  defenders for petrol/electric trimmers, sturdy gloves), ladder safety
  (majority of garden accidents involve ladders - prefer a pole/long-reach
  trimmer over a ladder wherever the hedge height allows, always have someone
  footing a ladder if one must be used, never overreach sideways), electric
  trimmer cable awareness and RCD/circuit-breaker protection, check for wasp
  nests and brambles before starting.
- **The nesting-season callout** (this is this site's equivalent of SE's
  Part-P box) - **UK Wildlife and Countryside Act 1981**: it is an offence to
  damage or destroy an active bird's nest. Nesting season runs roughly
  **1 March to 31 August**. The safe cutting window for most hedges is
  **September to February**; a light summer trim is only acceptable if the
  hedge is checked and demonstrably empty first. Every article touching
  cutting/trimming timing MUST reference this, matching the framing already
  used in `when-to-trim-hedges.html`'s `.article-callout--warn` box.
- **Neighbour hedge-height law, where relevant** - the High Hedges legislation
  (Anti-social Behaviour Act 2003, Part 8) lets a council intervene on
  evergreen/semi-evergreen hedges over 2m blocking light/access if informal
  resolution with a neighbour fails. Reference `hedge-heights-neighbour-law.html`
  for the existing detailed treatment rather than duplicating the full legal
  detail inline - link to it.

### 7. Footer / hub link discipline
This site's footer does **not** carry a growing per-article how-to list (only
a single "How-to guides" link to the hub in the Company column) - unlike
sandwichelectrical's footer firehose, so there is nothing to cap there today.

Instead, the growth surface is:
- `how-to/index.html` - add the new card with the correct `data-howto-cat`
  value(s) so it appears under the right filter tab(s). Existing categories:
  `timing`, `species`, `conifers`, `restoration`, `wildlife`, `law`,
  `planting`, `diy`. Reuse an existing category before inventing a new one;
  if a genuinely new category is needed, add a matching `.howto-filter`
  button in the hub and note it here.
- The `<!-- BEGIN JET-RELATED-GUIDES -->` / `<!-- END JET-RELATED-GUIDES -->`
  block inside every *other* how-to article -4 curated related-article links,
  hand-picked for topical relevance. New articles should update the
  related-guides block of 2-4 existing articles they're genuinely relevant to.
- If the hub grid ever grows past ~40 cards, apply the same cap-and-prepend
  discipline SE uses (mark with `<!-- howto-hub-cap: 40 -->`). Not needed yet
  at 9 articles.

## Strong recommendations (P2 - should be in most articles)

### 8. Structural variation
Do not let every article follow the same skeleton (hero → intro → calendar/
steps → callout → related). Rotate:
- **Procedural (default, ~60%):** hero → intro → safety/nesting-law box →
  numbered steps or month-by-month sections → further-help callout → related
- **Comparison (~15%):** hero → intro → comparison table (e.g. hand shears vs
  petrol trimmer, DIY vs professional, hedge species X vs Y) → when to choose
  each → CTA
- **Decision tree (~10%):** hero → intro → flowchart-of-questions ("Is it
  March-August? → check for nests first. Empty? → light trim OK.") → outcome
  branches → CTA
- **Checklist-first (~15%):** hero → checklist summary box → intro → detail
  per checklist item → CTA

Never publish three articles in a row with the same macro-structure.

### 9. Video credit (if a video is embedded)
If the article embeds or references a YouTube video, credit the creator by
name/channel in a short paragraph and link to the original. Video should be
UK-relevant and show techniques appropriate to Kent hedge species and climate.

### 10. Kent specificity
Every article should reference Kent's actual conditions somewhere - mild
coastal winters extending the safe cutting window, common local hedge species
(privet, beech, leylandii, laurel, yew are already covered), named towns
(Sandwich, Deal, Worth, Ash, Woodnesborough, Eastry, Sandwich Bay) - this is
what makes the content genuinely local rather than generic hedge-care copy.

## Nice-to-haves (P3)

- Per-step `image` in schema where a `HowTo` type is used for a specific
  procedural article, or a top-level `ImageObject` on the hero otherwise.
- Reuse Zyrosite CDN assets where a matching image already exists.

## Non-goals

- No cookie banners.
- No `<script>` tags beyond `../assets/js/main.js` and the NordAnalytics script line (/assets/js/analytics.js).
- No third-party embeds beyond a single YouTube iframe.
- No author bylines beyond "By Richard & the Sandwich Hedges & Tree Services
  team" - no individually-named authorship, no fake real-person schema.
- Do not silently switch existing articles' `Article` schema to `HowTo` as
  part of an unrelated edit - that's a deliberate, separate decision if ever
  made fleet-wide.

## Adopting this contract

The routine should read this file at the start of every run. New articles
must satisfy every P1 rule from first ship. The 9 existing hand-authored
articles are the reference implementation for exact markup shape - when in
doubt, copy `how-to/when-to-trim-hedges.html`'s structure rather than
inventing a new layout.

## YouTube videos: click-to-play only (do not undo)

Wherever this document mentions a YouTube `<iframe>` or embed, use the click-to-play button instead. An iframe loads YouTube (Google) before the visitor clicks, which sets cookies and shares their IP address. Put this exact markup inside the existing video wrapper element (keep the wrapper class unchanged):

```html
<button type="button" class="yt-play" data-yt-id="VIDEO_ID" data-yt-title="VIDEO TITLE"><span class="yt-play-icon" aria-hidden="true"></span><span class="yt-play-text">Play video<small>Playing this video loads it from YouTube (Google), which may store cookies on your device and receive your IP address.</small></span></button>
```

Use the real 11-character video id and the video title (HTML-escaped). The click handler is already in the site's `analytics.js`, which is on every page. Never write `<iframe ... youtube ...>` into a page. Any audit or check that finds a YouTube iframe in a page must convert it to this button. The video credit paragraph stays as it is.

## Source lines: no process wording (do not undo)

Published source credits must read like an honest reference list, never like a description of how the page was produced. Never write any of these on a public page: "egress", "proxy", "blocked", "generation environment", "INGESTION.md", "AGENTS.md", "web search", "cross-referenced via", "confirmed to exist via". If a source could not be opened, simply leave it out of the list or cite a source you did read. The only acceptable wording is plain, e.g. "checked against current sources". Audits must flag and rewrite any page that contains these phrases.

## Nest law wording (use exactly, checked 29 Dec 2026)

This replaces anything above that disagrees.

- The offence (Wildlife and Countryside Act 1981, section 1, England): to **intentionally** take, damage or destroy a wild bird's nest while it is in use or being built. An unlimited fine, up to six months in prison, or both.
- Do not write that *disturbing* a nest is an offence, or "per nest disturbed". Disturbance is an offence only for Schedule 1 birds. Bats and dormice have their own rules.
- The Act sets no dates. 1 March to 31 August is guidance for the main nesting season. Never write "the season under the Act", "legal season" or "legal window". A nest in use is protected at any time of year.
- Never write "£5,000", "aggravated", "not checking is not a defence" or "even if accidental". "Reckless" applies to Schedule 1 birds, bats and dormice, never to ordinary nests.
- Never say a nest check isn't needed. Outside the main season, say a nest is less likely and to look first.
