# Vila Boska SEO Roadmap — Post-Launch Revision

**Revised:** 19 November 2026  
**Purpose:** Prioritize SEO, visibility, authority, and direct inquiries for the live Vila Boska website. This is a documentation-only roadmap; it does not authorize or implement application, metadata, routing, translation, styling, hosting, or domain changes.

## Evidence, scope, and limitations

This revision rechecks the historical [PROJECT_AUDIT.md](./PROJECT_AUDIT.md) and repository files against the deployed public site. The audit and earlier roadmap were written before launch; their DNS failure, unavailability, and launch-gate assumptions are historical, not current findings. The repository and owner-provided deployment status are the primary sources. Public URL checks were also made on 19 November 2026.

Evidence labels:

- **Verified in repository:** directly visible in checked-in source/configuration.
- **Verified on public site:** directly observed through the production website or its public crawler files.
- **Owner-reported:** supplied project status not independently confirmed here.
- **Not verified:** needs account access, owner confirmation, live provider/admin access, or measurement not available in this review.

The public pages at `https://www.vilaboska.com/sr`, `/en`, `/hu`, and `/ru` were reachable over HTTPS and returned localized page content. The `www` homepage redirected to `/sr`. The production host serves a crawlable `/robots.txt` and `/sitemap.xml`. The public robots and sitemap content, however, still references `www.vilaboskapalic.rs`; repository `metadataBase`, robots, and sitemap configuration also use that old origin. The old `.rs` destination's current DNS/redirect status was not tested. This host mismatch is verified and is the immediate technical priority.

The owner reports Vercel deployment, public domain connection, active SSL, valid Vercel configuration for `vilaboska.com`, `www.vilaboska.com`, and `vila-boska.vercel.app`, root-domain redirection, working localized routes, and deployed Resend contact infrastructure. Live browsing confirms the public site and the `www` route behavior described above, but does not confirm Vercel control-panel settings, root/apex redirect behavior, or delivery of an actual inquiry. **`https://www.vilaboska.com` is the preferred public/canonical host for this roadmap.** `vila-boska.rs` is not acquired or connected and is not an active project dependency.

No access or evidence was available for Google Search Console, Google Analytics, Google Business Profile ownership/administration, Booking.com management, or Instagram/Facebook administration. No search positions, query volumes, traffic, listing ownership, or inquiry outcomes are asserted. The November 2026 third-party search/listing snapshots in the historical audit are leads to recheck, not current facts.

## A. Executive summary

### Current project status

- **Launched:** production website is publicly accessible on `www.vilaboska.com` over HTTPS; the public home page routes to Serbian. Other current locale pages `/sr`, `/en`, `/hu`, and `/ru` were reachable and showed localized content.
- **Functionally complete for this phase:** the owner accepts the current design and functionality. This roadmap does not propose a redesign, hosting/domain change, architecture rebuild, or immediate language expansion.
- **First-party foundation:** localized home, accommodation, and gallery pages; contact form/API integration with Resend in source; phone/email contacts; map links; and Booking.com outbound links are present. Actual email delivery and qualified inquiry outcomes were not tested.
- **Critical SEO defect:** live `robots.txt` and `sitemap.xml` advertise `www.vilaboskapalic.rs`, while the public website is `www.vilaboska.com`. Repository `src/app/layout.tsx`, `src/app/robots.ts`, and `src/app/sitemap.ts` also configure the old `.rs` host. Search engines may be directed to the wrong host and sitemap URLs.
- **Other technical risks in current source:** no canonical or `hreflang` metadata found; aliases exist for translated accommodation/gallery slugs; shared locale-level metadata rather than page-specific metadata; the root HTML language is set to Serbian and then changed client-side; analytics/conversion implementation was not found in inspected application source.

### Main opportunities

1. Make every crawl signal and absolute metadata URL consistently use the preferred `.com` host and the intended canonical URL set.
2. Establish the official site as the definitive Vila Boska identity page through consistent first-party details and authorized citations/profiles.
3. Measure branded and non-branded discovery, especially Palić intent and relevant Subotica-area queries, before selecting content investments.
4. Preserve and correctly connect the four existing locales; improve their technical signals without removing Russian.
5. Attribute successful direct inquiries separately from form interactions and outbound booking clicks.

