import Hero from "@/components/sections/Hero";
import PainSection from "@/components/sections/PainSection";
import ValuePropSection from "@/components/sections/ValuePropSection";
import GuaranteeSnapshot from "@/components/sections/GuaranteeSnapshot";
import HonestySection from "@/components/sections/HonestySection";
import ProcessSection from "@/components/sections/ProcessSection";
import SolutionBridge from "@/components/sections/SolutionBridge";
import SelectivitySection from "@/components/sections/SelectivitySection";
import FaqList from "@/components/faq/FaqList";
import Newsletter from "@/components/sections/Newsletter";
import FeaturedInsights from "@/components/sections/FeatureInsights";
import FinalCta from "@/components/sections/FinalCta";
import Footer from "@/components/sections/Footer";
import { getFeaturedInsights } from "@/lib/api/content";

export default async function Home() {
  const featuredInsights = await getFeaturedInsights();

  return (
    <div className="flex flex-1 flex-col h-full w-[100%] text-on-surface">
      <Hero />
      <PainSection />
      <ValuePropSection />
      <GuaranteeSnapshot />
      <HonestySection />
      <ProcessSection />
      <SolutionBridge />
      <SelectivitySection />
      <FaqList />
      <Newsletter />
      <FeaturedInsights insights={featuredInsights} />
      <FinalCta />
      <Footer />
    </div>
  );
}
