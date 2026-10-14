import { Card } from "../ui/Card";

const benefits = [
  {
    heading: "A clearer path to purchase",
    body: "We diagnose the parts of the customer journey that are creating friction — from product-page clarity to mobile usability and cart confidence.",
  },
  {
    heading: "Fixes chosen based on evidence",
    body: "Instead of random redesigns, we identify the highest-impact issues and prioritise improvements around the founder's commercial objectives.",
  },
  {
    heading: "A process that reduces risk",
    body: "The engagement is structured around agreed scope, acceptance criteria, and a clearly defined implementation process so there is less guesswork for everyone involved.",
  },
  {
    heading: "Human, commercially focused implementation",
    body: "The work is designed to improve the performance of the store without making it feel over-engineered or disconnected from the actual buying behaviour of the customer.",
  },
];

const ValuePropSection = () => {
  return (
    <section className="bg-surface-container-low py-24 px-6 border-t border-outline-variant/20">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-black text-on-background mb-4 max-w-3xl">
          What the Conversion Fix Sprint is designed to do
        </h2>
        <p className="text-lg text-on-surface-variant max-w-3xl mb-16 leading-relaxed">
          We help founder-led stores remove conversion bottlenecks and increase
          the percentage of existing traffic that turns into revenue.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {benefits.map((benefit, index) => (
            <Card key={index} className="bg-white p-10">
              <h3 className="text-xl font-bold text-on-background mb-4">
                {benefit.heading}
              </h3>
              <p className="text-on-surface-variant leading-relaxed">
                {benefit.body}
              </p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ValuePropSection;
