
import React, { useState, useId } from "react";
import {
  motion,
  AnimatePresence,
  useReducedMotion,
} from "framer-motion";

import { Plus, Minus } from "lucide-react";

import Reveal from "../../../../../components/common/Reveal";

const faqs = [
  {
    question: "How much does a professional website cost?",
    answer:
      "Website development costs depend on the number of pages, design complexity, required features and integrations. We offer starting packages for landing pages, professional websites and corporate websites. A final quotation is provided after understanding your requirements.",
  },
  {
    question: "How long does it take to develop a website?",
    answer:
      "The development timeline depends on the project scope, design requirements, content availability, integrations and approval process. We agree on an estimated delivery schedule before starting development.",
  },
  {
    question: "Will my website be mobile-friendly?",
    answer:
      "Yes. Our websites are developed with responsive layouts to provide a consistent experience across mobile phones, tablets and desktop screens.",
  },
  {
    question: "Can you redesign my existing website?",
    answer:
      "Yes. We can review your existing website and recommend improvements to its design, functionality, responsiveness and performance based on your business requirements.",
  },
  {
    question: "Will I own my website and source code?",
    answer:
      "Website ownership, source code handover, access credentials and third-party licence conditions are defined in the project agreement. We discuss these details before starting development.",
  },
  {
    question: "Are domain and hosting included in the price?",
    answer:
      "Domain registration, hosting and third-party subscriptions are generally quoted separately unless specifically included in your selected package. We can help you choose a suitable hosting arrangement.",
  },
  {
    question: "Can I update my website content myself?",
    answer:
      "Yes, when your project includes a suitable content management system. We can provide an administration interface for managing agreed website content, such as services, articles, images and business information.",
  },
  {
    question: "Do you provide SEO-friendly website development?",
    answer:
      "Yes. We can implement technical SEO foundations such as semantic HTML, metadata, sitemap configuration and appropriate website structure. Ongoing SEO and digital marketing services are available separately. Search rankings cannot be guaranteed.",
  },
  {
    question: "Can you integrate WhatsApp, payments and other tools?",
    answer:
      "Yes. We can integrate supported messaging platforms, payment gateways, analytics tools, booking systems and external APIs. Implementation depends on the provider's requirements, available permissions and agreed project scope.",
  },
  {
    question: "Do you provide maintenance after the website launch?",
    answer:
      "We offer maintenance and technical support options based on your requirements. These may include software updates, bug fixes, content changes and performance improvements under an agreed support arrangement.",
  },
];

const WebsiteFAQ = () => {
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
      id="website-faq"
      className="bg-white py-10 sm:py-16 lg:py-24"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8">

        {/* Section heading */}
        <Reveal className="mb-7 max-w-3xl sm:mb-10 mx-auto">

          <span className="mb-3 flex justify-center items-center gap-2 text-[10px] font-bold uppercase tracking-[0.18em] text-[#0055FF] sm:text-xs">
            <span className="h-1.5 w-1.5 rounded-full bg-[#0055FF]" />
            Frequently Asked Questions
          </span>

          <h2 className="text-[29px] font-bold leading-[1.15] tracking-[-0.035em] text-[#101828] sm:text-[38px] lg:text-[46px] text-center">

            <span className="hidden md:inline">
              Everything you need to know about website
              development.
            </span>

            <span className="md:hidden">
              Frequently asked questions.
            </span>

          </h2>

          <p className="mt-4 text-sm leading-[1.8] text-[#64748B] sm:text-base text-center">
            Find answers to common questions before
            starting your website development project.
          </p>

        </Reveal>

        {/* Accordion */}
        <div className="mx-auto max-w-[980px] space-y-2.5 sm:space-y-3">

          {faqs.map((faq, index) => {
            const isOpen = activeIndex === index;
            const questionId = `${faqId}-question-${index}`;
            const answerId = `${faqId}-answer-${index}`;

            return (
              <Reveal
                key={faq.question}
                delay={0}
              >

                <article
                  className={`overflow-hidden rounded-lg border transition-colors duration-300 sm:rounded-xl ${
                    isOpen
                      ? "border-blue-200 bg-blue-50/30"
                      : "border-slate-200/50 bg-[#F5F7FA] hover:border-blue-100"
                  }`}
                >

                  <h3>
                    <button
                      type="button"
                      id={questionId}
                      aria-expanded={isOpen}
                      aria-controls={answerId}
                      onClick={() => toggleFAQ(index)}
                      className="flex min-h-[54px] w-full items-center justify-between gap-4 px-4 py-4 text-left sm:px-6 sm:py-5"
                    >

                      <span
                        className={`text-[13px] font-semibold leading-relaxed sm:text-[15px] ${
                          isOpen
                            ? "text-[#0055FF]"
                            : "text-[#101828]"
                        }`}
                      >
                        {faq.question}
                      </span>

                      <span
                        className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-md transition-colors ${
                          isOpen
                            ? "bg-blue-100 text-[#0055FF]"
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

                          <p className="px-4 pb-5 text-xs leading-[1.85] text-[#64748B] sm:px-6 sm:pb-6 sm:text-sm">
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

export default WebsiteFAQ;