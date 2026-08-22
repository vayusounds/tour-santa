"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { useInquireModal } from "./InquireModalContext";
import { COPY, NAV_HREFS, type Locale } from "./copy";
import logoNight from "@/public/tur/logo-night.webp";

export default function StickyNav({ locale = "ru" }: { locale?: Locale }) {
  const [solid, setSolid] = useState(false);
  const { open } = useInquireModal();
  const t = COPY[locale].nav;

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 60);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav className={`nav${solid ? " solid" : ""}`} id="nav">
      <a href="#top" className="brand">
        <Image src={logoNight} alt="Vayu Sounds" className="logo" priority />
      </a>
      <div className="navlinks">
        {NAV_HREFS.map((href) => (
          <a key={href} className="lk" href={href}>
            {t.labels[href]}
          </a>
        ))}
        <button type="button" className="btn btn-brass" onClick={open}>
          {t.cta}
        </button>
      </div>
    </nav>
  );
}
