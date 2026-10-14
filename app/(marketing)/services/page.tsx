import type { Metadata } from "next";
import CTABanner from "@/components/sections/CTABanner";
import Footer from "@/components/sections/Footer";
import ServiceHero from "@/components/services/ServiceHero";
import ProcessSection from "@/components/sections/ProcessSection";
import OneEngagementModel from "@/components/services/OneEngagementModel";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Shopify conversion optimisation for founder-led eCommerce brands: conversion diagnostics, implementation, prioritisation, and staged delivery for higher-performing online stores.",
  openGraph: {
    title: "Services | Gmax Digital",
    description:
      "Shopify conversion optimisation for founder-led eCommerce brands: conversion diagnostics, implementation, prioritisation, and staged delivery for higher-performing online stores.",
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
