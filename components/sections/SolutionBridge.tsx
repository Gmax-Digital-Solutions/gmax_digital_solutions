"use client";

import Link from "next/link";
import { trackEvent } from "@/lib/analytics/posthog";

const SolutionBridge = () => {
  return (
    <section className="relative bg-white py-24 px-8">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-3xl md:text-4xl font-black text-[#241E20] mb-8">
          Conversion work starts with the buying journey.
        </h2>
        <p className="text-lg text-on-surface-variant leading-relaxed mb-10">
          A store can lose a ready-to-buy customer through unclear product
          information, weak reassurance, awkward mobile interactions, or an
          unexpected step in checkout. We review the experience as a customer
          would, then focus the work on the friction that matters most.
        </p>
        <Link
          href="/services"
          onClick={() =>
            trackEvent("services_page_clicked", {
              location: "homepage_solution_section",
              label: "view_conversion_sprint",
            })
          }
          className="inline-flex items-center gap-3 bg-[#241E20] text-white px-8 py-4 rounded-lg font-bold hover:bg-[#241E20]/90 transition-all active:scale-95"
        >
          See how the sprint works
          <span className="material-symbols-outlined">arrow_forward</span>
        </Link>
      </div>
    </section>
  );
};

export default SolutionBridge;