### Remaining risks

- Wrong-host references in robots/sitemap and `metadataBase` may impede coherent crawling/canonical signals.
- Canonicals, reciprocal language alternates, preferred alias handling, and server-rendered locale language are not implemented in the inspected source.
- The live site shows 250 m from Lake Palić. Older audit sources recorded a conflicting 100 m claim. The current distance and other business facts still need owner confirmation before being copied to new content or external listings.
- No account-level evidence of indexing, performance, profile ownership, direct inquiry attribution, or delivery status is available.
- The source currently shows contact form success after the API reports success; this is not proof of inbox delivery, a qualified lead, or a booking.

### Recommended strategy

Fix the live crawl-host mismatch first, then establish an evidence baseline and validate business facts. Next implement coherent technical international SEO and page-specific metadata, followed by authorized brand/local citation work. Build content only for verified guest questions and measurable demand. Add privacy-appropriate measurement that distinguishes delivery and business outcomes. Treat the prioritization below as proposed work awaiting approval; **no SEO implementation is authorized by this document.**

## B. Completed and verified work

| Item | Status and evidence |
|---|---|
| Vercel production deployment | **Owner-reported.** Public production pages were independently reachable, but Vercel project settings were not inspected. |
| Preferred public domain is `https://www.vilaboska.com` | **Owner-reported and publicly observed.** The `www` site loaded successfully over HTTPS. |
| SSL / HTTPS | **Publicly verified for fetched `www.vilaboska.com` pages** by successful HTTPS retrieval. Vercel certificate/settings for each configured host remain owner-reported. |
| Root entry directs visitors to Serbian | **Partially verified.** Fetching `https://www.vilaboska.com` resolved to `/sr`. Root/apex-domain (`vilaboska.com`) redirect behavior was owner-reported, not separately checked. |
| Serbian, English, Hungarian, Russian pages | **Publicly verified** at `/sr`, `/en`, `/hu`, `/ru`, with localized content. Repository `src/i18n/routing.ts` and `messages/*.json` also confirm these four locales. |
| Accommodation and gallery pages | **Verified in repository route inventory and visible home-page links.** Every localized deep URL and its final HTTP status still needs a dedicated crawl. |
| Contact form infrastructure | **Verified in repository:** contact UI and `/api/contact` use Resend integration. **Owner-reported:** production deployment is connected. A production test inquiry, Resend acceptance/delivery, and inbox receipt were not tested. |
| Telephone, email, map and Booking.com paths | **Verified in source and/or rendered public contact/home content.** Click actions and the external booking destination were not tested as account-managed outcomes. |
| Public crawler endpoints | **Verified:** `www.vilaboska.com/robots.txt` and `/sitemap.xml` return content. **Not correct yet:** both reference the legacy `.rs` host (see technical audit). |
| Domain configuration for `vilaboska.com`, `www.vilaboska.com`, and `vila-boska.vercel.app` | **Owner-reported Vercel status.** No Vercel control-panel access was available. |
| Search Console / Analytics / Google Business Profile / social / Booking.com administrative setup | **Not verified.** No account access or repository evidence proving setup or ownership was available. |

## C. Remaining technical SEO audit

