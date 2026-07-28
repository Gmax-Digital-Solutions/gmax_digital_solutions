import { Card } from "../ui/Card";

const benefits = [
  {
    heading: "A site that converts the traffic you already have",
    body: "Not more visitors — more of your existing visitors becoming customers. We fix what's leaking before we talk about what's next.",
  },
  {
    heading: "Proof the work you've put in wasn't wasted",
    body: "Your product is already good. This is about making sure your website finally says so.",
  },
  {
    heading: "A partner whose money is on the line the same way yours is",
    body: "We don't get paid until you've signed off that a stage actually worked. That's not a slogan — it's how the fee schedule is written.",
  },
  {
    heading: "Found on Google, and found when someone asks an AI",
    body: "Every build is optimised for traditional search and for AI platforms like ChatGPT and Perplexity — because a site invisible to half of search traffic is already behind.",
  },
];

const ValuePropSection = () => {
  return (
    <section className="bg-surface-container-low py-24 px-6 border-t border-outline-variant/20">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-black text-on-background mb-4 max-w-3xl">
          What you actually get
        </h2>
        <p className="text-lg text-on-surface-variant max-w-3xl mb-16 leading-relaxed">
          Four outcomes. No jargon, no vague promises — this is the work.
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
