export default function OurPerspective() {
  return (
    <section className="bg-surface-container-low text-on-surface-variant px-8 py-32">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col gap-20 md:flex-row">
          {/* Left Column */}
          <div className="md:w-1/3">
            <h2 className="sticky top-32 text-4xl font-bold tracking-tight">
              What we believe about e-commerce conversion
            </h2>
          </div>

          {/* Right Column */}
          <div className="space-y-16 md:w-2/3">
            <div className="border-l-4 border-primary pl-10">
              <h4 className="mb-4 text-3xl font-bold">
                More traffic cannot fix every problem.
              </h4>

              <p className="text-lg text-on-surface-variant">
                When customers struggle to understand a product or complete a
                purchase, increasing acquisition can simply send more people
                into the same friction.
              </p>
            </div>

            <div className="border-l-4 border-primary pl-10">
              <h4 className="mb-4 text-3xl font-bold">
                The customer experience is the conversion funnel.
              </h4>

              <p className="text-lg text-on-surface-variant">
                Product clarity, mobile usability, trust, cart confidence, and
                checkout all shape whether a visitor feels ready to buy.
              </p>
            </div>

            <div className="border-l-4 border-primary pl-10">
              <h4 className="mb-4 text-3xl font-bold">
                Recommendations should be grounded in evidence.
              </h4>

              <p className="text-lg text-on-surface-variant">
                We look for specific points of friction and prioritise them by
                customer impact and commercial relevance, rather than proposing
                changes for their own sake.
              </p>
            </div>

            <div className="border-l-4 border-primary pl-10">
              <h4 className="mb-4 text-3xl font-bold">
                Focus beats unnecessary complexity.
              </h4>

              <p className="text-lg text-on-surface-variant">
                The right improvements should make buying clearer and easier
                without making the store feel generic or over-engineered.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
