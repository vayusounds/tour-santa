import { Cormorant, Manrope } from "next/font/google";

// Shared by both root layouts (/ru and /ua) — next/font hands back the same
// self-hosted files for both, so the fonts are only fetched and subset once.

export const cormorant = Cormorant({
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

export const manrope = Manrope({
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-manrope",
  display: "swap",
});

export const fontVariables = `${cormorant.variable} ${manrope.variable}`;
