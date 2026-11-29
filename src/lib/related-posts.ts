import type { Post } from "@/types/post";
import { getAllPosts } from "@/lib/posts";
import { isGuideCategory } from "@/lib/guides";
import type { Lang } from "@/lib/i18n";

type Group = "history" | "buying" | "selling" | "general";

function group(p: Post): Group {
  if (p.category === "history") return "history";
  if (p.category === "sellers-guide" || p.topic === "selling") return "selling";
  if (p.category === "buyers-guide" || p.topic === "buying") return "buying";
  return "general";
}

const STOP = new Set([
  "about", "after", "before", "monterey", "county", "where", "which", "their", "there", "these", "those",
  "would", "could", "should", "every", "other", "first", "years", "while", "being", "what", "when", "your",
  "sobre", "condado", "cuando", "donde", "porque", "usted", "puede", "tiene", "están", "desde", "hasta",
]);

function words(p: Post): Set<string> {
  return new Set(
    `${p.title} ${p.excerpt}`
      .toLowerCase()
      .normalize("NFD")
      .replace(/[̀-ͯ]/g, "")
      .split(/[^a-z0-9]+/)
      .filter((w) => w.length >= 5 && !STOP.has(w))
  );
}

function score(post: Post, other: Post, postWords: Set<string>): number {
  let s = 0;
  if (post.neighborhood && post.neighborhood === other.neighborhood) s += 4;
  if (group(post) === group(other)) s += 3;
  let shared = 0;
  for (const w of words(other)) if (postWords.has(w)) shared++;
  return s + Math.min(shared, 3);
}

/**
 * Posts to show under "Related reading": any slugs in the post's `related`
 * frontmatter first, then the closest matches (same town, same subject
 * group, shared title words). History posts always get one link across to
 * the buying side, so a reader who came for history finds the guides.
 * Guide chapters skip chapters from their own guide; the chapter nav covers those.
 */
export function getRelatedPosts(post: Post, lang: Lang = "en", limit = 3): Post[] {
  const all = getAllPosts(lang).filter((p) => p.slug !== post.slug);
  const candidates = all.filter((p) => !(isGuideCategory(post.category) && p.category === post.category));
  const postWords = words(post);

  const picked: Post[] = [];
  const add = (p: Post | undefined) => {
    if (p && picked.length < limit && !picked.some((x) => x.slug === p.slug)) picked.push(p);
  };

  for (const slug of post.related ?? []) add(all.find((p) => p.slug === slug));

  const ranked = [...candidates].sort(
    (a, b) => score(post, b, postWords) - score(post, a, postWords) || (a.date < b.date ? 1 : -1)
  );

  if (group(post) === "history") {
    ranked.slice(0, limit - 1).forEach(add);
    const sameTown = candidates.find((p) => p.category !== "history" && !!p.neighborhood && p.neighborhood === post.neighborhood);
    const areas = candidates.find((p) => p.slug === "areas-at-a-glance" || p.translationOf === "areas-at-a-glance");
    add(sameTown ?? areas ?? candidates.find((p) => group(p) === "buying"));
  }

  ranked.forEach(add);
  return picked;
}
