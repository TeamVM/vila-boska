# Vila Boska Project, Technical and SEO Audit

**Audit snapshot:** 15 November 2026  
**Scope:** Read-only inspection of the repository and publicly accessible pages/search interfaces. This audit creates no application changes.

## Evidence and limitations

| Label | Meaning |
|---|---|
| **VERIFIED** | Directly confirmed in a repository file or by an actual check. |
| **PARTIALLY VERIFIED** | Some evidence was available, but it does not establish the whole fact. |
| **NOT FOUND** | Not found in the inspected repository. This does not rule out an external configuration. |
| **REQUIRES EXTERNAL VALIDATION** | Requires a production-site test, account access, owner confirmation, or a more reliable search/analytics source. |

Repository findings below are based on the checked-out files. Public search observations came from Yahoo and Brave result excerpts and direct page retrieval. Google Search served a JavaScript challenge; DuckDuckGo served a bot challenge; Bing RSS returned unrelated results for the branded query. Therefore, no Google positions, complete SERPs, search volumes, traffic, or ranking trends are asserted. A search result from one provider is not a universal or stable Google ranking.

The configured website origin is `https://www.vilaboskapalic.rs`. On the audit date, DNS lookups from this environment for both `www.vilaboskapalic.rs` and `vilaboskapalic.rs` returned “DNS name does not exist”; HTTP checks consequently could not connect. This is **VERIFIED for these checks**, not proof of domain ownership, registration status, or a permanent outage. Confirm the authoritative DNS, domain, and hosting status with the owner/provider before relying on any live-site conclusions. The live pages, robots file, sitemap, indexability, and real-user performance could not be fetched.

## Audit completion and handoff

The repository-level audit and documentation handoff are complete. This continuation made no application, deployment, or environment changes and did not run a build or submit a contact request. Findings are based on source inspection plus the external checks described above; open external/owner validations remain explicitly marked and should not be read as completed tests.

At the start of this continuation, both audit documents already existed as untracked files. `next-env.d.ts` and `src/data/image-manifest.ts` had pre-existing modifications, and `.vs/` was untracked. Those application/IDE changes were left untouched; this continuation updates only `PROJECT_AUDIT.md` and `SEO_IMPLEMENTATION_ROADMAP.md`.

The current image inventory check found 99 physical image files under `public/Slike`, 100 image-manifest references, and 99 unique referenced paths. All 99 physical files are referenced and no manifest path is missing; the extra reference is a reused image, not an additional file. The broader content/quality mapping of every photograph still requires owner review.

The audit is complete as documentation. The production domain/DNS, owner-confirmed business facts, profile/account access, Search Console, privacy notice, production email delivery, and field performance remain external or owner-dependent validation gates.

## A. Executive summary

### Overall condition

**VERIFIED:** This is a localized Next.js App Router application with server-rendered page templates, Serbian, English, Hungarian, and Russian message files, a contact API, a generated robots file and sitemap, accommodation data, and a substantial local photo library. The repository has usable foundations for search and direct inquiries.

**Main launch risk:** The origin configured throughout SEO metadata and crawler files did not resolve during this audit. If this is the intended public host, crawling and inquiry acquisition cannot be validated until it resolves and serves the production site.

### Strengths

- One canonical brand spelling, **Vila Boska**, is used in page content and navigation.
- The home page has a brand-and-location H1 in all four message files.
- The app has separate accommodation and gallery pages, direct phone/email links, a location/address section, a Google Maps embed/link, an inquiry form, and Booking.com links.
- The app uses `next/image` for the hero, accommodation cards, gallery, and previews; the hero is marked as a priority image.
- Robots and sitemap metadata routes exist, and the sitemap enumerates 12 intended locale/page URLs.
- Public older listings and social profiles provide possible identity/citation signals if their business details and ownership are confirmed.

### Main weaknesses and risks

- **P0, verify immediately:** configured production host does not resolve in the audit environment.
- Titles are generic/shared by page type, no page-specific canonical or `hreflang` tags were found, and Open Graph images/Twitter card metadata were not found.
- Locale document language is set to Serbian in the server layout and changed only by a client-side effect after hydration.
- Several alternate translated route paths serve the same page content; the sitemap lists only one preferred path per page/locale, but no canonical or redirects were found for the aliases.
- Accommodation details are mostly names, bed configurations, capacity, and photographs; individual units are not dedicated indexable pages and lack substantial distinguishing descriptions.
- Some content, distance, unit-count, and facility details differ between repository copy and older public listings and need owner confirmation.
- Gallery alt text repeats a generic description; many image filenames are camera codes or messaging-app timestamps.
- The contact endpoint has basic validation but process-local throttling; it interpolates visitor-provided fields into HTML email markup without visible HTML escaping.
- No analytics or conversion-tracking implementation was found in the inspected app files.

### Current SEO and brand visibility

**VERIFIED in source:** Metadata and crawler routes are present.  
**NOT FOUND in source:** canonical URLs, `hreflang`, structured data/JSON-LD, breadcrumbs, page-specific metadata for accommodation/gallery, or analytics tags.  
**PARTIALLY VERIFIED externally:** Yahoo/Brave snapshots show the old Wix site, Booking.com, the Vojvodina tourism listing, and other directories/platforms for branded searches; the official configured domain did not appear in the visible excerpts reviewed. This does not establish Google ranking or whether the official website is indexed.  
**REQUIRES EXTERNAL VALIDATION:** Google rankings, Google Business Profile identity/ownership, Search Console indexing, official-site availability after DNS changes, and actual visitor/conversion data.

### Business opportunity

The official site can become the clearest and most authoritative result for Vila Boska if it is reliably available, uses consistent current facts, links to and from verified profiles, and is submitted/monitored in Search Console. Outranking an established booking platform or legacy page is plausible but cannot be promised. Maintain useful third-party listings; make the official site the primary source rather than trying to eliminate legitimate references.

### Highest-value recommendations

