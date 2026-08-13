// app/api/tour-contact/route.ts
//
// Serverless endpoint for the tour landing's contact form.
// Receives {name, contact, instagram, email, message, website} as JSON,
// forwards it to a Telegram chat via the Bot API. The bot token never
// reaches the browser.
//
// Setup (Vercel Dashboard → Project → Settings → Environment Variables):
//   TELEGRAM_BOT_TOKEN   — token from @BotFather, e.g. 123456:ABC-DEF...
//   TELEGRAM_CHAT_ID     — numeric chat/group id the bot should post into
//                          (get it by messaging the bot once, then calling
//                          https://api.telegram.org/bot<token>/getUpdates)
//
// Do NOT commit these values to the repo. Do NOT put them in any file
// under app/ or public/ — only in Vercel's env var settings (and locally
// in .env.local, which must stay gitignored).

import { NextRequest, NextResponse } from "next/server";

export const runtime = "edge"; // fast cold start; remove if repo uses node runtime elsewhere

type Payload = {
  name?: string;
  contact?: string;   // Telegram handle or phone — @/+ /digits/Latin letters only, client-side filtered
  instagram?: string;
  email?: string;
  message?: string;
  website?: string; // honeypot — real users never fill this
};

function escapeHtml(s: string) {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const CONTACT_RE = /^[@+0-9A-Za-z]*$/;

export async function POST(req: NextRequest) {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;

  if (!token || !chatId) {
    console.error("tour-contact: missing TELEGRAM_BOT_TOKEN / TELEGRAM_CHAT_ID env vars");
    return NextResponse.json({ ok: false, error: "server_not_configured" }, { status: 500 });
  }

  let body: Payload;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "bad_json" }, { status: 400 });
  }

  // Honeypot: bots fill every field, humans never see/fill this one.
  if (body.website) {
    return NextResponse.json({ ok: true }); // pretend success, drop silently
  }

  const name = (body.name || "").trim().slice(0, 200);
  const contact = (body.contact || "").trim().slice(0, 200);
  const instagram = (body.instagram || "").trim().slice(0, 200);
  const email = (body.email || "").trim().slice(0, 200);
  const message = (body.message || "").trim().slice(0, 2000);

  // Re-validate server-side — never trust the client alone.
  if (!name) {
    return NextResponse.json({ ok: false, error: "missing_name" }, { status: 400 });
  }
  if (!contact && !instagram && !email) {
    return NextResponse.json({ ok: false, error: "missing_contact_method" }, { status: 400 });
  }
  if (contact && !CONTACT_RE.test(contact)) {
    return NextResponse.json({ ok: false, error: "invalid_contact" }, { status: 400 });
  }
  if (email && !EMAIL_RE.test(email)) {
    return NextResponse.json({ ok: false, error: "invalid_email" }, { status: 400 });
  }

  const lines = [
    `<b>Новая заявка — тур Непал</b>`,
    `Имя: ${escapeHtml(name)}`,
  ];
  if (contact) lines.push(`Telegram/телефон: ${escapeHtml(contact)}`);
  if (instagram) lines.push(`Instagram: ${escapeHtml(instagram)}`);
  if (email) lines.push(`Email: ${escapeHtml(email)}`);
  if (message) lines.push(`Сообщение: ${escapeHtml(message)}`);
  const text = lines.join("\n");

  const tgRes = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      chat_id: chatId,
      text,
      parse_mode: "HTML",
    }),
  });

  if (!tgRes.ok) {
    const errText = await tgRes.text().catch(() => "");
    console.error("tour-contact: Telegram API error", tgRes.status, errText);
    return NextResponse.json({ ok: false, error: "telegram_failed" }, { status: 502 });
  }

  return NextResponse.json({ ok: true });
}
