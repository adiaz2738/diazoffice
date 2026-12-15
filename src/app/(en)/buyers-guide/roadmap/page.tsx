import type { Metadata } from "next";
import { staticPageAlternates } from "@/lib/alternates";
import { roadmapCopy, roadmapPaths } from "@/lib/buyer-roadmap-data";
import { siteConfig } from "@/lib/site-config";
import { BuyerRoadmap } from "@/components/buyer-roadmap";

const t = roadmapCopy.en;

export const metadata: Metadata = {
  title: t.metaTitle,
  description: t.metaDescription,
  alternates: staticPageAlternates("en", roadmapPaths.en),
  openGraph: {
    title: t.metaTitle,
    description: t.metaDescription,
    url: `${siteConfig.url}${roadmapPaths.en}`,
    siteName: siteConfig.name,
    type: "website",
    images: [{ url: siteConfig.ogImage, width: 1200, height: 630 }],
  },
};

export default function BuyerRoadmapPage() {
  return <BuyerRoadmap lang="en" />;
}
