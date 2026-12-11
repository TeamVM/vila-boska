# Comprehensive SEO Audit Report — Vila Boska Palić

**Audit date:** 29 November 2026  
**Scope:** Current repository codebase and source configuration only. No application files were modified.  
**Production URL represented in source:** `https://www.vilaboska.com`

## Classification used

- **CONFIRMED ISSUE** — directly supported by the inspected source.
- **POTENTIAL ISSUE** — plausible concern requiring deployment or external validation.
- **IMPLEMENTED CORRECTLY** — source evidence confirms the implementation is present and internally consistent.
- **RECOMMENDED IMPROVEMENT** — useful enhancement supported by the actual site structure.
- **NOT VERIFIABLE FROM CODE ALONE** — requires production, hosting, Search Console, analytics, owner, or third-party validation.

## Executive summary

### Project and stack

The project is a Next.js App Router application using React 19, TypeScript, Tailwind CSS 4, and `next-intl` for localization. The site has server-rendered locale layouts and pages, static localized metadata, a localized navigation, accommodation cards with client-side detail dialogs, a gallery/lightbox, a contact form, and a contact-email API. The stack is declared in `package.json`, `tsconfig.json`, `next.config.ts`, and `src/i18n/`.

### Overall technical SEO status

Based on code inspection, the project has a **usable technical SEO foundation**, including localized route-prefixed pages, robots and sitemap routes, canonical metadata, reciprocal language alternates, alias redirect rules, semantic headings, internal navigation, and `next/image` usage. It does not contain JSON-LD structured data, Open Graph images or Twitter metadata, breadcrumbs, analytics, or dedicated accommodation detail URLs.

This does not appear to be a case of a fundamentally inaccessible Next.js site in source. The more important repository-level gaps are:

- no business/organization/accommodation structured data;
- no real Open Graph image or Twitter card implementation;
- accommodation units are presented in modals rather than indexable pages;
- unit and local-fact copy is not backed by an owner-maintained source of truth;
- no code-based privacy page or privacy URL was found;
- there is no visible analytics or conversion measurement implementation;
- live domain/DNS, production HTTP behavior, indexing, and Core Web Vitals remain unverified.

### Most important confirmed issues

1. Structured data is absent. The accommodation and local business entity are not represented with JSON-LD.
2. Social metadata is incomplete. Open Graph includes title/type/url in a shared metadata helper, but no image or description is set in the metadata helper, and no Twitter card metadata is implemented.
3. Accommodation pages have only a high-level H1 and cards; individual units do not have dedicated, crawlable detail pages or unique descriptions.
4. Gallery and accommodation images use generic or repeated alt text rather than descriptions specific to the photograph.
5. No privacy page or privacy-policy URL is linked or implemented. The form consent refers to a privacy policy, but no destination is present in source.
6. No analytics, Search Console verification metadata, or conversion tracking implementation was found.

### Most important potential issues

- The configured host may not correspond to the live production origin; source sets `https://www.vilaboska.com`, but DNS and live HTTP behavior require external verification.
- Building locale alias redirects requires checking that Next.js emits final 308/301 responses and that query strings and trailing slashes behave as intended.
- The contact endpoint interpolates visitor input into HTML email markup without visible escaping.
- The current "250 m", seasonal pool, amenities, and inventory claims need owner confirmation and consistent use across public sources.
- Large local image directories may affect payload and performance if full-resolution originals are not optimized by the image pipeline.

### Areas implemented correctly

- `localePrefix: "always"` creates locale paths for Serbian, English, Hungarian, and Russian.
- Canonical and reciprocal `hreflang` metadata are generated for home, accommodation, and gallery pages.
- Alias routes for accommodation and gallery slugs are redirected by configuration.
- The sitemap enumerates the twelve preferred locale/content URLs.
- Robots allows all crawlers and references the configured sitemap.
- The locale layout server-renders the request locale in `<html lang>`.
- Main navigation and footer provide links to home, accommodation, gallery, and contact.
- The home page has one H1, and accommodation/gallery pages have one H1.
- Primary images use `next/image`, `sizes`, and priority loading for the hero.
- The address, phone numbers, email, and Google Maps links are visible and internally consistent.

### Assessment

Based on source inspection alone, the site has **minor-to-moderate SEO deficiencies and no confirmed source-level crawlability barrier**. The largest deficiencies are metadata completeness, structured data, content depth, and crawlable unit detail. Live availability and real crawler behavior could change this assessment.

## 1. Project overview

### Technology and architecture

