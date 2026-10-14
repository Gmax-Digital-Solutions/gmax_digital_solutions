import { ChartNoAxesColumn, ShoppingBag, ListChecks } from "lucide-react";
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
          Why Shopify brands work with GMAX
        </h2>

        <div className="grid gap-8 md:grid-cols-3">
          {/* Card 1 */}
          <div className="rounded-xl border border-white/5 bg-[#2a2326]/50 p-10 transition-colors hover:border-primary/50">
            <div className="mb-6 text-primary-container">
              <ChartNoAxesColumn className="h-10 w-10" />
            </div>

            <h3 className="mb-4 text-2xl font-bold text-white">
              Focused on the buying journey
            </h3>

            <p className="leading-relaxed text-white/60">
              We review the path from product discovery through checkout to find
              where the experience may be creating hesitation or drop-off.
            </p>
          </div>

          {/* Card 2 */}
          <div className="rounded-xl border border-white/5 bg-[#2a2326]/50 p-10 transition-colors hover:border-primary/50">
            <div className="mb-6 text-primary-container">
              <ShoppingBag className="h-10 w-10" />
            </div>

            <h3 className="mb-4 text-2xl font-bold text-white">
              Shopify and eCommerce focus
            </h3>

            <p className="leading-relaxed text-white/60">
              Our work is for founder-led product brands that want a clearer,
              more effective shopping experience for their customers.
            </p>
          </div>

          {/* Card 3 */}
          <div className="rounded-xl border border-white/5 bg-[#2a2326]/50 p-10 transition-colors hover:border-primary/50">
            <div className="mb-6 text-primary-container">
              <ListChecks className="h-10 w-10" />
            </div>

            <h3 className="mb-4 text-2xl font-bold text-white">
              Clear scope before implementation
            </h3>

            <p className="leading-relaxed text-white/60">
              Findings are prioritised, then the deliverables and fee are agreed
              before build work begins. That keeps the work focused and
              expectations clear.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