1. Confirm domain/DNS/hosting and deploy a reachable production site with consistent HTTPS and one preferred host.
2. Verify accommodation inventory, business category, address, distance to the lake, facilities, phone numbers, and current booking destination against the owner’s authoritative records.
3. Give every indexable locale/page a unique localized title and description, a correct canonical URL, server-rendered language, and reciprocal `hreflang`.
4. Consolidate route aliases and ensure the sitemap contains only preferred, indexable, final-200 URLs.
5. Improve the accommodation page with accurate, useful unit details and strong routes from the home page.
6. Align old websites, the Vojvodina listing, Booking.com, social pages, and any verified business profile around the same current facts and official URL.
7. Measure organic queries and direct leads with Search Console and carefully configured analytics/conversion events.

## B. Technology stack

| Area | Finding | Evidence |
|---|---|---|
| Framework | Next.js declared as `^16.4.6` | `package.json` |
| UI | React and React DOM declared as `^19.3.1` | `package.json` |
| Language | TypeScript; strict mode enabled | `tsconfig.json` |
| Routing | Next.js App Router under `src/app`, with dynamic `[locale]` routes | `src/app/` |
| Internationalization | `next-intl` declared as `^4.15.0`; plugin configured in `next.config.ts` | `next.config.ts`, `src/i18n/` |
| Styling | Tailwind CSS 4 via `@tailwindcss/postcss`, plus global CSS | `postcss.config.mjs`, `src/app/globals.css` |
| Package manager | npm; `package-lock.json` is present | repository root |
| Main application dependencies | `next-intl`, `lucide-react`, `react-hook-form`, `zod`, `resend` | `package.json` |
| Image handling | Local files in `public/Slike`; components use `next/image`; no explicit output format configuration found | `src/data/image-manifest.ts`, image components, `next.config.ts` |
| Hosting/deployment | **NOT FOUND.** No deployment target can be identified from the inspected root configuration. | root files |
| Email | Contact API uses Resend and reads `RESEND_API_KEY` and `CONTACT_EMAIL`; values are intentionally not reproduced here | `src/app/api/contact/route.ts`, `.env.example` |
| Data storage | No database dependency or database integration found | `package.json`, `src/` |
| Scripts | `dev`, `build`, `start`, `lint`; the lint script calls `next lint` | `package.json` |
| Tests | No test/spec files found under `src/` | read-only file search |

The version numbers above are declared dependency ranges, not a claim about a production installation. `package-lock.json` is present. No dependency audit or production build was run as part of this documentation-only task.

## C. Project structure

| Path | Purpose |
|---|---|
| `src/app/` | App Router layouts, localized pages, API route, robots and sitemap metadata routes |
| `src/app/[locale]/` | Shared localized home, accommodation, and gallery pages |
| `src/app/api/contact/route.ts` | POST endpoint for validating and emailing inquiries |
| `src/components/` | Layout, accommodation, gallery, contact, and home-page section components |
| `src/data/accommodations.ts` | Unit names, types, bed configurations, capacities, booking URL, and featured-unit selection |
| `src/data/image-manifest.ts` | Paths to the hero, general gallery, and unit photographs |
| `src/i18n/` | `next-intl` locale configuration and request message loading |
| `messages/` | Serbian, English, Hungarian, and Russian translations |
| `public/Slike/` | Local gallery and accommodation photographs |
| `package.json`, `package-lock.json` | Scripts and dependency declarations/lock |
| `next.config.ts`, `postcss.config.mjs`, `tsconfig.json`, `.eslintrc.json` | Framework, styling, TypeScript, and lint configuration |
| `.env.example` | Environment-variable names for the contact integration; values are not reproduced |

SEO-related application files are `src/app/layout.tsx`, `src/app/[locale]/layout.tsx`, `src/app/robots.ts`, and `src/app/sitemap.ts`.

## D. Routes and pages inventory

### Intended primary URLs

`src/i18n/routing.ts` configures the locales `sr`, `en`, `hu`, and `ru` with a required locale prefix and Serbian as the default. The sitemap names the following 12 primary page URLs:

| URL path | Language | Purpose/content | Metadata and SEO status |
|---|---|---|---|
| `/` | Redirect | Redirects to `/sr` | Redirect configured in `src/app/page.tsx`; actual deployed status/target requires live verification |
| `/sr` | Serbian | Home: hero, about, featured units, gallery preview, contact | Locale-layout title/description; no page-specific canonical or `hreflang` found |
| `/en` | English | Same home structure, translated | Locale-layout metadata; same limitations |
| `/hu` | Hungarian | Same home structure, translated | Locale-layout metadata; same limitations |
| `/ru` | Russian | Same home structure, translated | Locale-layout metadata; same limitations |
| `/sr/smestaj` | Serbian | Accommodation grid, 12 entries in the source data | H1 is translated; page-specific metadata not found |
| `/en/accommodation` | English | Accommodation grid | H1 is translated; page-specific metadata not found |
| `/hu/szallas` | Hungarian | Accommodation grid | H1 is translated; page-specific metadata not found |
| `/ru/accommodation` | Russian | Accommodation grid | H1 is translated; page-specific metadata not found |
| `/sr/galerija` | Serbian | Photo gallery | H1 is translated; page-specific metadata not found |
| `/en/gallery` | English | Photo gallery | H1 is translated; page-specific metadata not found |
| `/hu/galeria` | Hungarian | Photo gallery | H1 is translated; page-specific metadata not found |
| `/ru/gallery` | Russian | Photo gallery | H1 is translated; page-specific metadata not found |

The `/` redirect is a route behavior, not a sitemap entry. `/api/contact` accepts POST requests and is not a content page.

### Additional route aliases

