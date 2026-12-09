"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import Link from "next/link";

export type PlatPanelEvent = {
  id: string;
  date: string;
  headline: string;
  summary: string;
  tags: string[];
  era: string;
  sources: { label: string; italic?: string; pageText: string; url?: string }[];
  link: { href: string; label: string } | null;
};

function SourceLabel({ s }: { s: PlatPanelEvent["sources"][number] }) {
  const body =
    s.italic && s.label.includes(s.italic) ? (
      <>
        {s.label.split(s.italic)[0]}
        <cite className="italic">{s.italic}</cite>
        {s.label.split(s.italic).slice(1).join(s.italic)}
        {s.pageText}
      </>
    ) : (
      <>
        {s.label}
        {s.pageText}
      </>
    );
  return s.url ? (
    <a href={s.url} rel="noopener" className="text-muted hover:text-kw-red">
      {body}
    </a>
  ) : (
    body
  );
}

/**
 * The sideways-scrolling part of the plat timeline: drag to scroll with a mouse, arrow buttons,
 * and the "survey notes" panel under the map that shows the selected lot in full.
 */
export function PlatScroller({
  containerId,
  events,
  children,
  notesLabel = "Survey notes",
  itemWord = "lot",
}: {
  containerId: string;
  events: PlatPanelEvent[];
  children: ReactNode;
  notesLabel?: string;
  itemWord?: string;
}) {
  const scroller = useRef<HTMLDivElement>(null);
  const drag = useRef({ down: false, moved: false, x: 0, left: 0 });
  const [selectedId, setSelectedId] = useState(events[0]?.id);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  const selected = events.find((e) => e.id === selectedId) ?? events[0];

  const select = useCallback((id: string, scrollTo = false) => {
    setSelectedId(id);
    const root = scroller.current;
    const li = root?.querySelector<HTMLElement>(`[data-event="${CSS.escape(id)}"]`);
    if (scrollTo && root && li) {
      // offsetLeft is relative to the era section, so measure against the scroller itself
      const card = (li.querySelector("article") ?? li).getBoundingClientRect();
      const left = card.left - root.getBoundingClientRect().left + root.scrollLeft;
      root.scrollTo({ left: left + card.width / 2 - root.clientWidth / 2, behavior: "smooth" });
    }
  }, []);

  // Mark the selected lot on the map (the cards are server-rendered, so this is a DOM attribute).
  useEffect(() => {
    const root = scroller.current;
    if (!root || !selectedId) return;
    root.querySelectorAll("[data-event]").forEach((el) => {
      if (el.getAttribute("data-event") === selectedId) el.setAttribute("data-selected", "true");
      else el.removeAttribute("data-selected");
    });
  }, [selectedId]);

  // Open on the lot named in the URL (#1902-carmel-development-company), otherwise the first one.
  useEffect(() => {
    const fromHash = () => {
      const id = decodeURIComponent(location.hash.slice(1));
      if (events.some((e) => e.id === id)) select(id, true);
    };
    const frame = requestAnimationFrame(fromHash);
    window.addEventListener("hashchange", fromHash);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("hashchange", fromHash);
    };
  }, [events, select]);

  const updateEnds = useCallback(() => {
    const el = scroller.current;
    if (!el) return;
    setAtStart(el.scrollLeft < 8);
    setAtEnd(el.scrollLeft + el.clientWidth > el.scrollWidth - 8);
  }, []);

  useEffect(() => {
    updateEnds();
    window.addEventListener("resize", updateEnds);
    return () => window.removeEventListener("resize", updateEnds);
  }, [updateEnds]);

  const page = (dir: 1 | -1) => {
    const el = scroller.current;
    if (el) el.scrollBy({ left: dir * el.clientWidth * 0.75, behavior: "smooth" });
  };

  // Steps to the next or previous visible lot (keeps working when the topic filter hides some).
  const step = (dir: 1 | -1) => {
    const root = scroller.current;
    if (!root) return;
    const visible = [...root.querySelectorAll<HTMLElement>("[data-event]")].filter(
      (el) => !el.hidden && !el.closest("[hidden]")
    );
    const idx = visible.findIndex((el) => el.dataset.event === selectedId);
    const next = visible[Math.min(Math.max(idx + dir, 0), visible.length - 1)];
    if (next?.dataset.event) select(next.dataset.event, true);
  };

  return (
    <div>
      <div className="mx-auto mt-4 flex max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
        <p className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted">
          <span className="inline-flex items-center gap-1.5">
            <span aria-hidden className="h-2.5 w-2.5 bg-kw-red" /> Has its own post
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span aria-hidden className="h-2.5 w-2.5 bg-ink" /> Timeline entry
          </span>
          <span className="hidden sm:inline">Drag, scroll or use the arrows</span>
        </p>
        <div className="flex shrink-0 gap-1">
          <button
            type="button"
            onClick={() => page(-1)}
            disabled={atStart}
            aria-label="Scroll the timeline back"
            aria-controls={`${containerId}-map`}
            className="h-9 w-9 border border-ink bg-paper text-lg leading-none hover:bg-ink hover:text-paper disabled:border-line disabled:text-line disabled:hover:bg-paper"
          >
            ←
          </button>
          <button
            type="button"
            onClick={() => page(1)}
            disabled={atEnd}
            aria-label="Scroll the timeline forward"
            aria-controls={`${containerId}-map`}
            className="h-9 w-9 border border-ink bg-paper text-lg leading-none hover:bg-ink hover:text-paper disabled:border-line disabled:text-line disabled:hover:bg-paper"
          >
            →
          </button>
        </div>
      </div>

      <div
        id={`${containerId}-map`}
        ref={scroller}
        role="region"
        aria-label="Timeline map, scrolls sideways"
        tabIndex={0}
        onScroll={updateEnds}
        onPointerDown={(ev) => {
          if (ev.pointerType !== "mouse" || !scroller.current) return;
          drag.current = { down: true, moved: false, x: ev.clientX, left: scroller.current.scrollLeft };
        }}
        onPointerMove={(ev) => {
          const d = drag.current;
          if (!d.down || !scroller.current) return;
          const dx = ev.clientX - d.x;
          if (Math.abs(dx) > 5) d.moved = true;
          if (d.moved) scroller.current.scrollLeft = d.left - dx;
        }}
        onPointerUp={() => {
          drag.current.down = false;
        }}
        onPointerLeave={() => {
          drag.current.down = false;
        }}
        onClickCapture={(ev) => {
          if (drag.current.moved) {
            ev.preventDefault();
            ev.stopPropagation();
            drag.current.moved = false;
            return;
          }
          const target = ev.target as HTMLElement;
          if (target.closest("a")) return;
          const li = target.closest<HTMLElement>("[data-event]");
          if (li?.dataset.event) select(li.dataset.event);
        }}
        onKeyDown={(ev) => {
          const target = ev.target as HTMLElement;
          if ((ev.key === "Enter" || ev.key === " ") && target.tagName === "ARTICLE") {
            ev.preventDefault();
            const li = target.closest<HTMLElement>("[data-event]");
            if (li?.dataset.event) select(li.dataset.event);
          }
        }}
        className="mt-3 cursor-grab touch-pan-x overflow-x-auto overflow-y-hidden overscroll-x-contain border-y-2 border-ink [scrollbar-color:var(--color-ink)_var(--color-paper-dim)] [scrollbar-width:thin] active:cursor-grabbing"
      >
        {children}
      </div>

      {selected && (
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div
            aria-live="polite"
            className="mt-4 grid gap-x-8 gap-y-3 border border-ink bg-paper p-4 sm:grid-cols-[9rem_1fr] sm:p-5"
          >
            <div>
              <p className="label-tag">{notesLabel}</p>
              <p className="mt-1 text-3xl font-bold leading-none tracking-tight tabular-nums">{selected.date}</p>
              <p className="mt-1 text-xs text-muted">{selected.era}</p>
            </div>
            <div>
              <p className="font-semibold leading-snug tracking-tight sm:text-lg">{selected.headline}</p>
              <p className="mt-1.5 leading-relaxed text-ink/85">{selected.summary}</p>
              <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2">
                <ul className="flex flex-wrap gap-1.5" aria-label="Topics">
                  {selected.tags.map((t) => (
                    <li key={t} className="label-tag border border-line px-1.5 py-0.5 tracking-[0.08em]">
                      {t}
                    </li>
                  ))}
                </ul>
                {selected.link && (
                  <Link href={selected.link.href} className="no-underline! text-sm font-semibold text-kw-red hover:underline!">
                    {selected.link.label} →
                  </Link>
                )}
              </div>
              <p className="mt-3 text-xs leading-relaxed text-muted">
                <span className="font-medium">Source{selected.sources.length > 1 ? "s" : ""}: </span>
                {selected.sources.map((s, i) => (
                  <span key={s.label}>
                    {i > 0 && "; "}
                    <SourceLabel s={s} />
                  </span>
                ))}
              </p>
            </div>
          </div>
          <div className="mt-2 flex justify-between text-xs">
            <button type="button" onClick={() => step(-1)} className="text-muted hover:text-kw-red">
              ← Previous {itemWord}
            </button>
            <a href={`#${selected.id}`} className="no-underline! text-muted hover:text-kw-red">
              Link to this {itemWord}
            </a>
            <button type="button" onClick={() => step(1)} className="text-muted hover:text-kw-red">
              Next {itemWord} →
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