| Finding / current status | Why it matters | Recommended action (future implementation) | Priority | Verification method |
|---|---|---|---|---|
| **Verified defect:** live robots sitemap directive and all 12 live sitemap `<loc>` URLs use `https://www.vilaboskapalic.rs`; repository `metadataBase`, `robots.ts`, and sitemap base use the same old host. | Crawlers may be asked to fetch or index URLs on a different property from the functioning public site. | With the approved host fixed as `https://www.vilaboska.com`, align metadata base, robots sitemap reference, and every sitemap URL; confirm no old-host canonical/sitemap references remain. | **P0** | Fetch public robots/sitemap after deployment; ensure all sitemap URLs are on the preferred host and resolve to final pages; inspect source/head references and redirects. |
| **Verified in source and sampled live HTML:** no canonical or `hreflang` implementation found. | Leaves duplicate/alternate URLs and language-equivalent page relationships ambiguous. | Add a self-referencing canonical for each preferred localized URL and reciprocal `hreflang` for equivalent pages only. Keep canonical host/path consistent with redirects and sitemap. | **P1** | Crawl server HTML for every locale/page; check canonical URL, reciprocal alternates, equivalence, and final HTTP status. |
| **Verified in source:** multiple locale slugs exist for accommodation and gallery while sitemap lists one preferred set. Historical route inventory documents aliases. Deployed alias redirects/canonicals were not checked. | Duplicate accessible pages can split signals or create uncertain indexed URLs. | Choose current preferred paths (existing sitemap paths are a starting point); redirect aliases to corresponding preferred paths where safe, otherwise canonicalize consistently. | **P1** | Test all locale/slug combinations; confirm final status/destination, canonical and sitemap coverage; inspect Search Console indexing after access is available. |
| **Verified in source:** locale metadata is generated in the locale layout, but title/description are shared across page types; the four locale titles are the same brand title. Production `/sr` HTML shows a generic localized home description. | Accommodation and gallery pages do not get page-specific search/snippet intent. | Create accurate, localized metadata for home, accommodation, and gallery pages; confirm business facts and preferred host before publishing. | **P1** | Inspect server-rendered `<title>`, description, social tags per page/locale; compare translated text and preview on public URLs. |
| **Verified in source:** root `<html>` has `lang="sr"`; `DocumentLanguage` changes it from a client effect. | Initial HTML can signal the wrong language for EN/HU/RU to crawlers and assistive technology before hydration. | Render the actual route locale in server HTML using appropriate language tags (including script where applicable). | **P1** | Fetch raw HTML for `/sr`, `/en`, `/hu`, `/ru` and check `<html lang>` without relying on client rendering. |
| **Verified in source and live crawler response:** robots allows `/`, but its host and sitemap directives reference legacy `.rs`; live sitemap has 12 `.rs` entries. Sitemap source uses `new Date()` for `lastModified`. | Wrong-host sitemap is the immediate issue; generated timestamps can imply changes that did not occur. | Correct the origin and ensure only canonical, public, final URLs are included. Use truthful content modification dates or omit `lastmod` if reliable dates are not maintained. | **P0** for origin; **P1** for sitemap accuracy | Fetch deployed XML/robots; crawl every URL; verify canonical host, response, indexability, and last-modified accuracy. |
| **Verified in source:** no JSON-LD or analytics identifiers/tags were found in inspected app source. External injection/provider configuration cannot be ruled out. | Structured identity signals and performance/conversion measurement are unavailable from source alone. | Check deployed page source and provider settings. Add truthful, page-supported lodging/local business structured data only after facts are approved; configure consent-compliant measurement only after privacy review. | **P1** for measurement setup; **P2** for optional structured data | Inspect rendered source and account configuration; validate structured data against visible facts; test analytics events only after consent setup. |
| **Verified in source:** location, distance, contact and amenities are rendered; the site states 250 m from Lake Palić. Historical audit recorded an older 100 m claim elsewhere. | Conflicting claims across site/listings can mislead guests and weaken local consistency. | Obtain owner-approved source of truth for exact business name, full postal address, location relationship, distance/method, phone/email, inventory, amenities, and active booking destination before syndication. | **P0** before external profile/content edits | Signed-off fact sheet; compare live pages and authorized public listings. |
| **Not verified:** deployed behavior and indexing of every deep route/alias, every sitemap entry, robots handling, redirects, old host, and search index. | A generated route or XML entry alone does not establish a successful, indexable production URL. | Run a production URL crawl after the host correction and inspect indexed status through Search Console when an authorized owner supplies access. | **P1** | HTTP crawler and Google Search Console URL inspection / sitemap report. |
| **Not verified:** field performance/Core Web Vitals, production image delivery, Search Console image visibility. | Repository source and image components cannot establish user-experienced performance or image indexing. | Establish production field/lab baseline after launch traffic; optimize only issues measured to affect users or search. | **P2** | PageSpeed/Lighthouse plus field CWV when available; Search Console image report. |

## D. Brand SEO — Vila Boska as the official destination

**Objective:** Help people searching for Vila Boska identify `https://www.vilaboska.com` as the official first-party source, while retaining useful booking platforms and independent citations.

