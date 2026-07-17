"use client";

import { RevealOnScroll } from "../animations";
import { useState } from "react";

type FAQItem = {
  question: string;
  answer: string;
};

const faqs: FAQItem[] = [
  {
    question: "What exactly do I pay during the build?",
    answer:
      "Operational costs only — hosting, tools, third-party subscriptions, and specialist delivery partners where a stage needs them. Every line is shown to you at cost, passed through transparently, and collected monthly in advance. None of it is our fee.",
  },
  {
    question: "When do you actually get paid?",
    answer:
      "Per stage, after you sign that stage off as satisfied against the acceptance criteria we agreed in writing before the stage began. A signed stage is a closed stage. In practice, payment happens at two points: 40% of the fee when the Web Development stage is signed off, and the remaining 60% at final delivery. If you're never satisfied with a stage and two revision rounds can't fix it, that stage's fee is never owed.",
  },
  {
    question: 'What counts as "satisfied"? Isn\'t that vague?',
    answer:
      "It would be, if we left it as a feeling. We don't. Before each stage starts, we agree in writing what done looks like — specific deliverables, not vibes. You judge the stage against that document. That protects you from us, and us from moving goalposts. Both protections are the point.",
  },
  {
    question: "What's the catch?",
    answer:
      "The catch is the application. We can only carry this level of risk on projects we're confident about, so we're selective, and we'll tell you no if we don't believe we can win for you. If that filter feels unusual — good. It's the reason the guarantee can exist at all.",
  },
  {
    question: "Do you guarantee rankings or revenue?",
    answer:
      "No, and be suspicious of anyone who does — nobody controls Google's or ChatGPT's behaviour, and promising otherwise is exactly the kind of fiction this industry needs less of. We guarantee the work: agreed deliverables, executed properly, to your written satisfaction, or unpaid.",
  },
  {
    question: "You're a new agency. Why should I trust you?",
    answer:
      "Don't trust us. Trust the terms. Every established agency asks you to trust their past; we ask you to read one page of terms where every risk sits on our side of the table. When we have client results worth showing, they'll be on this site with real names and permission. Until then, the terms are the proof.",
  },
];

const FAQSection: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section
      id="faq-list"
      className="bg-surface-container-low py-24 text-on-surface-variant"
    >
      <div className="max-w-4xl mx-auto px-8">
        <h2 className="text-3xl md:text-4xl font-black text-on-background mb-12">
          The questions everyone asks. Answered straight.
        </h2>
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <RevealOnScroll
              key={index}
              className="group bg-surface-container-lowest p-8 rounded-lg editorial-shadow transition-all hover:bg-white"
            >
              <div
                className="flex justify-between items-center cursor-pointer"
                onClick={() => toggleFAQ(index)}
              >
                <h3 className="text-xl font-bold tracking-tight">
                  {faq.question}
                </h3>
                <span
                  className={`material-symbols-outlined text-primary-container transition-transform ${
                    openIndex === index ? "rotate-180" : ""
                  }`}
                >
                  expand_more
                </span>
              </div>
              {openIndex === index && (
                <div className="mt-4 text-on-surface-variant leading-relaxed">
                  {faq.answer}
                </div>
              )}
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQSection;