Because each locale has all six page files (`accommodation`, `smestaj`, `szallas`, `gallery`, `galerija`, and `galeria`), the source exposes alternate paths as well as the 12 preferred routes above. For example, Serbian accommodation is also available at `/sr/accommodation` and `/sr/szallas`; the other locales likewise have the non-preferred accommodation/gallery slugs. This produces up to 28 localized page paths (four home paths plus six page patterns for each of four locales), while the sitemap lists only 12. **No canonical or redirect behavior for these aliases was found.** Confirm the actual deployed route behavior, then redirect or canonicalize aliases so duplicate content is not left to search engines to resolve.

| Localized content | Preferred route from sitemap | Other route slugs present for each locale |
|---|---|---|
| Accommodation | `/sr/smestaj`, `/en/accommodation`, `/hu/szallas`, `/ru/accommodation` | The other two of `accommodation`, `smestaj`, `szallas` |
| Gallery | `/sr/galerija`, `/en/gallery`, `/hu/galeria`, `/ru/gallery` | The other two of `gallery`, `galerija`, `galeria` |

## E. Internationalization audit

### Verified implemented locales

**VERIFIED:** Serbian (`sr`), English (`en`), Hungarian (`hu`), **and Russian (`ru`)** are configured in `src/i18n/routing.ts`, have JSON message files, appear in the header language switcher, and have localized home/accommodation/gallery routes. The project brief names Serbian, English, and Hungarian as current languages, but repository evidence shows Russian is also implemented. It should not be silently treated as Turkish or omitted from the audit; the owner should decide whether Russian remains an intentional supported locale.

| Locale | Message file | Preferred accommodation/gallery paths | Status |
|---|---|---|---|
| Serbian | `messages/sr.json` | `/sr/smestaj`, `/sr/galerija` | Verified |
| English | `messages/en.json` | `/en/accommodation`, `/en/gallery` | Verified |
| Hungarian | `messages/hu.json` | `/hu/szallas`, `/hu/galeria` | Verified |
| Russian | `messages/ru.json` | `/ru/accommodation`, `/ru/gallery` | Verified |
| Turkish | None found | None configured | Future only; not implemented |
| German | None found | None configured | Potential future language only |

### Findings

- `localePrefix: "always"` and `defaultLocale: "sr"` are configured.
- Locale choice is implemented in `Header.tsx` with explicit route maps. The switcher maps known accommodation/gallery slugs and falls back to the target locale home for unknown paths.
- `messages/` has localized metadata title/description and translated home, accommodation, gallery, and contact content. Translation quality and current business-fact accuracy require native-speaker/owner review.
- **No `alternates.languages`/`hreflang` implementation or canonical metadata was found.**
- `src/app/layout.tsx` emits `<html lang="sr">` for all requests. `DocumentLanguage.tsx` updates it from a client effect after hydration. Consequently, the initial server HTML for English, Hungarian, and Russian declares Serbian; this is a confirmed server-markup issue.
- The request config falls back to the default locale for an unknown or missing request locale, while the locale layout calls `notFound()` for unsupported locale segments. Validate fallback and error behavior on the deployed version.
- The sitemap lists the same 12 preferred-language/page URLs and does not enumerate every alias.
- The four metadata title values are currently all `Vila Boska Palić`; descriptions are translated but page-independent.

### Future Turkish requirements

Turkish is **NOT FOUND and not implemented**. Before launch, it would require a reviewed `messages/tr.json`, adding `tr` to the `routing.ts` locale list, adding Turkish to both desktop/mobile switchers and localized route mapping, deciding translated slugs, translating all user-visible content and validation/error messages, localized title/description and social metadata, server-rendered `lang="tr"`, reciprocal `hreflang`, canonical URLs, sitemap entries, and translation QA. Conduct Turkish query research and native-language copy review before deciding whether the opportunity justifies ongoing maintenance.

### Potential German requirements

German is **NOT FOUND and not implemented**. It may be commercially useful to test for visitors planning trips to northern Serbia, but no demand, traffic, or audience data was available. Validate with Search Console after launch, visitor-origin data, and German keyword research before funding a full locale. If adopted, use the same end-to-end technical requirements as Turkish and produce genuinely localized travel/accommodation copy, not a thin machine translation.

## F. Website content and presentation audit

| Area | Verified implementation | Assessment / follow-up |
|---|---|---|
| Home page | Hero, about/property summary, featured accommodation, gallery preview, contact, footer | The home H1 names Vila Boska Palić. Make the first descriptive text state clearly that the accommodation is in Palić, in the City of Subotica, Serbia. |
| Navigation | Header with about, accommodation, gallery, contact, language switcher; mobile menu; footer links | Good route access. Keep location and brand terms natural; check keyboard and mobile behavior in a browser. |
| Accommodation | 12 data entries with type, bed configuration, capacity, photos, Booking.com link, inquiry CTA | These are rooms/studios/apartments/duplexes in the code, not necessarily 12 apartments. Clarify the correct customer-facing inventory label. |
| Unit details | Client-side modal with photos, type, beds, capacity, Booking.com and inquiry actions | No dedicated unit URLs, individual descriptions, prices, availability, or unit-specific amenities in source. Add only facts the owner verifies. |
| Gallery | General photo grid and lightbox; accommodation-specific photo arrays | Photo inventory is substantial. Generic repeated gallery alt text limits accessibility and image context. |
| Amenities | Translation copy claims 250 m from the lake, parking, seasonal pool and Wi-Fi; about copy also claims other features | These are website claims, not independently verified property facts. Reconcile against current operations before using them in copy or structured data. |
| Location | Address in `ContactSection.tsx` and translations; Google Maps query embed, directions and search links | Useful conversion feature. Confirm official postal formatting, location pin, distance methodology, and agreement with public listings. |
| Contact | Phone links, email link, address, map, inquiry form | Direct inquiries are supported. Verify current contact details and form delivery with the owner. |
| Reviews/trust | No testimonial/review component found in inspected source | Add only genuine, permissioned reviews and a link to the original source; do not fabricate or mark up unverified reviews. |
| Mobile | Responsive Tailwind breakpoints, mobile menu, compact phone CTA | Code indicates responsive intent; actual device usability, tap targets, and field experience require a live test. |
| Accessibility | Some image alternatives, menu labels, dialog roles, consent label, and responsive structure | Visible field labels are not programmatically associated with inputs in `ContactForm.tsx`; galleries use generic alt text; dialogs should be tested for focus handling/keyboard operation. `lang` is initially wrong for non-Serbian locales. |

