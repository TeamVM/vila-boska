# Vercel Production Domain Redirect Plan

**Prepared:** 29 November 2026  
**Mode:** Read-only investigation and proposal. No code, configuration, DNS, Vercel settings, or deployment was changed.

## Executive recommendation

The public hostname `https://vila-boska.vercel.app` currently serves production content independently. To consolidate requests onto `https://www.vilaboska.com`, use one of the following approaches:

1. **Preferred if the Vercel dashboard allows it:** configure `vila-boska.vercel.app` as a domain redirect to `www.vilaboska.com` in **Project Settings → Domains**. This is a platform-level redirect and avoids application execution. Vercel documents project domain redirects generally, but this investigation cannot confirm that its UI permits the automatically assigned `.vercel.app` domain as a redirect source or how that specific redirect handles paths and queries. Verify that option and behavior in the project dashboard before relying on it.
2. **Supported source-controlled fallback:** add an exact-host, permanent redirect rule to the existing `redirects()` function in `next.config.ts`. Next.js 16.4.6 supports `has` matching on `host`; configured redirects support wildcard paths, pass query values through, and use HTTP 308 when `permanent: true`.

Do **not** configure both mechanisms at once. Choose one redirect owner to avoid unnecessary hops and make the live behavior easier to diagnose. Do not remove the Vercel domain or alter DNS merely to achieve this redirect; keeping it assigned allows it to return the redirect.

The recommended source-controlled rule should run before the existing localized-slug redirects. A specific root rule can send Vercel `/` directly to the existing Serbian homepage `/sr`, preserving the current default-locale result while avoiding the present extra root hop. The `www` root remains untouched.

## 1. Repository and deployment configuration inspected

| Area | Finding |
|---|---|
| Next.js | `package.json` declares `^16.4.6`; `package-lock.json` resolves `next` to **16.4.6** |
| Router | App Router under `src/app`, with locale routes under `src/app/[locale]` |
| Internationalization | `next-intl`; locales are `sr`, `en`, `hu`, and `ru`, with explicit prefixes |
| Existing config | `next.config.ts` wraps the Next config with the `next-intl` plugin |
| Existing redirects | `next.config.ts` returns `localizedRouteRedirects`, which maps non-preferred accommodation/gallery slugs to preferred slugs |
| Middleware/Proxy | No `middleware.ts` or `proxy.ts` was found in the repository |
| Vercel config file | No `vercel.json` or `vercel.ts` was found |
| Vercel account settings | Not accessed; domain assignment, production branch, domain redirect controls, and preview protection cannot be verified from repository files |

Relevant source files:

- `package.json`
- `package-lock.json`
- `next.config.ts`
- `src/i18n/routing.ts`
- `src/i18n/locale-paths.ts`
- `src/app/(root)/page.tsx`
- `src/app/[locale]/layout.tsx`
- `src/data/site.ts`

### Current redirect and preferred-domain behavior

- `src/data/site.ts` defines `SITE_ORIGIN = "https://www.vilaboska.com"`.
- `src/app/[locale]/layout.tsx` sets `metadataBase` using that origin.
- `src/i18n/seo-metadata.ts` builds canonical URLs, Open Graph URLs, and language alternates on the custom `www` host.
- `src/app/sitemap.ts` emits sitemap URLs and language alternates on the custom `www` host.
- `src/app/robots.ts` allows crawling and points to `https://www.vilaboska.com/sitemap.xml`.
- `src/app/(root)/page.tsx` calls `redirect("/sr")`; observed production behavior is a temporary 307 to `/sr`.
- `src/i18n/locale-paths.ts` defines the current permanent localized route redirects.
- The custom apex `https://vilaboska.com` already redirects to `https://www.vilaboska.com` with HTTP 308, as observed in the supplied production tests and the prior investigation.

No host-specific redirect from `vila-boska.vercel.app` exists in the inspected source. The Vercel host therefore continues to serve pages with 200 responses. Its pages declare custom-domain canonical and Open Graph URLs, but those declarations do not themselves redirect requests.

## 2. Recommended source-controlled implementation

If a Vercel dashboard domain redirect is not available for the assigned `.vercel.app` hostname, the safest in-repository implementation point is the existing `redirects()` function in **`next.config.ts`**.

Next.js 16.4.6's installed documentation explicitly supports:

