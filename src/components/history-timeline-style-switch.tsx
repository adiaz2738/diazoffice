"use client";

import { useState, type ReactNode } from "react";

/**
 * Preview-only switch between the two timeline designs (plat map and postcards), so both can be
 * compared on a Vercel preview. Never rendered in production; delete it once a design is picked.
 */
export function HistoryTimelineStyleSwitch({ plat, postcards }: { plat: ReactNode; postcards: ReactNode }) {
  const [style, setStyle] = useState<"plat" | "postcards">("plat");
  const pick = (next: "plat" | "postcards") => {
    setStyle(next);
    // let the newly shown scroller re-measure its arrows
    requestAnimationFrame(() => window.dispatchEvent(new Event("resize")));
  };
  return (
    <div>
      <div className="not-prose mt-8 flex items-center gap-2 border border-dashed border-kw-red p-2 text-xs">
        <span className="label-tag label-tag--accent mr-1">Preview only</span>
        {(["plat", "postcards"] as const).map((s) => (
          <button
            key={s}
            type="button"
            aria-pressed={style === s}
            onClick={() => pick(s)}
            className={`border px-3 py-1.5 font-medium ${style === s ? "border-ink bg-ink text-paper" : "border-line hover:border-ink"}`}
          >
            {s === "plat" ? "Map (A)" : "Postcards (B)"}
          </button>
        ))}
      </div>
      <div hidden={style !== "plat"}>{plat}</div>
      <div hidden={style !== "postcards"}>{postcards}</div>
    </div>
  );
}