### Business facts requiring reconciliation

- Repository text says 250 m from Lake Palić. The reachable old Wix page says the lake is about 100 m away and also describes a 250 m² living quarter. Do not confuse the two measurements; the current distance needs owner verification and one consistent public statement.
- The site presents 12 accommodation entries and translations mention “4 properties / 12 accommodation units.” The Vojvodina directory describes four apartments with 12 beds. These may refer to different inventory concepts; confirm the current count and wording.
- The old directory and old Wix page describe different amenities/contact details from the current app. Treat legacy copy as historical until confirmed.
- The repository describes the offer as a mix of studios, rooms, apartments, and duplexes. Use “accommodation” where that is more accurate than calling every unit an apartment.

No apartment capacities, facilities, distances, rates, or reviews were independently verified beyond what the repository and cited public pages state.

## G. Existing functionality

### Inquiry form

- `ContactForm.tsx` uses React Hook Form and Zod for client-side checks and POSTs to `/api/contact`.
- The server route validates email, accommodation, party size, message length, and consent; it checks unit names and configured capacities.
- The route throttles repeated submissions for a given derived IP for 30 seconds in an in-memory `Map`.
- It sends the inquiry through Resend using `RESEND_API_KEY`; `CONTACT_EMAIL` can override the default recipient. No values are disclosed here.
- The form displays localized validation, server-error, and success states. If the email service is unconfigured or fails, the API returns an error response.
- There is no availability calendar or direct transactional reservation flow in the inspected code. Accommodation cards link to Booking.com and offer a direct inquiry.

### Reliability/security observations

- The in-memory throttle is per process and is not a durable, shared limit across serverless instances/restarts. The rate-limit key is read from `x-forwarded-for`; production proxy behavior/trust needs validation.
- `fullName`, `email`, and `message` are interpolated into an HTML email body in `src/app/api/contact/route.ts` without visible HTML escaping. Escape/encode untrusted values or use plain text before production; verify rendered email behavior with harmless test input.
- The API has schema checks but no visible maximum lengths for message/name, persistent anti-spam control, or external monitoring/logging. Set bounded lengths and production controls consistent with the host.
- The route returns generic caught errors, which avoids leaking internals, but does not show server-side diagnostic logging.
- The consent text refers to a privacy policy, but no policy page or linked policy was found in the route inventory. Ensure the referenced notice is actually available before collecting inquiries.
- `.env.example` identifies `RESEND_API_KEY` and `CONTACT_EMAIL`; `.env.local` was not inspected. No secret values are included in this report.

These are inspection findings, not a penetration test. No live API request was sent.

## H. Detailed SEO audit

### 1. Technical SEO

| Element | Finding | Status |
|---|---|---|
| Titles | Locale layout sets the same title, `Vila Boska Palić`, for all pages in a locale | **VERIFIED**; improve page-specific relevance |
| Meta descriptions | Locale JSON has one translated description per language, inherited by every page | **VERIFIED**; descriptions are not page-specific |
| Canonical URLs | No canonical metadata found | **NOT FOUND** |
| `hreflang` | No alternate-language metadata found | **NOT FOUND** |
| Robots | `src/app/robots.ts` allows all paths and references the configured sitemap/host | **VERIFIED in source**; live response inaccessible |
| Sitemap | `src/app/sitemap.ts` emits 12 locale/page URLs | **VERIFIED in source**; live response inaccessible |
| Sitemap freshness | Each entry uses `new Date()` for `lastModified`, not content-specific modification time | **VERIFIED**; avoid implying every URL's content changed on each render/build |
| Indexability | No `noindex`/blocking directive found in source; live HTTP status, rendered HTML, headers, and crawler access not tested | **PARTIALLY VERIFIED / REQUIRES EXTERNAL VALIDATION** |
| Open Graph | Inherited `title`, `description`, and `type: website`; no OG image or locale URL found | **VERIFIED in source** |
| Twitter/X | No Twitter card metadata found | **NOT FOUND** |
| Structured data | No JSON-LD or schema implementation found | **NOT FOUND** |
| Breadcrumbs | No breadcrumb component found | **NOT FOUND**; small site may not need breadcrumbs |
| Internal links | Main nav, featured units, gallery preview, contact CTAs, and footer connect core pages | **VERIFIED** |
| URL design | Locale prefix is consistent, but every locale also serves the alternative slug files described above | **VERIFIED**; alias consolidation recommended |
| Redirects | Root route redirects to `/sr`; no other redirect configuration found | **PARTIALLY VERIFIED**; test production response and host redirects |
| Headings | Home page has one H1 from the localized hero; accommodation/gallery templates use one translated page-title H1 | **VERIFIED** in source; inspect rendered output after deployment |
| Alt text | Hero and unit images have translated text; gallery repeats the same general phrase; thumbnails are decorative | **VERIFIED**; improve image-specific descriptions |
| Mobile | Responsive CSS/layout classes exist; no live mobile performance/accessibility run | **PARTIALLY VERIFIED** |

### 2. Brand SEO — Vila Boska

