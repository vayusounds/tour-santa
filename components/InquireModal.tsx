"use client";

import { useEffect, useRef, useState } from "react";
import { useInquireModal } from "./InquireModalContext";
import TourForm from "./TourForm";

export default function InquireModal() {
  const { isOpen, close } = useInquireModal();
  const [mounted, setMounted] = useState(false);
  const backdropRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen) {
      setMounted(true);
      return;
    }
    // keep the backdrop in the DOM long enough for the close transition to play
    const t = setTimeout(() => setMounted(false), 250);
    return () => clearTimeout(t);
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
          aria-label="Закрыть"
          onClick={close}
        >
          ✕
        </button>
        <p className="eyebrow" id="inquire-title">
          Хочу в Непал!
        </p>
        <h3 className="inquire-h">Оставьте заявку — напишем вам сами</h3>
        <TourForm formId="tourform-modal" defaultMessage="Хочу в Непал!" />
      </div>
    </div>
  );
}