1. Use the exact business spelling **Vila Boska** consistently; pair with Palić where useful. Keep Palić as the property location and accurately describe its relationship to the City of Subotica, Serbia. Do not imply a Subotica city-centre location.
2. Make `.com` the single first-party URL in approved website metadata, sitemap/robots, and any owner-controlled profile/citation. Use `www.vilaboska.com` as preferred host unless the owner explicitly changes that decision.
3. Verify current business facts before updating content or third-party listings. The site currently states 250 m from Lake Palić; the historical audit found an older 100 m statement. Confirm which is accurate and how measured.
4. Verify Search Console property ownership, submit the corrected sitemap, inspect the home and primary localized pages, and monitor branded queries. This is not confirmed done.
5. Only if the owner has access: add the official website link to Instagram/Facebook and check Booking.com profile links/settings. Prior audit observed a Booking.com link on Instagram, but that is a historical observation, not verified current account configuration.
6. Request accurate `.com` URL and fact corrections from relevant tourism/citation publishers if authorized. The November 15 audit reported a Vojvodina tourism listing pointing to an older Google Sites page; recheck it before any request.
7. Retain legitimate Booking.com, review, tourism, and directory references. Do not pursue removal simply because these appear for branded searches, and do not create duplicate profiles.
8. Track branded query visibility and result composition by market/language over time. Do not promise or report a universal number-one position from personalized manual searches.

**Historical research to revalidate:** The earlier audit observed legacy Wix/Google Sites, tourism directory, booking/aggregator, Instagram and Facebook results in limited public search samples. Those observations were not Google ranking data and do not establish current availability, freshness, or owner control. Search Console and authorized account checks are required to know current visibility and profile status.

## E. Local SEO — Palić and Subotica

- **Palić is the primary location intent.** The public page identifies the property as Vila Boska Palić and lists Vikend Naselje 280, Palić. Repository contact content gives postal code 24413; owner confirmation of the correct complete address and formatting is still needed before citations are edited.
- **Subotica relationship:** describe the property as being in Palić, within/associated with the City of Subotica, Serbia, when fact-checked. Target Subotica-area discovery only where guest intent is genuinely relevant; do not suggest the property is physically in central Subotica or create a duplicate “Subotica accommodation” page.
- **Google Business Profile:** existence, eligibility, ownership, access, category, pin, and current details are **not verified**. The account holder should first locate and verify any existing profile, then correct it if appropriate. Do not create another listing on assumption.
- **Citation consistency:** compare approved name, address, phone, website, category, booking URL, and factual descriptions across owner-controlled site/profiles and third-party citations. Ask external publishers for corrections only when authorized; never imply control of Booking.com, tourism portals, or social profiles.
- **Local authority:** prioritize genuine tourism/local partnerships and useful citations over bulk directories or paid link schemes. Request authentic reviews under each platform’s rules; do not incentivize undisclosed reviews or fabricate testimonials.
- **Local content:** useful candidates include practical Palić visitor information, nearby lake access, verified transport between Palić and Subotica, local attractions, and current seasonal events. Publish only original, fact-checked content with a maintenance owner; avoid thin near-duplicate location pages.
- **Measurement:** if available, monitor Palić and Subotica-area queries in Search Console and relevant interactions in verified Business Profile reporting. Neither account nor data has been inspected.

## F. Keyword and content strategy

### Evidence distinction

**Verified opportunities (on-site relevance, not search demand):** the site has a Vila Boska/Palić home page, accommodation inventory page, gallery, address and map links, contact options, and four localized versions. These are natural destinations for relevant brand, accommodation, and trip-planning intent. This does **not** prove search volume, a ranking gap, or conversion potential.

**Research candidates:** all terms below preserve useful research from the pre-launch roadmap. They have not been validated with Search Console, Keyword Planner, an approved research tool, or customer interview. Spelling/transliteration and search behavior require native-market review where applicable.