- The exact official brand spelling **Vila Boska** is present in navigation, footer, and home-page translations. Keep the name without diacritics.
- The home H1 is `Vila Boska Palić` across the four locales; metadata title is the same on every page, so accommodation/gallery pages do not carry distinct intent in their titles.
- Public legacy pages present competing identity text: the Wix page says “Villa Boska”/“Palic smestaj Vila Boska”; the tourism directory uses “APARTMANI ‘VILA BOSKA’ – Palić”; social snippets use “Vila Boska Palic” or “Vila Boska Palić.” Standardize the canonical brand as “Vila Boska”; naturally retain unaccented “Palic” where a platform/URL requires it.
- The public Vojvodina tourism listing links to the old Google Sites address. The current Instagram profile links visitors to Booking.com rather than the configured official site. Both are high-value link-update opportunities if the business controls the relevant profile.
- Yahoo/Brave excerpts reviewed show legacy, booking, and directory pages but not the configured official origin. This is only an observed search-interface sample; Google ranking and official-site index status remain unknown.
- Once the domain is live, strengthen the homepage with a natural brand title, clear location and offer copy, verified social/profile links, internal links to accommodation/contact, and consistent citations. Do not keyword-stuff or attempt to suppress legitimate listings.

### 3. Non-branded local SEO

The best-aligned geographic intent is accommodation **in Palić**. Refer to it accurately as “Palić, City of Subotica, Serbia” where useful. Subotica searches can be addressed as nearby/administrative context only when the page makes the actual Palić location explicit; do not imply the property is in Subotica city centre.

| Search group | Fit with current offer | Best initial target |
|---|---|---|
| `apartmani Palić`, `apartmani na Paliću`, `smeštaj Palić`, `privatni smeštaj Palić` | High, subject to accurately naming the mixed inventory | Serbian home and `/sr/smestaj`; explain the range of actual unit types |
| `apartmani blizu Palićkog jezera`, `smeštaj na Paliću` | High if the location/distance is confirmed | Home and contact/location copy; avoid unsupported proximity claims |
| `apartmani Subotica`, `smeštaj Subotica` | Relevant only as “Palić, within the City of Subotica” or lodging near Subotica | Include clear geographic context on the home/contact page; consider a separate guide only if it answers distinct visitor needs |
| English `apartments/accommodation in Palić`, `near Lake Palić` | High for international visitors | English home and `/en/accommodation` |
| Hungarian accommodation terms | Potentially relevant; Hungarian is verified in code | Hungarian home and `/hu/szallas`; native-speaker query/copy validation needed |
| Russian accommodation terms | Russian is also verified in code | Russian home and `/ru/accommodation`; decide whether to maintain as an active audience |

Do not create near-duplicate “Palić” and “Subotica” landing pages with the same inventory and text.

### 4. Page-by-page SEO inventory

All page titles below come from the locale-level `metadata.title`; each page in that locale inherits the same description. Exact strings were read from `messages/*.json`. The description text is repeated by page, not customized for page intent.

| Locale/page | URL | Current title | Current description topic | H1 | Main intent / gap |
|---|---|---|---|---|---|
| Serbian home | `/sr` | `Vila Boska Palić` | Boutique accommodation, 250 m from Lake Palić, address | `Vila Boska Palić` | Brand/local discovery; verify distance and state Palić/Subotica relationship clearly |
| Serbian accommodation | `/sr/smestaj` | `Vila Boska Palić` | Same home description | `Naša ponuda` | Unit discovery; title/H1 could better identify accommodation and Palić |
| Serbian gallery | `/sr/galerija` | `Vila Boska Palić` | Same home description | `Galerija` | Photo discovery; needs unique descriptive metadata |
| English home | `/en` | `Vila Boska Palić` | Boutique accommodation, 250 m from lake, address | `Vila Boska Palić` | Branded international visit; no page-specific social image |
| English accommodation | `/en/accommodation` | `Vila Boska Palić` | Same home description | `Our accommodation` | Accommodation discovery; generic H1/title |
| English gallery | `/en/gallery` | `Vila Boska Palić` | Same home description | `Gallery` | Photo discovery; generic H1/title |
| Hungarian home | `/hu` | `Vila Boska Palić` | Accommodation in Palić, 250 m from lake, address | `Vila Boska Palić` | Brand/local discovery; validate Hungarian wording and distance |
| Hungarian accommodation | `/hu/szallas` | `Vila Boska Palić` | Same home description | `Szállásaink` | Accommodation discovery; generic title |
| Hungarian gallery | `/hu/galeria` | `Vila Boska Palić` | Same home description | `Galéria` | Photo discovery; generic title |
| Russian home | `/ru` | `Vila Boska Palić` | “Boutique hotel” in Palić, 250 m from lake, address | `Vila Boska Palić` | Branded discovery; confirm “hotel” classification and maintain/retire Russian |
| Russian accommodation | `/ru/accommodation` | `Vila Boska Palić` | Same home description | `Наши варианты размещения` | Accommodation discovery; generic title |
| Russian gallery | `/ru/gallery` | `Vila Boska Palić` | Same home description | `Галерея` | Photo discovery; generic title |

The contact experience is a section on each home page, not a separate URL. No dedicated page metadata exists in the inspected page files.

### 5. Local SEO: Palić and Subotica

- The repository contains a postal address, two `tel:` links, a public email link, and Google Maps search/directions/embed links. These are **source-level facts**, not independently checked against the owner or a verified Maps listing.
- No LocalBusiness/LodgingBusiness JSON-LD, review data, testimonial section, or verified Google Business Profile details were found.
- The Vojvodina tourism listing is a relevant local citation and links to the older Google Sites presentation. Ask the listing owner to update the official URL and current verified contact/content.
- The current site uses the 250 m lake distance; the old Wix page says about 100 m. Confirm the number and how it is measured before publishing.
- Use a single agreed name, address format, phone/email, business category, website, and booking URL across profiles. Treat discrepancies as correction requests only after confirming control and facts.
- A Google Business Profile may help if the accommodation is eligible and the owner has access; verify the existing entity before creating, merging, or editing any listing.

### 6. International SEO

