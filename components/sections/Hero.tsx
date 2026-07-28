"use client";

import Image from "next/image";
import HomeHero from "@/public/images/BusinessGathering.jpg";
import Grainient from "../Grainient";
import Link from "next/link";
import { trackEvent } from "@/lib/analytics/posthog";

const Hero = () => {
  return (
    <section className="relative min-h-[921px] flex items-center overflow-hidden">
      <div className="absolute inset-0">
        <Grainient
          color1="#edbac2"
          color2="#f7ebed"
          color3="#f2f2f2"
          timeSpeed={0.25}
          colorBalance={0}
          warpStrength={1}
          warpFrequency={3.4}
          warpSpeed={2}
          warpAmplitude={50}
          blendAngle={57}
          blendSoftness={0.05}
          rotationAmount={500}
          noiseScale={2}
          grainAmount={0.1}
          grainScale={2}
          grainAnimated
          contrast={1.5}
          gamma={1}
          saturation={1}
          centerX={0}
          centerY={0}
          zoom={1.55}
          className="h-full"
        />
      </div>
      <div className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto my-24 md:my-0 grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16 items-center z-10">
        <div className="z-10 order-2 md:order-1">
          <span className="inline-block px-3 py-1 bg-surface-container-low text-primary font-bold text-[10px] uppercase tracking-widest mb-6">
            UK E-Commerce Agency
          </span>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary mb-4">
            Your traffic deserves a site that converts it.
          </p>
          <h1 className="text-editorial-lg text-[#241E20] mb-8">
            The agency that{" "}
            <span className="text-primary-container">gets paid last.</span>
          </h1>
          <p className="text-lg text-on-surface-variant max-w-lg mb-4 leading-relaxed">
            UK e-commerce brands hand agencies £8,000–£15,000 upfront — then
            hope. We flipped it. You cover operational costs only while we
            build. Our fee waits until each stage is delivered and you've signed
            it off as satisfied. If we can't fix it, you owe us nothing.
          </p>
          <div className="flex flex-col sm:flex-row flex-wrap gap-4 mt-8">
            <Link
              href="/guarantee"
              onClick={() =>
                trackEvent("guarantee_btn_clicked", {
                  location: "home_hero",
                  label: "see_guarantee",
                  source: "homepage",
                })
              }
              className="bg-primary text-white px-8 py-4 rounded-lg font-bold transition-transform hover:-translate-y-1 active:scale-95"
            >
              See how the guarantee works
            </Link>
            <Link
              href="/audit"
              onClick={() =>
                trackEvent("audit_btn_clicked", {
                  location: "home_hero",
                  label: "free_audit",
                  source: "homepage",
                })
              }
              className="border-2 border-[#241E20] text-[#241E20] px-8 py-4 rounded-lg font-bold transition-all hover:bg-[#241E20] hover:text-white active:scale-95"
            >
              Get a free site audit
            </Link>
          </div>
          <p className="mt-6 text-sm text-on-surface-variant/70">
            No wall of logos. No invented numbers. Terms in writing before any
            project starts.
          </p>
        </div>
        <div className="relative order-1 md:order-2">
          <div className="aspect-square bg-surface-container-high rounded-2xl overflow-hidden relative border-8 border-white shadow-2xl transform rotate-3 max-w-md mx-auto md:max-w-none">
            <Image
              alt="Abstract brand graphic"
              className="w-full h-full object-cover"
              src={HomeHero}
              width={400}
              height={400}
            />
            <div className="absolute inset-0 bg-primary-container/10 mix-blend-multiply"></div>
          </div>
          <div className="absolute -bottom-10 -left-10 bg-on-background text-white p-8 rounded-xl max-w-xs shadow-2xl hidden lg:block">
            <h4 className="font-bold text-xl mb-2">
              £0 is what you owe us if we fail.
            </h4>
            <p className="text-sm text-white/70">
              That's not a slogan. It's clause four of the guarantee.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