| Area | Evidence |
|---|---|
| Framework | Next.js 16.4.6 declared in `package.json` |
| UI | React 19.3.1 and React DOM 19.3.1 |
| Language | Strict TypeScript (`tsconfig.json`) |
| Routing | Next.js App Router in `src/app` |
| Localization | `next-intl` 4.15.0 with locale routing |
| Styling | Tailwind CSS 4 and `src/app/globals.css` |
| Email | Resend API in `src/app/api/contact/route.ts` |
| Image handling | Local images in `public/Slike` plus `next/image` |
| Database | No database dependency or integration found |
| Tests | No test/spec implementation found in `src` |

### Rendering and routing

`src/app/[locale]/layout.tsx` provides a dynamic server layout for four supported locales. Locale pages are server components that load translated messages and pass content to components. `src/app/page.tsx` is not used for localized content; it redirects to `/sr`. Accommodation and gallery detail interactions use client components, while page shells and card content render in server components.

The rendering strategy is therefore a **hybrid Next.js App Router implementation**: server-rendered route shells and components with client-side islands for menus, dialogs, lightbox interactions, language switching, and the contact form.

### Public routes

| Preferred route | Page |
|---|---|
| `/sr` | Serbian home |
| `/en` | English home |
| `/hu` | Hungarian home |
| `/ru` | Russian home |
| `/sr/smestaj` | Serbian accommodation |
| `/en/accommodation` | English accommodation |
| `/hu/szallas` | Hungarian accommodation |
| `/ru/accommodation` | Russian accommodation |
| `/sr/galerija` | Serbian gallery |
| `/en/gallery` | English gallery |
| `/hu/galeria` | Hungarian gallery |
| `/ru/gallery` | Russian gallery |
| `/api/contact` | POST-only contact endpoint, not an indexable content page |

The source also contains alternate route files: `/accommodation`, `/smestaj`, `/szallas`, `/gallery`, `/galerija`, and `/galeria` under every locale. `src/i18n/locale-paths.ts` maps these aliases to a preferred URL and `next.config.ts` applies the redirect list. Live behavior is **NOT VERIFIABLE FROM CODE ALONE**.

### Metadata implementation

`src/i18n/seo-metadata.ts` centralizes page titles, descriptions, canonical paths, and language alternates. It uses `SITE_ORIGIN` from `src/data/site.ts`, which is `https://www.vilaboska.com`.

Locale metadata examples:

| Locale/page | Title | Description |
|---|---|---|
| Serbian home | Vila Boska Palić | Boutique accommodation in Palić, 250 m from Lake Palić |
| English home | Vila Boska Palić | Boutique accommodation in Palić, 250 m from Lake Palić |
| Hungarian home | Vila Boska Palić | Palić accommodation 250 m from Lake Palić |
| Russian home | Vila Boska Palić | Accommodation in Palić 250 m from Lake Palić |
| Serbian accommodation | Smeštaj na Paliću \| Vila Boska | View Vila Boska accommodation in Palić |
| English accommodation | Accommodation in Palić \| Vila Boska | Explore Vila Boska accommodation in Palić |
| Hungarian accommodation | Szállás Palićon \| Vila Boska | Vila Boska accommodation in Palić |
| Russian accommodation | Размещение в Паличе \| Vila Boska | Vila Boska accommodation in Palić |
| Gallery pages | Localized gallery title | Localized gallery description |

### Assets

The repository contains 99 image files under `public/Slike`, totaling approximately 21.7 MB. General gallery and accommodation paths are centralized in `src/data/image-manifest.ts`. Unit facts are centralized in `src/data/accommodations.ts`.

## 2. Technical SEO audit

### Robots

**Evidence:** `src/app/robots.ts`.

`robots.ts` returns:

- `User-agent: *`
- `Allow: /`
- `Sitemap: https://www.vilaboska.com/sitemap.xml`
- `Host: https://www.vilaboska.com`

**Classification: IMPLEMENTED CORRECTLY**, subject to live deployment.

No disallow or secret route is configured. The API route is not explicitly excluded, but search engines normally do not index POST endpoints and no indexable content is returned there.

Potential concern: `Host` is a crawler-specific directive and is not a production redirect mechanism. It does not make the domain resolve or enforce a canonical host.

### Sitemap

**Evidence:** `src/app/sitemap.ts`.

The dynamic sitemap includes 12 preferred URLs:

- four home URLs;
- four accommodation URLs;
- four gallery URLs.

Every entry has `lastModified: new Date()`, a change frequency, priority, and language alternates. No individual accommodation slug is included.