- Serbian/English/Hungarian/Russian are implemented in code. The current public deployment status for each cannot be tested because the origin does not resolve.
- Localized copy exists, but page-specific metadata, canonical URLs, `hreflang`, and correct initial `lang` values are absent in the inspected source.
- For each genuinely equivalent page, use reciprocal alternate-language links and a self-referencing canonical to the preferred URL; do not cross-canonicalize translations to Serbian.
- Keep each translation accurate and complete, including forms, errors, contact details, metadata, booking flow, and location names.
- German is a research candidate, not an implemented locale. Turkish is planned but absent. Add either only with native review, a real search/conversion case, fully translated content, and technical parity.

### 7. Image SEO and visual search

**VERIFIED inventory:** 99 physical local image files were present under `public/Slike`: 57 `.jpeg` and 42 `.jpg`, approximately 20.7 MiB total on disk. The manifest contains 100 image references resolving to 99 unique paths; one image is intentionally reused, and no physical image is unreferenced. The largest observed file is about 0.45 MiB. A sample of dimensions included 1012×675, 1096×731, 621×931, and a 1448×1086 cover image. The cover image was visually inspected and depicts the property exterior; the other 98 images were not all visually reviewed, so their accuracy/currentness/quality is **REQUIRES EXTERNAL VALIDATION** by the owner.

- Images are referenced by `src/data/image-manifest.ts`; most source filenames are numeric camera identifiers or WhatsApp date/time strings.
- `next/image` is used with responsive `sizes` on key visual components. The hero uses `priority`; the location map is lazy-loaded. No explicit AVIF/WebP output formats were configured in `next.config.ts`.
- Most gallery images share one generic translated alt text. Unit card/hero alt text is more contextual, but should describe the specific visible subject rather than repeat a broad brand phrase.
- Search engines need crawlable image URLs plus nearby accurate text. Use descriptive file names on future approved image replacements, maintain captions/alt text, and consider an image sitemap only if it solves an indexing need.
- The image library has not been tested for visual duplication, current furnishing, exact room-to-photo mapping, embedded metadata, or real-device crop quality.

### 8. Performance and Core Web Vitals

No Lighthouse, PageSpeed Insights, or field Core Web Vitals measurement was run; no score is claimed.

Code-level observations:

- The local asset library is approximately 20.7 MiB total; individual source files are moderate in size (largest sampled ≈0.45 MiB), but production transfer/format is host- and device-dependent.
- Next Image responsive sizing and lazy behavior can help; confirm the deployed optimizer/CDN and generated `srcset`/formats.
- The full gallery is a client component with a mapped image grid/lightbox. Measure JavaScript, hydration, and image loading in production; do not infer a score from source alone.
- The home hero image is eagerly prioritized and occupies a large viewport. Confirm it is the actual LCP image and appropriately sized/compressed on mobile.
- No custom font files or remote font loader were found; global CSS uses Arial/Helvetica and serif utility classes.
- No explicit caching/headers configuration or hosting target was found. Verify cache policy, compression, TTFB, LCP/INP/CLS, and image optimization on the real deployment.
- Contact and gallery/client UI have JavaScript. Ensure primary text, navigation, metadata, and core inquiry information remain server-rendered and available without waiting for client effects where practical.

## I. Security and reliability audit

| Finding | Evidence | Follow-up |
|---|---|---|
| Environment variables are used for Resend and recipient configuration | `src/app/api/contact/route.ts`, `.env.example` | Keep secrets server-only; confirm production secret configuration without disclosing values |
| Untrusted form fields are inserted into an HTML email body without visible escaping | `src/app/api/contact/route.ts` | Escape/encode values or use plain text; validate with harmless test messages |
| Rate limiting is process-local and keyed from a request header | `src/app/api/contact/route.ts` | Use a shared/host-supported rate limiter and trusted proxy IP handling |
| No visible anti-spam service, bounded maximum field lengths, or structured diagnostic logging | Contact route/form inspection | Assess production abuse, payload bounds, monitoring, and privacy needs |
| Server validation checks required fields, consent, allowed units, and capacities | `src/app/api/contact/route.ts` | Keep server validation authoritative; test error and email-delivery paths |
| Exceptions return generic errors without visible server logging | `src/app/api/contact/route.ts` | Add privacy-conscious operational logging/alerting in the implementation phase |
| A local `.env.local` file exists in the workspace but was not read; `.gitignore` excludes it | root listing and `.gitignore` | Confirm local secrets are not tracked or exposed in deployment logs; values are not reported |
| Dependency advisory state | No audit executed | Review lockfile with the project’s approved dependency scanner before deployment; this audit does not claim packages are vulnerable or clear |

This is a repository-level review, not a security test. No secret values were copied into the report and no API endpoint was exercised.

## J. Deployment and infrastructure

- `package.json` provides Next.js `dev`, `build`, and `start` scripts.
- No hosting provider, CI workflow, container, infrastructure-as-code, database, or deployment descriptor was found among the inspected root files.
- The app needs the Resend API key and a recipient setting for inquiry delivery; environment variable names only are `RESEND_API_KEY` and `CONTACT_EMAIL`.
- The current sender is a Resend test-domain-style address in the source. Confirm sender-domain verification and production delivery rules with the email provider before public launch.
- The domain used as `metadataBase`, robots host, and sitemap base did not resolve during audit. Verify domain ownership, DNS records, HTTPS certificate, redirects, and application deployment.
- A production check should confirm every intended page returns the expected status, `/robots.txt` and `/sitemap.xml` are reachable, and no build-time environment requirement is missing.
- No build or deployment was run; no deployment change was made.

## K. Current online presence and brand consistency

Public page/search excerpts were checked on 15 November 2026. **Search-result snippets are not proof of ownership, freshness, Google order, or current inventory.**

