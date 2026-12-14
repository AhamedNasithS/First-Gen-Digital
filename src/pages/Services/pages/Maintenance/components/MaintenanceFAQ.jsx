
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
    question: "Why does my website need ongoing maintenance?",
    answer:
      "Websites require regular technical attention to remain functional, updated and aligned with changing business requirements. Maintenance helps identify software issues, improve reliability and reduce avoidable technical risks.",
  },
  {
    question: "Can you maintain a website developed by another company?",
    answer:
      "Yes. We can assess websites developed by other agencies or developers. Support depends on the existing technology, code quality, documentation, authorized access and technical feasibility.",
  },
  {
    question: "What is included in a website maintenance plan?",
    answer:
      "Maintenance coverage depends on your selected package. It may include website reviews, software updates, minor content changes, performance assessments, backup configuration reviews and technical assistance.",
  },
  {
    question: "How often will my website be reviewed?",
    answer:
      "Website review frequency depends on the selected maintenance plan. We define the monitoring schedule, maintenance activities and support arrangements before the engagement begins.",
  },
  {
    question: "Are hosting and domain renewal charges included?",
    answer:
      "Hosting, domain renewals, premium plugins and third-party subscriptions are separate from maintenance service fees unless explicitly included in your agreed proposal.",
  },
  {
    question: "Can I request changes to my website content?",
    answer:
      "Yes. Minor changes to existing text, images, contact information and service details can be included within your selected plan's content update limits. New pages or extensive design changes require separate scope.",
  },
  {
    question: "Do you provide website backups?",
    answer:
      "Backup configuration and recovery planning can be included according to your maintenance plan and hosting environment. Backup frequency, storage requirements and restoration arrangements are agreed separately.",
  },
  {
    question: "What happens if my website stops working?",
    answer:
      "You can report the issue through our support enquiry process. We investigate relevant technical problems according to your support coverage, available access and the nature of the incident.",
  },
  {
    question: "Can I request new features under a maintenance plan?",
    answer:
      "Minor improvements may be included within an agreed maintenance scope. New application modules, major functionality, additional integrations and significant development work require a separate quotation.",
  },
  {
    question: "Do you provide website security maintenance?",
    answer:
      "Supported security updates, dependency reviews and appropriate configuration assessments can be included according to your plan. Maintenance reduces avoidable risks but cannot guarantee complete protection against all security threats.",
  },
  {
    question: "Can I upgrade my maintenance plan later?",
    answer:
      "Yes. Maintenance coverage can be reviewed and adjusted as your website, business requirements and support needs evolve. Updated pricing and scope will be agreed before changes take effect.",
  },
  {
    question: "Do you provide emergency or 24-hour support?",
    answer:
      "Emergency response and support availability depend on the agreed maintenance arrangement. Continuous staffing, guaranteed response times and out-of-hours assistance are not included unless explicitly agreed.",
  },
  {
    question: "Can I request one-time website maintenance?",
    answer:
      "Yes. Individual website assessments, technical corrections, performance reviews and specific maintenance activities can be quoted separately without requiring a monthly maintenance package.",
  },
  {
    question: "How do I request website support?",
    answer:
      "Complete the website support enquiry form with your website address, request category, priority and a clear description of your requirement. You can then review and submit your enquiry through our Contact page.",
  },
];

const MaintenanceFAQ = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  const faqId = useId();
  const reduceMotion = useReducedMotion();

  const toggleFAQ = (index) => {
    setActiveIndex((previous) =>
      previous === index ? null : index
    );
  };

  return (
    <section
      id="maintenance-faq"
      className="bg-white py-10 sm:py-16 lg:py-24"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8">

        <Reveal className="mb-7 max-w-3xl sm:mb-10 mx-auto">

          <span className="mb-3 flex justify-center items-center gap-2 text-[10px] font-bold uppercase tracking-[0.18em] text-[#0055FF] sm:text-xs">
            <span className="h-1.5 w-1.5 rounded-full bg-[#0055FF]" />
            Frequently Asked Questions
          </span>

          <h2 className="text-[29px] font-bold leading-[1.15] tracking-[-0.035em] text-[#101828] sm:text-[38px] lg:text-[46px] text-center">
            Questions about website maintenance?
          </h2>

          <p className="mt-4 text-sm leading-[1.8] text-[#64748B] sm:text-base text-center">
            Understand our maintenance services, ongoing
            support arrangements and important considerations
            before choosing your website care plan.
          </p>

        </Reveal>

        {/* FAQ accordion */}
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

export default MaintenanceFAQ;