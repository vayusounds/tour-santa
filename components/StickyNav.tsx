"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { useInquireModal } from "./InquireModalContext";
import logoNight from "@/public/tur/logo-night.webp";

const NAV_LINKS = [
  { href: "#course", label: "О курсе" },
  { href: "#master", label: "Мастер" },
  { href: "#program", label: "Программа" },
  { href: "#stay", label: "Проживание" },
  { href: "#price", label: "Стоимость" },
];

export default function StickyNav() {
  const [solid, setSolid] = useState(false);
  const { open } = useInquireModal();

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
        {NAV_LINKS.map((link) => (
          <a key={link.href} className="lk" href={link.href}>
            {link.label}
          </a>
        ))}
        <button type="button" className="btn btn-brass" onClick={open}>
          Хочу в Непал
        </button>
      </div>
    </nav>
  );
}
