import Link from "next/link";
import DotGrid from "../DotGrid";

const rows = [
  {
    number: "1",
    text: "Find friction in the buying journey: product-page clarity, mobile usability, trust, cart confidence, and other points where customers hesitate.",
  },
  {
    number: "2",
    text: "Prioritise issues by customer impact and commercial relevance, rather than defaulting to a full redesign or a list of cosmetic changes.",
  },
  {
    number: "3",
    text: "Agree the scope, deliverables, and fee before implementation, then build and quality-check the approved improvements.",
  },
];

const GuaranteeSnapshot = () => {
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
        <h2 className="text-3xl md:text-5xl font-black tracking-tight text-white mb-4">
          Fix the store before you buy more traffic.
        </h2>
        <p className="text-lg text-white/60 mb-16 max-w-2xl">
          The Conversion Fix Sprint focuses on the parts of the shopping journey
          most likely to be costing you sales.
        </p>

        <div className="grid gap-8 md:grid-cols-3 mb-16">
          {rows.map((row) => (
            <div
              key={row.number}
              className="rounded-xl border border-white/5 bg-[#2a2326]/50 p-10 transition-colors hover:border-primary/50"
            >
              <span className="mb-6 block text-5xl font-black text-primary-container">
                {row.number}
              </span>
              <p className="leading-relaxed text-white/60">{row.text}</p>
            </div>
          ))}
        </div>

        <p className="text-white/70 text-lg max-w-2xl leading-relaxed mb-10">
          The goal is a clearer, lower-friction route from product discovery to
          checkout, with the work prioritised around your store and customers.
        </p>

        <Link
          href="/services"
          className="inline-flex items-center gap-2 text-primary-container font-bold border-b-2 border-primary-container pb-1"
        >
          Explore the Conversion Fix Sprint
        </Link>
      </div>
    </section>
  );
};

export default GuaranteeSnapshot;
