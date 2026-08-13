# Tour Nepal — Santa Kasa sound-healing retreat

Standalone Next.js (App Router) landing page for the Nepal sound-healing
tour, built for the future subdomain **tour.vayusounds.com/ua**. It has no
shared navigation, footer, or i18n with the main vayusounds site — that
integration is a separate future task.

Source of design/copy: `tur-nepal-ru.html` (kept in the repo root for
reference). All Russian copy is final, not placeholder text.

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

## Project layout

```
app/
  layout.tsx              root layout, fonts, metadata — no nav/footer
  page.tsx                the entire one-page landing
  globals.css             ported palette/typography/sections from the HTML source
  api/tour-contact/route.ts   Telegram-forwarding endpoint
components/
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
`app/page.tsx` — confirm licensing before this goes live:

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
   Domains → add `tour.vayusounds.com` (and `tour.vayusounds.com/ua` is a
   path, not a separate domain — it's served by this same deployment once
   the `/ua` locale routing is added in a later task; for now the domain
   alone is enough to ship the Russian version at the root).
4. **DNS** — in whatever DNS provider hosts `vayusounds.com`, add the
   record Vercel shows on the Domains screen for the `tour` subdomain:
   typically a `CNAME` record `tour` → `cname.vercel-dns.com`. If
   `vayusounds.com`'s DNS is *also* on Vercel, Vercel may offer to manage
   this automatically instead.
5. Wait for DNS propagation and the automatic SSL certificate (Vercel
   issues one via Let's Encrypt once the CNAME resolves) — this is usually
   a few minutes, occasionally longer depending on the registrar's TTL.
6. Verify: open `https://tour.vayusounds.com`, submit both forms, confirm
   the Telegram message arrives in the configured chat.

## Build

```bash
npm run build
```