- `has` conditions with `type: "host"`;
- wildcard path parameters such as `/:path*`;
- query-string passthrough on redirects;
- `permanent: true` producing a 308;
- configured redirects before route/file matching.

### Proposed `next.config.ts` shape

This is a proposal only; it has **not** been applied:

```ts
async redirects() {
  return [
    {
      source: "/",
      has: [{ type: "host", value: "vila-boska.vercel.app" }],
      destination: "https://www.vilaboska.com/sr",
      permanent: true,
    },
    {
      source: "/:path*",
      has: [{ type: "host", value: "vila-boska.vercel.app" }],
      destination: "https://www.vilaboska.com/:path*",
      permanent: true,
    },
    ...localizedRouteRedirects,
  ];
},
```

This belongs inside the existing `nextConfig` object, replacing the current `redirects()` body while keeping the `next-intl` plugin wrapper and the existing localized redirect list.

### Why the root has a specific rule

The generic wildcard preserves a request path, so Vercel `/en` maps to custom `/en`. If applied to `/`, it would first redirect to custom `/`, where the existing root page would then issue a 307 to `/sr`. The proposed exact-root rule instead sends Vercel `/` directly to custom `/sr`.

This keeps the site's current default Serbian landing behavior; it does not add locale detection or change what `www.vilaboska.com/` does. It also lets Next.js' documented query passthrough carry a root query directly to `/sr`.

If strict root-path preservation is preferred over minimizing the redirect chain, omit the exact-root rule. Then Vercel `/` should redirect to custom `/`, followed by the existing custom-root redirect to `/sr`; verify whether the root query survives the existing `redirect("/sr")` behavior.

## 3. Path, query, locale, and slash behavior

### Paths and localized routes

The wildcard route captures the remainder of the path and forwards it to the same path on the custom domain:

| Vercel request | Expected first redirect destination |
|---|---|
| `/sr` | `https://www.vilaboska.com/sr` |
| `/en/accommodation` | `https://www.vilaboska.com/en/accommodation` |
| `/hu/szallas` | `https://www.vilaboska.com/hu/szallas` |
| `/ru/gallery` | `https://www.vilaboska.com/ru/gallery` |
| `/sr/accommodation` (alias) | `https://www.vilaboska.com/sr/accommodation`, then the existing alias redirect should resolve it to `/sr/smestaj` |
| `/api/contact` | `https://www.vilaboska.com/api/contact` |
| `/_next/...` or a public image path | Same path on the custom host |

Putting the host redirect first means a localized alias is moved to the custom host before the existing locale-slug redirect is applied. That can result in two 308 responses for an alias, but the requests converge on the custom host and do not loop.

### Query strings

Next.js documents that query values are passed through to the redirect destination. For example:

```text
https://vila-boska.vercel.app/en?campaign=qa
  -> 308 Location: https://www.vilaboska.com/en?campaign=qa
```

The proposed root-specific rule targets `/sr` directly, so a root query should also be passed to that destination. Verify the actual `Location` header with encoded, repeated, and empty query parameters if the application depends on them.

The existing localized-slug redirects also use Next.js redirects; verify that a query survives both the host redirect and a subsequent alias redirect.

URL fragments such as `#section` are not sent in HTTP requests and cannot be copied by a server redirect. Browsers may retain fragments in some redirect cases, but do not rely on this without browser testing.

### Trailing slashes

There is no `trailingSlash` setting in `next.config.ts`, so the project uses Next.js' default trailing-slash behavior. The proposed path redirect should carry the requested path; Next.js/Vercel may then normalize a trailing slash to the no-slash route. Test both `/en` and `/en/` after deployment. Depending on normalization order, the slash form may require an additional redirect; it should end at `https://www.vilaboska.com/en`, not return to Vercel or loop.

### HTTP methods and API routes

Next.js uses 307/308 redirects to preserve the request method; therefore an API `POST` sent to the Vercel hostname is expected to be redirected as a `POST` to the custom domain. This is consistent with the HTTP redirect semantics documented by Next.js. Test the API redirect with a deliberately invalid request body so it cannot produce an inquiry email. Do not assume a browser `GET` test validates POST behavior.

## 4. Redirect-loop and operational risks

### Loop prevention

