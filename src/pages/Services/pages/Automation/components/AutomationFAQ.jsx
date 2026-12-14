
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
    question: "What is business automation?",
    answer:
      "Business automation involves connecting applications and configuring workflows to perform specific repetitive activities automatically. Examples include booking confirmations, payment updates, customer notifications and record synchronization.",
  },
  {
    question: "Can you integrate automation into my existing website?",
    answer:
      "Yes. We can evaluate your existing website or application and determine suitable integration options based on its architecture, available APIs, backend functionality and required access permissions.",
  },
  {
    question: "How much does WhatsApp automation cost?",
    answer:
      "Implementation costs depend on the number of workflows, message templates and integration requirements. WhatsApp messaging charges, provider subscriptions and related service fees are separate unless explicitly included.",
  },
  {
    question: "Do I need a WhatsApp Business account?",
    answer:
      "API-based WhatsApp automation requires appropriate WhatsApp Business Platform setup, supported messaging infrastructure and relevant permissions. Message templates and customer consent requirements must also be considered.",
  },
  {
    question: "Can payment confirmation be automated?",
    answer:
      "Yes. Supported payment gateways can trigger events that are verified by the backend before updating business records and sending appropriate payment confirmations.",
  },
  {
    question: "Can appointment reminders be automated?",
    answer:
      "Yes. Appointment reminders can be configured according to booking information, scheduling rules and supported communication channels. The workflow should also handle cancellations and rescheduled appointments.",
  },
  {
    question: "Can you connect multiple business applications?",
    answer:
      "Yes. Multiple applications can be connected when appropriate APIs, access permissions and integration capabilities are available. We evaluate the feasibility of each integration before implementation.",
  },
  {
    question: "How long does an automation integration take?",
    answer:
      "The implementation timeline depends on integration complexity, available API documentation, account access, business rules and required testing. We agree on the estimated schedule after reviewing the requirements.",
  },
  {
    question: "Are there recurring charges for automation?",
    answer:
      "Some workflows may require hosting, messaging fees, API usage charges or third-party subscriptions. These costs depend on the selected providers and expected usage and are separate from one-time development charges unless agreed otherwise.",
  },
  {
    question: "What happens if an automation workflow fails?",
    answer:
      "Depending on the agreed scope, workflows can include error logging, duplicate-event protection, appropriate retry mechanisms and notifications to responsible users. Failure handling is planned according to the application's requirements.",
  },
  {
    question: "Can automation workflows be modified later?",
    answer:
      "Yes. Existing workflows can be reviewed and extended with additional triggers, actions, conditions and integrations. The required changes are evaluated and quoted according to their complexity.",
  },
  {
    question: "Do you provide ongoing automation support?",
    answer:
      "Yes. Maintenance arrangements can include integration updates, issue resolution, workflow improvements and monitoring based on the agreed support scope.",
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
            className="group flex min-h-[56px] w-full items-center justify-between gap-3 px-4 py-4 text-left sm:px-5"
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

            <span
              aria-hidden="true"
              className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-white text-[#0055FF]"
            >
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
                initial={{
                  height: 0,
                  opacity: 0,
                }}
                animate={{
                  height: "auto",
                  opacity: 1,
                }}
                exit={{
                  height: 0,
                  opacity: 0,
                }}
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

const AutomationFAQ = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  const faqId = useId();
  const reduceMotion = useReducedMotion();

  const midpoint = Math.ceil(faqs.length / 2);

  const columns = [
    faqs.slice(0, midpoint),
    faqs.slice(midpoint),
  ];

  return (
    <section
      id="automation-faq"
      className="bg-white py-10 sm:py-16 lg:py-24"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8">

        <Reveal className="mb-7 max-w-3xl sm:mb-10 mx-auto">

          <span className="mb-3 flex justify-center items-center gap-2 text-[10px] font-bold uppercase tracking-[0.18em] text-[#0055FF] sm:text-xs">
            <span className="h-1.5 w-1.5 rounded-full bg-[#0055FF]" />
            Frequently Asked Questions
          </span>

          <h2 className="text-[29px] font-bold leading-[1.15] tracking-[-0.035em] text-[#101828] sm:text-[38px] lg:text-[46px] text-center">
            Questions about automation & integrations?
          </h2>

          <p className="mt-4 text-sm leading-[1.8] text-[#64748B] sm:text-base text-center">
            Understand the important considerations before
            connecting your applications and automating
            your business workflows.
          </p>

        </Reveal>

        {/* Independent FAQ columns */}
        <div className="grid items-start gap-2.5 lg:grid-cols-2 lg:gap-5">

          {columns.map((column, columnIndex) => (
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

export default AutomationFAQ;