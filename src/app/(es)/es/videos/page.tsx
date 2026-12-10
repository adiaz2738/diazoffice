import { videos } from "@/lib/videos-data";
import { YoutubeEmbed } from "@/components/youtube-embed";
import { siteConfig } from "@/lib/site-config";
import { buildSpanishPageMetadata } from "@/lib/es-pages";

export const metadata = buildSpanishPageMetadata({
  enPath: "/videos",
  esPath: "/es/videos",
  title: "Videos",
  description: "Videos sobre la historia y los bienes raíces del condado de Monterey.",
});

export default function SpanishVideosPage() {
  return (
    <div className="mx-auto max-w-6xl px-5 sm:px-8 py-16 sm:py-20">
      <p className="label-tag label-tag--accent mb-3">Ver</p>
      <h1 className="text-4xl sm:text-5xl font-semibold tracking-tight max-w-2xl">Videos</h1>
      <p className="mt-5 text-lg text-muted max-w-2xl leading-relaxed">
        Historia del condado y explicaciones sobre bienes raíces, en{" "}
        <a
          href={siteConfig.social.youtube}
          target="_blank"
          rel="noopener noreferrer"
          className="underline decoration-kw-red hover:text-kw-red"
        >
          YouTube
        </a>
        . Por ahora los videos están en inglés.
      </p>

      <div className="mt-8 max-w-2xl border-l-2 border-kw-red pl-5">
        <p className="label-tag label-tag--accent mb-2">Subtítulos en español</p>
        <p className="leading-relaxed text-ink/90">
          Los videos intentan abrir con subtítulos en español. Si no aparecen, haga clic en{" "}
          <strong>CC</strong> para activar los subtítulos, luego en el ícono de configuración (⚙) y elija{" "}
          <strong>Subtítulos &gt; Traducir automáticamente &gt; Español</strong>. En el celular, toque los tres
          puntos o el ícono de configuración del video para encontrar la misma opción.
        </p>
      </div>

      {videos.length > 0 ? (
        <div className="mt-14 grid gap-10 sm:grid-cols-2">
          {videos.map((v) => (
            <div key={v.youtubeId}>
              <YoutubeEmbed youtubeId={v.youtubeId} title={v.titleEs ?? v.title} captions="es" />
              <p className="mt-3 font-medium">{v.titleEs ?? v.title}</p>
              <p className="text-sm text-muted">{v.descriptionEs ?? v.description}</p>
            </div>
          ))}
        </div>
      ) : (
        <p className="mt-14 text-muted border border-dashed border-line p-8 text-center">
          Videos próximamente.
        </p>
      )}
    </div>
  );
}