The rule must match **only** the source host `vila-boska.vercel.app`. Its destination host is `www.vilaboska.com`, which does not satisfy that condition. This prevents a host redirect loop. Do not use a host-independent rule that sends every host to `www`; that can redirect `www` to itself.

The custom apex-to-`www` redirect is a separate, already-observed domain redirect and should remain unchanged. The Vercel host redirect destination should be `www`, not the apex.

### Other Vercel deployment URLs

The proposed exact-host rule covers only `vila-boska.vercel.app`. Separate deployment-specific or preview URLs may have other hostnames. Their reachability and access protection were not inspected. If the requirement literally means no public content on *any* Vercel deployment URL, inventory those hostnames and review Vercel Deployment Protection/settings separately; do not broaden a regex blindly because it could redirect preview and collaboration traffic unexpectedly.

### Permanent redirect caching

A 308 is permanent and clients/caches may retain it. Test the rule locally first and carefully review its scope before production. If a temporary smoke test is needed, use a temporary 307 in a non-production test environment or a dedicated test host; do not leave a temporary status on the final canonicalization.

### Deployment/config ownership

- Use either the Vercel domain redirect or the Next.js rule, not both.
- Avoid introducing a global path-only redirect in `vercel.json`: the current production website is also served by the same project, and a host-independent rule could redirect custom-domain requests to themselves.
- The exact dashboard behavior and project domain assignments are not verifiable without access to the project settings.
- Vercel's automatic production and deployment aliases may have settings or protection behavior outside the repository. Confirm them with the deployment owner.

## 5. Vercel domain settings alternative

Vercel's official **Deploying & Redirecting Domains** documentation describes adding a redirect from one project domain to another through **Project Settings → Domains**:

1. Open the Vercel project.
2. Go to **Settings → Domains**.
3. If `vila-boska.vercel.app` is listed as an editable domain, open its edit action.
4. Choose **Redirect to** and select `www.vilaboska.com`.
5. Save the setting; do not alter DNS or remove the domain.
6. Confirm exact status code, path preservation, query preservation, and root behavior with HTTP tests.

This is potentially the least invasive and most edge-efficient solution because it is handled as a domain redirect rather than application logic. Vercel documentation describes domain redirects generally and recommends a preferred `www` domain for custom domains. It does **not** establish from the public docs alone that the assigned `.vercel.app` hostname is editable as a redirect source in this particular project. That capability must be confirmed in the dashboard.

If the UI cannot select the `.vercel.app` hostname as the source, use the `next.config.ts` host match described above. No Vercel settings or account were accessed during this investigation.

## 6. Test plan

### Before deployment: validate the Next.js config locally

After an approved implementation (not performed in this task):

1. Run the existing production build to ensure the redirect schema is accepted:

   ```powershell
   npm run build
   ```

2. Start the production build locally in a separate terminal:

   ```powershell
   npm run start
   ```

3. Send a request to the local server with the source hostname. This tests that the Next.js rule matches the intended host without changing DNS:

   ```powershell
   curl.exe -sS -D - -o NUL -H "Host: vila-boska.vercel.app" "http://localhost:3000/en?campaign=qa"
   ```

   Expected first response: **308 Permanent Redirect**, with:

   ```text
   Location: https://www.vilaboska.com/en?campaign=qa
   ```

4. Verify a non-matching host does not receive this Vercel-specific redirect:

   ```powershell
   curl.exe -sS -D - -o NUL -H "Host: www.vilaboska.com" "http://localhost:3000/en"
   ```

   Expected: no redirect to the same `www` URL. The page should render locally, or receive only an unrelated existing route behavior.

### After deployment: check first-hop headers and final URLs

Run these checks from a terminal, not only a browser address bar:

```powershell
# First-hop status and Location; query must be retained
curl.exe -sS -D - -o NUL "https://vila-boska.vercel.app/en?campaign=qa"

# Follow the chain; final URL must use the custom www host
curl.exe -sS -L -o NUL -w "final=%{url_effective} status=%{http_code} redirects=%{num_redirects}`n" "https://vila-boska.vercel.app/en?campaign=qa"

# Root should go directly to /sr if the special root rule is used
curl.exe -sS -D - -o NUL "https://vila-boska.vercel.app/?campaign=qa"
curl.exe -sS -L -o NUL -w "final=%{url_effective} status=%{http_code} redirects=%{num_redirects}`n" "https://vila-boska.vercel.app/"