| Market/language | Candidate queries/topics | Existing page fit / next research |
|---|---|---|
| Serbian | `Vila Boska`, `Vila Boska Palić`, `Vila Boska Subotica`, `apartmani Vila Boska`; `smeštaj Palić`, `smeštaj na Paliću`, `privatni smeštaj Palić`, `apartmani na Paliću`, `apartmani blizu Palićkog jezera`; `smeštaj Subotica`, `apartmani Subotica` | Brand → `/sr`; Palić accommodation → `/sr/smestaj`; Subotica queries → existing location/contact context only unless original useful guide is justified. Confirm Serbian Latin/Cyrillic demand and distinguish accommodation mix accurately. |
| English | `Vila Boska Palic`, `accommodation in Palić`, `apartments in Palić`, `where to stay in Palić`, `accommodation near Lake Palić`, `accommodation in Subotica`, `holiday accommodation in northern Serbia` | Brand → `/en`; offer → `/en/accommodation`; destination planning → existing home or future substantive guide. Use the Subotica relationship accurately. |
| Hungarian | `Palić szállás`, `szállás Palicson`, `apartman Palics`, `Palicsi-tó szállás`, `szállás Szabadkán`, `apartman Szabadka` | Brand/local → `/hu`; offer → `/hu/szallas`. Candidate wording and local place-name forms require native Hungarian review. |
| Russian | Candidate research around `отдых в Паличе`, `жилье в Паличе`, `апартаменты в Паличе`, accommodation near Lake Palić and Subotica | Brand/local → `/ru`; offer → `/ru/accommodation`. Russian is implemented and publicly reachable; do not remove or de-prioritize it absent performance/business evidence and an explicit decision. |
| German (not implemented) | Research candidates: `Unterkunft in Palić`, `Ferienwohnung Palić`, `Unterkunft am Palić-See`, `Unterkunft bei Subotica` | Research only. No German route, demand evidence, or business case verified. No immediate implementation recommendation. |
| Turkish (not implemented) | Research candidates: `Palić konaklama`, `Palić daire`, `Palić Gölü yakınında konaklama`, `Subotica konaklama` | Research only. Validate spelling/transliteration and business demand before any future language decision. No immediate implementation recommendation. |

### Intent-to-page mapping

| Search intent | Best current destination | Content direction |
|---|---|---|
| Vila Boska brand / official contact | `/sr`, `/en`, `/hu`, `/ru` | Make official identity, verified Palić location, accommodation overview, and contact path clear. Avoid keyword repetition. |
| Local accommodation discovery | Localized accommodation route (`/sr/smestaj`, `/en/accommodation`, `/hu/szallas`, `/ru/accommodation`) | Explain the actual mix of rooms, studios, apartments, and duplexes with owner-verified capacities, beds, photos, and facilities. |
| Property/gallery evaluation | Localized gallery route | Use current, correctly assigned images and meaningful context; image quality/accuracy needs owner review. |
| Palić trip planning | Existing localized home/location content; a future guide only if useful | Answer specific guest questions with original, current local information and cited facts. |
| Subotica-area planning | Existing location/contact context; potentially a genuine Palić–Subotica guide | Clarify geography; no thin or misleading “located in Subotica” landing page. |
| Unit-specific planning | Current accommodation grid/cards | Consider separate unit URLs only if they provide materially distinct, useful, indexable information, not a thin page per room. |

Avoid publishing thin SEO pages, repeated Palić/Subotica variants, unsupported proximity/amenity claims, or machine-translated pages without native review. Select content topics only after query data, guest questions, and maintenance capacity support them.

## G. International SEO

| Area | Current evidence and remaining work |
|---|---|
| Locale implementation | Four locale prefixes are configured (`sr`, `en`, `hu`, `ru`); all four public home routes and localized content were reachable. Maintain all four unless an evidence-based owner decision changes support. |
| Server-rendered language | Repository root layout sets `lang="sr"` and a client effect changes it for a locale. Correct initial HTML is a remaining task; verify raw production HTML for every locale. |
| Localized metadata | Locale-level title/description are present, but page-specific metadata was not found in source. Give home, accommodation, and gallery their own accurate localized metadata. |
| Canonical URLs | No canonical implementation found in source or sampled live HTML. Add self-canonicals on preferred `.com` URLs; do not canonicalize all translations to Serbian. |
| `hreflang` | No implementation found in source or sampled live HTML. Add reciprocal tags only for actual equivalent localized pages, consistent with canonical and final routes. |
| Route mapping | Preferred localized slugs are linked in each locale; historical audit/source inventory identifies alternate slug paths. Audit deployed aliases and consolidate to one preferred URL per page/locale. |
| Sitemap consistency | Public sitemap currently contains 12 routes, all on the old `.rs` origin. Update to the preferred `.com` host and only final, canonical, indexable routes. |
| Other locales | Turkish and German are not implemented. Do not add them immediately without demonstrated business impact, search demand, native localization resources, and maintenance capacity. Do not treat `.rs` acquisition as a task. |

