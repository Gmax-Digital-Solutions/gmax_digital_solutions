"use client";

import FloatingLines from "../FloatingLines";
import { trackEvent } from "@/lib/analytics/posthog";
import { DISCOVERY_CALL_URL } from "@/lib/site-config";
const CTABanner = () => {
  return (
    <section className="relative flex bg-[#585DE1] py-20 px-8">
      <div className="max-w-4xl mx-auto text-center z-10 ">
        <h2 className="text-4xl md:text-5xl font-black text-white mb-6 leading-tight">
          Your store likely has demand. It may just be leaking sales.
        </h2>
        <p className="text-xl text-white/80 mb-10 max-w-2xl mx-auto">
          Book a discovery call and we&apos;ll review the friction in your
          current shopping journey, priority fixes, and the commercial value of
          improving conversion before you spend more on acquisition.
        </p>
        <div className="flex flex-col md:flex-row gap-4 justify-center">
          <a
            href={DISCOVERY_CALL_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() =>
              trackEvent("call_btn_clicked", {
                location: "cta_section",
                source: "cta_section",
                label: "book_discovery_call",
              })
            }
            className="bg-[#F84343] text-white px-10 py-5 rounded-lg font-black text-lg shadow-xl shadow-black/10"
          >
            Book a Discovery Call
          </a>
          <a
            href="/services"
            onClick={() =>
              trackEvent("cta_clicked", {
                location: "cta_section",
                label: "View services",
              })
            }
            className="bg-white text-[#241E20] px-10 py-5 rounded-lg font-black text-lg"
          >
            See the sprint
          </a>
        </div>
      </div>
      <div className="h-full w-full absolute top-0 left-0">
        <FloatingLines
          linesGradient={["#464554", "#585DE1", "#201a1c"]}
          animationSpeed={1}
          interactive
          bendRadius={5}
          bendStrength={-0.5}
          mouseDamping={0.05}
          parallax
          parallaxStrength={0.2}
        />
      </div>
    </section>
  );
};

export default CTABanner;