**Classification: IMPLEMENTED CORRECTLY** — the sitemap has a coherent URL set.

**POTENTIAL ISSUE:** `new Date()` is evaluated during sitemap generation, so stale deployment or build behavior could not be verified as a meaningful content `lastmod`. It is better to use owner-maintained or content-derived modification dates than an execution-time value if accurate freshness is required.

**POTENTIAL ISSUE:** alias routes are not included, which is appropriate if aliases return 301/308 redirects. This depends on production verification.

### Canonicals and language alternates

**Evidence:** `src/i18n/seo-metadata.ts`, `src/i18n/locale-paths.ts`, `src/app/sitemap.ts`.

Canonical metadata is generated in relative form and uses `metadataBase` to resolve against `https://www.vilaboska.com`. `hreflang` alternates exist for `sr`, `en`, `hu`, and `ru`.

This is **IMPLEMENTED CORRECTLY** in source.

Important limitations:

- alias pages call the same localized metadata helper and therefore canonicalize to preferred slugs, but canonical behavior depends on the alias redirect rules and actual deployed response.
- no `x-default` alternate was found.
- no dedicated canonical implementation was found for the `/` redirect.

### Redirect and alias handling

**Evidence:** `next.config.ts`, `src/i18n/locale-paths.ts`, `src/app/page.tsx`.

Alias paths for accommodation and gallery are declared with `permanent: true`; `/` redirects to `/sr`.

**POTENTIAL ISSUE:** Next.js redirect status, chain behavior, query handling, and trailing slashes are not proven by source. Actual production HTTP checks are required.

### Crawling and rendering

Page shells and metadata are generated by server components. Important text, headings, cards, and navigation are rendered server-side. The most important functionality that depends on JavaScript is the accommodation detail dialog and gallery lightbox. Core page content is not hidden entirely behind JavaScript.

**CONFIRMED STRENGTH:** important content is represented in server-rendered DOM.

**POTENTIAL ISSUE:** accommodation cards expose only names, bed configuration, and capacity by default. More descriptive unit copy and dedicated URLs are absent.

### Robots and meta directives

No `noindex`, `nofollow`, or page-specific robots directive was found. No `X-Robots-Tag` configuration was found in `next.config.ts` or middleware. No middleware file was found.

This is consistent with open indexing. It is not evidence that every page is currently indexed.

### HTTP and domain

**Evidence:** `src/data/site.ts`.

- HTTPS is used in the configured origin.
- The preferred host is `www.vilaboska.com`.
- No HTTP-to-HTTPS redirect, `www` redirect, trailing-slash policy, or hosting header configuration is present in repository code.

**NOT VERIFIABLE FROM CODE ALONE:** DNS, TLS, redirects, response codes, server headers, caching, compression, CDN behavior, and hosting configuration.

No explicit security headers or cache headers were found in `next.config.ts`.

### Error handling

The locale layout calls `notFound()` for unsupported locales and `dynamicParams = false`. API request failures are converted to JSON status codes.

**NOT VERIFIABLE:** custom 404/500 behavior, deployed fallback pages, CDN error responses, and redirect chains.

## 3. Complete on-page SEO audit

### `/sr`, `/en`, `/hu`, `/ru`

**Purpose:** multilingual official property homepage.

**Evidence:** `src/app/[locale]/page.tsx`, `src/components/sections/HeroSection.tsx`, `src/components/sections/AboutSection.tsx`, `src/components/sections/FeaturedAccommodationSection.tsx`, `src/components/sections/GalleryPreviewSection.tsx`, `src/components/contact/ContactSection.tsx`, `src/components/layout/Footer.tsx`, `messages/*.json`.

- H1: localized “Vila Boska Palić”.
- H2s: About, accommodation offer, gallery, contact.
- The accommodation cards add H3 unit names.
- Title: “Vila Boska Palić”.
- Page description: localized and 250 m / Palić focused.
- Canonical: preferred locale home path.
- `hreflang`: sr/en/hu/ru.
- Open Graph: title/type/url.
- Twitter: not implemented.
- Robots: not restricted.
- Internal links: accommodation, gallery, about, contact, phone, email, maps.
- Brand: “VILA BOSKA” plus “PALIĆ” in header/footer.

**Correctly implemented:**

- clear brand and location in H1 and navigation;
- direct sections for accommodations, gallery, and contact;
- one main H1;
- descriptive alt text on the hero and about image.

**Issues:**

