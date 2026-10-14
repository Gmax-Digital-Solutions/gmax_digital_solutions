// components/ContactHero.tsx

"use client";
import React from "react";
import Link from "next/link";
import { trackEvent } from "@/lib/analytics/posthog";
import { DISCOVERY_CALL_URL } from "@/lib/site-config";

const ContactHero: React.FC = () => {
  return (
    <section className="relative px-8 py-24 md:py-32 overflow-hidden bg-white">
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="max-w-3xl">
          <span className="inline-block px-3 py-1 mb-6 text-[10px] uppercase tracking-[0.2em] font-bold bg-surface-container text-primary border-l-2 border-primary">
            Shopify CRO consultation
          </span>

          <h1 className="text-5xl md:text-7xl font-extrabold text-on-surface tracking-tighter leading-[1.05] mb-8">
            Fix the conversion leaks in your store
          </h1>

          <p className="text-xl text-on-surface-variant leading-relaxed mb-10 max-w-2xl font-light">
            We review the buying journey, identify where customers are dropping
            off, and help you prioritise the conversion fixes that matter most
            for your Shopify store.
          </p>

          <div className="flex flex-wrap gap-4">
            <Link
              href={DISCOVERY_CALL_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                trackEvent("call_btn_clicked", {
                  location: "contact_hero",
                  source: "contact_section",
                  label: "book_discovery_call",
                })
              }
              className="bg-primary text-white px-8 py-4 font-bold rounded shadow-sm hover:bg-primary-container transition-all active:scale-95 flex items-center gap-2"
            >
              Book a Discovery Call
              <span className="material-symbols-outlined text-sm">
                arrow_forward
              </span>
            </Link>
          </div>
        </div>
      </div>

      {/* Decorative background element */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-primary -skew-x-12 translate-x-1/2 opacity-70 hidden lg:block"></div>
    </section>
  );
};

export default ContactHero;
