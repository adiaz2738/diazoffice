import { buildSpanishPageMetadata } from "@/lib/es-pages";
import { roadmapCopy, roadmapPaths } from "@/lib/buyer-roadmap-data";
import { BuyerRoadmap } from "@/components/buyer-roadmap";

const t = roadmapCopy.es;

export const metadata = buildSpanishPageMetadata({
  enPath: roadmapPaths.en,
  esPath: roadmapPaths.es,
  title: t.metaTitle,
  description: t.metaDescription,
});

export default function Page() {
  return <BuyerRoadmap lang="es" />;
}