- home metadata description is present but has no page-specific Open Graph description or image;
- the homepage has a short-to-medium amount of descriptive copy, not a deep Palić destination guide;
- there are no visible verified guest reviews or testimonials;
- no JSON-LD brand, lodging, or web-site identity.

### `/sr/smestaj`, `/en/accommodation`, `/hu/szallas`, `/ru/accommodation`

**Purpose:** indexable accommodation catalog.

**Evidence:** locale accommodation page files and `AccommodationCard.tsx`.

- H1: localized offer title.
- H3: each unit name.
- Title: localized accommodation title.
- Description: localized accommodation description.
- Canonical: preferred locale accommodation path.
- `hreflang`: sr/en/hu/ru.
- Open Graph: page title/type/url.
- Twitter: absent.
- Images: unit card main image has unit name alt text.
- Internal links: Booking.com external links and home contact links.

**Correctly implemented:**

- unique accommodation-page metadata versus home and gallery;
- visible unit names, bed configurations, and capacities;
- direct external booking and inquiry actions.

**Confirmed issues:**

- all twelve units are cards and no dedicated canonical unit URL exists;
- no descriptive paragraph for each unit or the overall property;
- no room amenities, floor area, bathroom details, photos with unique context, or availability/pricing;
- there is no accommodation breadcrumb or visible structured heading hierarchy beyond H1/H3.

**POTENTIAL ISSUE:** thin indexable value per locale if all locale versions contain nearly the same source facts and little unique body copy.

### `/sr/galerija`, `/en/gallery`, `/hu/galeria`, `/ru/gallery`

**Purpose:** property photo gallery.

**Evidence:** locale gallery page files and `GalleryGrid.tsx`.

- H1: localized Gallery.
- Title: localized gallery title.
- Description: localized gallery description.
- Canonical: preferred locale gallery path.
- `hreflang`: sr/en/hu/ru.
- Open Graph: page title/type/url.
- Twitter: absent.
- Content: twenty gallery image entries.
- Alt text: translated generic phrase “Fotografija vile Vila Boska,” “Vila Boska villa photograph,” etc.

**Correctly implemented:** gallery route, H1, card access, lightbox controls, and image sizing.

**Confirmed issue:** image alt text is repetitive and does not communicate each photo’s subject.

**POTENTIAL ISSUE:** gallery pages have little indexable text beyond the heading and image set.

### Alias route pages

The alias route files under `accommodation`, `smestaj`, `szallas`, `gallery`, `galerija`, and `galeria` render the same content and use the same page metadata helper. Redirect rules point aliases to the preferred path.

**CONFIRMED SOURCE ISSUE:** duplicate route files create duplicate route risk until redirects are confirmed at production.

**NOT VERIFICABLE:** actual 301/308 status and no redirect loops.

## 4. Brand SEO analysis — Vila Boska Palić

### Brand consistency

The brand is consistently written as **Vila Boska** or **Vila Boska Palić** in visible copy and metadata.

Evidence:

- header: “VILA BOSKA” / “PALIĆ”;
- footer: “Vila Boska” / “Palić”;
- home H1: “Vila Boska Palić”;
- metadata: “Vila Boska Palić”;
- contact address: “Vila Boska Palić”;
- Booking.com external name: “Vila Boska Palic”.

An accentless spelling appears in the English and translated about copy as “Vila Boska Palic,” but the primary brand and metadata use Palić. This is a potential normalization issue for citations and older external listings rather than a source-visible title duplication.

### Brand signals

**Implemented correctly:**

- recognizable brand in navigation and footer;
- brand in home H1;
- brand in page titles;
- brand in visible about and contact copy;
- direct Instagram and Facebook links;
- Booking.com external listing link;
- official email and phone links.

**Missing or weak:**

- no Organization or LodgingBusiness JSON-LD;
- no visible brand/About-Us description with official-site language;
- no internal link to social profiles from the footer? Footer has links, yes;
- no anchor text-based brand link in a footer beyond the logo text;
- no Wikidata/knowledge-panel links or sameAs schema;
- no verified review or guest-testimonial component.

**Assessment:** the source provides coherent basic brand identity, but it does not yet establish a strongly machine-readable official business entity.

## 5. Local SEO and business entity signals

### NAP and location

**Evidence:** `src/components/contact/ContactSection.tsx`, `messages/*.json`, `src/i18n/seo-metadata.ts`.

- Address: `Vila Boska Palić, Vikend Naselje 280, 24413 Palić, Serbia`
- Phone: `+381 65 552 7704`
- Phone: `+381 65 375 3834`
- Email: `vilaboska@gmail.com`
- Local reference: Palić and Lake Palić
- Google Maps embed and directions/search links

