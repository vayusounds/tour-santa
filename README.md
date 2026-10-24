# Tour Nepal — Santa Kasa sound-healing retreat

Standalone Next.js (App Router) landing page for the Nepal sound-healing
tour, served at **tour.vayusounds.com/ru** (Russian) and
**/ua** (Ukrainian). It has no shared navigation, footer, or i18n with the
main vayusounds site — that integration is a separate future task.

The root path `/` has no page of its own: `middleware.ts` looks at the
request and redirects to `/ru` or `/ua` (see **Locales** below).

Source of design/copy: `tur-nepal-ru.html` (kept in the repo root for
reference) and `ua-translation.md` (the final Ukrainian copy, mapped
section by section onto the Russian page). Both are final copy, not
placeholder text.

## Stack

- Next.js App Router (TypeScript), needed for the serverless contact-form
  route — a static export would not work here.
- `next/image` for every photo (hero, master portrait, excursions, gallery,
  avatars, logo) — optimized, responsive, lazy-loaded by default.
- `next/font/google` for Cormorant + Manrope (self-hosted, no external
  font request at runtime).
- Two entry points into the same lead form, both wired to
  `POST /api/tour-contact`:
  - `#tourform-modal` — the "Хочу в Непал" modal, opened from the nav,
    hero, and price section.
  - `#tourform-bottom` — the always-visible form at the bottom of the page.

## Locales

`/ru` and `/ua` are the same page in two languages: identical structure,
ids, classes, images and links — only the visible copy differs.

Each locale is its own **root layout** under a route group, because only a
root layout may render `<html>` and the two need different `lang`
attributes (`ru` / `uk`) and different titles. The route group name is in
parentheses, so it does not appear in the URL.

Text that lives inside client components (nav labels, form placeholders,
form status messages) is not duplicated per locale — it sits in
`components/copy.ts`, and the components take a `locale` prop.

### Locale detection on `/`

`middleware.ts` runs on the exact path `/` and nothing else, and picks the
target with a 307 (per-visitor, so never cached as permanent):

1. `x-vercel-ip-country` header equals `RU` → `/ru`. This header is set by
   Vercel's edge network; `request.geo` no longer exists (Next.js removed
   geo/ip from `NextRequest` in 15).
2. otherwise `Accept-Language` starting with `ru` → `/ru`
3. otherwise → `/ua` (the default: no geo data, local development,
   unknown language)

It only reads request headers, so it runs on the Edge runtime with no Node
built-ins. Note that Next.js 16.3 prints a deprecation warning for the
`middleware` file convention in favour of `proxy` — the file still works;
migrate with `npx @next/codemod@canary middleware-to-proxy .` when
convenient.

## Project layout

```
middleware.ts             locale detection on "/" (Edge runtime)
app/
  fonts.ts                Cormorant + Manrope, shared by both root layouts
  (ru)/layout.tsx         root layout for Russian: <html lang="ru">, metadata
  (ru)/ru/page.tsx        the entire one-page landing (Russian)
  (ua)/layout.tsx         root layout for Ukrainian: <html lang="uk">, metadata
  (ua)/ua/page.tsx        the same landing page (Ukrainian)
  globals.css             ported palette/typography/sections from the HTML source
  api/tour-contact/route.ts   Telegram-forwarding endpoint, shared by all locales
components/
  copy.ts                  per-locale strings for the client components below
  StickyNav.tsx            nav bar, solid-on-scroll
  InquireModalContext.tsx  shared open/close state for the modal
  InquireModal.tsx         "Хочу в Непал" modal (tourform-modal)
  OpenInquireButton.tsx    button that opens the modal from anywhere on the page
  TourForm.tsx             shared form: validation, honeypot, fetch submit
  YouTubeEmbed.tsx         youtube-nocookie iframe wrapper
  ResonanceRings.tsx       decorative "resonance" rings signature
public/tur/                tour photos + logo (copied from tur-assets/)
```

## Photo rights

Most photos in `public/tur/` are original assets (Santa, avatars, logo,
monastery exterior, prayer hall). A handful look like professional stock
and are marked `// TODO(tur): confirm photo rights` at their usage site in
`app/(ru)/ru/page.tsx` and `app/(ua)/ua/page.tsx` — confirm licensing
before this goes live:

- `patan-arch.jpg`, `patan-square.jpg`
- `room-1.jpg`, `room-2.jpg`
- `breakfast.jpg`
- `pharping-deity.jpg`

## Local development

```bash
npm install
npm run dev
```

The contact form will return `server_not_configured` locally unless you
create `.env.local` (gitignored) with:

```
TELEGRAM_BOT_TOKEN=123456:ABC-DEF...
TELEGRAM_CHAT_ID=123456789
```

## Deploying: connecting tour.vayusounds.com

1. **Push this repo** to GitHub/GitLab and import it as a new Vercel
   project (or run `vercel` from this directory).
2. **Add the environment variables** — Vercel Dashboard → Project →
   Settings → Environment Variables:
   - `TELEGRAM_BOT_TOKEN` — token from [@BotFather](https://t.me/BotFather).
   - `TELEGRAM_CHAT_ID` — numeric chat/group id the bot should post into.
     Get it by messaging the bot once, then calling
     `https://api.telegram.org/bot<token>/getUpdates`.
   - Add both to **Production** (and Preview, if you want previews to send
     real Telegram messages too). Redeploy after saving — env vars only
     apply to builds/invocations created after they're set.
   - Never commit these values. `.env.local` is gitignored; only Vercel's
     env var store should hold the real token.
3. **Attach the domain** — Vercel Dashboard → Project → Settings →
   Domains → add `tour.vayusounds.com`. `/ru` and `/ua` are paths under
   this one domain, not separate domains — both are served by this same
   deployment.
4. **DNS** — in whatever DNS provider hosts `vayusounds.com`, add the
   record Vercel shows on the Domains screen for the `tour` subdomain:
   typically a `CNAME` record `tour` → `cname.vercel-dns.com`. If
   `vayusounds.com`'s DNS is *also* on Vercel, Vercel may offer to manage
   this automatically instead.
5. Wait for DNS propagation and the automatic SSL certificate (Vercel
   issues one via Let's Encrypt once the CNAME resolves) — this is usually
   a few minutes, occasionally longer depending on the registrar's TTL.
6. Verify: open `https://tour.vayusounds.com/ru` and `/ua`, submit both
   forms, confirm the Telegram message arrives in the configured chat, and
   confirm `https://tour.vayusounds.com/` redirects by locale — `/ru` from
   a Russian IP or a Russian browser, `/ua` otherwise.

## Build

```bash
npm run build
```
