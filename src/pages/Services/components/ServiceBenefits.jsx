
import React from "react";
import {
  Target,
  Layers,
  Smartphone,
  ShieldCheck,
  MessageSquare,
  Wrench,
} from "lucide-react";

import Reveal from "../../../components/common/Reveal";

const benefits = [
  {
    icon: Target,
    title: "Business-Focused Solutions",
    description:
      "Technology decisions aligned with your actual business requirements and objectives.",
  },
  {
    icon: Layers,
    title: "Modern Architecture",
    description:
      "Structured, reusable and maintainable development practices designed for future growth.",
  },
  {
    icon: Smartphone,
    title: "Responsive Experiences",
    description:
      "Digital experiences designed to work across desktop, tablet and mobile devices.",
  },
  {
    icon: ShieldCheck,
    title: "Security & Reliability",
    description:
      "Thoughtful engineering practices focused on protecting data and reducing technical risks.",
  },
  {
    icon: MessageSquare,
    title: "Transparent Communication",
    description:
      "Clear project expectations, meaningful updates and open communication throughout development.",
  },
  {
    icon: Wrench,
    title: "Long-Term Maintainability",
    description:
      "Flexible digital foundations that support future changes, improvements and maintenance.",
  },
];

const ServiceBenefits = () => {
  return (
    <section
      id="service-benefits"
      className="bg-[#F5F7FA] py-10 sm:py-16 lg:py-24"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8">

        {/* Section heading */}
        <Reveal className="mb-6 max-w-2xl sm:mb-10">

          <span className="mb-3 inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.18em] text-[#0055FF] sm:text-xs">

            <span className="h-1.5 w-1.5 rounded-full bg-[#0055FF]" />

            What You Can Expect

          </span>

          <h2 className="text-[29px] font-bold leading-[1.15] tracking-[-0.035em] text-[#101828] sm:text-[38px] lg:text-[46px]">

            <span className="hidden md:inline">

              Designed to deliver practical business value.

            </span>

            <span className="md:hidden">

              Engineered for peace of mind.

            </span>

          </h2>

          <p className="mt-4 text-[13px] leading-[1.8] text-[#64748B] sm:text-base">

            Our services are designed with your business
            requirements, user experience and long-term
            digital needs in mind.

          </p>

        </Reveal>

        {/* Responsive benefits grid */}
        <div className="grid grid-cols-2 gap-2.5 sm:gap-4 lg:grid-cols-3 lg:gap-5">

          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;

            return (
              <Reveal
                key={benefit.title}
                delay={(index % 3) * 0.08}
                className="h-full"
              >

                <article className="group h-full min-w-0 rounded-lg border border-slate-200/40 bg-white p-3 transition-all duration-300 hover:border-blue-200 hover:shadow-lg motion-safe:hover:-translate-y-1 sm:rounded-xl sm:p-5 lg:p-7">

                  {/* Icon */}
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-50 text-[#0055FF] transition-colors group-hover:bg-[#0055FF] group-hover:text-white sm:h-11 sm:w-11">

                    <Icon
                      size={20}
                      strokeWidth={1.8}
                    />

                  </div>

                  {/* Content */}
                  <h3 className="mt-3 break-words text-xs font-bold leading-snug text-[#101828] sm:mt-4 sm:text-base">

                    {benefit.title}

                  </h3>

                  <p className="mt-2 text-[11px] leading-[1.75] text-[#64748B] sm:text-sm">

                    {benefit.description}

                  </p>

                </article>

              </Reveal>
            );
          })}

        </div>

      </div>
    </section>
  );
};

export default ServiceBenefits;