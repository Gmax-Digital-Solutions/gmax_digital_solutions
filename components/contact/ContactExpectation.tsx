// components/ResponseExpectation.tsx
import React from "react";

type ResponseStep = {
  number: string;
  title: string;
  description: string;
  bgClass: string;
  numberColorClass: string;
};

const steps: ResponseStep[] = [
  {
    number: "01",
    title: "Tell us about your store",
    description:
      "Share your store URL, what you sell, and the conversion challenge you want to address.",
    bgClass: "bg-white",
    numberColorClass: "text-surface-container",
  },
  {
    number: "02",
    title: "We review the opportunity",
    description:
      "We discuss the buying journey, your goals, and whether the Conversion Fix Sprint is the right fit.",
    bgClass: "bg-surface-container-low",
    numberColorClass: "text-surface-container-highest",
  },
  {
    number: "03",
    title: "Agree the next step",
    description:
      "If the engagement makes sense, we confirm its scope, deliverables, and fee before implementation begins.",
    bgClass: "bg-white",
    numberColorClass: "text-surface-container",
  },
];

const ResponseExpectation: React.FC = () => {
  return (
    <section className="py-24 px-8 bg-white text-on-surface-variant">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl font-bold tracking-tight mb-16">
          What happens after you get in touch
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-0 border border-outline-variant/30 rounded-xl overflow-hidden">
          {steps.map((step, index) => (
            <div
              key={index}
              className={`${step.bgClass} p-12 flex flex-col items-center text-center border-b md:border-b-0 md:border-r border-outline-variant/30`}
            >
              <span
                className={`text-6xl font-black ${step.numberColorClass} mb-6`}
              >
                {step.number}
              </span>
              <h4 className="text-xl font-bold mb-4">{step.title}</h4>
              <p className="text-on-surface-variant font-light">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ResponseExpectation;
