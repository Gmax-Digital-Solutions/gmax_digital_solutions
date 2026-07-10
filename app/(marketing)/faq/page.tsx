import type { Metadata } from "next";
import FaqHero from "@/components/faq/FaqHero";
import FaqList from "@/components/faq/FaqList";
import FinalCta from "@/components/sections/FinalCta";
import Footer from "@/components/sections/Footer";

export const metadata: Metadata = {
  title: "FAQ | Gmax Digital",
  description:
    "Straight answers about how the Outrageous Guarantee works, what you pay, and when we get paid.",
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
