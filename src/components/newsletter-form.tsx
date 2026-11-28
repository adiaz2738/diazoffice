"use client";

import { useState, type FormEvent } from "react";
import { strings, type Lang } from "@/lib/i18n";

type Status = "idle" | "loading" | "success" | "error";

export function NewsletterForm({ lang = "en" }: { lang?: Lang }) {
  const t = strings[lang].footer.newsletter;
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");
    setMessage("");

    const form = e.currentTarget;
    const formData = new FormData(form);
    const payload = Object.fromEntries(formData.entries());

    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();

      if (!res.ok) {
        setStatus("error");
        setMessage(data.error ?? t.genericError);
        return;
      }

      setStatus("success");
      setMessage(t.success);
      setEmail("");
    } catch {
      setStatus("error");
      setMessage(t.networkError);
    }
  }

  if (status === "success") {
    return <p className="text-sm text-kw-red">{message}</p>;
  }

  return (
    <form onSubmit={handleSubmit} className="flex gap-2">
      {/* Honeypot: hidden from real visitors, so any filled-in value means a bot. */}
      <input
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="absolute left-[-9999px] h-0 w-0 opacity-0"
      />
      <label htmlFor="footer-email" className="sr-only">
        {t.placeholder}
      </label>
      <input
        id="footer-email"
        type="email"
        required
        maxLength={254}
        placeholder={t.placeholder}
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        className="flex-1 min-w-0 border border-line bg-paper px-3 py-2 text-sm focus:border-ink"
      />
      <button
        type="submit"
        disabled={status === "loading"}
        className="border border-ink px-3 py-2 text-sm font-medium hover:bg-ink hover:text-paper transition-colors disabled:opacity-50"
      >
        {status === "loading" ? t.sending : t.button}
      </button>
      {status === "error" && <p className="sr-only" role="alert">{message}</p>}
    </form>
  );
}
