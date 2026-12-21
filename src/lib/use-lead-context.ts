"use client";

import { useEffect, useRef } from "react";
import { cleanCampaign } from "@/lib/lead-fields";
import type { Lang } from "@/lib/i18n";

const CAMPAIGN_KEY = "diazoffice:campaign";

/**
 * Reads a campaign code from the current URL (?src=... or ?utm_campaign=...)
 * and keeps the first one seen this visit in sessionStorage, so it survives
 * clicking from a landing page through to the contact page.
 */
export function readCampaign(): string | undefined {
  try {
    const params = new URLSearchParams(window.location.search);
    const fromUrl = cleanCampaign(params.get("src") ?? params.get("utm_campaign") ?? undefined);
    const stored = cleanCampaign(window.sessionStorage.getItem(CAMPAIGN_KEY) ?? undefined);
    if (stored) return stored;
    if (fromUrl) window.sessionStorage.setItem(CAMPAIGN_KEY, fromUrl);
    return fromUrl;
  } catch {
    // sessionStorage can throw (privacy modes); fall back to the URL only.
    try {
      const params = new URLSearchParams(window.location.search);
      return cleanCampaign(params.get("src") ?? params.get("utm_campaign") ?? undefined);
    } catch {
      return undefined;
    }
  }
}

/**
 * Hidden context every lead form sends: page language, path, campaign code,
 * and how long the form was open (for the minimum fill-time spam check).
 * The footer newsletter form uses this on every page, so a ?src= code is
 * captured wherever a visitor lands.
 */
export function useLeadContext(lang: Lang) {
  const renderedAt = useRef<number | null>(null);

  useEffect(() => {
    renderedAt.current = Date.now();
    readCampaign();
  }, []);

  return function leadContext() {
    const campaign = readCampaign();
    return {
      lang,
      page: window.location.pathname,
      ...(campaign && { campaign }),
      ...(renderedAt.current !== null && { fillMs: Date.now() - renderedAt.current }),
    };
  };
}
