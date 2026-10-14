import { Card } from "../ui/Card";

const cards = [
  {
    heading: "People are landing, but not buying.",
    body: "Traffic is there, but product pages are confusing, mobile friction is slowing momentum, and the buying journey is leaking before the customer ever reaches checkout.",
  },
  {
    heading: "Your site is telling a weaker story than the brand.",
    body: "The product is strong, but weak trust signals, unclear navigation, and inconsistent shopping experiences mean visitors hesitate.",
  },
  {
    heading: "Acquisition spend is rising, while conversion stays flat.",
    body: "When the issue is in the funnel, more traffic just amplifies the leak. The real opportunity is often in fixing what is already there.",
  },
];

const PainSection = () => {
  return (
    <section className="bg-surface-container-low py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-black text-on-background mb-16 max-w-3xl">
          The problem is rarely a lack of demand. It is often friction in the
          path to purchase.
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {cards.map((card, index) => (
            <Card key={index} className="bg-white p-10">
              <h3 className="text-xl font-bold text-on-background mb-4">
                {card.heading}
              </h3>
              <p className="text-on-surface-variant leading-relaxed">
                {card.body}
              </p>
            </Card>
          ))}
        </div>

        <p className="text-2xl md:text-3xl font-bold text-primary max-w-3xl">
          Founders shouldn&apos;t have to spend more on traffic while simple
          conversion issues keep costing them sales.
        </p>
      </div>
    </section>
  );
};

export default PainSection;
