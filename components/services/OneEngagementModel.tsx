import Link from "next/link";

const OneEngagementModel = () => {
  return (
    <section className="py-24 px-6 bg-on-background text-white">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-3xl md:text-4xl font-black mb-8">
          One focused engagement: the Conversion Fix Sprint.
        </h2>
        <p className="text-lg text-white/70 leading-relaxed mb-10 max-w-2xl mx-auto">
          We review the store and its buying journey, prioritise the most
          relevant conversion issues, then agree the scope, deliverables, and
          fee before implementation starts. The sprint is designed to address
          specific friction, not to default to a full redesign.
        </p>
        <Link
          href="/contact"
          className="inline-block bg-primary text-white px-10 py-4 rounded-lg font-bold hover:bg-primary/90 transition-all active:scale-95"
        >
          Discuss your store
        </Link>
      </div>
    </section>
  );
};

export default OneEngagementModel;