## H. Direct inquiry and conversion measurement

### Current functionality

- Repository has a contact form posting to `/api/contact`; server code validates fields and calls Resend. Production deployment/connection is owner-reported, not proven delivery.
- Public content includes two telephone links, an email link, map/directions links, and accommodation-card Booking.com links.
- Form UI displays success when its API request returns success. The endpoint’s successful response indicates Resend did not return an immediate API error; it does **not** prove delivery to the intended inbox, a qualified inquiry, a response, or a confirmed booking.
- No analytics conversion events were found in inspected application source. Provider-side measurement cannot be ruled out.

### Measurement design to approve for a future implementation

| Event/outcome | What it means | What it does not mean |
|---|---|---|
| Form view / start | Visitor viewed or began the inquiry form | Not a submitted inquiry |
| Submit attempt | Visitor pressed submit | Not a valid or accepted inquiry |
| Valid API success / Resend accepted | Server validation passed and provider accepted the send request | Not proof of inbox delivery or lead quality |
| Delivery outcome | Provider delivery/bounce status if available and configured | Not proof a human replied or booked |
| Qualified direct inquiry | Business confirms a relevant, contactable request using an approved CRM/log | Not a booking |
| Confirmed direct booking | Business records booking confirmation and, where possible, source | Distinct business outcome; don't infer from form success |
| `tel:` / `mailto:` click | Click intent, optionally measured where consent permits | Not proof that a call/email was completed |
| Booking.com outbound click | Outbound click to third-party booking path | Not a completed booking; verify external attribution availability before claiming one |

Before deploying analytics or email tracking: agree on privacy/consent, retention, access, and source attribution. Do not place email contents or personal data in analytics. Consider provider delivery status/alerts rather than tracking email opens as a proxy for lead success. Use a simple owner-approved lead record if attribution to a qualified inquiry or booking is important.

## I. Prioritized implementation plan

Ranks are by business impact within priority. All work below is **proposed, not implemented**.