**IMPLEMENTED CORRECTLY:** address and contact details are consistent across the locale message files and the contact section.

**POTENTIAL ISSUE:** the exact address field formatting is not represented in structured data.

**NOT VERIFIABLE:** whether the address and phone numbers match current Google Business Profile, Booking.com, Facebook, or owner records.

### Local business schema

No JSON-LD local business schema was found. This is a **CONFIRMED ISSUE** relative to local search entity clarity, although schema is not guaranteed to affect rankings or rich results.

### Maps and geographic content

The site includes a Google Maps iframe and external search/directions links. This is useful for users. The source does not include latitude/longitude properties.

**Potential issue:** the source does not visibly explain Palić as part of the City of Subotica or offer a locally relevant area guide. It does state Palić and Lake Palić.

## 6. Structured data and schema

**Search result:** no `<script type="application/ld+json">`, schema.org URL, or JSON-LD object was found in the inspected source.

### Appropriate types for the accommodation

The project could consider `LodgingBusiness`, `Hotel`, or a more specific lodging subtype as appropriate to owner-confirmed facts. `WebSite`, `WebPage`, `Organization`, and `BreadcrumbList` could also be appropriate. However, these are recommendations, not existing implementations.

No review, rating, price, availability, opening-hours, or inventory fact should be marked up until owner-verified and consistent with visible content.

## 7. Content SEO analysis

### Existing topics

The site clearly covers:

- Vila Boska Palić;
- Palić accommodation;
- individual unit names and capacities;
- Lake Palić proximity;
- parking;
- Wi-Fi;
- pool;
- restaurant/bar/garden/terrace and other claimed facilities;
- direct inquiries and Booking.com.

### Missing contextual content

- no area or Palić attractions landing copy;
- no section about check-in/check-out or house rules;
- no detailed room amenities page;
- no check-in or arrival information;
- no family suitability or accessibility information;
- no verified local attractions and distances;
- no privacy page;
- no about property history or owner identity;
- no source citation or owner verification for facility claims.

### Content quality assessment

**Potential issue:** the about copy appears to be a property-description style passage that is repeated across localized pages. The unit data is useful but shallow.

**Potential issue:** content could fail to satisfy the informational needs of guests searching for Palić attractions, parking, family facilities, or specific room amenities if no substantive detail is added.

**Recommended improvement:** expand only factual, useful guest information, with owner verification. Do not create keyword-stuffed destination pages or unsupported unit descriptions.

## 8. Internal linking and site structure

### Navigation

The header links to:

- about (`/{locale}#about`);
- accommodation;
- gallery;
- contact (`/{locale}#contact`);
- localized alternates.

The mobile menu exposes the same primary destinations.

The footer repeats all primary links and has Instagram/Facebook links.

### Accommodation links

The featured accommodation section links to the full accommodation page. Cards open dialogs and provide external Booking.com and inquiry links. The inquiry link includes `?unit=<slug>#contact-form`.

### Internal linking gaps

- no breadcrumbs;
- no accommodation-to-accommodation links;
- no unique unit URLs;
- no contact page of its own;
- no privacy page;
- no explicit area-attractions page;
- no text-based footer address or brand link to a route beyond section anchors.

**IMPLEMENTED CORRECTLY:** primary pages are discoverable from navigation and key home sections.

**POTENTIAL ISSUE:** alias route redirects and the lack of dedicated unit routes reduce crawlable unit detail.

## 9. Image SEO

### Implementation

`next/image` is used for the hero, about image, gallery, previews, accommodation cards, and lightboxes. The hero has `priority`; responsive `sizes` are supplied in most major components.

**Evidence:** `src/components/sections/HeroSection.tsx`, `src/components/sections/AboutSection.tsx`, `src/components/gallery/GalleryGrid.tsx`, `src/components/accommodation/AccommodationCard.tsx`, `src/data/image-manifest.ts`.

### Alt text

- Hero alt text is meaningful.
- About image alt text is meaningful.
- Accommodation card alt text uses the unit name.
- Accommodation detail alt text combines unit name and photo number.
- Gallery image alt text is the same generic phrase for every image.
- Gallery preview alt text is also generic.

**CONFIRMED ISSUE:** generic and repetitive gallery alt text limits image context.

**IMPLEMENTED CORRECTLY:** decorative thumbnails in the accommodation modal use `alt=""`, and content images are not missing alt attributes.

### File names

