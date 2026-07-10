import { Card } from "../ui/Card";

const cards = [
  {
    heading: "“The results are coming.”",
    body: "Months of invoices. A dashboard you don't understand. Results that are always two weeks away. The agency got paid in full on day one — so what exactly is their hurry?",
  },
  {
    heading: "Traffic, but no sales.",
    body: "Visitors arrive and leave without buying. You know something on the site is broken. Nobody will tell you what, because diagnosing it honestly might mean admitting the last rebuild didn't work.",
  },
  {
    heading: "A website your brand deserves better than.",
    body: "Your product is premium. Your site says otherwise — and every press feature, every wholesale enquiry, every ad click lands on it.",
  },
];

const PainSection = () => {
  return (
    <section className="bg-surface-container-low py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-black text-on-background mb-16 max-w-3xl">
          You've heard every agency promise. You've probably paid for a few.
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
          The common thread isn't bad luck. It's a payment model where the
          agency wins whether you do or not.
        </p>
      </div>
    </section>
  );
};

export default PainSection;
