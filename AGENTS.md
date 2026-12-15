# AGENTS.md

Guide for coding agents working in this repo. Read `README.md` for the full setup and deployment runbook.

## Project

Marketing site for **Until Done** — dark, bold design, lightweight CSS motion.
Static SvelteKit frontend + Hono API in one Cloudflare Worker (`wrangler.jsonc`).

- Frontend: SvelteKit 3 / Svelte 5, prerendered with `@sveltejs/adapter-static` → `build/`
- Backend: Hono 5 in `worker/index.ts` — `GET /api/health`, `POST /api/contact`
- Hosting: Worker `until-done` with Workers Static Assets; `/api/*` runs the Worker first, everything else is served from `build/` (unknown paths → `build/404.html`)
- Email: Cloudflare Email Service binding `EMAIL` → `thinkuntildone@gmail.com`; bot protection: Turnstile Siteverify + honeypot
- Package manager: pnpm. Node 20.19+.

## Commands

| Command | Purpose |
| --- | --- |
| `pnpm dev` | Vite dev server (5173) + `wrangler dev` API (8787) |
| `pnpm build` | Prerender static site into `build/` |
| `pnpm preview` | Build, then serve `build/` + API through `wrangler dev` on 8787 |
| `pnpm check` | `svelte-kit sync` + `svelte-check` + Worker `tsc --noEmit` |
| `pnpm test` | Worker API tests (Vitest) |
| `pnpm types` | Regenerate `worker-configuration.d.ts` after changing bindings/vars in `wrangler.jsonc` |
| `pnpm deploy` | Build, then `wrangler deploy` |

Verify changes with `pnpm check`, `pnpm test`, and `pnpm build` (plus a browser check for UI changes). Do not run full tests for a pure type/rename change if `pnpm check` covers it.

## Content & conventions

- **Copy and structured content live in `src/lib/content.ts`.** Edit content there, not in page templates, unless changing layout.
- **Contact form option values/labels are shared** between frontend and Worker via `shared/contact.ts`. Changing `BUDGETS` or `PROJECT_TYPES` requires updating `worker/index.test.ts` fixtures too.
- **All pricing is in INR** (₹, Indian digit grouping). Prices are placeholders: `₹1,25,000` Sprint, `₹5,00,000` Build, `₹1,00,000`/month Partner in `pricingPlans`, marked with a comment. Budget labels in `shared/contact.ts` must stay consistent with them.
- **Work page items are demo concepts**, clearly labelled in the UI. Do not present them as client case studies; remove labels only when real projects replace them.
- Brand assets: logo `src/lib/assets/logo.svg`, favicon `static/favicon.svg`, OG image `static/og.png`, sitemap/robots in `static/`.

## Worker / contact API contract

`POST /api/contact` — JSON only, max 16 KB. Required fields: `name`, `email`, `projectType`, `budget`, `message` (10–5,000 chars trimmed), `turnstileToken`. Honeypot `website` filled → silent `200 { ok: true }`, nothing sent.

- Errors: validation `400 { ok: false, error, fields }`; Turnstile `403`; missing config `503`; email rate limit `429`; other send failures `502` (generic message). Never leak platform error codes to the browser or log form contents. Log event names and message IDs only.
- Turnstile: verify server-side, require `success === true`, `action === "contact"`, and hostname in `TURNSTILE_HOSTNAMES`; fail closed. Test keys (`1x000…`) are local-only conveniences — keep production strict.
- Escape all user input in notification email HTML; strip control chars from names; set `Reply-To` to visitor; include text + HTML parts.
- API responses set `Cache-Control: no-store` and `X-Content-Type-Options: nosniff` (`static/_headers` does not apply to Worker responses).
- Secrets (`TURNSTILE_SECRET_KEY`, `.env`, `.env.production`, `.dev.vars`) must never be committed. Local dev uses `.env.example` / `.dev.vars.example`; production builds read the real Turnstile site key from gitignored `.env.production`.

## UI / motion rules

- Keep the site light: no UI framework or animation library; self-hosted fonts via Fontsource; custom CSS.
- Motion is opt-in via `prefers-reduced-motion: no-preference` (hero entrance, scroll-driven reveals, view transitions, ticker). Any new motion must degrade cleanly for reduced motion.
- Preserve accessibility: semantic landmarks, skip link, focus styles, `aria-current`, labelled fields, error linking via `aria-describedby`, moving focus to the first invalid field/status, live regions.
- SvelteKit client navigation uses `onNavigate` + `document.startViewTransition` in `src/routes/+layout.svelte`; keep cross-document `@view-transition` behavior intact.
- Verify visual changes in a real browser (desktop + mobile, zero horizontal overflow) — local preview via `pnpm preview` on port 8787.

## Cloudflare / deploy

- Single Worker, custom domain `untildone.yzlabs.dev` attached manually in the Cloudflare dashboard. Do not migrate to Pages. Do not add `routes`/`custom_domain` to `wrangler.jsonc` unless you intend route management; keeping it out lets the deploy token stay Worker-scoped with no zone permissions.
- Email Sending onboarding, destination verification, Turnstile widget setup, and deploy steps are in `README.md`. Deploys require user Cloudflare auth; do not deploy without explicit request.
- After changing `send_email` bindings, `CONTACT_FROM`, or vars in `wrangler.jsonc`, run `pnpm types` and update generated types.
- Manual CI deploy: `.github/workflows/deploy.yml` (`workflow_dispatch`) uses secrets `CLOUDFLARE_API_TOKEN`, `CLOUDFLARE_ACCOUNT_ID`, and variable `TURNSTILE_SITE_KEY`. Anyone with repo write access can dispatch it; keep the Cloudflare token scoped to the Worker `until-done` only (no zone permissions).