| Priority / rank | Task | Expected business impact | Dependencies | Complexity | Verification |
|---|---|---|---|---|---|
| **P0.1** | Replace the legacy `.rs` public origin in metadata base, robots sitemap reference, and sitemap URLs with `https://www.vilaboska.com`; ensure generated URLs stay on that host. | **Very high:** corrects a live crawl/discovery mismatch affecting all sitemap URLs. | Approval to use `.com` as preferred host (already owner-reported); implementation approval. | Low | Fetch live robots/sitemap; all sitemap `<loc>` URLs on preferred host, final status, no unintended `.rs` references in rendered metadata. |
| **P0.2** | Approve a current business-facts source of truth before publishing new content or editing external citations. | **High:** prevents contradictory location, contact, distance, inventory, or amenity claims. | Owner confirmation. | Low | Compare an approved fact sheet with public localized pages and authorized listings. |
| **P1.1** | Confirm Search Console access/property, add/submit corrected sitemap, inspect home and key localized routes, and record a baseline. | **Very high:** enables indexing diagnosis and evidence-led SEO decisions. | Authorized account access; P0 sitemap correction. | Low | Property ownership, sitemap processing, URL Inspection and baseline report saved by owner. |
| **P1.2** | Implement canonical host/path signals, reciprocal `hreflang`, correct server-rendered language, and page-specific localized metadata for existing pages. | **High:** clarifies preferred URLs and language/page relevance for discovery. | P0 host correction; locale/page URL decisions; approved facts/copy. | Medium | Raw HTML crawler audit across all locales and page types; reciprocal alternates and canonical consistency. |
| **P1.3** | Consolidate alternate localized slugs to preferred paths and align internal links/sitemap. | **High:** reduces duplicate route ambiguity and concentrates discovery signals. | Confirm preferred URLs and inspect deployed aliases. | Medium | Test all aliases, redirects/canonicals, internal links, and sitemap membership. |
| **P1.4** | Verify existing Google Business Profile and other controlled brand profiles; update official URL/facts only where access is authorized. | **High local/brand impact:** strengthens first-party identity and local discovery. | Account-holder access; approved fact sheet; verify existing listing first. | Low–Medium | Public listing review against approved NAP/website/pin; no duplicate; confirm profile access with owner. |
| **P1.5** | Establish privacy-approved measurement separating valid form submission, provider delivery, qualified inquiry, bookings, calls/email clicks, and Booking.com outbound clicks. | **High business impact:** identifies which search/landing paths generate real inquiries. | Analytics/account access, consent/privacy approval, owner lead recording process, event implementation approval. | Medium | Consent-aware event tests; compare valid API sends, delivery outcomes, qualified leads, and booking records without personal data in analytics. |
| **P2.1** | Improve existing accommodation content with approved unit descriptions, capacities, facilities, current photos, and clear contact/booking choices. | **Medium–High:** helps qualified Palić visitors decide and inquire. | Owner-verified inventory and image/unit mapping. | Medium | Factual/editorial review and observed organic landing/inquiry performance by accommodation route. |
| **P2.2** | Standardize authorized citations and request correction of stale URLs/details on relevant local/tourism sources. | **Medium–High:** reinforces brand identity and local authority. | Fact sheet, publisher/account authorization; current status recheck. | Medium | Public recheck each corrected citation and destination; record owner/publisher response. |
| **P2.3** | Publish a Palić or Palić–Subotica guide only for validated guest questions that merit original, maintained content. | **Medium:** potential qualified non-brand discovery and trip-planning assistance. | Query/guest research, native-language editing, authoritative local facts, update owner. | Medium | Indexing, relevant queries/landing pages, engagement, inquiry quality; no page-count target. |
| **P2.4** | Review image assignments, descriptive alt/captions, sharing image, and actual production image-search/performance data. | **Medium:** accessibility, sharing, and possible image discovery gains. | Owner media review; Search Console access for measurement. | Low–Medium | Human accuracy review, source/share preview, image report and field performance where available. |
| **P3.1** | Evaluate ongoing Russian content maintenance using language query and inquiry evidence; retain while no evidence justifies a change. | **Potential future impact; uncertain.** | Locale-specific data, owner and native reviewer decision. | Low | Compare quality, query, and qualified inquiry data by locale. |
| **P3.2** | Evaluate German or Turkish opportunity, then decide whether full localization is justified. | **Uncertain; no demand evidence currently.** | Search/audience research, business case, translators/reviewers, ongoing maintenance capacity. | High | Documented decision based on audience/query data and cost/capacity; no launch absent approval. |
| **P3.3** | Consider individual unit pages, advanced structured data/image sitemap, or other expansion only if evidence shows need. | **Uncertain/longer-term.** | Query/indexing data, unique content, factual accuracy, maintenance plan. | Medium–High | Test a specific discovery or usability hypothesis; validate indexability and qualified outcomes. |

## J. Recommended SEO implementation order after domain launch

The domain is now reported launched. This sequence ranks remaining SEO work by **business impact, dependency order, effort, and ease of validation**; it is a proposal, not permission to implement.

### Do immediately

1. **Correct `.rs` host references to the preferred `.com` origin** in robots, sitemap, and metadata base. Impact very high; prerequisite for dependable crawl diagnostics; low effort; easy to validate from public endpoints.
2. **Confirm the owner-approved business fact sheet**, especially complete Palić address, 250 m vs historical 100 m distance, contact details, unit/facility claims, and primary booking link. High trust/local impact; prerequisite for metadata/profile/content work; low effort; straightforward owner review.
3. **Obtain Search Console access and submit the corrected sitemap.** High diagnostic impact; depends on P0 fix and property access; low effort; validation is directly available in the account.

### First week

4. **Audit all production page/locale URLs and aliases.** High technical impact; depends on preferred URL decision; medium effort; easy to check by crawler and raw HTML.
5. **Implement canonical URLs, reciprocal `hreflang`, server-rendered locale language, and localized page-level metadata.** High impact; depends on host, URL map, and approved copy; medium effort; measurable from raw HTML.
6. **Verify existing Google Business Profile and authorized profile/citation access; correct official `.com` link and facts where authorized.** High local/brand impact; depends on owner access and fact sheet; low–medium effort; public listing recheck.

