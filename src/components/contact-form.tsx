"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import { strings, type Lang } from "@/lib/i18n";
import { guides } from "@/lib/guides";
import { INTERESTS, TIMEFRAMES } from "@/lib/lead-fields";
import { useLeadContext } from "@/lib/use-lead-context";

type Status = "idle" | "loading" | "success" | "error";

export function ContactForm({ lang = "en" }: { lang?: Lang }) {
  const t = strings[lang].contact.form;
  const [status, setStatus] = useState<Status>("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const [sentInterests, setSentInterests] = useState<string[]>([]);
  const leadContext = useLeadContext(lang);
  const sentRef = useRef<HTMLDivElement>(null);

  // The form is much taller than the confirmation, so bring the confirmation into view.
  useEffect(() => {
    if (status === "success") sentRef.current?.scrollIntoView({ block: "center" });
  }, [status]);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");
    setErrorMsg("");

    const form = e.currentTarget;
    const formData = new FormData(form);
    const text = (key: string) => String(formData.get(key) ?? "").trim();
    const interests = formData.getAll("interests").map(String);
    const phone = text("phone");
    const message = text("message");
    const timeframe = text("timeframe");
    // Unchecked boxes and empty selects are left out of the payload entirely.
    const payload = {
      name: text("name"),
      email: text("email"),
      website: String(formData.get("website") ?? ""),
      ...(phone && { phone }),
      ...(message && { message }),
      ...(interests.length > 0 && { interests }),
      ...(timeframe && { timeframe }),
      ...(formData.get("newsletterOptIn") === "yes" && { newsletterOptIn: true }),
      ...leadContext(),
    };

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();

      if (!res.ok) {
        setStatus("error");
        setErrorMsg((lang === "en" && data.error) || t.genericError);
        return;
      }

      setSentInterests(interests);
      setStatus("success");
      form.reset();
    } catch {
      setStatus("error");
      setErrorMsg(t.networkError);
    }
  }

  if (status === "success") {
    const next = nextStep(sentInterests, lang);
    return (
      <div ref={sentRef} role="status" className="border border-line p-8 text-center">
        <p className="text-lg font-medium">{t.sentTitle}</p>
        <p className="text-muted mt-1 text-sm">
          {t.sentBody}
        </p>
        <p className="mt-6 text-sm">
          <span className="text-muted">{t.sentNext}</span>{" "}
          <Link href={next.href} className="font-medium text-kw-red hover:underline">
            {t.nextLinks[next.key]}
          </Link>
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5">
      {/* Honeypot: hidden from real visitors, so any filled-in value means a bot. */}
      <input
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="absolute left-[-9999px] h-0 w-0 opacity-0"
      />
      <fieldset>
        <legend className="text-lg font-semibold tracking-tight mb-4">{t.helpHeading}</legend>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
          {INTERESTS.map((interest) => (
            <label
              key={interest}
              className="flex min-h-14 cursor-pointer items-center justify-center border border-line bg-paper px-3 py-3 text-center text-sm font-medium transition-colors hover:border-ink has-checked:border-ink has-checked:bg-ink has-checked:text-paper has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-kw-red"
            >
              <input type="checkbox" name="interests" value={interest} className="sr-only" />
              {t.interests[interest]}
            </label>
          ))}
        </div>
      </fieldset>

      <div className="grid sm:grid-cols-2 gap-5">
        <Field label={t.name} name="name" required maxLength={100} autoComplete="name" />
        <Field label={t.email} name="email" type="email" required maxLength={254} autoComplete="email" />
      </div>
      <div className="grid sm:grid-cols-2 gap-5">
        <Field
          label={t.phone}
          optional={t.optional}
          name="phone"
          type="tel"
          maxLength={40}
          autoComplete="tel"
        />
        <div>
          <label htmlFor="timeframe" className="label-tag mb-2 block">
            {t.timeframe} <span className="normal-case tracking-normal font-normal">({t.optional})</span>
          </label>
          <select
            id="timeframe"
            name="timeframe"
            defaultValue=""
            className="w-full border border-line bg-paper px-3 py-2 text-sm focus:border-ink"
          >
            <option value="">{t.timeframeUnset}</option>
            {TIMEFRAMES.map((tf) => (
              <option key={tf} value={tf}>
                {t.timeframes[tf]}
              </option>
            ))}
          </select>
        </div>
      </div>
      <div>
        <label htmlFor="message" className="label-tag mb-2 block">
          {t.message} <span className="normal-case tracking-normal font-normal">({t.optional})</span>
        </label>
        <textarea
          id="message"
          name="message"
          rows={4}
          maxLength={5000}
          className="w-full border border-line bg-paper px-3 py-2 text-sm focus:border-ink resize-y"
        />
      </div>

      {/* Never pre-checked: newsletter consent has to be the visitor's own choice. */}
      <label className="flex items-start gap-2 text-sm">
        <input type="checkbox" name="newsletterOptIn" value="yes" className="mt-0.5 accent-ink" />
        {t.optIn}
      </label>

      {status === "error" && (
        <p role="alert" className="text-sm text-kw-red">
          {errorMsg}
        </p>
      )}

      <button
        type="submit"
        disabled={status === "loading"}
        className="self-start border border-ink px-6 py-3 text-sm font-medium hover:bg-ink hover:text-paper transition-colors disabled:opacity-50"
      >
        {status === "loading" ? t.sending : t.send}
      </button>
    </form>
  );
}

/** Where to send someone after they submit, based on what they said they're interested in. */
function nextStep(interests: string[], lang: Lang): { key: "buyers" | "sellers" | "blog"; href: string } {
  const guidePath = (category: string) => {
    const guide = guides.find((g) => g.category === category);
    return guide ? (lang === "es" ? guide.esBasePath : guide.basePath) : undefined;
  };
  const blogHref = lang === "es" ? "/es/blog" : "/blog";
  if (interests.includes("selling")) {
    return { key: "sellers", href: guidePath("sellers-guide") ?? blogHref };
  }
  if (interests.some((i) => i === "buying" || i === "relocating" || i === "investing")) {
    return { key: "buyers", href: guidePath("buyers-guide") ?? blogHref };
  }
  return { key: "blog", href: blogHref };
}

function Field({
  label,
  optional,
  name,
  type = "text",
  required = false,
  maxLength,
  autoComplete,
}: {
  label: string;
  optional?: string;
  name: string;
  type?: string;
  required?: boolean;
  maxLength?: number;
  autoComplete?: string;
}) {
  return (
    <div>
      <label htmlFor={name} className="label-tag mb-2 block">
        {label}
        {optional && (
          <>
            {" "}
            <span className="normal-case tracking-normal font-normal">({optional})</span>
          </>
        )}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required={required}
        maxLength={maxLength}
        autoComplete={autoComplete}
        className="w-full border border-line bg-paper px-3 py-2 text-sm focus:border-ink"
      />
    </div>
  );
}
