"use client";

import { FormEvent, useRef, useState } from "react";
import { COPY, type Locale } from "./copy";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const CONTACT_DISALLOWED_RE = /[^@+0-9A-Za-z]/g;

type Status = { text: string; kind: "" | "ok" | "err" };

export default function TourForm({
  formId,
  defaultMessage = "",
  locale = "ru",
}: {
  formId: string;
  defaultMessage?: string;
  locale?: Locale;
}) {
  const formRef = useRef<HTMLFormElement>(null);
  const [contact, setContact] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<Status>({ text: "", kind: "" });
  const t = COPY[locale].form;

  function handleContactChange(e: React.ChangeEvent<HTMLInputElement>) {
    setContact(e.target.value.replace(CONTACT_DISALLOWED_RE, ""));
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries()) as Record<
      string,
      string
    >;

    // Honeypot: bots fill hidden fields, humans don't.
    if (data.website) return;

    if (!data.name) {
      setStatus({ text: t.noName, kind: "err" });
      return;
    }
    if (!data.contact && !data.instagram && !data.email) {
      setStatus({ text: t.noContact, kind: "err" });
      return;
    }
    if (data.email && !EMAIL_RE.test(data.email)) {
      setStatus({ text: t.badEmail, kind: "err" });
      return;
    }

    setSubmitting(true);
    setStatus({ text: t.sending, kind: "" });

    try {
      const res = await fetch("/api/tour-contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error("request_failed");
      setStatus({ text: t.sent, kind: "ok" });
      form.reset();
      setContact("");
    } catch {
      setStatus({ text: t.failed, kind: "err" });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form
      className="tourform"
      id={formId}
      noValidate
      ref={formRef}
      onSubmit={handleSubmit}
    >
      <input
        type="text"
        name="name"
        placeholder={t.namePlaceholder}
        required
        autoComplete="name"
      />
      <p className="tourform-hint">{t.hint}</p>
      <div className="tourform-row3">
        <input
          type="text"
          name="contact"
          placeholder={t.contactPlaceholder}
          autoComplete="tel"
          inputMode="email"
          value={contact}
          onChange={handleContactChange}
        />
        <input
          type="text"
          name="instagram"
          placeholder={t.instagramPlaceholder}
          autoComplete="off"
        />
        <input
          type="email"
          name="email"
          placeholder={t.emailPlaceholder}
          autoComplete="email"
        />
      </div>
      <textarea
        name="message"
        placeholder={t.messagePlaceholder}
        rows={3}
        defaultValue={defaultMessage}
      />
      <input
        type="text"
        name="website"
        className="tourform-hp"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
      />
      <button type="submit" className="btn btn-brass tourform-submit" disabled={submitting}>
        <span className="tourform-btn-text">{t.submit}</span>
      </button>
      <p className={`tourform-status${status.kind ? ` ${status.kind}` : ""}`} role="status" aria-live="polite">
        {status.text}
      </p>
    </form>
  );
}