### First month

7. **Establish conversion and inquiry measurement with privacy approval**, distinguishing attempted submission, valid/API acceptance, actual delivery, qualified inquiries, phone/email clicks, Booking outbound clicks, and bookings. High business impact; depends on account/privacy/lead process; medium effort; test event and record reconciliation.
8. **Improve the current accommodation page and image context using verified information.** Medium–high impact; depends on owner inventory/media review; medium effort; validate content, accessibility, and organic landing/inquiry performance.
9. **Update eligible local citations and measure query/page baselines for brand, Palić, Subotica-related searches, locale, and image discovery.** Medium–high impact; depends on authority/access and Search Console; medium effort; verify each public update and report observed data without targets.

### Later

10. **Develop original Palić or Palić–Subotica visitor guides** only if query/guest evidence identifies useful unmet questions and a maintenance owner exists.
11. **Evaluate Russian maintenance and any German/Turkish business case** with observed audience/inquiry data and translation capacity. Do not remove Russian or add Turkish/German by default.
12. **Evaluate advanced work** (unit URLs, structured data beyond basic verified identity, image sitemap, experiments) only against a defined problem and measurable evidence.

## K. Measurement and reporting

First obtain access and a baseline; **do not invent traffic, ranking, conversion, or growth targets.** Use comparable periods and record market, language, device, and season. Search Console and external account access remain unverified.

| Area | Future monitoring |
|---|---|
| Branded searches | Search Console queries containing `Vila Boska`, `Vila Boska Palić/Palic`, brand + accommodation, and relevant Subotica variants; impressions, clicks, CTR, landing URL, country/device. Record whether the preferred `.com` URL is indexed. |
| Non-branded Palić searches | Query groups for accommodation/stay/apartment and Lake Palić intent in Serbian, English, and Hungarian; impressions/clicks and landing page. Russian performance separately if available. |
| Subotica-related searches | Track queries indicating nearby/area intent separately from searches for lodging in Subotica city. Check landing-page wording and actual inquiry fit; avoid treating irrelevant city traffic as success. |
| Language performance | Compare queries, clicks, landing pages, engagement, and qualified direct inquiries by `/sr`, `/en`, `/hu`, `/ru`; include country and season where available. |
| Image visibility | Search Console image impressions/clicks and landing pages; review which images appear and whether traffic leads to useful property information. |
| Organic landing pages | Monitor localized home, accommodation, and gallery entries, index status, query fit, engagement, and path to inquiry/booking click. |
| Direct inquiries | Distinguish form view/start/attempt, valid API response, provider delivery/bounce if available, owner-confirmed qualified inquiry, response, and confirmed booking. Track phone/email clicks and Booking.com outbound clicks only as intent events. |
| Local presence | If the owner confirms a Google Business Profile, review profile visibility, calls/directions/website actions, data consistency, and incoming inquiry quality. Without access, mark unavailable, not zero. |
| Reporting cadence | Establish a baseline after Search Console/measurement are configured; review monthly initially and compare similar seasons. Document platform, date range, locale/market, data gaps, and actions. No fixed targets until baseline and business capacity are agreed. |

## L. Preserved historical research and cautions

- The original roadmap’s candidate terms, page-intent mapping, local visitor-guide ideas, and brand/citation approach are preserved above, with candidates clearly separated from validated opportunities.
- On 15 November 2026 the historical audit reported limited Yahoo/Brave and directory observations, including legacy Wix/Google Sites references, a Vojvodina tourism listing, Booking.com, and social profiles. These are **not current verified search results, not Google rank evidence, and not proof of ownership**. Recheck the page and access before outreach.
- The previous roadmap treated site resolution and launch as P0. Those statements are obsolete given the reported launch and successful public fetches. The new P0 is the old-origin references in current live crawler output.
- Older findings about inquiry HTML escaping, process-local rate limiting, or privacy-page availability are repository/application concerns rather than SEO-roadmap implementation tasks. They were not retested as security findings here and must not be used to expand this documentation-only SEO scope.
- No SEO work has been implemented by this revision. Wait for explicit approval before changing code, metadata, routes, translations, external listings, analytics configuration, or domain/deployment settings.
