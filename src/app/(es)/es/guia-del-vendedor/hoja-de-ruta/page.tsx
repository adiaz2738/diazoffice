import { buildSpanishPageMetadata } from "@/lib/es-pages";
import { sellerRoadmapCopy, sellerRoadmapPaths, sellerRoadmapPdf } from "@/lib/seller-roadmap-data";
import { BuyerRoadmap } from "@/components/buyer-roadmap";

const t = sellerRoadmapCopy.es;

export const metadata = buildSpanishPageMetadata({
  enPath: sellerRoadmapPaths.en,
  esPath: sellerRoadmapPaths.es,
  title: t.metaTitle,
  description: t.metaDescription,
});

export default function Page() {
  return <BuyerRoadmap lang="es" copy={t} pdf={sellerRoadmapPdf.es} />;
}
