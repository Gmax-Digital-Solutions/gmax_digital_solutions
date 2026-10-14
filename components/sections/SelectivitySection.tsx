"use client";

import Link from "next/link";
import { trackEvent } from "@/lib/analytics/posthog";

const SelectivitySection = () => {
  return (
    <section className="bg-surface-container-low py-24 px-6">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-3xl md:text-4xl font-black text-on-background mb-8">
          The sprint is for stores ready to improve.
        </h2>
        <p className="text-lg text-on-surface-variant leading-relaxed mb-10">
          The best fit is a founder-led Shopify brand with an established
          product and traffic, a clear reason to improve the store, and the
          capacity to make decisions about the work. Discovery helps us
          establish whether the sprint is appropriate before scope is agreed.
        </p>
        <Link
          href="/contact"
          onClick={() =>
            trackEvent("apply_btn_clicked", {
              location: "homepage_selectivity_section",
              label: "contact_gmax",
            })
          }
          className="inline-block bg-primary text-white px-10 py-4 rounded-lg font-bold hover:bg-primary/90 transition-all active:scale-95"
        >
          Talk about your store
        </Link>
      </div>
    </section>
  );
};

export default SelectivitySection;
