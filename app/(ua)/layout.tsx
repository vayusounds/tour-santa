import type { Metadata, Viewport } from "next";
import { fontVariables } from "@/app/fonts";
import "../globals.css";

// Root layout of the Ukrainian route group — same as app/(ru)/layout.tsx
// except for lang and metadata. Two root layouts exist because only a root
// layout may render <html>, and each locale needs its own lang attribute.

export const metadata: Metadata = {
  title: "Саундхілінг зі співочими чашами — Непал, 13–21 лютого",
  description:
    "Курс-ретрит і подорож у Непал: практичний 30-годинний курс із саундхілінгу зі співочими чашами під керівництвом майстра Санти Каса (Shanta Ratna Kasa), автора чаш «Full Moon».",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function UaRootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="uk" className={fontVariables}>
      <body>{children}</body>
    </html>
  );
}
