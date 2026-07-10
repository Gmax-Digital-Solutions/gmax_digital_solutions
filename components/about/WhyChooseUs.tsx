import { ChartNoAxesColumn, Globe, Network } from "lucide-react";
import DotGrid from "../DotGrid";

export default function WhyChooseUs() {
  return (
    <section className="relative flex items-center bg-on-background px-8 py-32">
      <div className="absolute w-full h-full top-0 left-0">
        <DotGrid
          dotSize={4}
          gap={16}
          baseColor="#271E37"
          activeColor="#eeb4bd"
          proximity={120}
          shockRadius={250}
          shockStrength={5}
          resistance={750}
          returnDuration={2}
        />
      </div>
      <div className="mx-auto max-w-7xl z-40">
        <h2 className="mb-20 text-4xl font-bold tracking-tight text-white">
          Why e-commerce brands choose Gmax Digital
        </h2>

        <div className="grid gap-8 md:grid-cols-3">
          {/* Card 1 */}
          <div className="rounded-xl border border-white/5 bg-[#2a2326]/50 p-10 transition-colors hover:border-primary/50">
            <div className="mb-6 text-primary-container">
              <ChartNoAxesColumn className="h-10 w-10" />
            </div>

            <h3 className="mb-4 text-2xl font-bold text-white">
              Built for Google and AI search
            </h3>

            <p className="leading-relaxed text-white/60">
              Every site we build is optimised for Google and for AI search —
              ChatGPT, Perplexity, AI Overviews — as standard. Not an
              upsell. Just how we build.
            </p>
          </div>

          {/* Card 2 */}
          <div className="rounded-xl border border-white/5 bg-[#2a2326]/50 p-10 transition-colors hover:border-primary/50">
            <div className="mb-6 text-primary-container">
              <Globe className="h-10 w-10" />
            </div>

            <h3 className="mb-4 text-2xl font-bold text-white">
              E-commerce only
            </h3>

            <p className="leading-relaxed text-white/60">
              We work with UK product brands — beauty & skincare, fashion &
              apparel, pet products, home & living. Not SaaS. Not
              "enterprise."
            </p>
          </div>

          {/* Card 3 */}
          <div className="rounded-xl border border-white/5 bg-[#2a2326]/50 p-10 transition-colors hover:border-primary/50">
            <div className="mb-6 text-primary-container">
              <Network className="h-10 w-10" />
            </div>

            <h3 className="mb-4 text-2xl font-bold text-white">
              You judge the work, not us
            </h3>

            <p className="leading-relaxed text-white/60">
              Every stage has written acceptance criteria agreed before it
              starts. You decide if it's done. If it isn't, we fix it — and
              if we can't, you don't pay for it.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
