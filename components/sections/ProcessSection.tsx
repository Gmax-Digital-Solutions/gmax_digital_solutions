const stages = [
  {
    number: "1",
    title: "Discovery",
    body: "We review the business context, the current shopping experience, and the commercial goals behind the store.",
  },
  {
    number: "2",
    title: "Diagnostic audit",
    body: "We review the buying journey for relevant friction points in product, mobile, cart, trust, and checkout behaviour.",
  },
  {
    number: "3",
    title: "Prioritisation",
    body: "We determine which issues are actually worth fixing first based on customer impact and commercial importance.",
  },
  {
    number: "4",
    title: "Scope approval",
    body: "The agreed fixes, expected outcomes, exclusions, and revision boundaries are documented before build work begins.",
  },
  {
    number: "5",
    title: "Implementation",
    body: "Approved fixes are implemented under GMAX management and QA, with a clear focus on the purchase journey.",
  },
  {
    number: "6",
    title: "Quality assurance",
    body: "We verify the agreed functionality, relevant mobile experience, and whether the changes truly addressed the problem.",
  },
  {
    number: "7",
    title: "Handover",
    body: "The client receives a final handover with any remaining recommendations and agreed deliverables clearly documented.",
  },
];

const ProcessSection = () => {
  return (
    <section className="bg-surface py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-black text-on-background mb-4">
          How the Conversion Fix Sprint works
        </h2>
        <div className="flex flex-col md:flex-row items-stretch gap-4 md:gap-6 mb-16">
          <div className="flex-1 rounded-xl border border-outline-variant/30 bg-white p-8">
            <div className="flex items-center gap-4 mb-4">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-white font-bold">
                1
              </span>
              <h3 className="text-lg font-bold text-on-background">
                Discovery call
              </h3>
            </div>
            <p className="text-on-surface-variant leading-relaxed">
              We understand the founder&apos;s business, the store&apos;s
              current behaviour, and the commercial concerns driving the
              engagement.
            </p>
          </div>
          <div className="flex-1 rounded-xl border border-outline-variant/30 bg-white p-8">
            <div className="flex items-center gap-4 mb-4">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-white font-bold">
                2
              </span>
              <h3 className="text-lg font-bold text-on-background">
                Diagnostic review
              </h3>
            </div>
            <p className="text-on-surface-variant leading-relaxed">
              We look at the most relevant conversion issues in the customer
              journey and identify what is likely creating friction.
            </p>
          </div>
          <div className="flex-1 rounded-xl border border-outline-variant/30 bg-white p-8">
            <div className="flex items-center gap-4 mb-4">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-white font-bold">
                3
              </span>
              <h3 className="text-lg font-bold text-on-background">
                Agreed implementation
              </h3>
            </div>
            <p className="text-on-surface-variant leading-relaxed">
              The agreed improvements are implemented and reviewed before final
              sign-off.
            </p>
          </div>
        </div>

        <h2
          className="text-3xl md:text-4xl font-black text-on-background mb-4"
          id="seven-stages"
        >
          Seven steps. Clear priorities. No vague scope.
        </h2>
        <p className="text-lg text-on-surface-variant max-w-2xl mb-16 leading-relaxed">
          Each sprint follows a defined process so that the work, the
          deliverables, and the expected outcomes are transparent before
          implementation starts.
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
          We recommend improvements based on the diagnostic review, but the
          final scope and priorities are agreed before implementation begins.
        </p>
      </div>
    </section>
  );
};

export default ProcessSection;
