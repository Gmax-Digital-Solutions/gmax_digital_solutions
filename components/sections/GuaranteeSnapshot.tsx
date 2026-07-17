import Link from "next/link";
import DotGrid from "../DotGrid";

const rows = [
  {
    number: "1",
    text: "During the build, you pay operational costs only. Hosting, tools, third-party subscriptions. Passed through transparently, at cost. Not our fee.",
  },
  {
    number: "2",
    text: "Our fee is due per stage, only after you've signed that stage off as satisfied — against acceptance criteria we both agreed in writing before the stage began. In practice: 40% at Web Development sign-off, 60% at final delivery.",
  },
  {
    number: "3",
    text: "If we can't fix a stage to your satisfaction, that fee is never owed. Not discounted. Not deferred. £0.",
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
          So we flipped the model.
        </h2>
        <p className="text-lg text-white/60 mb-16 max-w-2xl">
          We call it the Outrageous Guarantee. Here's the whole thing in
          three lines:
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
          That's not a discount, and it's not desperation. It's a risk
          transfer. The industry's model puts all the risk on you; ours puts
          it on us — which forces us to be good at the only thing that
          matters: work you're satisfied with.
        </p>

        <Link
          href="/guarantee"
          className="inline-flex items-center gap-2 text-primary-container font-bold border-b-2 border-primary-container pb-1"
        >
          Read the full terms in plain English
        </Link>
      </div>
    </section>
  );
};

export default GuaranteeSnapshot;
