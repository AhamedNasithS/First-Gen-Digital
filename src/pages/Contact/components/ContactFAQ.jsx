
import React, { useId, useState } from "react";

import {
  motion,
  AnimatePresence,
  useReducedMotion,
} from "framer-motion";

import {
  Plus,
  Minus,
  HelpCircle,
  Mail,
} from "lucide-react";

import Reveal from "../../../components/common/Reveal";

import {
  businessContact,
  contactFAQs,
} from "../contactData";

const ContactFAQ = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  const faqId = useId();
  const reducedMotion = useReducedMotion();

  return (
    <section
      id="contact-faq"
      className="bg-[#F5F7FA] py-10 sm:py-16 lg:py-24"
    >

      <div className="mx-auto max-w-[1000px] px-5 sm:px-8">

        {/* Centered heading */}
        <Reveal className="mb-7 text-center sm:mb-10">

          <span className="inline-flex rounded-full bg-slate-200/70 px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-[#475467]">

            Clarity & Terms

          </span>

          <h2 className="mt-4 text-[29px] font-bold leading-[1.15] tracking-[-0.035em] text-[#101828] sm:text-[38px] lg:text-[46px]">

            Frequently Asked Questions

          </h2>

          <p className="mx-auto mt-3 max-w-3xl text-sm leading-[1.8] text-[#64748B] sm:text-base">

            Everything you need to know about initiating,
            scoping and working with First Gen Digital.

          </p>

        </Reveal>

        {/* FAQ accordion */}
        <div className="space-y-3 sm:space-y-4">

          {contactFAQs.map((item, index) => {
            const isOpen = activeIndex === index;

            const questionId =
              `${faqId}-question-${index}`;

            const answerId =
              `${faqId}-answer-${index}`;

            return (
              <Reveal key={item.question}>

                <article
                  className={`overflow-hidden rounded-xl border bg-white transition-colors ${
                    isOpen
                      ? "border-blue-200"
                      : "border-slate-100 hover:border-blue-100"
                  }`}
                >

                  <h3>

                    <button
                      type="button"
                      id={questionId}
                      aria-controls={answerId}
                      aria-expanded={isOpen}
                      onClick={() =>
                        setActiveIndex((previous) =>
                          previous === index ? null : index
                        )
                      }
                      className="flex min-h-[60px] w-full items-center justify-between gap-4 px-4 py-5 text-left sm:px-6 sm:py-6"
                    >

                      <span
                        className={`text-[13px] font-semibold leading-relaxed sm:text-base ${
                          isOpen
                            ? "text-[#0055FF]"
                            : "text-[#101828]"
                        }`}
                      >

                        {index + 1}. {item.question}

                      </span>

                      <span
                        aria-hidden="true"
                        className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md text-slate-500"
                      >

                        {isOpen ? (
                          <Minus size={19} />
                        ) : (
                          <Plus size={19} />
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

                            {item.answer}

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

        {/* Additional consultation */}
        <Reveal className="mt-7 sm:mt-10">

          <div className="flex flex-col gap-4 rounded-xl border border-slate-200/40 bg-white/60 p-4 sm:flex-row sm:items-center sm:justify-between sm:p-6">

            <div className="flex items-start gap-3">

              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-blue-100/70 text-[#0055FF]">

                <HelpCircle size={22} />

              </div>

              <div>

                <h3 className="text-sm font-bold text-[#101828] sm:text-base">

                  Need a specialized consultation?

                </h3>

                <p className="mt-1.5 text-xs leading-relaxed text-[#64748B]">

                  Discuss your business and technical
                  requirements directly with us.

                </p>

              </div>

            </div>

            <a
              href={`mailto:${businessContact.email}?subject=${encodeURIComponent(
                "Technical Consultation Enquiry"
              )}`}
              className="flex min-h-[44px] shrink-0 items-center justify-center gap-2 rounded-lg border border-slate-200/50 bg-white px-4 py-3 text-xs font-semibold text-[#101828] transition hover:border-blue-200 hover:text-[#0055FF]"
            >

              <Mail size={16} />

              Email Technical Team

            </a>

          </div>

        </Reveal>

      </div>

    </section>
  );
};

export default ContactFAQ;