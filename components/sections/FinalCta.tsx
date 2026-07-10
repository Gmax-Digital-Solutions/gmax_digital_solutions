"use client";

import Link from "next/link";
import { trackEvent } from "@/lib/analytics/posthog";

const FinalCta = () => {
  return (
    <section className="relative flex bg-[#585DE1] py-20 px-8">
      <div className="max-w-4xl mx-auto text-center z-10">
        <h2 className="text-4xl md:text-5xl font-black text-white mb-6 leading-tight">
          They show you their past. We show you our terms.
        </h2>
        <p className="text-xl text-white/80 mb-10 max-w-2xl mx-auto">
          Free audit first, if you want proof we can see what's wrong.
          Application first, if you already know.
        </p>
        <div className="flex flex-col md:flex-row gap-4 justify-center">
          <Link
            href="/audit"
            onClick={() =>
              trackEvent("audit_btn_clicked", {
                location: "final_cta_section",
                label: "get_audit",
              })
            }
            className="bg-[#F84343] text-white px-10 py-5 rounded-lg font-black text-lg shadow-xl shadow-black/10"
          >
            Get the free audit
          </Link>
          <Link
            href="/contact#proposal"
            onClick={() =>
              trackEvent("apply_btn_clicked", {
                location: "final_cta_section",
                label: "apply_btn",
              })
            }
            className="bg-white text-[#241E20] px-10 py-5 rounded-lg font-black text-lg"
          >
            Apply to work with us
          </Link>
        </div>
      </div>
    </section>
  );
};

export default FinalCta;
