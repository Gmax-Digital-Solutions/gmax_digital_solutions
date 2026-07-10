const stages = [
  {
    number: "1",
    title: "Planning",
    body: "Strategy, scope, and the written criteria everything gets judged against.",
  },
  {
    number: "2",
    title: "R&D",
    body: "Your market, your competitors, what your customers actually respond to.",
  },
  {
    number: "3",
    title: "Web Development",
    body: "The build. Fast, mobile-first, made to sell, not just to look.",
  },
  {
    number: "4",
    title: "Advertising",
    body: "Paid channels set up to feed a site that can actually convert them.",
  },
  {
    number: "5",
    title: "SEO + AEO",
    body: "Found on Google, and found when someone asks an AI to recommend a brand.",
  },
  {
    number: "6",
    title: "CRO",
    body: "Turning the traffic you already have into orders you currently lose.",
  },
  {
    number: "7",
    title: "Email Marketing",
    body: "The channel you own, turning one-time buyers into repeat revenue.",
  },
];

const ProcessSection = () => {
  return (
    <section className="bg-surface py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-black text-on-background mb-4">
          Seven stages. Seven sign-offs. Zero mystery.
        </h2>
        <p className="text-lg text-on-surface-variant max-w-2xl mb-16 leading-relaxed">
          Every project moves through the same seven stages. Each one has
          acceptance criteria agreed in writing before it starts, and each
          one ends with your signature — not our opinion — deciding whether
          it's done.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-12 mb-16">
          {stages.map((stage) => (
            <div key={stage.number}>
              <span className="block text-4xl font-black text-primary mb-4">
                {stage.number}
              </span>
              <h3 className="text-lg font-bold text-on-background mb-2">
                {stage.title}
              </h3>
              <p className="text-sm text-on-surface-variant leading-relaxed">
                {stage.body}
              </p>
            </div>
          ))}
        </div>

        <p className="text-on-surface-variant border-t border-outline-variant/30 pt-8">
          Two revision rounds per stage. Ten business days to give feedback.
          Everything in writing. The full mechanics are on the guarantee
          page.
        </p>
      </div>
    </section>
  );
};

export default ProcessSection;
