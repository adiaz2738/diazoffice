"use client";

import { useId, useState, type FormEvent } from "react";
import { strings, type Lang } from "@/lib/i18n";
import { NEWSLETTER_TOPICS, type NewsletterSource } from "@/lib/lead-fields";
import { useLeadContext } from "@/lib/use-lead-context";

type Status = "idle" | "loading" | "success" | "error";

export function NewsletterForm({
  lang = "en",
  source = "newsletter-footer",
}: {
  lang?: Lang;
  source?: NewsletterSource;
}) {
  const t = strings[lang].footer.newsletter;
  const id = useId();
  const leadContext = useLeadContext(lang);
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");
    setMessage("");

    const form = e.currentTarget;
    const formData = new FormData(form);
    const name = String(formData.get("name") ?? "").trim();
    const topics = formData.getAll("newsletterTopics");
    const payload = {
      email: String(formData.get("email") ?? ""),
      website: String(formData.get("website") ?? ""),
      source,
      ...(name && { name }),
      ...(topics.length > 0 && { newsletterTopics: topics }),
      ...leadContext(),
    };

    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();

      if (!res.ok) {
        setStatus("error");
        setMessage((lang === "en" && data.error) || t.genericError);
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
    <form onSubmit={handleSubmit} className="flex flex-col gap-3">
      {/* Honeypot: hidden from real visitors, so any filled-in value means a bot. */}
      <input
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="absolute left-[-9999px] h-0 w-0 opacity-0"
      />
      <div className="flex gap-2">
        <label htmlFor={`${id}-email`} className="sr-only">
          {t.placeholder}
        </label>
        <input
          id={`${id}-email`}
          name="email"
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
      </div>

      {/* Name and topics appear once an email is typed, so the footer stays compact. */}
      {email.trim() !== "" && (
        <>
          <div>
            <label htmlFor={`${id}-name`} className="sr-only">
              {t.firstName}
            </label>
            <input
              id={`${id}-name`}
              name="name"
              type="text"
              autoComplete="given-name"
              maxLength={100}
              placeholder={t.firstName}
              className="w-full border border-line bg-paper px-3 py-2 text-sm focus:border-ink"
            />
          </div>
          <fieldset>
            <legend className="label-tag mb-2">{t.topicsLabel}</legend>
            <div className="flex flex-col gap-1.5">
              {NEWSLETTER_TOPICS.map((topic) => (
                <label key={topic} className="flex items-center gap-2 text-sm text-muted">
                  <input type="checkbox" name="newsletterTopics" value={topic} className="accent-ink" />
                  {t.topics[topic]}
                </label>
              ))}
            </div>
          </fieldset>
        </>
      )}

      {status === "error" && (
        <p role="alert" className="text-sm text-kw-red">
          {message}
        </p>
      )}
      <p className="text-xs text-muted">{t.unsubscribe}</p>
    </form>
  );
}
