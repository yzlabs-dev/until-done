# Until Done — portfolio site

Marketing site for **Until Done** (custom web apps with payment gateways, workflow automation, internal tools).
Dark, bold design with lightweight CSS motion; static Svelte frontend + Hono API on a single Cloudflare Worker.

- Live domain: `https://untildone.yzlabs.dev`
- Contact inbox: `thinkuntildone@gmail.com`
- Tagline: “From ‘What If?’ to ‘We Won!!’. We stay until done.”

## Stack & architecture

| Piece | Choice |
| --- | --- |
| Frontend | SvelteKit 3 + Svelte 5, prerendered with `@sveltejs/adapter-static` → `build/` |
| Backend | Hono 5 in `worker/index.ts` |
| Hosting | One Cloudflare Worker (`until-done`) with Workers Static Assets |
| Contact email | Cloudflare Email Service (`send_email` binding `EMAIL`) |
| Bot protection | Cloudflare Turnstile (server-side Siteverify) + honeypot |
| Tests | Vitest for the Worker API |

How requests are routed (`wrangler.jsonc`):

- `/api/*` → Hono Worker (`assets.run_worker_first: ["/api/*"]`): `GET /api/health`, `POST /api/contact`.
- Everything else → served directly from `build/` by Workers Static Assets (no Worker invocation, cached, immutable hashed assets).
- Unknown paths → `build/404.html` with status 404 (`not_found_handling: "404-page"`).
- Email path: contact form → `POST /api/contact` → field validation → Turnstile Siteverify → `env.EMAIL.send()` → `thinkuntildone@gmail.com` with `Reply-To` set to the visitor.

Pages: `/` (Home), `/services`, `/process`, `/about`, `/contact`, `/blogs`, `/blogs/why-we-think-your-business-needs-automation`, `/404`. Work and pricing pages are kept in `src/disabled-routes/` and are not built.

## Local development

Requires Node 20.19+ (developed on Node 26) and pnpm.

```bash
pnpm install

# Local dev secrets (already present in this working copy; ignored by git)
cp .env.example .env
cp .dev.vars.example .dev.vars

pnpm dev
# web: http://localhost:5173  (Vite dev server, proxies /api → 8787)
# api: http://localhost:8787  (wrangler dev, local Email Service simulator)
```

Local defaults use Cloudflare's **always-pass Turnstile test keys**:

- `.env`: `TURNSTILE_SITE_KEY=1x00000000000000000000AA`
- `.dev.vars`: `TURNSTILE_SECRET_KEY=1x0000000000000000000000000000000AA`

`wrangler dev` simulates the `send_email` binding: no real email is sent; the rendered message is logged and written to `.wrangler/tmp/email/…`. Turnstile tokens from the always-pass test site key are verified against Siteverify with the test secret.

Other scripts:

| Script | What it does |
| --- | --- |
| `pnpm dev` | SvelteKit dev server (5173) + `wrangler dev` API (8787) |
| `pnpm build` | Prerenders the static site into `build/` |
| `pnpm preview` | Builds, then serves `build/` + API together through `wrangler dev` on 8787 |
| `pnpm check` | `svelte-kit sync` + `svelte-check` + Worker `tsc --noEmit` |
| `pnpm test` | Worker API tests (validation, Turnstile, honeypot, email errors, routing) |
| `pnpm types` | Regenerate `worker-configuration.d.ts` from `wrangler.jsonc` (run after changing bindings/vars) |
| `pnpm deploy` | Builds, then `wrangler deploy` |

## Before the first deploy

One-time setup in your Cloudflare account (zone `yzlabs.dev` must be on the same account):

