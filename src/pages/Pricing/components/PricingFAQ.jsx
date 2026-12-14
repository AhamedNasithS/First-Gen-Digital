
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
    question:
      "Are the prices displayed on this page fixed?",
    answer:
      "The displayed prices are indicative default costs for the listed development and service packages. Final project pricing depends on the approved requirements, design complexity, functionality, integrations and delivery scope.",
  },
  {
    question:
      "Are hosting and domain charges included?",
    answer:
      "Yes. Hosting, domain registration, renewal charges and third-party subscriptions are separate unless explicitly included in your agreed commercial proposal. We can assist with selecting suitable services according to your project requirements.",
  },
  {
    question:
      "Can I customize an existing website package?",
    answer:
      "Yes. You can extend a standard website package with additional pages, forms, integrations, analytics configurations and other supported functionality. The final scope and pricing will be confirmed before development begins.",
  },
  {
    question:
      "How does the project cost estimator work?",
    answer:
      "The estimator combines the starting price of your selected project foundation with optional chargeable add-ons. It also displays recurring maintenance fees separately. Features already included in the selected package are excluded from additional charges where configured. The estimate is not a final quotation.",
  },
  {
    question:
      "When do I need to make project payments?",
    answer:
      "Payment schedules depend on the project scope and commercial agreement. Standard website projects may use an advance and final payment structure, while larger applications may use multiple development milestones. All payment arrangements are confirmed before the project begins.",
  },
  {
    question:
      "Are website maintenance services compulsory?",
    answer:
      "No. Website maintenance is generally optional. You can select monthly or annual maintenance according to your ongoing requirements. Certain managed applications may require separate operational support arrangements, which will be explained in the proposal.",
  },
  {
    question:
      "Are third-party integrations and subscriptions included?",
    answer:
      "Integration development charges cover the agreed implementation scope. External API usage charges, payment gateway transaction fees, messaging charges, hosting and other third-party subscriptions are generally separate.",
  },
  {
    question:
      "Will additional requirements increase the project cost?",
    answer:
      "Requirements outside the approved project scope may require additional development work and revised commercial terms. Such changes are reviewed and agreed with you before implementation.",
  },
  {
    question:
      "Are applicable taxes included in the displayed prices?",
    answer:
      "Displayed starting prices exclude applicable taxes unless explicitly stated otherwise. The final commercial proposal or invoice will specify the applicable charges and payment amount.",
  },
  {
    question:
      "Can I request a customized quotation for my business?",
    answer:
      "Yes. You can use our project cost estimator, submit your requirements through the Contact page or connect with us directly. We will assess the requirements and discuss an appropriate development scope and commercial proposal.",
  },
];

const PricingFAQ = () => {
  const [activeIndex, setActiveIndex] =
    useState(null);

  const faqId = useId();
  const reducedMotion = useReducedMotion();

  const toggleFAQ = (index) => {
    setActiveIndex((previous) =>
      previous === index ? null : index
    );
  };

  return (
    <section
      id="pricing-faq"
      className="bg-white py-10 sm:py-16 lg:py-24"
    >

      <div className="mx-auto max-w-[1360px] px-5 sm:px-8">

        <Reveal className="mb-7 max-w-3xl sm:mb-10 mx-auto">

          <span className="mb-3 flex justify-center items-center gap-2 text-[10px] font-bold uppercase tracking-[0.18em] text-[#0055FF] sm:text-xs">
            <span className="h-1.5 w-1.5 rounded-full bg-[#0055FF]" />
            Frequently Asked Questions
          </span>

          <h2 className="text-[29px] font-bold leading-[1.15] tracking-[-0.035em] text-[#101828] sm:text-[38px] lg:text-[46px] text-center">
            Frequently asked questions regarding our pricing.
          </h2>

          <p className="mt-4 text-sm leading-[1.8] text-[#64748B] sm:text-base text-center">
            Understand our pricing approach, payment
            structure and commercial considerations
            before starting your digital project.
          </p>

        </Reveal>

        <div className="max-w-[1080px] space-y-2.5 sm:space-y-3 mx-auto">

          {faqs.map((faq, index) => {
            const isOpen = activeIndex === index;

            const questionId =
              `${faqId}-question-${index}`;

            const answerId =
              `${faqId}-answer-${index}`;

            return (
              <Reveal key={faq.question}>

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
                      onClick={() => toggleFAQ(index)}
                      className="group flex min-h-[56px] w-full items-center justify-between gap-4 px-4 py-4 text-left sm:px-6 sm:py-5"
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
                            duration: reducedMotion ? 0 : 0.3,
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

export default PricingFAQ;