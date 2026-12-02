import { YoutubeEmbed } from "@/components/youtube-embed";

/** YouTube video inside a post. Use <PostVideo /> in the MDX; the video itself comes from the post's `video` frontmatter. */
export function PostVideo({
  youtubeId,
  title,
  caption,
}: {
  youtubeId: string;
  title: string;
  caption?: string;
}) {
  return (
    <figure className="my-8">
      <YoutubeEmbed youtubeId={youtubeId} title={title} />
      {caption && <figcaption className="mt-2 text-sm text-muted">{caption}</figcaption>}
    </figure>
  );
}
