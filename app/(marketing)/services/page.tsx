import type { Metadata } from "next";
import CTABanner from "@/components/sections/CTABanner";
import Footer from "@/components/sections/Footer";
import ServiceHero from "@/components/services/ServiceHero";
import ProcessSection from "@/components/sections/ProcessSection";
import OneEngagementModel from "@/components/services/OneEngagementModel";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Web design, SEO + AEO, advertising, CRO, and email marketing for UK e-commerce brands — delivered through 7 stages, each signed off before we invoice.",
  openGraph: {
    title: "Services | Gmax Digital",
    description:
      "Web design, SEO + AEO, advertising, CRO, and email marketing for UK e-commerce brands — delivered through 7 stages, each signed off before we invoice.",
    url: "https://gmaxdigitals.com/services",
    images: [{ url: "/og-image.png", width: 1200, height: 630 }],
  },
};

const page = () => {
  return (
    <main>
      <ServiceHero />
      <ProcessSection />
      <OneEngagementModel />
      <CTABanner />
      <Footer />
    </main>
  );
};

export default page;
