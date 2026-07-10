import type { Metadata } from "next";
import AboutHero from "@/components/about/AboutHero";
import WhyChooseUs from "@/components/about/WhyChooseUs";
import OurPerspective from "@/components/about/OurPerspective";
import TeamSection from "@/components/about/TeamSection";
import TargetAudience from "@/components/about/TargetAudience";
import CTABanner from "@/components/sections/CTABanner";
import Footer from "@/components/sections/Footer";
import WorkingPhilosophy from "@/components/about/WorkingPhilosophy";
import HonestySection from "@/components/sections/HonestySection";

export const metadata: Metadata = {
  title: "About Gmax Digital | The Agency That Gets Paid Last",
  description:
    "Gmax Digital is a founding-stage UK e-commerce agency. No wall of client logos — a guarantee that puts the risk on us, not you.",
};

export default function AboutPage() {
  return (
    <main>
      <AboutHero />
      <WhyChooseUs />
      <OurPerspective />
      <TeamSection />
      <TargetAudience />
      <WorkingPhilosophy />
      <HonestySection />
      <CTABanner />
      <Footer />
    </main>
  );
}