Many filenames are descriptive or camera identifiers such as `OG__0006.jpg`. Some are WhatsApp timestamps and generic filenames, which do not provide keyword or subject context.

**POTENTIAL ISSUE:** file names have limited SEO and maintainability value, although URL filenames do not determine ranking.

### Format and optimization

Source contains 99 JPEG files. Next.js can optimize compatible images at runtime, but exact delivered formats, compression, CDN caching, source dimensions, and original oversized assets were not verified.

### Layout and loading

The hero uses `fill` and is prioritized. Gallery grids have fixed/defined heights in some components. Accommodation and gallery lightboxes use `fill` with parent dimensions.

**POTENTIAL ISSUE:** large full-resolution source images can contribute to LCP or bandwidth if optimization/caching is weak.

## 10. Performance and Core Web Vitals potential

### Potential strengths

- `next/image` is widely used;
- hero image has priority;
- below-fold gallery images use lazy-loading defaults;
- responsive `sizes` are used for major image components;
- core page layout appears server-rendered;
- no third-party analytics or script library was found.

### Potential risks

- 99 local JPEG images, roughly 21.7 MB on disk;
- gallery page renders twenty images;
- accommodation page renders twelve cards and entire galleries inside client-dialog state;
- the Google Maps iframe is lazy loaded;
- all locale message files are loaded for the active locale;
- no explicit font loading was found;
- no explicit cache/compression/CDN configuration was found;
- no explicit security or performance headers were found.

### Core Web Vitals

**NOT VERIFICABLE FROM CODE ALONE:** LCP, INP, CLS, TTFB, real mobile/desktop behavior, and PageSpeed data.

Potential CLS areas include the hero fill container and fixed-height image containers. Potential LCP area is the priority hero image.

## 11. Mobile SEO and accessibility

### Responsive and semantic implementation

- Tailwind responsive classes are used across navigation and sections.
- The layout includes server-rendered `<main>`, `<section>`, `<nav>`, and `<footer>` elements.
- The mobile menu and dialog controls have ARIA labels and expanded state.
- The Google Map iframe has a localized title.
- The accommodation and gallery dialogs use `role="dialog"` and `aria-modal`.
- Form fields have labels and error messages.

### Potential mobile issues

- the desktop/mobile breakpoint for navigation is `xl`; behavior should be tested on actual mobile devices;
- the mobile menu is stateful and does not trap focus;
- the accommodation/lightbox dialogs do not visibly trap focus;
- no skip-to-content link was found;
- no visible privacy-page link is present;
- no form `aria-describedby` linkage was found for every error.

These accessibility observations are not automatically search-ranking issues, but they affect usability and crawl understanding.

## 12. External verification limitations

The following cannot be completed from source:

| Item | Required verification |
|---|---|
| Live DNS and hosting status | Registrar/DNS console and production HTTP check |
| HTTP-to-HTTPS redirect | `curl -I` or browser network inspection |
| www vs. non-www redirect | Production redirect test |
| Final sitemap and robots availability | Fetch live `/robots.txt` and `/sitemap.xml` |
| Final canonical response behavior | Fetch live canonical and alias URLs |
| Google indexing status | Google Search Console URL inspection |
| Google-selected canonical | Search Console and live search checks |
| Googlebot crawl behavior | Search Console crawl stats and server logs |
| Search rankings | Search Console and controlled SERP monitoring |
| Search queries/impressions/clicks | Google Search Console |
| Google Analytics and conversions | Analytics property access and owner approval |
| Google Business Profile | Google Business Profile owner access |
| Local pack and Maps visibility | Owner/third-party local SEO verification |
| Business category/profile facts | Google Business Profile owner confirmation |
| Rich result eligibility | Google Rich Results Test and Search Console |
| Backlinks | Ahrefs, Semrush, Majestic, or GSC Links |
| Actual Core Web Vitals | CrUX and PageSpeed or real-user analytics |
| Server cache/compression/headers | Live response-header inspection |
| Contact email delivery | Owner test and Resend dashboard/logs |
| Resend sender/domain authentication | DNS/SPF/DKIM verification |
| Privacy consent compliance | Legal/owner review |
| External brand citations | Search and third-party listing review |
| Review profile | Google/Booking/owner-account verification |
| Distance, amenity, inventory facts | Owner or documented source confirmation |

## 13. Evidence and file references

### Source and architecture

| Classification | Evidence |
|---|---|
| IMPLEMENTED CORRECTLY | `package.json` declares Next.js 16, React 19, `next-intl`, Resend, Zod, and form packages |
| IMPLEMENTED CORRECTLY | `src/app/[locale]/layout.tsx` server-renders `<html lang={locale}>` and loads localized messages |
| IMPLEMENTED CORRECTLY | `src/i18n/routing.ts` defines four locales and required locale prefixes |

