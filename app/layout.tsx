import type { Metadata, Viewport } from "next";
import { Cormorant, Manrope } from "next/font/google";
import "./globals.css";

// Standalone landing page for tour.vayusounds.com.
// Intentionally has no shared nav/footer/i18n with the main vayusounds site —
// that integration is a separate future task.

const cormorant = Cormorant({
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-manrope",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Саундхилинг с поющими чашами — Непал, 13–21 февраля",
  description:
    "Курс-ретрит и путешествие в Непал: практический 30-часовой курс по саундхилингу с поющими чашами под руководством мастера Санты Каса (Shanta Ratna Kasa), автора чаш «Full Moon».",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ru" className={`${cormorant.variable} ${manrope.variable}`}>
      <body>{children}</body>
    </html>
  );
}
