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
  openGraph: {
    title: "Contact | Gmax Digital",
    description:
      "Apply to work with Gmax Digital, or get a free AI Search Visibility Audit for your UK e-commerce store.",
    url: "https://gmaxdigitals.com/contact",
    images: [{ url: "/og-image.png", width: 1200, height: 630 }],
  },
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