### Canonical, sitemap, and robots

| Classification | Evidence |
|---|---|
| IMPLEMENTED CORRECTLY | `src/i18n/seo-metadata.ts` generates canonical and `alternates.languages` metadata |
| IMPLEMENTED CORRECTLY | `src/app/sitemap.ts` includes twelve preferred locale/page URLs and language alternates |
| IMPLEMENTED CORRECTLY | `src/app/robots.ts` allows all crawlers and points to sitemap |
| POTENTIAL ISSUE | `src/i18n/locale-paths.ts` creates duplicate route aliases; `next.config.ts` contains redirects, but live redirect status is not verifiable |

### Metadata and social

| Classification | Evidence |
|---|---|
| IMPLEMENTED CORRECTLY | `generateMetadata` functions exist on home, accommodation, and gallery pages |
| CONFIRMED ISSUE | `src/i18n/seo-metadata.ts` does not set `openGraph.description`, `openGraph.images`, or Twitter metadata |
| POTENTIAL ISSUE | Home layout sets a shared Open Graph title/type but no image or description |

### Pages

| Classification | Evidence |
|---|---|
| IMPLEMENTED CORRECTLY | Home has one H1 in `src/components/sections/HeroSection.tsx` |
| IMPLEMENTED CORRECTLY | Accommodation and gallery routes have a single H1 in their page components |
| CONFIRMED ISSUE | Accommodation units have no dedicated page files or routes; only modal details in `AccommodationCard.tsx` |
| CONFIRMED ISSUE | Gallery alt text is generic and repeated in `GalleryGrid.tsx` and `GalleryPreviewSection.tsx` |

### Brand and local entity

| Classification | Evidence |
|---|---|
| IMPLEMENTED CORRECTLY | Header and footer consistently display Vila Boska/Palić |
| IMPLEMENTED CORRECTLY | Contact section exposes current address and two phone numbers in source |
| CONFIRMED ISSUE | No JSON-LD business or lodging schema found |
| NOT VERIFICABLE | Address, phone, facility, and inventory facts require owner and external-profile verification |

### Contact implementation

| Classification | Evidence |
|---|---|
| CONFIRMED ISSUE | `src/app/api/contact/route.ts` interpolates visitor fields into email HTML without visible escaping |
| IMPLEMENTED CORRECTLY | Client and API validate unit, capacity, email, message, and consent |
| POTENTIAL ISSUE | In-memory rate-limit map is process-local and may reset or differ across server instances |
| CONFIRMED ISSUE | Consent copy references a privacy policy but no privacy policy URL/page was found |

### Analytics

| Classification | Evidence |
|---|---|
| CONFIRMED ISSUE | No analytics or conversion implementation was found |
| NOT VERIFICABLE | Search Console setup, Analytics data, and conversion values cannot be checked from source |

## 14. Priority matrix

