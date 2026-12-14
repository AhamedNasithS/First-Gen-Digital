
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
    question: "How much does e-commerce development cost?",
    answer:
      "E-commerce development costs depend on the selected platform, product catalog, design requirements, administration functionality and integrations. We provide a customized quotation after reviewing your complete business requirements.",
  },
  {
    question: "How long does it take to build an online store?",
    answer:
      "Development timelines depend on project complexity, product information readiness, design approvals, payment integration and shipping requirements. An estimated delivery schedule is agreed during the planning stage.",
  },
  {
    question: "Can I manage products and inventory myself?",
    answer:
      "Yes. When your project includes the appropriate administration modules, you can manage products, categories, pricing, product variants, inventory and available stock information through a dedicated dashboard.",
  },
  {
    question: "Which payment gateways can be integrated?",
    answer:
      "We can evaluate payment gateway options such as Razorpay, Cashfree, Stripe and PayPal based on your business requirements. Integration depends on merchant eligibility, provider approval, supported payment methods and available APIs.",
  },
  {
    question: "Can customers track their orders?",
    answer:
      "Yes. Order details and shipment tracking can be implemented through supported shipping providers and order management workflows. Available tracking functionality depends on the selected logistics integration.",
  },
  {
    question: "Will my online store be mobile-friendly?",
    answer:
      "Yes. We develop responsive storefronts that provide consistent product browsing, shopping cart and checkout experiences across mobile phones, tablets and desktop devices.",
  },
  // {
  //   question: "Can you integrate shipping and delivery providers?",
  //   answer:
  //     "Yes. Supported shipping and logistics providers can be connected based on your delivery locations, fulfillment requirements and available API functionality. Third-party service charges are separate unless agreed otherwise.",
  // },
  {
    question: "Can I add more products as my business grows?",
    answer:
      "Yes. The selected commerce architecture can support additional products, categories and features as your business grows. Large catalogs and increased traffic may require infrastructure or platform upgrades.",
  },
  {
    question: "Can I choose Shopify, WooCommerce or custom development?",
    answer:
      "We can discuss suitable platform options based on your business model, budget and operational requirements. The development approach and supported functionality are confirmed before starting your project.",
  },
  {
    question: "Are hosting and third-party charges included?",
    answer:
      "Hosting, domain registration, platform subscriptions, paid extensions, payment gateway transaction charges and other third-party service costs are quoted separately unless explicitly included in the agreed development package.",
  },
  {
    question: "Can you redesign or migrate my existing online store?",
    answer:
      "Yes. We can review your existing commerce platform and recommend redesign or migration options. Product data, customer information, order history, URL changes and integration requirements are assessed before confirming the migration scope.",
  },
  {
    question: "Do you provide maintenance after the store launches?",
    answer:
      "Yes. Maintenance arrangements can include software updates, technical assistance, bug fixes, integration reviews and ongoing platform improvements based on your selected support scope.",
  },
];

const EcommerceFAQ = () => {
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
      id="ecommerce-faq"
      className="bg-[#F5F7FA] py-10 sm:py-16 lg:py-24"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8">

        {/* Heading */}
        <Reveal className="mb-7 max-w-3xl sm:mb-10 mx-auto">

          <span className="mb-3 flex justify-center items-center gap-2 text-[10px] font-bold uppercase tracking-[0.18em] text-[#0055FF] sm:text-xs">

            <span className="h-1.5 w-1.5 rounded-full bg-[#0055FF]" />

            Frequently Asked Questions

          </span>

          <h2 className="text-[29px] font-bold leading-[1.15] tracking-[-0.035em] text-[#101828] sm:text-[38px] lg:text-[46px] text-center">

            <span className="hidden md:inline">
              Clear answers about e-commerce development.
            </span>

            <span className="md:hidden">
              Frequently asked questions.
            </span>

          </h2>

          <p className="mt-4 text-sm leading-[1.8] text-[#64748B] sm:text-base text-center">
            Understand the development process,
            commerce functionality and important
            considerations before building your store.
          </p>

        </Reveal>

        {/* FAQ accordion */}
        <div className="max-w-[1050px] space-y-2.5 sm:space-y-3 mx-auto">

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
                      className="group flex min-h-[54px] w-full items-center justify-between gap-4 px-4 py-4 text-left sm:px-6 sm:py-5"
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

                  {/* Animated answer */}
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

export default EcommerceFAQ;