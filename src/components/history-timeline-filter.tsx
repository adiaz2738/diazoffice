"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/cn";

type TagOption = { id: string; label: string; count: number };

/**
 * Tag filter for <HistoryTimeline />. The full timeline is server-rendered, so with JavaScript off
 * every event still shows; these buttons only appear once the page is interactive.
 */
export function HistoryTimelineFilter({
  containerId,
  tags,
  total,
}: {
  containerId: string;
  tags: TagOption[];
  total: number;
}) {
  const [ready, setReady] = useState(false);
  const [active, setActive] = useState<string | null>(null);
  const [shown, setShown] = useState(total);

  useEffect(() => setReady(true), []);

  useEffect(() => {
    const root = document.getElementById(containerId);
    if (!root) return;
    let count = 0;
    root.querySelectorAll<HTMLElement>("[data-tags]").forEach((item) => {
      const match = !active || (item.dataset.tags ?? "").split(" ").includes(active);
      item.hidden = !match;
      if (match) count++;
    });
    root.querySelectorAll<HTMLElement>("[data-era]").forEach((era) => {
      era.hidden = !era.querySelector("[data-tags]:not([hidden])");
    });
    // Sideways (plat) timelines alternate cards above and below the street; redo it for what's visible.
    let side = 0;
    root.querySelectorAll<HTMLElement>("[data-side]").forEach((item) => {
      if (!item.hidden) item.dataset.side = side++ % 2 === 0 ? "top" : "bottom";
    });
    setShown(count);
  }, [active, containerId]);

  if (!ready) return null;

  const button = (id: string | null, label: string, count: number) => {
    const pressed = active === id;
    return (
      <button
        key={id ?? "all"}
        type="button"
        aria-pressed={pressed}
        onClick={() => setActive(id)}
        className={cn(
          "shrink-0 whitespace-nowrap border px-3 py-1.5 text-xs font-medium transition-colors",
          pressed
            ? "border-ink bg-ink text-paper"
            : "border-line text-ink hover:border-ink"
        )}
      >
        {label} <span className={pressed ? "text-paper/70" : "text-muted"}>{count}</span>
      </button>
    );
  };

  return (
    <div className="mt-6">
      <p className="label-tag mb-2" id={`${containerId}-filter-label`}>
        Filter by topic
      </p>
      <div
        role="group"
        aria-labelledby={`${containerId}-filter-label`}
        className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-1 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0"
      >
        {button(null, "All", total)}
        {tags.map((t) => button(t.id, t.label, t.count))}
      </div>
      <p className="mt-3 text-xs text-muted" aria-live="polite">
        {active ? `Showing ${shown} of ${total} events` : `${total} events`}
      </p>
    </div>
  );
}