1. **Authenticate Wrangler** — `pnpm exec wrangler login` (or provide `CLOUDFLARE_API_TOKEN`).
2. **Onboard the sending subdomain** — Email Sending treats each domain/subdomain separately. In the dashboard go to **Compute → Email Service → Email Sending → Onboard Domain** and choose `untildone.yzlabs.dev` (adds `MX`/SPF/DKIM on `cf-bounce.untildone.yzlabs.dev` and DMARC if absent). DNS usually propagates in 5–15 minutes. The sender address is `hello@untildone.yzlabs.dev`; if you change it, update `CONTACT_FROM` and `send_email[].allowed_sender_addresses` in `wrangler.jsonc`, then run `pnpm types`.
3. **Verify the destination address** — **Compute → Email Service → Email Routing → Destination Addresses**, add `thinkuntildone@gmail.com` and click the verification email. Required on the Workers Free plan (verified destinations also don't count toward daily quotas); paid plans can send to any recipient.
4. **Turnstile** — Dashboard **Turnstile → Add widget**: hostname `untildone.yzlabs.dev`, mode *Managed*. Put its **site key** in `.env.production` as `TURNSTILE_SITE_KEY` (gitignored; `.env` keeps the always-pass test site key for local dev), and store the **secret key** on the Worker:
   ```bash
   pnpm exec wrangler secret put TURNSTILE_SECRET_KEY
   ```
   Keep `TURNSTILE_HOSTNAMES` in `wrangler.jsonc` set to `untildone.yzlabs.dev` (comma-separated if you add hostnames). The Worker checks `success`, `action === "contact"`, and the hostname allowlist — fail closed.
5. **Deploy** — `pnpm deploy`. The custom domain `untildone.yzlabs.dev` is attached once manually in the Cloudflare dashboard (Worker → Settings → Domains & Routes → Add → Custom Domain) and is intentionally not listed in `wrangler.jsonc`, so deploys do not need zone-level route permissions. `workers_dev` and `preview_urls` are disabled in config. Preview packaging first with `pnpm exec wrangler deploy --dry-run`. After deploying, send a real message through `/contact` and check the inbox.

> If you deploy from CI, set `TURNSTILE_SITE_KEY` in the build environment (or provide `.env.production`) and `TURNSTILE_SECRET_KEY` as a Wrangler secret. Building without a site key renders the contact form without the Turnstile widget, and submissions will be rejected by the API.

## Deploying with GitHub Actions

`.github/workflows/deploy.yml` is a manual `workflow_dispatch` workflow: Actions → **Deploy** → **Run workflow**. Anyone with write access to the repo can trigger it. It runs install, `pnpm check`, `pnpm test`, `pnpm build`, then `wrangler deploy`.

Configure the repository once (Settings → Secrets and variables → Actions):

- **Secret** `CLOUDFLARE_API_TOKEN` — a custom account-owned API token scoped to this project:
  - Permissions: **Specified Workers → `until-done` → Editor** (or Account → Workers → Editor scoped to Worker `until-done` only)
  - No Zone, Email Sending, Turnstile, DNS, or other Worker permissions
  - The custom domain is managed manually in Cloudflare, so no `Workers Routes` zone access is needed
- **Secret** `CLOUDFLARE_ACCOUNT_ID` — your Cloudflare account ID
- **Variable** `TURNSTILE_SITE_KEY` — the public production Turnstile site key

`TURNSTILE_SECRET_KEY` stays on the Worker as a Wrangler secret and is not needed in GitHub. The workflow's `GITHUB_TOKEN` is limited to `contents: read`.

## Editing content

All copy and structured content lives in `src/lib/content.ts`; contact form option values/labels are shared with the Worker in `shared/contact.ts`.

- **Blog posts are Markdown files.** Add new posts as `src/content/blog/<slug>.md` with `title`, `date`, `readTime`, `tags` (a YAML list) and `excerpt` frontmatter. The server-only loader in `src/lib/server/blog.ts` parses them with `gray-matter` and renders Markdown with `marked`; the dynamic route `src/routes/blogs/[slug]` prerenders every post automatically. Update `static/sitemap.xml` when adding a post.
- **Pricing is placeholder content.** Replace the names, prices and feature lists in `pricingPlans` (currently `₹1,25,000` / `₹5,00,000` / `₹1,00,000 per month`, marked with a comment) before launch. If you change budget ranges, update `BUDGETS`/`BUDGET_LABELS` in `shared/contact.ts` and the Worker test fixtures.
- **Work page uses demo concepts.** `demos` contains three illustrative builds, explicitly labelled “Demo concept” in the UI. The page is currently hidden in `src/disabled-routes/work/+page.svelte`; replace the demos with real case studies before re-enabling it.
- **Brand assets** — logo: `src/lib/assets/logo.svg`; favicon: `static/favicon.svg`; Apple touch icon: `static/apple-touch-icon.png`; social images: `static/og.png` (default) and `static/og-image.png` (home, 1200×630); sitemap/robots: `static/sitemap.xml`, `static/robots.txt`; response headers: `static/_headers`.

## Contact API behaviour

`POST /api/contact` accepts JSON only (`Content-Type: application/json`), max 16 KB:

- Required fields: `name`, `email`, `projectType`, `budget`, `message` (10–5,000 chars after trim), `turnstileToken`.
- Honeypot field `website` must stay empty; filled honeypots get a silent `200 { ok: true }` and nothing is sent.
- Validation errors return `400` with `{ ok: false, error, fields }` so the form can highlight the field and move focus.
- Turnstile failures return `403`; missing Worker config returns `503`; email rate limits return `429`; other send failures return `502` with a generic message. Platform error codes are logged server-side, never returned to the browser.
- Notification email escapes all user input in the HTML body, strips control characters from names, sets `Reply-To` to the visitor's address, and includes both text and HTML parts. Request logs contain only event names and message IDs — no form content.
- Optional hardening: add a Cloudflare WAF rate-limiting rule for `POST /api/contact` (Turnstile already gates submissions).

## Security headers

`static/_headers` sets `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy` on static assets and long-lived immutable caching for `/_app/immutable/*`. Headers defined there do not apply to Worker responses, so the API sets its own `Cache-Control: no-store` and `X-Content-Type-Options: nosniff`.

## Accessibility & motion notes

- Semantic landmarks, skip link, visible focus styles, `aria-current` nav state, labelled form fields, `:user-invalid` styling, server error messages linked via `aria-describedby`, focus moved to the first invalid field (or status/success heading), live status updates.
- Motion is opt-in via `prefers-reduced-motion: no-preference` (hero entrance, CSS scroll-driven reveals, view transitions, ticker). The capability ticker has a keyboard-accessible Pause/Play control; reduced-motion shows a static wrapped list and hides the control.
- Cross-document transitions use `@view-transition`; SvelteKit client navigation is wired through `onNavigate` + `document.startViewTransition` in `src/routes/+layout.svelte` (skipped when reduced motion is preferred). Unsupported browsers simply navigate normally.
