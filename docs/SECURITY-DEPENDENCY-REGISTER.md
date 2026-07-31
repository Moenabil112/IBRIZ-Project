# Security Dependency Register

This register records high-severity `npm audit` advisories that remain after the
safe, in-range upgrades applied in this corrective phase. It is a working risk
record, not an assurance that the application is secure. Each entry is reviewed
on the review date below or immediately when an upgrade trigger is met.

- Audit baseline command: `npm audit --omit=dev --audit-level=high`
- Date assessed: 2026-07-31
- Next review: 2026-08-31 (or sooner on any trigger)

## Upgrade applied in this phase

| Package | From | To | Type | Effect |
| --- | --- | --- | --- | --- |
| `next` | 16.2.6 | 16.2.12 | in-range patch | Resolves the nine direct Next.js advisories (middleware/proxy bypass, Server Actions DoS, SSRF in Server Actions and rewrites, cache confusion, unbounded Edge payload, Image Optimization SVG DoS, Server Function endpoint disclosure). |
| `eslint-config-next` | 16.2.6 | 16.2.12 | in-range patch | Kept in lockstep with `next`. |

`npm audit fix --force` was **not** used. React and Next.js were not downgraded.
All native and Cloudflare tests and builds pass after the upgrade.

## Production-tree advisories with no safe patch

These reach the production dependency tree only as versions pinned inside
`next`. npm offers no non-breaking remediation (it proposes a breaking
`next@9.3.3` downgrade). Forcing them via `overrides` is not a safe upgrade and
risks breaking the Next.js build/image pipeline, so they are held under
compensating controls.

### postcss (bundled by next — `node_modules/next/node_modules/postcss`)

- Advisory: GHSA-qx2v-qp2m-jg93, GHSA-6g55-p6wh-862q, GHSA-r28c-9q8g-f849 (XSS via stringify output; arbitrary file read / path traversal via attacker-controlled `sourceMappingURL`).
- Severity: High.
- Current exposure: Build-time only. PostCSS processes this repository's own first-party CSS (`app/globals.css` + Tailwind). No untrusted CSS or third-party source maps are processed.
- Affected feature used: Yes — CSS is processed at build time. The specific attack vectors (malicious CSS comments / source maps) are not present because inputs are first-party.
- Compensating control: First-party-only CSS inputs; version is transitively pinned by `next` and is not independently resolvable without breaking the framework.
- Upgrade trigger: `next` ships a release that bundles `postcss > 8.5.17`, or a project need to process third-party CSS arises.
- Review date: 2026-08-31.

### sharp (optional image dependency of next — `node_modules/sharp`)

- Advisory: GHSA-f88m-g3jw-g9cj (libvips CVE-2026-33327/33328/35590/35591).
- Severity: High.
- Current exposure: Image optimization only. The app configures no remote image sources (`next.config.ts` sets no `images.remotePatterns`); `next/image` processes only first-party assets in `public/brand/`. On Vercel, image optimization runs on Vercel-managed infrastructure.
- Affected feature used: Yes — `next/image` is used. The CVEs require processing attacker-supplied images, which the current configuration does not accept.
- Compensating control: No remote/user-supplied images; SVGs are served `unoptimized` rather than routed through the optimizer; version is pinned transitively by `next`.
- Upgrade trigger: `next` ships a release depending on `sharp >= 0.35.0`, or a requirement to optimize remote/user-supplied images arises.
- Review date: 2026-08-31.

## Development-only advisories (not shipped to the Vercel production runtime)

These packages are `devDependencies` used by the secondary Cloudflare/Vinext
build and local tooling. They are not part of the native Vercel production
runtime bundle. They are recorded here for completeness and tracked, not
dismissed.

| Package | Advisory (summary) | Severity | Used by | Compensating control | Upgrade trigger |
| --- | --- | --- | --- | --- |
| `@cloudflare/vite-plugin` → `miniflare`/`wrangler`/`ws`/`undici` | multiple (ws memory disclosure/DoS; undici TLS/cookie/routing issues) | High | Cloudflare compat build & local dev only | Not in Vercel runtime; secondary path | Validate `@cloudflare/vite-plugin@1.50.0` against the Cloudflare build, then adopt |
| `vite` | launch-editor NTLM disclosure; `server.fs.deny` bypass (Windows) | High | Cloudflare dev server / build | Dev-time, non-Windows CI; not in Vercel runtime | Adopt `vite@8.2.0` after Cloudflare build regression check |
| `esbuild` (via `drizzle-kit` → `@esbuild-kit/*`) | dev-server request/file-read | Moderate | `db:generate` tooling only | Not run in CI or production | Fix requires major `drizzle-kit`; schedule separately |
| `react-server-dom-webpack` | Server Functions DoS | High | Vinext RSC (Cloudflare) build only | Must track `react` version; not in Vercel runtime | Align with a matching `react` release |
| `js-yaml`, `fast-uri`, `brace-expansion`, `@babel/core` | DoS / host confusion / file read | High/Low | transitive build tooling | Build-time transitive; first-party inputs | `npm audit fix` when it becomes non-breaking |

The presence of a compensating control does not by itself make the application
secure; these items remain open until the upgrade triggers are met or the
advisories are otherwise remediated.
