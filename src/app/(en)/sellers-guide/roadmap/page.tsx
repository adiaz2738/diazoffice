import type { Metadata } from "next";
import { staticPageAlternates } from "@/lib/alternates";
import { sellerRoadmapCopy, sellerRoadmapPaths, sellerRoadmapPdf } from "@/lib/seller-roadmap-data";
import { siteConfig } from "@/lib/site-config";
import { BuyerRoadmap } from "@/components/buyer-roadmap";

const t = sellerRoadmapCopy.en;

export const metadata: Metadata = {
  title: t.metaTitle,
  description: t.metaDescription,
  alternates: staticPageAlternates("en", sellerRoadmapPaths.en),
  openGraph: {
    title: t.metaTitle,
    description: t.metaDescription,
    url: `${siteConfig.url}${sellerRoadmapPaths.en}`,
    siteName: siteConfig.name,
    type: "website",
    images: [{ url: siteConfig.ogImage, width: 1200, height: 630 }],
  },
};

export default function SellerRoadmapPage() {
  return <BuyerRoadmap lang="en" copy={t} pdf={sellerRoadmapPdf.en} />;
}
