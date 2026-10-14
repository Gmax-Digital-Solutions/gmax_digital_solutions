"use client";

import Link from "next/link";
import { trackEvent } from "@/lib/analytics/posthog";
import { DISCOVERY_CALL_URL } from "@/lib/site-config";

const FinalCta = () => {
  return (
    <section className="relative flex bg-[#585DE1] py-20 px-8">
      <div className="max-w-4xl mx-auto text-center z-10">
        <h2 className="text-4xl md:text-5xl font-black text-white mb-6 leading-tight">
          Find out where your store is losing momentum.
        </h2>
        <p className="text-xl text-white/80 mb-10 max-w-2xl mx-auto">
          Start with a focused conversation about your store, your customers,
          and the improvements most worth prioritising.
        </p>
        <div className="flex flex-col md:flex-row gap-4 justify-center">
          <a
            href={DISCOVERY_CALL_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() =>
              trackEvent("discovery_call_clicked", {
                location: "final_cta_section",
                label: "book_discovery_call",
              })
            }
            className="bg-[#F84343] text-white px-10 py-5 rounded-lg font-black text-lg shadow-xl shadow-black/10"
          >
            Book a Discovery Call
          </a>
          <Link
            href="/services"
            onClick={() =>
              trackEvent("services_page_clicked", {
                location: "final_cta_section",
                label: "view_sprint",
              })
            }
            className="bg-white text-[#241E20] px-10 py-5 rounded-lg font-black text-lg"
          >
            Explore the sprint
          </Link>
        </div>
      </div>
    </section>
  );
};

export default FinalCta;
