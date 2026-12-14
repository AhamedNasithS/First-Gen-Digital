
import React, { useState } from "react";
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
    question: "How much does a website or application cost?",
    answer:
      "The cost depends on your project requirements, design complexity, functionality and integrations. After understanding your business needs, we provide a customized quotation with a clear project scope.",
  },
  {
    question: "How long does it take to develop a website?",
    answer:
      "Development timelines depend on the size and complexity of your project. A business website generally requires less time than a custom web application. We establish an estimated timeline during the project planning stage.",
  },
  {
    question: "Will my website be mobile-friendly?",
    answer:
      "Yes. We build responsive websites and applications designed to provide a consistent and intuitive experience across mobile phones, tablets and desktop devices.",
  },
  {
    question: "Do you provide maintenance and ongoing support?",
    answer:
      "Yes. We offer maintenance and technical support options to help keep your digital platforms updated, secure and functioning smoothly. Support arrangements can be customized based on your requirements.",
  },
  {
    question: "How do I get started with my project?",
    answer:
      "Simply contact us through our website, email or WhatsApp. We will discuss your business goals, understand your requirements and recommend an appropriate digital solution.",
  },
];

const FAQ = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const reduceMotion = useReducedMotion();

  const toggleFAQ = (index) => {
    setActiveIndex((previous) =>
      previous === index ? null : index
    );
  };

  return (
    <section
      id="faq"
      className="bg-white py-10 sm:py-16 lg:py-24"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8">

        {/* Heading */}
        <Reveal className="mx-auto mb-7 max-w-2xl text-center sm:mb-10">

          <span className="mb-3 inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.18em] text-[#0055FF] sm:text-xs">

            <span className="h-1.5 w-1.5 rounded-full bg-[#0055FF]" />

            FAQs

          </span>

          <h2 className="text-[29px] font-bold leading-[1.15] tracking-[-0.035em] text-[#101828] sm:text-[38px] lg:text-[46px]">
            Let's answer your questions.
          </h2>

          <p className="mt-3 text-xs leading-[1.8] text-[#64748B] sm:text-base">
            Everything you need to know before starting your
            digital journey with us.
          </p>

        </Reveal>

        {/* Accordion */}
        <div className="mx-auto max-w-[920px] space-y-2.5 sm:space-y-3">

          {faqs.map((faq, index) => {
            const isOpen = activeIndex === index;

            return (
              <Reveal
                key={faq.question}
                delay={index * 0.04}
              >

                <div
                  className={`overflow-hidden rounded-lg border transition-colors duration-300 sm:rounded-xl ${
                    isOpen
                      ? "border-blue-100 bg-[#F5F7FA]"
                      : "border-transparent bg-[#F5F7FA] hover:border-slate-200"
                  }`}
                >

                  {/* Question */}
                  <h3>

                    <button
                      id={`faq-question-${index}`}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={`faq-answer-${index}`}
                      onClick={() => toggleFAQ(index)}
                      className="flex min-h-[52px] w-full items-center justify-between gap-4 px-4 py-4 text-left sm:px-6 sm:py-5"
                    >

                      <span
                        className={`text-[13px] font-semibold leading-relaxed sm:text-[15px] ${
                          isOpen
                            ? "text-[#101828]"
                            : "text-[#344054]"
                        }`}
                      >
                        {faq.question}
                      </span>

                      <span
                        className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-md transition-colors ${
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
                    id={`faq-answer-${index}`}
                    aria-labelledby={`faq-question-${index}`}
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

                </div>

              </Reveal>
            );
          })}

        </div>

      </div>
    </section>
  );
};

export default FAQ;