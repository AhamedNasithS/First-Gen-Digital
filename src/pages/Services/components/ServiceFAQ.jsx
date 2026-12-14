
import React, { useState, useId } from "react";
import {
  motion,
  AnimatePresence,
  useReducedMotion,
} from "framer-motion";
import { Plus, Minus } from "lucide-react";

import Reveal from "../../../components/common/Reveal";

const faqs = [
  {
    question: "What services does First Gen Digital provide?",
    answer:
      "We provide website design and development, e-commerce development, custom web applications, automation and integrations, digital marketing, SEO, social media management and ongoing technical support.",
  },
  {
    question: "Can you work with my existing website?",
    answer:
      "Yes. We can review your existing website, identify opportunities for improvement and recommend suitable changes. The approach depends on your current technology, codebase and business requirements.",
  },
  {
    question: "Can I choose only one service?",
    answer:
      "Yes. You can choose an individual service or combine multiple services depending on your business requirements. Our engagement approach is flexible and based on what your business actually needs.",
  },
  {
    question: "How much does a digital solution cost?",
    answer:
      "Pricing depends on the project scope, design requirements, functionality, integrations and technical complexity. We provide a customized quotation after discussing your requirements.",
  },
  {
    question: "Do you provide ongoing maintenance and support?",
    answer:
      "Yes. We offer flexible maintenance and technical support options, including software updates, bug fixes, performance improvements and ongoing platform enhancements, depending on the agreed scope.",
  },
  {
    question: "Can you integrate third-party applications?",
    answer:
      "Yes. We can integrate supported third-party services such as payment gateways, analytics platforms, messaging systems and business applications, subject to API availability and required permissions.",
  },
  {
    question: "Can you develop a custom business solution?",
    answer:
      "Yes. We can understand your business workflows and develop custom websites, applications, dashboards and automation systems based on your specific requirements.",
  },
  {
    question: "Can I discuss my requirements before starting?",
    answer:
      "Absolutely. We encourage an initial discussion to understand your goals, identify the right approach and clarify project expectations before starting development.",
  },
];

const ServicesFAQ = () => {
  const [activeIndex, setActiveIndex] = useState(null);
  const reduceMotion = useReducedMotion();
  const faqId = useId();

  const toggleFAQ = (index) => {
    setActiveIndex((previous) =>
      previous === index ? null : index
    );
  };

  return (
    <section
      id="services-faq"
      className="bg-white py-10 sm:py-16 lg:py-24 mx-auto"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8">

        {/* Section heading */}
        <Reveal className="mb-6 max-w-2xl sm:mb-10 mx-auto">

          <span className="mb-3 flex justify-center items-center gap-2 text-[10px] font-bold uppercase tracking-[0.18em] text-[#0055FF] sm:text-xs">

            <span className="h-1.5 w-1.5 rounded-full bg-[#0055FF]" />

            Frequently Asked Questions

          </span>

          <h2 className="text-[29px] font-bold leading-[1.15] tracking-[-0.035em] text-[#101828] sm:text-[38px] lg:text-[46px] text-center">

            <span className="hidden md:inline">

              Questions about our services?

            </span>

            <span className="md:hidden">

              Frequently asked questions.

            </span>

          </h2>

          <p className="mt-4 text-[13px] leading-[1.8] text-[#64748B] sm:text-base text-center">

            Find answers to common questions about our
            services, development approach and working
            together.

          </p>

        </Reveal>

        {/* FAQ accordion */}
        <div className="max-w-[920px] border-t border-slate-200 mx-auto">

          {faqs.map((faq, index) => {
            const isOpen = activeIndex === index;
            const questionId = `${faqId}-question-${index}`;
            const answerId = `${faqId}-answer-${index}`;

            return (
              <Reveal
                key={faq.question}
                delay={index * 0.035}
              >

                <article className="border-b border-slate-200">

                  <h3>

                    <button
                      id={questionId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={answerId}
                      onClick={() => toggleFAQ(index)}
                      className="group flex min-h-[55px] w-full items-center justify-between gap-4 py-4 text-left sm:py-5"
                    >

                      <span
                        className={`text-[13px] font-semibold leading-relaxed transition-colors sm:text-[15px] ${
                          isOpen
                            ? "text-[#0055FF]"
                            : "text-[#101828] group-hover:text-[#0055FF]"
                        }`}
                      >

                        {faq.question}

                      </span>

                      <span
                        className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-md transition-colors ${
                          isOpen
                            ? "bg-blue-50 text-[#0055FF]"
                            : "text-slate-500"
                        }`}
                      >

                        {isOpen ? (
                          <Minus size={16} />
                        ) : (
                          <Plus size={16} />
                        )}

                      </span>

                    </button>

                  </h3>

                  {/* Animated answer */}
                  <div
                    id={answerId}
                    aria-labelledby={questionId}
                    aria-hidden={!isOpen}
                  >

                    <AnimatePresence initial={false}>

                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{
                            duration: reduceMotion ? 0 : 0.3,
                            ease: [0.22, 1, 0.36, 1],
                          }}
                          className="overflow-hidden"
                        >

                          <p className="max-w-[850px] pb-5 pr-5 text-xs leading-[1.85] text-[#64748B] sm:pb-6 sm:text-sm">

                            {faq.answer}

                          </p>

                        </motion.div>
                      )}

                    </AnimatePresence>

                  </div>

                </article>

              </Reveal>
            );
          })}

        </div>

      </div>
    </section>
  );
};

export default ServicesFAQ;