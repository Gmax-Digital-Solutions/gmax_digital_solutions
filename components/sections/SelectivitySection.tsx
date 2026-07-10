"use client";

import Link from "next/link";
import { trackEvent } from "@/lib/analytics/posthog";

const SelectivitySection = () => {
  return (
    <section className="bg-surface-container-low py-24 px-6">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-3xl md:text-4xl font-black text-on-background mb-8">
          We don't take everyone. We can't.
        </h2>
        <p className="text-lg text-on-surface-variant leading-relaxed mb-10">
          A guarantee like ours only works if we're certain we can win before
          we start — so we take on a small number of projects at a time, and
          we say no when we're not confident. If we take your project, it's
          because we've already decided we can get you to a sign-off you're
          happy to give. The application is short. The honesty is mutual.
        </p>
        <Link
          href="/contact#proposal"
          onClick={() =>
            trackEvent("apply_btn_clicked", {
              location: "homepage_selectivity_section",
              label: "apply_btn",
            })
          }
          className="inline-block bg-primary text-white px-10 py-4 rounded-lg font-bold hover:bg-primary/90 transition-all active:scale-95"
        >
          Apply to work with us
        </Link>
      </div>
    </section>
  );
};

export default SelectivitySection;
