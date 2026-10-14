"use client";

import { RevealOnScroll } from "../animations";
import { useState } from "react";

type FAQItem = {
  question: string;
  answer: string;
};

const faqs: FAQItem[] = [
  {
    question: "What is the Conversion Fix Sprint?",
    answer:
      "A focused engagement to review your Shopify store's buying journey, identify conversion friction, prioritise the most relevant improvements, and implement the agreed scope.",
  },
  {
    question: "What parts of the store do you review?",
    answer:
      "The review is tailored to the store and may include product pages, navigation, mobile usability, trust signals, cart experience, and checkout. The specific areas depend on the store and the information available.",
  },
  {
    question: "Do you redesign the whole store?",
    answer:
      "Not by default. The sprint focuses on the conversion issues identified during review. If a broader redesign appears necessary, that would need to be discussed and scoped separately before work begins.",
  },
  {
    question: "How much does the sprint cost?",
    answer:
      "The fee depends on the agreed scope. We discuss the store and the work required first, then confirm scope and pricing before implementation begins.",
  },
  {
    question: "Do you guarantee a conversion lift?",
    answer:
      "No specific uplift is promised. Results depend on factors including traffic quality, product-market fit, pricing, and customer behaviour. We focus on diagnosing issues and delivering the improvements agreed in the project scope.",
  },
  {
    question: "What if we are not a good fit?",
    answer:
      "Discovery is a chance to understand your store and goals before either side commits to a scope. If the sprint is not appropriate, we will say so rather than recommend work that does not fit.",
  },
  {
    question: "Where can I see examples of your work?",
    answer:
      "OCHRE is a concept e-commerce demonstration brand, not a client case study. Any client results or case studies will be clearly identified and shared with permission.",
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
              <button
                type="button"
                id={`faq-question-${index}`}
                aria-expanded={openIndex === index}
                aria-controls={`faq-answer-${index}`}
                className="flex w-full justify-between items-center text-left"
                onClick={() => toggleFAQ(index)}
              >
                <span className="text-xl font-bold tracking-tight">
                  {faq.question}
                </span>
                <span
                  aria-hidden="true"
                  className={`material-symbols-outlined text-primary-container transition-transform ${
                    openIndex === index ? "rotate-180" : ""
                  }`}
                >
                  expand_more
                </span>
              </button>
              {openIndex === index && (
                <div
                  id={`faq-answer-${index}`}
                  aria-labelledby={`faq-question-${index}`}
                  className="mt-4 text-on-surface-variant leading-relaxed"
                >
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
