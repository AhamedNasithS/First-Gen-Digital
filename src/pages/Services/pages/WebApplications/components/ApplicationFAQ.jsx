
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
    question: "What is a custom web application?",
    answer:
      "A custom web application is browser-based software developed around specific business requirements, user roles and operational workflows rather than relying entirely on predefined software functionality.",
  },
  {
    question: "How much does custom software development cost?",
    answer:
      "Development costs depend on the application modules, design requirements, business logic, user permissions, integrations and infrastructure. A final quotation is provided after requirement analysis.",
  },
  {
    question: "How long does it take to develop an application?",
    answer:
      "Development timelines vary according to application complexity, number of modules, integration requirements and approval processes. We define an estimated schedule during project planning.",
  },
  {
    question: "Can you integrate our existing software?",
    answer:
      "Yes. Existing business systems can be integrated when appropriate APIs, data access and required permissions are available. Integration feasibility is reviewed before development.",
  },
  {
    question: "Can different users have different permissions?",
    answer:
      "Yes. Role-based access control can be implemented to define which application features and data each authorized user can access according to their responsibilities.",
  },
  {
    question: "Will the application work on mobile devices?",
    answer:
      "We develop responsive web application interfaces that can support desktop, tablet and mobile screens. Specialized mobile workflows can be included where required.",
  },
  {
    question: "Can we add more features in the future?",
    answer:
      "Yes. A modular development approach can help support additional application features, integrations and improvements as your business requirements evolve.",
  },
  {
    question: "Will we receive the source code?",
    answer:
      "Source code ownership, intellectual property rights, repository access and handover conditions are defined in the project agreement before development begins.",
  },
  {
    question: "Can you migrate our existing business data?",
    answer:
      "Data migration can be evaluated after reviewing your existing data structure, available access, data quality and migration requirements. The migration scope is agreed separately.",
  },
  {
    question: "How do you handle application security?",
    answer:
      "We consider appropriate authentication, authorization, input validation, secure data access and dependency management based on the application's security requirements.",
  },
  {
    question: "Do you provide application hosting?",
    answer:
      "Yes. We can recommend and configure suitable deployment environments according to application requirements. Hosting and third-party infrastructure costs are generally quoted separately.",
  },
  {
    question: "Do you provide ongoing maintenance and support?",
    answer:
      "Yes. Ongoing support can include technical assistance, software updates, issue resolution and additional development based on an agreed maintenance arrangement.",
  },
];

const FAQItem = ({
  faq,
  index,
  activeIndex,
  setActiveIndex,
  faqId,
  reduceMotion,
}) => {
  const isOpen = activeIndex === index;

  const questionId = `${faqId}-question-${index}`;
  const answerId = `${faqId}-answer-${index}`;

  return (
    <Reveal>

      <article
        className={`overflow-hidden rounded-lg border transition-colors sm:rounded-xl ${
          isOpen
            ? "border-blue-200 bg-blue-50/30"
            : "border-slate-200/50 bg-[#F5F7FA]"
        }`}
      >

        <h3>

          <button
            type="button"
            id={questionId}
            aria-expanded={isOpen}
            aria-controls={answerId}
            onClick={() =>
              setActiveIndex((previous) =>
                previous === index ? null : index
              )
            }
            className="group flex min-h-[58px] w-full items-center justify-between gap-3 px-4 py-4 text-left sm:px-5"
          >

            <span
              className={`text-[13px] font-semibold leading-relaxed sm:text-sm ${
                isOpen
                  ? "text-[#0055FF]"
                  : "text-[#101828] group-hover:text-[#0055FF]"
              }`}
            >

              {faq.question}

            </span>

            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-white text-[#0055FF]">

              {isOpen ? (
                <Minus size={16} />
              ) : (
                <Plus size={16} />
              )}

            </span>

          </button>

        </h3>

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

                <p className="px-4 pb-5 text-xs leading-[1.85] text-[#64748B] sm:px-5 sm:text-sm">

                  {faq.answer}

                </p>

              </motion.div>
            )}

          </AnimatePresence>

        </div>

      </article>

    </Reveal>
  );
};

const ApplicationFAQ = () => {
  const [activeIndex, setActiveIndex] = useState(null);
  const faqId = useId();
  const reduceMotion = useReducedMotion();

  const midpoint = Math.ceil(faqs.length / 2);

  const faqColumns = [
    faqs.slice(0, midpoint),
    faqs.slice(midpoint),
  ];

  return (
    <section
      id="application-faq"
      className="bg-white py-10 sm:py-16 lg:py-24"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8">

        <Reveal className="mb-7 max-w-3xl sm:mb-10">

          <span className="mb-3 inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.18em] text-[#0055FF] sm:text-xs">
            <span className="h-1.5 w-1.5 rounded-full bg-[#0055FF]" />
            Frequently Asked Questions
          </span>

          <h2 className="text-[29px] font-bold leading-[1.15] tracking-[-0.035em] text-[#101828] sm:text-[38px] lg:text-[46px]">

            Questions about custom software development?

          </h2>

          <p className="mt-4 text-sm leading-[1.8] text-[#64748B] sm:text-base">

            Understand the important considerations before
            planning your custom business application.

          </p>

        </Reveal>

        {/* Responsive independent FAQ columns */}
        <div className="grid items-start gap-2.5 lg:grid-cols-2 lg:gap-5">

          {faqColumns.map((column, columnIndex) => (
            <div
              key={columnIndex}
              className="min-w-0 space-y-2.5 sm:space-y-3"
            >

              {column.map((faq, itemIndex) => {
                const index =
                  columnIndex === 0
                    ? itemIndex
                    : midpoint + itemIndex;

                return (
                  <FAQItem
                    key={faq.question}
                    faq={faq}
                    index={index}
                    activeIndex={activeIndex}
                    setActiveIndex={setActiveIndex}
                    faqId={faqId}
                    reduceMotion={reduceMotion}
                  />
                );
              })}

            </div>
          ))}

        </div>

      </div>
    </section>
  );
};

export default ApplicationFAQ;