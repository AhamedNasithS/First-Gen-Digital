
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
    question: "What is digital marketing?",
    answer:
      "Digital marketing involves promoting your business through relevant online channels, including search engines, social advertising and other digital platforms. The appropriate approach depends on your business objectives, target customers and marketing requirements.",
  },
  {
    question: "How long does SEO take to show results?",
    answer:
      "SEO generally requires several months of consistent activity before meaningful improvements become visible. The timeline depends on website condition, competition, content quality, technical requirements and search engine systems.",
  },
  {
    question: "Can you guarantee first-page Google rankings?",
    answer:
      "No. Search engine rankings depend on many factors that are outside any marketing provider's control. We focus on appropriate optimization practices, relevant content, technical improvements and measurable marketing activities rather than guaranteed ranking positions.",
  },
  {
    question: "What is the difference between SEO and Google Ads?",
    answer:
      "SEO focuses on improving organic search visibility through website and content optimization. Google Ads allows businesses to participate in paid advertising campaigns. Both approaches can support different marketing objectives and may be used together.",
  },
  {
    question: "Is advertising spend included in the monthly package?",
    answer:
      "Advertising budgets for Google Ads, Facebook Ads and Instagram Ads are separate from campaign setup and management fees unless explicitly included in the agreed proposal. The advertising budget is determined according to your business requirements.",
  },
  {
    question: "Can you optimize my existing website?",
    answer:
      "Yes. We can review your existing website and identify suitable on-page SEO, technical SEO and content optimization opportunities. Required website changes depend on its architecture, available access and current condition.",
  },
  {
    question: "Do you provide Google Analytics setup?",
    answer:
      "Yes. Google Analytics 4 configuration, Google Tag Manager setup and relevant event measurement can be provided according to the agreed requirements. Implementation also considers appropriate consent and privacy configurations.",
  },
  {
    question: "Can you track WhatsApp and phone button clicks?",
    answer:
      "Yes. WhatsApp link clicks, telephone link clicks, form submissions and other relevant website interactions can be measured through configured analytics events. Click events are distinguished from completed enquiries, calls or purchases.",
  },
  {
    question: "Do you provide local SEO services?",
    answer:
      "Yes. Local SEO services can include Google Business Profile configuration assistance for eligible businesses, local keyword research, business information optimization and location-focused website improvements.",
  },
  {
    question: "Can I choose only Google Ads or Meta Ads?",
    answer:
      "Yes. Individual advertising platform setup and management services can be quoted separately. The service scope depends on campaign objectives, advertising budget, required configurations and ongoing management requirements.",
  },
  {
    question: "Will I receive marketing performance reports?",
    answer:
      "Relevant performance reports can be provided according to the selected marketing engagement. Reports may include search visibility, website activity, campaign performance and configured customer interaction metrics where data is available.",
  },
  {
    question: "Can I change my marketing package later?",
    answer:
      "Yes. Marketing requirements may evolve as your business grows. We can review your existing engagement and discuss suitable changes to service scope, advertising channels, campaign budgets and ongoing marketing activities.",
  },
];

const MarketingFAQ = () => {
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
      id="marketing-faq"
      className="bg-[#F5F7FA] py-10 sm:py-16 lg:py-24"
    >

      <div className="mx-auto max-w-[1360px] px-5 sm:px-8">

        <Reveal className="mb-7 max-w-3xl sm:mb-10 mx-auto">

          <span className="mb-3 flex justify-center items-center gap-2 text-[10px] font-bold uppercase tracking-[0.18em] text-[#0055FF] sm:text-xs">

            <span className="h-1.5 w-1.5 rounded-full bg-[#0055FF]" />

            Frequently Asked Questions

          </span>

          <h2 className="text-[29px] font-bold leading-[1.15] tracking-[-0.035em] text-[#101828] sm:text-[38px] lg:text-[46px] text-center">

            Questions about digital marketing and SEO?

          </h2>

          <p className="mt-4 text-sm leading-[1.8] text-[#64748B] sm:text-base text-center">

            Understand our marketing services,
            search optimization approach and important
            considerations before starting your
            digital marketing engagement.

          </p>

        </Reveal>

        {/* FAQ accordion */}
        <div className="max-w-[1080px] space-y-2.5 sm:space-y-3 mx-auto">

          {faqs.map((faq, index) => {
            const isOpen = activeIndex === index;

            const questionId = `${faqId}-question-${index}`;
            const answerId = `${faqId}-answer-${index}`;

            return (
              <Reveal key={faq.question}>

                <article
                  className={`overflow-hidden rounded-lg border bg-white transition-colors sm:rounded-xl ${
                    isOpen
                      ? "border-blue-200"
                      : "border-slate-200/50 hover:border-blue-100"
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
                        className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-md transition-colors ${
                          isOpen
                            ? "bg-blue-50 text-[#0055FF]"
                            : "text-slate-400"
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

                  {/* Expandable answer */}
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

export default MarketingFAQ;