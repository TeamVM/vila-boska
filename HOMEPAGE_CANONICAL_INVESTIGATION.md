# Homepage and Canonical Domain Investigation

**Investigation date:** 29 November 2026  
**Scope:** Read-only inspection of current source and live HTTP responses for `www.vilaboska.com`, `vilaboska.com`, and `vila-boska.vercel.app`. No source, configuration, DNS, or deployment settings were changed.

## Executive summary

The custom domain is consistently identified in the site's canonical metadata, Open Graph URL, robots output, and sitemap as `https://www.vilaboska.com`. The apex domain `https://vilaboska.com` redirects to the `www` host.

However, `https://vila-boska.vercel.app` **does not redirect to the custom domain**. It independently serves the same localized website with successful `200` responses on tested page URLs. Its pages have cross-domain canonical and Open Graph URLs pointing to the matching `www.vilaboska.com` pages; its robots file and sitemap also point to the custom domain. This is a strong canonical preference signal, but canonical tags do not prevent the Vercel hostname from serving duplicate content or guarantee which URL a search engine selects.

The root `/` on both `www.vilaboska.com` and the Vercel host returns a `307 Temporary Redirect` to `/sr`. The root does not render a separate homepage and the redirect is not language-negotiated: a request with `Accept-Language: en-US` still reaches `/sr`. `/sr` returns `200` and has its own canonical, `hreflang`, and sitemap entry. The root response contains no HTML metadata because it redirects.

There is no conflicting `/` versus `/sr` canonical or sitemap entry in the tested implementation: `/sr` is the canonical Serbian homepage and only `/sr` is listed as the Serbian home URL. The unresolved concern is the live duplicate Vercel hostname, where internal relative links continue navigation on the Vercel host even though canonical signals name the custom domain.

## Findings

### 1. Does the Vercel domain serve the site independently?

**CONFIRMED — yes.** It is an independently accessible hostname, not a redirect-only alias.

Live checks on 29 November 2026:

| Requested URL | Final URL | Final status | Redirects |
|---|---|---:|---:|
| `https://vila-boska.vercel.app/` | `https://vila-boska.vercel.app/sr` | 200 | 1 |
| `https://vila-boska.vercel.app/sr` | `https://vila-boska.vercel.app/sr` | 200 | 0 |
| `https://vila-boska.vercel.app/en` | `https://vila-boska.vercel.app/en` | 200 | 0 |
| `https://vila-boska.vercel.app/hu` | `https://vila-boska.vercel.app/hu` | 200 | 0 |
| `https://vila-boska.vercel.app/ru` | `https://vila-boska.vercel.app/ru` | 200 | 0 |
| `https://vila-boska.vercel.app/sr/smestaj` | Same URL | 200 | 0 |
| `https://vila-boska.vercel.app/en/gallery` | Same URL | 200 | 0 |

This confirms the Vercel host can serve pages without sending the browser to the custom domain. It can therefore be a duplicate host from a user and crawler perspective, even though its pages declare another canonical.

**Source context:** `src/app/(root)/page.tsx` redirects `/` to `/sr`. The localized page routes are implemented under `src/app/[locale]/`. The source has no host-conditional redirect for `vila-boska.vercel.app`.

### 2. Do Vercel pages declare canonicals on the custom domain?

**CONFIRMED — yes, on tested pages.**

Example response from `https://vila-boska.vercel.app/sr`:

```html
<link rel="canonical" href="https://www.vilaboska.com/sr"/>
<meta property="og:url" content="https://www.vilaboska.com/sr"/>
```

Tested canonical and Open Graph URL values:

| Vercel page | Canonical and `og:url` |
|---|---|
| `/sr` | `https://www.vilaboska.com/sr` |
| `/en` | `https://www.vilaboska.com/en` |
| `/hu` | `https://www.vilaboska.com/hu` |
| `/ru` | `https://www.vilaboska.com/ru` |
| `/sr/smestaj` | `https://www.vilaboska.com/sr/smestaj` |
| `/en/gallery` | `https://www.vilaboska.com/en/gallery` |

The localized page responses also had the expected HTML language attributes (`sr`, `en`, `hu`, `ru`).

**Source evidence:**

- `src/data/site.ts` sets `SITE_ORIGIN` to `https://www.vilaboska.com`.
- `src/app/[locale]/layout.tsx` uses that origin as `metadataBase`.
- `src/i18n/seo-metadata.ts` builds canonical and Open Graph URLs from preferred localized paths.

**Interpretation:** these are consistent cross-domain canonical declarations. A canonical is a search-engine signal, not an access restriction or guaranteed canonical selection. The Vercel responses remain fetchable and can still be indexed or selected differently by a search engine.

### 3. What do the Vercel robots file and sitemap say?

Both `https://vila-boska.vercel.app/robots.txt` and `https://www.vilaboska.com/robots.txt` returned `200` and contained:

```text
User-Agent: *
Allow: /
Host: https://www.vilaboska.com
Sitemap: https://www.vilaboska.com/sitemap.xml
```

The sitemap endpoint returned `200` from both tested hosts. Both responses listed the same 12 URLs, and every `<loc>` used the `https://www.vilaboska.com` origin:

- `/sr`, `/en`, `/hu`, `/ru`
- `/sr/smestaj`, `/en/accommodation`, `/hu/szallas`, `/ru/accommodation`
- `/sr/galerija`, `/en/gallery`, `/hu/galeria`, `/ru/gallery`