# Trailing slash and localized alias
curl.exe -sS -L -o NUL -w "final=%{url_effective} status=%{http_code} redirects=%{num_redirects}`n" "https://vila-boska.vercel.app/en/?campaign=qa"
curl.exe -sS -L -o NUL -w "final=%{url_effective} status=%{http_code} redirects=%{num_redirects}`n" "https://vila-boska.vercel.app/sr/accommodation?campaign=qa"

# Existing custom-domain behavior must remain stable
curl.exe -sS -L -o NUL -w "final=%{url_effective} status=%{http_code} redirects=%{num_redirects}`n" "https://vilaboska.com/en"
curl.exe -sS -L -o NUL -w "final=%{url_effective} status=%{http_code} redirects=%{num_redirects}`n" "https://www.vilaboska.com/en"
```

Expected outcomes for the Next.js option:

| Test | Expected result |
|---|---|
| Vercel `/en?campaign=qa` first hop | 308 to `https://www.vilaboska.com/en?campaign=qa` |
| Vercel `/en?campaign=qa` followed | Final 200 at custom `www` `/en`, with query preserved |
| Vercel `/` with special root rule | 308 directly to custom `www` `/sr`; query preserved |
| Vercel `/en/` | Final custom `www` `/en`; one or more redirects are acceptable if slash normalization requires it |
| Vercel localized alias | Final custom preferred localized path, no Vercel hostname in chain after first redirect |
| Custom apex `/en` | Continues to redirect to `www` and renders successfully |
| Custom `www` `/en` | Remains directly accessible; must not redirect to itself |

Also manually inspect:

- a representative image and `/_next` asset from Vercel; both should resolve on `www`;
- the final URL in the browser after following internal links from a Vercel URL;
- `robots.txt` and `sitemap.xml` from both hosts (Vercel should redirect if the host-wide rule is used; final responses should be on `www`);
- `Location` headers for redirect chains, including query strings and trailing slashes;
- a safe invalid `POST` to `/api/contact` if API requests should also consolidate, confirming the 308 preserves method and does not send an email.

After successful verification, inspect canonical and `hreflang` tags on custom-domain pages and Search Console's selected canonical. Those tags should remain unchanged by the proposed host redirect; actual Google canonical selection is not guaranteed by the redirect test alone.

## 7. Evidence and documentation

### Local repository documentation

The installed Next.js 16.4.6 documentation was inspected in:

- `node_modules/next/dist/docs/01-app/03-api-reference/05-config/01-next-config-js/redirects.md`
- `node_modules/next/dist/docs/01-app/03-api-reference/03-file-conventions/proxy.md`
- `node_modules/next/dist/docs/01-app/01-getting-started/16-proxy.md`
- `node_modules/next/dist/docs/01-app/02-guides/redirecting.md`

The installed docs identify `proxy.ts` as the Next.js 16 convention and describe `middleware.ts` as deprecated/renamed. Since `next.config.ts` redirects already support a host condition, adding a new Proxy is unnecessary for this case.

### Official online documentation

- [Next.js `redirects` configuration](https://nextjs.org/docs/app/api-reference/config/next-config-js/redirects) — host matching, wildcard paths, 307/308 behavior, query passthrough, and execution before filesystem matching.
- [Next.js Proxy convention](https://nextjs.org/docs/app/api-reference/file-conventions/proxy) — Next.js 16 Proxy file convention and request-time redirect API.
- [Vercel: Deploying & Redirecting Domains](https://vercel.com/docs/domains/working-with-domains/deploying-and-redirecting) — project domain redirect workflow and `www` recommendation.
- [Vercel: Adding & Configuring a Custom Domain](https://vercel.com/docs/domains/working-with-domains/add-a-domain) — project Settings → Domains workflow.
- [Vercel project configuration](https://vercel.com/docs/project-configuration) — file-based and dashboard project configuration options.

## Limitations

- This report proposes changes but does not implement, build, deploy, or test them.
- Vercel dashboard settings and whether the assigned `.vercel.app` host can be selected as a redirect source were not accessed.
- Preview/deployment-specific hostnames and deployment protection are not inspected.
- HTTP behavior after a future change must be verified against the deployed project and from more than one network/edge where appropriate.
