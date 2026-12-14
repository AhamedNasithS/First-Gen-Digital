
import React from "react";
import {
  Eye,
  Target,
  MapPin,
  MousePointer2,
  BarChart3,
  TrendingUp,
} from "lucide-react";

import Reveal from "../../../../../components/common/Reveal";

const benefits = [
  {
    icon: Eye,
    title: "Online Visibility",
    description:
      "Help potential customers discover your business through relevant search results and digital channels.",
  },
  {
    icon: Target,
    title: "Relevant Customer Reach",
    description:
      "Focus marketing activities on audiences interested in your products, services and business offerings.",
  },
  {
    icon: MapPin,
    title: "Local Business Discovery",
    description:
      "Improve your business presence for customers searching within your relevant service locations.",
  },
  {
    icon: MousePointer2,
    title: "Meaningful Customer Actions",
    description:
      "Connect marketing activities with enquiries, appointment requests, purchases and relevant customer interactions.",
  },
  {
    icon: BarChart3,
    title: "Measurable Performance",
    description:
      "Understand website activity, campaign performance and customer interactions through relevant analytics.",
  },
  {
    icon: TrendingUp,
    title: "Continuous Improvement",
    description:
      "Review available performance information and refine marketing activities according to business objectives.",
  },
];

const MarketingBenefits = () => {
  return (
    <section
      id="marketing-benefits"
      className="bg-white py-10 sm:py-16 lg:py-24"
    >

      <div className="mx-auto max-w-[1360px] px-5 sm:px-8">

        <Reveal className="mb-7 max-w-3xl sm:mb-10">

          <span className="mb-3 inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.18em] text-[#0055FF] sm:text-xs">

            <span className="h-1.5 w-1.5 rounded-full bg-[#0055FF]" />

            Why Digital Marketing Matters

          </span>

          <h2 className="text-[29px] font-bold leading-[1.15] tracking-[-0.035em] text-[#101828] sm:text-[38px] lg:text-[46px]">
            Being online is only the beginning.
          </h2>

          <p className="mt-4 text-sm leading-[1.8] text-[#64748B] sm:text-base">
            A professional website provides your digital
            foundation. Thoughtful marketing helps relevant
            customers discover your business and understand
            the value you provide.
          </p>

        </Reveal>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3 lg:gap-5">

          {benefits.map((item, index) => {
            const Icon = item.icon;

            return (
              <Reveal
                key={item.title}
                delay={(index % 3) * 0.08}
                className="h-full"
              >

                <article className="group flex h-full min-w-0 items-start gap-3 rounded-xl border border-slate-100 bg-[#F5F7FA] p-4 transition-all duration-300 hover:border-blue-200 hover:bg-white hover:shadow-lg sm:flex-col sm:gap-0 sm:p-6 lg:p-7">

                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-100/60 text-[#0055FF] transition-colors group-hover:bg-[#0055FF] group-hover:text-white sm:h-12 sm:w-12">

                    <Icon size={23} strokeWidth={1.8} />

                  </div>

                  <div className="min-w-0 sm:mt-4">

                    <h3 className="text-sm font-bold leading-snug text-[#101828] sm:text-lg">
                      {item.title}
                    </h3>

                    <p className="mt-2 text-xs leading-[1.8] text-[#64748B] sm:text-sm">
                      {item.description}
                    </p>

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

export default MarketingBenefits;