The sitemap language alternates also pointed to custom-domain URLs. No Vercel-origin URL was present in the sitemap sample.

**Source evidence:** `src/app/robots.ts`, `src/app/sitemap.ts`, and `src/i18n/locale-paths.ts`.

**Assessment:** robots and sitemap reinforce the custom domain as preferred. `Host` in robots is not a redirect directive and does not by itself consolidate hostnames.

### 4. What happens on `/` versus `/sr`?

Live response headers:

| Requested URL | First response | `Location` | Result |
|---|---:|---|---|
| `https://www.vilaboska.com/` | 307 Temporary Redirect | `/sr` | `https://www.vilaboska.com/sr` returns 200 |
| `https://vila-boska.vercel.app/` | 307 Temporary Redirect | `/sr` | `https://vila-boska.vercel.app/sr` returns 200 |

The `/` route does not render its own page. `src/app/(root)/page.tsx` calls Next.js `redirect("/sr")`, which matches the observed temporary redirect behavior.

A request to the custom-domain root with `Accept-Language: en-US,en;q=0.9` still redirected to `/sr`. This indicates that the tested root behavior is the explicit Serbian redirect, not locale detection.

The apex domain has an additional host redirect:

| Requested URL | First response | `Location` | Subsequent result |
|---|---:|---|---|
| `https://vilaboska.com/` | 308 Permanent Redirect | `https://www.vilaboska.com/` | Then 307 to `/sr`, final 200 |

Thus apex `/` currently takes two redirects to arrive at the Serbian homepage. The `www` root takes one.

### 5. Are `/` and `/sr` signals conflicting?

**No conflict was found in the inspected source or tested output.**

- `/` redirects to `/sr`, rather than rendering an independent indexable page.
- The redirect target is relative (`/sr`), preserving whichever hostname handled `/`.
- `/sr` returns `200` and declares `https://www.vilaboska.com/sr` as canonical.
- `/sr` has language alternates for the four preferred custom-domain home URLs.
- The sitemap lists `/sr` as the Serbian homepage; it does not list `/`.
- Header and footer home links use locale paths such as `/sr`, `/en`, `/hu`, and `/ru`, not `/`.

One nuance: when the same application is requested on the Vercel hostname, the root redirect and ordinary internal links remain on that host because paths are relative. The resulting Vercel `/sr` page still declares the `www` canonical. This is internally consistent as a cross-domain canonical signal, but it does not physically consolidate navigation or requests onto the custom domain.

### 6. Does the implementation consistently prefer `https://www.vilaboska.com`?

**Yes for canonical and discovery signals; not for redirect enforcement on the Vercel hostname.**

| Signal | Current behavior |
|---|---|
| `SITE_ORIGIN` | `https://www.vilaboska.com` |
| `metadataBase` | Uses `SITE_ORIGIN` |
| Canonical on localized pages | Absolute `www.vilaboska.com` URL |
| Open Graph URL | Absolute `www.vilaboska.com` URL |
| `hreflang` URLs | `www.vilaboska.com` URLs |
| Robots sitemap and host values | `www.vilaboska.com` |
| Sitemap `<loc>` and alternates | `www.vilaboska.com` |
| Apex custom domain | 308 redirect to `www` |
| `www` root | 307 redirect to `/sr` |
| Vercel hostname | No redirect to custom domain; serves content and uses relative same-host links |

Conclusion: the app consistently **declares** `www.vilaboska.com` as its preferred domain, and the apex custom domain redirects there. It does **not** consistently force all visitors and crawlers off the Vercel domain.

## Potential SEO implications

1. **Duplicate host exposure:** the Vercel hostname returns complete pages with `200` responses. Cross-domain canonicals, the custom-domain sitemap, and custom-domain `hreflang` signals are present, but do not prevent crawling or guarantee canonical selection.
2. **Navigation remains on Vercel:** relative links are rendered as paths (for example `/en/accommodation`). When followed from the Vercel host, they continue to use `vila-boska.vercel.app`.
3. **Temporary root redirects:** `/` uses a 307. It currently produces the intended user destination, but is not a permanent redirect declaration. This is separate from the canonical on `/sr`.
4. **Extra apex redirect hop:** `vilaboska.com/` first redirects to `www` and then to `/sr`.
5. These observations do not prove any ranking, indexing, or traffic impact. Search Console is needed to see which host and canonical Google selected.

## Recommended verification / decision points

No changes were made. If the Vercel hostname is not intended as a public alternative, decide with the deployment owner whether it should be restricted or redirected to the custom domain. Then verify:

- Vercel hostname response status and `Location` behavior;
- final canonical values on all supported pages;
- internal links from both hosts;
- Google Search Console URL inspection for representative Vercel and custom-domain URLs;
- Google-selected canonical and index coverage after any deployment decision.

If both hosts intentionally remain reachable, retain consistent canonical, sitemap, and language-alternate signals and monitor how search engines select canonical URLs.

## Limitations

- Production checks are a snapshot from 29 November 2026; deployment, edge, or DNS behavior can change.
- A `200` response and canonical element are observed behavior, not proof of Google indexing or canonical selection.
- No Search Console, analytics, DNS management, Vercel account, or deployment settings were accessed.
- This investigation does not test every route, redirect alias, user agent, geographic edge, or cache state.
