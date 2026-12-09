import fs from "fs";
import path from "path";
import matter from "gray-matter";
import type { Town, TownFrontmatter } from "@/types/town";

// Town landing pages live at src/content/towns/<slug>.mdx and render at /neighborhoods/<slug>.
// The slug must match an entry in src/lib/neighborhoods-data.ts. Same draft rules as posts.
const townsDir = path.join(process.cwd(), "src/content/towns");

function readTown(slug: string): Town {
  const raw = fs.readFileSync(path.join(townsDir, `${slug}.mdx`), "utf-8");
  const { data, content } = matter(raw);
  return { ...(data as TownFrontmatter), slug, content };
}

function isVisible(t: Town): boolean {
  return t.status === "published" || process.env.NODE_ENV === "development";
}

export function getAllTowns(): Town[] {
  if (!fs.existsSync(townsDir)) return [];
  return fs
    .readdirSync(townsDir)
    .filter((f) => f.endsWith(".mdx") && !f.startsWith("_"))
    .map((f) => readTown(f.replace(/\.mdx$/, "")))
    .filter(isVisible);
}

export function getTownBySlug(slug: string): Town | null {
  try {
    const town = readTown(slug);
    return isVisible(town) ? town : null;
  } catch {
    return null;
  }
}
