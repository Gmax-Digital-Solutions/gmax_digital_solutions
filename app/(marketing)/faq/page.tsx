import type { Metadata } from "next";
import FaqHero from "@/components/faq/FaqHero";
import FaqList from "@/components/faq/FaqList";
import FinalCta from "@/components/sections/FinalCta";
import Footer from "@/components/sections/Footer";

export const metadata: Metadata = {
  title: "FAQ",
  description:
    "Straight answers about our Shopify CRO sprint, how we scope the work, and how we structure the engagement for founder-led eCommerce brands.",
  openGraph: {
    title: "FAQ | Gmax Digital",
    description:
      "Straight answers about our Shopify CRO sprint, how we scope the work, and how we structure the engagement for founder-led eCommerce brands.",
    url: "https://gmaxdigitals.com/faq",
    images: [{ url: "/og-image.png", width: 1200, height: 630 }],
  },
};

const page = () => {
  return (
    <main>
      <FaqHero />
      <FaqList />
      <FinalCta />
      <Footer />
    </main>
  );
};

export default page;