| Priority | Issue/Observation | Evidence | Potential Impact | Recommended Action | Verification Required |
|---|---|---|---|---|---|
| P1 | No machine-readable local/lodging entity | No JSON-LD or organization/lodging types in source | Weaker structured business and property signals | Add owner-verified `LodgingBusiness` or appropriate subtype plus `WebSite`, `WebPage`, and consistent contact properties | Validate entity facts and rich-result eligibility externally |
| P1 | Live domain/DNS and canonical behavior | Source origin is `https://www.vilaboska.com`; no repository DNS/hosting config | Crawler access and canonical consolidation cannot be assured | Confirm DNS, TLS, host redirect, and production routes before indexing work | DNS, HTTP, redirect, robots, and sitemap tests |
| P1 | No social image/Twitter metadata | Shared metadata lacks image and Twitter fields | Weak sharing previews and missing social context | Add an accurate OG/Twitter image and localized descriptions | Validate previews on social platforms |
| P1 | Accommodation units lack dedicated URLs | Twelve units rendered through one page/client modal | Limited crawlable unit detail and topical depth | Add dedicated owner-approved unit pages or at minimum preserve crawlable detail anchors/content | Test indexability and internal links |
| P2 | Generic repeated gallery alt text | `GalleryGrid.tsx` and preview use one translation per all images | Weaker image comprehension and accessibility | Add specific, useful alt text for each image or remove alt text for purely decorative repetition | Visual review |
| P2 | Thin accommodation and destination content | Cards contain names, beds, and capacity; no descriptive amenities paragraphs | Guests receive limited useful property context | Add factual, useful amenity, room, arrival, and Palić-area information | Owner fact verification |
| P2 | No privacy page | Consent copy exists with no privacy URL/page | User trust and consent implementation risk | Create and link an accurate privacy page | Legal/owner review |
| P2 | No analytics/conversion setup | No Gtag/GA/Search Console implementation found | Organic and inquiry performance cannot be measured | Add only privacy-conscious analytics and Search Console verification | Analytics/account validation |
| P2 | External profile and NAP facts unverified | Address/phone are source values only | Inconsistent local entity citations | Reconcile with owner records and verified listings | Google Business Profile and directory review |
| P2 | Alias route/live redirect status not verified | Redirect rules exist in `locale-paths.ts`/`next.config.ts` | Duplicate routes or redirect chains if misconfigured | Test live status codes, canonical headers, query handling, and trailing slashes | Production HTTP test |
| P3 | `lastModified: new Date()` in sitemap | Dynamic sitemap generates a runtime date | Sitemaps may report inaccurate freshness | Use actual content/data modification dates | Build/deployment validation |
| P3 | Large image source library | 99 JPEG files totaling about 21.7 MB on disk | Potential bandwidth and performance impact | Audit delivered formats/sizes and prioritize largest LCP/LCP-adjacent images | Lighthouse/PageSpeed/real-user testing |
| P3 | No breadcrumbs | No breadcrumb component or schema | Slightly weaker hierarchy and internal context | Add visible, site-wide breadcrumbs where useful | Deployment/accessibility test |
| INFO | Russian locale is implemented | Four locale message files and locale routes exist | Adds maintenance and translation workload | Continue only if visitor demand/support is intentional | Owner and Search Console demand review |
| INFO | No visible indexes or tests | No test/spec files found under `src` | SEO route regressions may go untested | Add redirects, metadata, and sitemap route checks | Build/test suite |

## 15. Audit limitations and external verification

The audit is complete as a repository-level review, but the following external requirements remain:

- confirm live DNS and production deployment;
- fetch live robots, sitemap, canonical, hreflang, redirects, status codes, headers, and 404 behavior;
- verify Google indexing and Search Console;
- verify Google-selected canonical and actual rich-result eligibility;
- verify real Core Web Vitals;
- verify analytics and conversion delivery;
- verify owner-confirmed business facts and Google Business Profile;
- verify third-party listings and backlink profile;
- verify production contact delivery and anti-abuse behavior;
- verify image optimization and source asset sizes after deployment.

## Inspected files

Primary files inspected:

- `AGENTS.md`
- `package.json`
- `next.config.ts`
- `tsconfig.json`
- `src/app/(root)/layout.tsx`
- `src/app/(root)/page.tsx`
- `src/app/[locale]/layout.tsx`
- `src/app/[locale]/page.tsx`
- `src/app/[locale]/accommodation/page.tsx`
- `src/app/[locale]/smestaj/page.tsx`
- `src/app/[locale]/szallas/page.tsx`
- `src/app/[locale]/gallery/page.tsx`
- `src/app/[locale]/galerija/page.tsx`
- `src/app/[locale]/galeria/page.tsx`
- `src/app/robots.ts`
- `src/app/sitemap.ts`
- `src/app/api/contact/route.ts`
- `src/app/globals.css`
- `src/i18n/routing.ts`
- `src/i18n/request.ts`
- `src/i18n/locale-paths.ts`
- `src/i18n/seo-metadata.ts`
- `src/data/site.ts`
- `src/data/accommodations.ts`
- `src/data/image-manifest.ts`
- `src/components/layout/Header.tsx`
- `src/components/layout/Footer.tsx`
- `src/components/sections/HeroSection.tsx`
- `src/components/sections/AboutSection.tsx`
- `src/components/sections/FeaturedAccommodationSection.tsx`
- `src/components/sections/GalleryPreviewSection.tsx`
- `src/components/accommodation/AccommodationCard.tsx`
- `src/components/accommodation/AccommodationGrid.tsx`
- `src/components/gallery/GalleryGrid.tsx`
- `src/components/gallery/Lightbox.tsx`
- `src/components/contact/ContactSection.tsx`
- `src/components/contact/ContactForm.tsx`
- `messages/sr.json`
- `messages/en.json`
- `messages/hu.json`
- `messages/ru.json`

The repository image directory was inventory-counted. No build, installation, deployment, DNS, Search Console, analytics, or external account access was performed.
