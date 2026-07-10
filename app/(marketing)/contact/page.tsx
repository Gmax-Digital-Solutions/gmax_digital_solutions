import type { Metadata } from "next";
import ContactHero from "@/components/contact/ContactHero";
import ContactForm from "@/components/contact/ContactForm";
import ContactExpectation from "@/components/contact/ContactExpectation";
import CTABanner from "@/components/sections/CTABanner";
import Footer from "@/components/sections/Footer";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Apply to work with Gmax Digital, or get a free AI Search Visibility Audit for your UK e-commerce store.",
};

const page = () => {
  return (
    <main>
      <ContactHero />
      <ContactForm />
      <ContactExpectation />
      <CTABanner />
      <Footer />
    </main>
  );
};

export default page;
