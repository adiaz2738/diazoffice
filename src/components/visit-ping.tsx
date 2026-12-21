"use client";

import { useEffect } from "react";
import { readCampaign } from "@/lib/use-lead-context";

const VISIT_KEY = "diazoffice:visit-counted";

/**
 * Sends one count-only ping to /api/visit on the first page of each visit (a browser
 * tab session), with the campaign code from ?src= if there is one. DashTrackr counts
 * these as site visits, and visits with a qr code as QR scans. Renders nothing.
 */
export function VisitPing() {
  useEffect(() => {
    try {
      if (window.sessionStorage.getItem(VISIT_KEY)) return;
      window.sessionStorage.setItem(VISIT_KEY, "1");
    } catch {
      // sessionStorage blocked: skip the ping rather than count every page.
      return;
    }
    const campaign = readCampaign();
    const body = JSON.stringify(campaign ? { campaign } : {});
    const blob = new Blob([body], { type: "application/json" });
    if (!navigator.sendBeacon?.("/api/visit", blob)) {
      fetch("/api/visit", { method: "POST", headers: { "Content-Type": "application/json" }, body, keepalive: true }).catch(() => {});
    }
  }, []);
  return null;
}
