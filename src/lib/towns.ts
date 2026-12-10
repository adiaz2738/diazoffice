import fs from "fs";
import path from "path";
import matter from "gray-matter";
import type { Town, TownFrontmatter } from "@/types/town";
import type { Lang } from "@/lib/i18n";

// Town landing pages live at src/content/towns/<slug>.mdx and render at /neighborhoods/<slug>.
// The slug must match an entry in src/lib/neighborhoods-data.ts. Same draft rules as posts.
// Spanish versions live at src/content/es/towns/<same-slug>.mdx and render at /es/vecindarios/<slug>.
const townsDirs: Record<Lang, string> = {
  en: path.join(process.cwd(), "src/content/towns"),
  es: path.join(process.cwd(), "src/content/es/towns"),
};

function readTown(slug: string, lang: Lang = "en"): Town {
  const raw = fs.readFileSync(path.join(townsDirs[lang], `${slug}.mdx`), "utf-8");
  const { data, content } = matter(raw);
  return { ...(data as TownFrontmatter), slug, content };
}

function isVisible(t: Town): boolean {
  return t.status === "published" || process.env.NODE_ENV === "development";
}

export function getAllTowns(lang: Lang = "en"): Town[] {
  const townsDir = townsDirs[lang];
  if (!fs.existsSync(townsDir)) return [];
  return fs
    .readdirSync(townsDir)
    .filter((f) => f.endsWith(".mdx") && !f.startsWith("_"))
    .map((f) => readTown(f.replace(/\.mdx$/, ""), lang))
    .filter(isVisible);
}

export function getTownBySlug(slug: string, lang: Lang = "en"): Town | null {
  try {
    const town = readTown(slug, lang);
    return isVisible(town) ? town : null;
  } catch {
    return null;
  }
}
