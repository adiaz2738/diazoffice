import type { ReactNode } from "react";
import { strings, type Lang } from "@/lib/i18n";

// Shared slug rule for H2 ids and the table of contents, so anchors always match.
export function headingId(text: string): string {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function textOf(node: ReactNode): string {
  if (node == null || typeof node === "boolean") return "";
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(textOf).join("");
  if (typeof node === "object" && "props" in node) {
    return textOf((node as { props: { children?: ReactNode } }).props.children);
  }
  return "";
}

/** H2 used inside MDX posts: same styling as before, plus an id for the table of contents. */
export function PostH2({ children }: { children?: ReactNode }) {
  return (
    <h2 id={headingId(textOf(children))} className="scroll-mt-24">
      {children}
    </h2>
  );
}

/** "## Heading" lines from the MDX source, for the table of contents. */
export function getPostHeadings(content: string): { id: string; text: string }[] {
  return content
    .split("\n")
    .filter((line) => /^##\s+/.test(line))
    .map((line) => {
      const text = line
        .replace(/^##\s+/, "")
        .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
        .replace(/[*_`]/g, "")
        .trim();
      return { id: headingId(text), text };
    });
}

// Only long posts get a table of contents.
export const TOC_MIN_HEADINGS = 6;

export function PostToc({ headings, lang = "en" }: { headings: { id: string; text: string }[]; lang?: Lang }) {
  if (headings.length < TOC_MIN_HEADINGS) return null;
  return (
    <nav aria-label={strings[lang].post.toc} className="mt-8 border border-line p-5">
      <p className="label-tag mb-3">{strings[lang].post.toc}</p>
      <ol className="space-y-1.5 text-sm">
        {headings.map((h) => (
          <li key={h.id}>
            <a href={`#${h.id}`} className="text-ink/80 hover:text-kw-red">
              {h.text}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}

/** Key takeaways under the short answer. "Label: text" renders the label in bold. */
export function KeyTakeaways({ items, lang = "en" }: { items?: string[]; lang?: Lang }) {
  if (!items || items.length === 0) return null;
  return (
    <div className="mt-6 border border-line bg-paper-dim p-5">
      <p className="label-tag mb-3">{strings[lang].post.keyTakeaways}</p>
      <ul className="space-y-2 leading-relaxed">
        {items.map((item) => {
          const m = item.match(/^([^:]{2,65}):\s+(.+)$/);
          return (
            <li key={item} className="flex gap-3">
              <span aria-hidden className="mt-2.5 h-1.5 w-1.5 shrink-0 bg-kw-red" />
              <span>
                {m ? (
                  <>
                    <strong className="font-semibold">{m[1]}:</strong> {m[2]}
                  </>
                ) : (
                  item
                )}
              </span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

type CalloutType = "catch" | "important" | "tip" | "status";

/** Boxed note inside a post: <Callout type="catch">...</Callout>. title overrides the default label. */
export function Callout({
  type = "tip",
  title,
  children,
  lang = "en",
}: {
  type?: CalloutType;
  title?: string;
  children?: ReactNode;
  lang?: Lang;
}) {
  const accent = type === "catch" || type === "status";
  return (
    <aside
      className={`my-8 border-l-2 p-5 ${accent ? "border-kw-red bg-kw-red/5" : "border-ink/40 bg-ink/[0.03]"}`}
    >
      <p className={`label-tag mb-2 ${accent ? "label-tag--accent" : ""}`}>
        {title ?? strings[lang].post.callout[type]}
      </p>
      <div className="leading-relaxed text-ink/90 [&>p]:mb-3 [&>p:last-child]:mb-0 [&>ul]:list-disc [&>ul]:pl-6 [&>ul]:space-y-1">
        {children}
      </div>
    </aside>
  );
}
