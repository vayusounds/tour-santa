"use client";

import { useEffect, useRef, useState } from "react";
import { useInquireModal } from "./InquireModalContext";
import TourForm from "./TourForm";
import { COPY, type Locale } from "./copy";

export default function InquireModal({ locale = "ru" }: { locale?: Locale }) {
  const { isOpen, close } = useInquireModal();
  const [mounted, setMounted] = useState(false);
  const backdropRef = useRef<HTMLDivElement>(null);
  const t = COPY[locale].modal;

  useEffect(() => {
    if (isOpen) {
      setMounted(true);
      return;
    }
    // keep the backdrop in the DOM long enough for the close transition to play
    const timer = setTimeout(() => setMounted(false), 250);
    return () => clearTimeout(timer);
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    document.body.style.overflow = "hidden";
    const firstInput = backdropRef.current?.querySelector<HTMLInputElement>(
      'input[name="name"]'
    );
    firstInput?.focus();
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen, close]);

  return (
    <div
      ref={backdropRef}
      className={`inquire-backdrop${isOpen ? " open" : ""}`}
      id="inquire-backdrop"
      hidden={!mounted}
      onClick={(e) => {
        if (e.target === e.currentTarget) close();
      }}
    >
      <div
        className="inquire-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="inquire-title"
      >
        <button
          type="button"
          className="inquire-close"
          id="inquire-close"
          aria-label={t.close}
          onClick={close}
        >
          ✕
        </button>
        <p className="eyebrow" id="inquire-title">
          {t.eyebrow}
        </p>
        <h3 className="inquire-h">{t.heading}</h3>
        <TourForm
          formId="tourform-modal"
          locale={locale}
          defaultMessage={t.prefilledMessage}
        />
      </div>
    </div>
  );
}
