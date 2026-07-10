import Link from "next/link";

const OneEngagementModel = () => {
  return (
    <section className="py-24 px-6 bg-on-background text-white">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-3xl md:text-4xl font-black mb-8">
          One engagement model. The guarantee.
        </h2>
        <p className="text-lg text-white/70 leading-relaxed mb-10 max-w-2xl mx-auto">
          We don't offer tiers or retainer packages. Every project runs
          through the same 7 stages, the same written sign-offs, and the
          same guarantee: you pay operational costs during the build, and
          our fee is due only after you're satisfied with each stage.
        </p>
        <Link
          href="/guarantee"
          className="inline-block bg-primary text-white px-10 py-4 rounded-lg font-bold hover:bg-primary/90 transition-all active:scale-95"
        >
          Read the full terms
        </Link>
      </div>
    </section>
  );
};

export default OneEngagementModel;
