import type { Metadata } from "next";
import InsightHero from "@/components/insights/InsightHero";
import FeaturedPerspective from "@/components/insights/FeaturedPerspective";
import ArchiveSection from "@/components/insights/ArchiveSection";
import CategoriesSection from "@/components/insights/CategoriesSection";
import Footer from "@/components/sections/Footer";
import CtaClose from "@/components/insights/CtaClose";
import QuotesSection from "@/components/insights/QuotesSection";
import Newsletter from "@/components/sections/Newsletter";
import { getInsights } from "@/lib/api/content";

export const metadata: Metadata = {
  title: "Insights",
  description:
    "Straight-talking insights on e-commerce SEO, AI search visibility, and CRO for UK brands.",
  openGraph: {
    title: "Insights | Gmax Digital",
    description:
      "Straight-talking insights on e-commerce SEO, AI search visibility, and CRO for UK brands.",
    url: "https://gmaxdigitals.com/insights",
    images: [{ url: "/og-image.png", width: 1200, height: 630 }],
  },
};

export default async function page() {
  const insights = await getInsights();
  console.log(insights);

  return (
    <main>
      <InsightHero />
      <FeaturedPerspective />
      <ArchiveSection initialInsights={insights} />
      <CategoriesSection />
      <QuotesSection />
      <Newsletter />
      <CtaClose />
      <Footer />
    </main>
  );
}
