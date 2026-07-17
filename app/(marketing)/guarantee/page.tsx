import type { Metadata } from "next";
import Link from "next/link";
import Footer from "@/components/sections/Footer";

export const metadata: Metadata = {
  title: "The Outrageous Guarantee",
  description:
    "You pay operational costs only during the build. Our fee is due per stage, only after you sign off satisfied. If we can't fix it, you owe us nothing.",
  openGraph: {
    title: "The Outrageous Guarantee | Gmax Digital",
    description:
      "You pay operational costs only during the build. Our fee is due per stage, only after you sign off satisfied. If we can't fix it, you owe us nothing.",
    url: "https://gmaxdigitals.com/guarantee",
    images: [{ url: "/og-image.png", width: 1200, height: 630 }],
  },
};

const sections = [
  {
    heading: "What you pay during the build",
    body: "Operational costs only. That means hosting, tools, third-party subscriptions, and — where a stage requires specialist delivery — vetted partner costs. Every item is listed for you, passed through transparently at cost, and collected monthly in advance. The first month's operational costs are collected before work begins. None of this is our fee. Our fee is a separate number, agreed upfront, and it waits.",
  },
  {
    heading: "How our fee actually works",
    body: "Your project moves through seven stages: Planning, R&D, Web Development, Advertising, SEO + AEO, CRO, and Email Marketing. Before each stage begins, we agree acceptance criteria in writing — the specific deliverables that stage must produce. When the stage is delivered, you judge it against that document. Satisfied? You sign it off — and that stage's share of the fee is locked in. In practice, you pay at two points only: 40% of the fee when the Web Development stage is signed off, and the remaining 60% at final delivery, after the last stage is signed off. Until that first gate, you have paid nothing of our fee at all. Not satisfied? We fix it — each stage includes up to two revision rounds against the written criteria. Requests beyond those rounds, or outside the agreed scope, are new scope — quoted separately before any work on them starts. “Fix it until you're satisfied” means fixing the agreed thing properly; it was never “redesign a moving target forever,” and honest terms say so out loud.",
  },
  {
    heading: "If we can't fix it",
    body: "If two revision rounds can't get a stage to your written satisfaction, you don't pay that stage's fee. Not a partial payment. Not a credit note. £0 for that stage. This is the clause that makes everything else honest — we only make money on work you've approved.",
  },
  {
    heading: "The two rules that protect both of us",
    body: "First, the feedback window: you have ten business days after a stage is delivered to respond. Silence past that point counts as acceptance — because a project frozen by an unanswered email helps nobody. We'll remind you before the window closes — silence should be a choice, not an accident. Second, closed means closed: a signed-off stage can't be reopened later as \"unsatisfied.\" The guarantee applies with full force to the stage on the table, not to stages already approved. You're protected from us coasting; we're protected from moving goalposts. Both protections are deliberate.",
  },
  {
    heading: "What we don't guarantee",
    body: "Rankings, traffic figures, and revenue. Nobody controls Google's algorithm or ChatGPT's answers, and anyone guaranteeing specific numbers from them is telling you fiction. What we guarantee is the work itself — agreed deliverables, properly executed, to your written satisfaction, or unpaid. That's a bigger promise than a made-up number, because it's one we can actually keep.",
  },
  {
    heading: "Why we can offer this",
    body: "Because we're selective. A model where the agency carries the risk only survives if the agency refuses projects it isn't confident about — so we take on a small number of clients at a time and we say no when the honest answer is no. If we've said yes to your project, you already know what that means.",
  },
];

export default function GuaranteePage() {
  return (
    <main className="bg-background text-on-background">
      <section className="max-w-4xl mx-auto px-8 pt-40 pb-16">
        <h1 className="text-5xl md:text-6xl font-black tracking-tight text-on-background mb-8 leading-[1.05]">
          The Outrageous Guarantee, in plain English.
        </h1>
        <p className="text-xl text-on-surface-variant leading-relaxed">
          This page is the whole deal — what you pay, when we get paid, what
          happens if we fail. Nothing here is marketing. Before any project
          starts, you get these terms in writing, and the written version is
          the one that counts.
        </p>
      </section>

      <section className="max-w-4xl mx-auto px-8 pb-24 space-y-20">
        {sections.map((section) => (
          <div key={section.heading}>
            <h2 className="text-2xl md:text-3xl font-bold text-on-background mb-5">
              {section.heading}
            </h2>
            <p className="text-lg text-on-surface-variant leading-relaxed">
              {section.body}
            </p>
          </div>
        ))}
      </section>

      <section className="max-w-4xl mx-auto px-8 pb-32">
        <div className="bg-on-background text-white rounded-2xl p-12 md:p-16 text-center">
          <p className="text-xl md:text-2xl text-white/70 mb-3">
            The industry's model: pay £8,000–£15,000, then hope.
          </p>
          <p className="text-2xl md:text-3xl font-bold mb-10">
            Our model: we build, you judge, we get paid last.
          </p>
          <Link
            href="/contact#proposal"
            className="inline-block bg-primary text-white px-10 py-4 rounded-lg font-bold hover:bg-primary/90 transition-all active:scale-95"
          >
            Apply to work with us
          </Link>
        </div>
      </section>

      <Footer />
    </main>
  );
}