| Platform/page | URL | Observed name/content | Consistency / freshness | Control status and recommended action |
|---|---|---|---|---|
| Old Wix presentation | [vilaboska.wixsite.com/palicsmestaj](https://vilaboska.wixsite.com/palicsmestaj) | “Palic smestaj Vila Boska” / “Villa Boska”; English copy; page says about 100 m from the lake and describes a 250 m² living quarter | Reachable; content may be older and distance differs from current app | **Ownership unknown.** If controlled, update the exact brand, current verified facts, and prominent official-site link; otherwise request corrections only with authority |
| Tourism of Vojvodina | [vojvodina.travel/smestaj/apartmani-vila-boska-palic](https://vojvodina.travel/smestaj/apartmani-vila-boska-palic/) | “APARTMANI ‘VILA BOSKA’ – Palić”; old Google Sites URL; address rendered as “Vikend nasilje 280”; older landline/contact and description of four apartments/12 beds | Page was reachable; contact, link, and inventory need verification | Third-party publisher; ask for an update, do not assume owner control |
| Old Google Sites page | [sites.google.com/site/vilaboskapalicinfo](https://sites.google.com/site/vilaboskapalicinfo) | Linked from the Vojvodina listing | Direct access redirected to Google sign-in in this audit; live/indexed content not verified | **Ownership unknown.** If controlled, update/link to the official site; request removal/deindexing only if justified and authorized |
| Booking.com | [booking.com/hotel/rs/vila-boska-palic.html](https://www.booking.com/hotel/rs/vila-boska-palic.html) | Search snippets show the property name and Palić; page retrieval was blocked by an anti-bot challenge | Public search presence verified; live content could not be fully checked | Keep if it serves guests; reconcile listing facts and add the official URL where the account permits |
| TripAdvisor | [TripAdvisor property result](https://www.tripadvisor.com/Hotel_Review-g304086-d4367883-Reviews-Villa_Boska-Palic_Vojvodina.html) | Yahoo excerpt shows “VILLA BOSKA” and an accommodation description/review summary | Search excerpt only; current review/listing details not verified | Ownership/control unknown; keep legitimate listing and request factual updates through authorized account |
| KAYAK | [KAYAK property result](https://www.kayak.com/Palic-Hotels-Vila-Boska-Palic.561516.ksp) | Branded Palić accommodation result appeared in Brave/Yahoo excerpts | Aggregator result; current information not inspected | Third party; correct source data through its provider/owner process if possible |
| Vojvodina/other directories | Examples include [sobe-smestaj.com](https://srbija.sobe-smestaj.com/vila-boska.html), [smestajusrbiji.rs](https://smestajusrbiji.rs/palic/vila/vila-boska), and listings found in Yahoo snippets | Brand and accommodation description appear in search results | Some result text may be dated; details need per-page review | Preserve useful citations; standardize facts/URL only where the business is authorized |
| Instagram profile linked by the app | [instagram.com/vilaboskapalic](https://www.instagram.com/vilaboskapalic/?hl=en) | Public profile name “Vila Boska Palić”; bio says four properties/12 units and 250 m from lake; visible link points to Booking.com | Profile was publicly readable; confirms the profile’s displayed content, not account ownership | Site links to it; confirm authorized access and replace/add official website link if appropriate |
| Facebook profile linked by the app | [facebook.com/vilaboskapalickojezero](https://www.facebook.com/vilaboskapalickojezero/?locale=sr_RS) | Public page metadata says “Vila Boska Palic \| Palics”; description gives a property summary | Page metadata retrieved; full content/ownership not established | Confirm control and align name, website, location, and current description |
| Google hotel/travel result | Google Travel entity surfaced in Brave snippets | Search snippet identifies “Vila Boska Palic” | A hotel/travel result is not proof of a Google Business Profile or its ownership | Verify the actual Google Business Profile/Maps listing directly with the owner |
| Official website | Configured as `https://www.vilaboskapalic.rs` | No successful page response; both apex and `www` DNS checks failed in this environment | Live pages and indexed state could not be verified | Treat DNS/production availability as a launch gate; confirm authoritative domain and publish the official URL consistently |

### SERP sample by requested query

These are one-time Yahoo/Brave or other search-interface observations, not Google rank measurements. **No exact Google positions or search volumes are available.**

| Query | Likely intent | Observed relevant results / official-site appearance | Main opportunity |
|---|---|---|---|
| `Vila Boska` | Navigational/brand | Yahoo and Brave excerpts show Booking.com, the old Wix presentation, directories, TripAdvisor, and other booking aggregators. The configured official domain was not visible in the excerpts reviewed. | Make the working official site the primary identity URL and align profiles/citations to it |
| `Vila Boska Palić` | Brand plus destination | Branded search excerpts surface the old Wix page and accommodation platforms; Google results were blocked, so Google presence is unknown | Add precise Palić/Subotica location context, current title/description, and verified profile links |
| `Vila Boska Subotica` | Brand plus administrative-area/location lookup | The available Yahoo response was noisy and initially surfaced unrelated video results; no dependable local-result set was obtained | Validate the query in localized Google Search and Search Console; explain Palić’s relationship to Subotica without implying a different address |
| `Apartmani Vila Boska` | Brand plus accommodation | Yahoo exact-phrase lookup reported no results in that interface; this does not establish Google absence. Other branded queries show third-party accommodation pages. | Use natural brand-plus-accommodation copy and verify branded query impressions after indexing |
| `apartmani Palić` | Transactional local discovery | Yahoo excerpt showed Booking.com destination pages, local directories, Airbnb, and individual competitors; no reliable rank measured | Give the accommodation page useful accurate detail and earn relevant local citations |
| `apartmani Subotica` | Transactional city accommodation search | Yahoo excerpt showed Booking.com, Airbnb, and Subotica-focused competitors; property itself is in Palić | Target only as nearby/area context when useful; do not make a misleading Subotica-city landing page |
| `smeštaj Palić` | Broad local accommodation | The returned snapshot was dominated by a sponsored Booking result and did not provide a reliable organic comparison | Recheck Google organically; build a clear Palić property/location page rather than a thin keyword page |
| `privatni smeštaj Palić` | Local private-stay discovery | Yahoo excerpt showed several accommodation directories and Palić category pages | Correct directory data, earn local citations, and distinguish Vila Boska with accurate unit and photo information |

Potential reasons the new site is not visible in observed samples include the failed origin resolution, possible pre-launch status, lack of a public domain link from Instagram, a directory still pointing to Google Sites, and third-party sites with established branded pages. These are hypotheses, not confirmed Google ranking causes.

## L. Issues and recommendations

| Priority | Finding | Evidence | Impact | Recommendation | External validation |
|---|---|---|---|---|---|
| P0 | Configured apex and `www` domain DNS did not resolve | `metadataBase`, `robots.ts`, `sitemap.ts`; DNS check | Prevents public access and any crawl/conversion validation | Confirm authoritative DNS/hosting, set intended canonical host, HTTPS and redirects | Yes—owner/provider |
| P0 | Current accommodation/location claims conflict across project and legacy pages | `messages/*.json`, `ContactSection.tsx`, Wix, Vojvodina listing | Trust, local relevance, and guest expectation risk | Owner approves one current fact sheet before metadata/schema/listing updates | Yes—owner |
| P1 | No canonical/hreflang; route aliases duplicate page content | locale routes, page files, sitemap | Duplicate URL/indexing and language targeting uncertainty | Pick preferred localized slugs, canonicalize or redirect aliases, emit reciprocal alternates | Live crawler after implementation |
| P1 | Initial HTML declares Serbian on all localized routes | `src/app/layout.tsx`; `DocumentLanguage.tsx` effect | Wrong language signal/accessibility before hydration | Render the correct locale language server-side | Inspect server HTML |
| P1 | Metadata is shared across home, accommodation, and gallery | locale layout/message files | Weak page-specific relevance and social snippets | Add accurate localized metadata per page | View-source/live metadata test |
| P1 | Instagram’s visible website link points to Booking, not official domain; tourism listing points to old Google Sites | Public Instagram page; Vojvodina page | Third-party result remains the primary path from important profiles | If authorized, add the working official site and correct legacy link | Confirm profile ownership |
| P1 | Inquiry email HTML includes unescaped user input and throttle is process-local | contact API | Email rendering and spam/reliability risk | Escape or send text; use production-appropriate shared throttling, bounds, and logs | Security/production test |
| P2 | Unit pages are a grid/modal with limited unique indexable text | `AccommodationCard.tsx`, `accommodations.ts` | Limited long-tail detail and weak unit-specific conversion context | Add verified descriptions/facts; create unit URLs only if they offer substantial unique value | Owner content review |
| P2 | Generic gallery alt text and opaque source filenames | gallery component, image manifest | Accessibility and weaker image context | Write accurate per-image alt/captions and rename future approved media descriptively | Human image review |
| P2 | No analytics/conversion tags found | inspected app/config | Cannot attribute organic inquiries or measure channels | Add consent-appropriate measurement and conversion events | Account/deployment access |
| P2 | Consent refers to privacy terms with no policy route found | Contact form and route inventory | User clarity and compliance process uncertainty | Publish/link the actual approved privacy notice before collection | Owner/legal review |
| P3 | German/Turkish demand and Russian support decision unknown | no locale files for German/Turkish; Russian exists | Ongoing translation effort may not pay back without demand | Use query/audience evidence to prioritize languages | Search Console/market research |

## M. Future enhancement opportunities

**Necessary before scale:** domain availability, accurate business facts, canonical/indexable localized URLs, page-specific metadata, server-side language declaration, working inquiry delivery and safe production input handling.

**High business value:** enrich the accommodation inventory with verified differentiators, bring authoritative local citations/social links to the official site, strengthen booking/contact CTAs, and measure form/phone/email conversions.

**Optional after baseline:** helpful Palić and Subotica visitor guides, seasonal content, more detailed unit pages, a German or Turkish locale, advanced image sitemap work, and enhanced analytics. Every new page should answer a real guest question and avoid duplicate location copy.

Accessibility improvements include input-label associations, keyboard/focus testing for dialogs, useful alt text, sufficient contrast/tap targets, and the correct server-rendered language.

## N. Maintenance guide

This is a documentation guide only; none of these steps were performed.

1. **Add a page:** create a route under `src/app/[locale]/`, add navigation/internal links, implement translated content, and decide a stable localized slug. Add unique metadata and a sitemap entry only after the URL is final and indexable.
2. **Update content:** verify any business claim with the owner first. Update the appropriate source/translation keys and keep all active locale versions synchronized.
3. **Add a translation:** add `messages/<locale>.json`, add the locale to `src/i18n/routing.ts`, update both language switchers/route maps, implement all routes/slugs, add localized metadata, server-rendered `lang`, canonical/`hreflang`, and sitemap coverage, then use a native reviewer.
4. **Update metadata:** localize title/description per page and locale, preserve the exact brand spelling, ensure canonical and alternate links match final HTTP routes, and use an accurate share image.
5. **Update images:** obtain owner approval that the image depicts the current unit; update `src/data/image-manifest.ts`; provide useful alt text; measure source dimensions/size; confirm responsive rendering and optimization.
6. **Check crawler routes:** after deployment, request `/robots.txt` and `/sitemap.xml`, validate every sitemap URL returns a final 200 and intended canonical, and check redirects/robots directives.
7. **Validate structured data:** test with Schema.org and Google’s current rich-result documentation/tools; make every structured fact visible on the page and avoid unsupported review/rating claims.
8. **Monitor search:** verify the property in Search Console; inspect indexing, sitemap processing, branded queries, landing pages, mobile issues, and image search. Use Google Business Profile only if the owner confirms the existing listing and access.
9. **Measure inquiries:** test phone, email, form, locale selection, consent, success/error paths, and Booking.com outbound links in production. Review organic leads by landing page and locale without treating analytics attribution as a ranking metric.
10. **Review old citations:** periodically check the Wix page, Google Sites reference, tourism listing, booking/social profiles, and other legitimate listings. Request corrections through the controlling account/publisher; preserve valid third-party discovery channels.
