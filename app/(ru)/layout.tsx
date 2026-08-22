import type { Metadata, Viewport } from "next";
import { fontVariables } from "@/app/fonts";
import "../globals.css";

// Standalone landing page for tour.vayusounds.com.
// Intentionally has no shared nav/footer/i18n with the main vayusounds site —
// that integration is a separate future task.
//
// This is the root layout of the Russian route group: only a root layout may
// render <html>, so each locale needs its own (see app/(ua)/layout.tsx for the
// Ukrainian one, which is identical apart from lang and metadata).

export const metadata: Metadata = {
  title: "Саундхилинг с поющими чашами — Непал, 13–21 февраля",
  description:
    "Курс-ретрит и путешествие в Непал: практический 30-часовой курс по саундхилингу с поющими чашами под руководством мастера Санты Каса (Shanta Ratna Kasa), автора чаш «Full Moon».",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RuRootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ru" className={fontVariables}>
      <body>{children}</body>
    </html>
  );
}
