"use client";

import Link from "next/link";
import { trackEvent } from "@/lib/analytics/posthog";

const SolutionBridge = () => {
  return (
    <section className="relative bg-white py-24 px-8">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-3xl md:text-4xl font-black text-[#241E20] mb-8">
          Built for where search is going.
        </h2>
        <p className="text-lg text-on-surface-variant leading-relaxed mb-10">
          When someone asks ChatGPT or Perplexity to recommend a brand in
          your space, you're either in the answer or you don't exist. Every
          site we build is optimised for Google and for AI search — schema,
          structure, and content designed to be cited, not just crawled. We
          don't sell this as a premium add-on. It's simply how everything we
          build works, because building for yesterday's search alone would
          be selling you a site with an expiry date.
        </p>
        <Link
          href="/audit"
          onClick={() =>
            trackEvent("ai_audit_btn_clicked", {
              location: "homepage_aeo_section",
              label: "audit_btn",
            })
          }
          className="inline-flex items-center gap-3 bg-[#241E20] text-white px-8 py-4 rounded-lg font-bold hover:bg-[#241E20]/90 transition-all active:scale-95"
        >
          Run the free AI visibility audit on your site
          <span className="material-symbols-outlined">trending_up</span>
        </Link>
      </div>
    </section>
  );
};

export default SolutionBridge;
