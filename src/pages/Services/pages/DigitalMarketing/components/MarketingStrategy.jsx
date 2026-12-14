
import React from "react";
import {
  Search,
  Users,
  ShoppingCart,
  Target,
  ClipboardList,
  Handshake,
  CheckCircle2,
} from "lucide-react";

import Reveal from "../../../../../components/common/Reveal";

const objectives = [
  {
    icon: Search,
    title: "Increase Search Visibility",
    description:
      "Improve relevant search accessibility through website optimization and search-focused marketing.",
    focus: "SEO & Local SEO",
  },
  {
    icon: Users,
    title: "Generate Relevant Enquiries",
    description:
      "Connect marketing activities with meaningful customer enquiries and lead generation objectives.",
    focus: "Google Ads & Meta Ads",
  },
  {
    icon: ShoppingCart,
    title: "Support Online Sales",
    description:
      "Build measurable marketing activities around product discovery and supported purchase workflows.",
    focus: "E-Commerce Marketing",
  },
  {
    icon: Target,
    title: "Improve Customer Reach",
    description:
      "Help relevant audiences discover your products, services and business offerings.",
    focus: "Audience & Campaign Strategy",
  },
];

const responsibilities = [
  {
    icon: ClipboardList,
    title: "What We Handle",
    items: [
      "Marketing research and strategic planning",
      "Agreed SEO and technical improvements",
      "Campaign setup and management",
      "Analytics and event tracking configuration",
      "Performance review and reporting",
    ],
  },
  {
    icon: Handshake,
    title: "What We Need From You",
    items: [
      "Accurate business and service information",
      "Clear business and marketing objectives",
      "Appropriate website and account access",
      "Approved advertising budgets",
      "Content and campaign approvals",
    ],
  },
];

const MarketingStrategy = () => {
  return (
    <section
      id="marketing-strategy"
      className="bg-white py-10 sm:py-16 lg:py-24"
    >

      <div className="mx-auto max-w-[1360px] px-5 sm:px-8">

        <Reveal className="mb-7 max-w-3xl sm:mb-10">

          <span className="mb-3 inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.18em] text-[#0055FF] sm:text-xs">

            <span className="h-1.5 w-1.5 rounded-full bg-[#0055FF]" />

            Business-Focused Marketing

          </span>

          <h2 className="text-[29px] font-bold leading-[1.15] tracking-[-0.035em] text-[#101828] sm:text-[38px] lg:text-[46px]">
            Marketing built around your business objectives.
          </h2>

          <p className="mt-4 text-sm leading-[1.8] text-[#64748B] sm:text-base">
            Different businesses have different marketing
            priorities. We define suitable activities around
            your audience, business requirements and
            measurable objectives.
          </p>

        </Reveal>

        {/* Business objective cards */}
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 xl:grid-cols-4 xl:gap-5">

          {objectives.map((item, index) => {
            const Icon = item.icon;

            return (
              <Reveal
                key={item.title}
                delay={index * 0.08}
                className="h-full"
              >

                <article className="group flex h-full flex-col rounded-xl border border-slate-200/50 bg-[#F5F7FA] p-4 transition-all duration-300 hover:border-blue-200 hover:bg-white hover:shadow-md sm:p-6">

                  <div className="flex items-start gap-3 sm:flex-col">

                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-100/60 text-[#0055FF]">

                      <Icon size={22} strokeWidth={1.8} />

                    </div>

                    <div className="min-w-0">

                      <h3 className="text-sm font-bold leading-snug text-[#101828] sm:text-base">
                        {item.title}
                      </h3>

                      <p className="mt-3 text-xs leading-[1.8] text-[#64748B]">
                        {item.description}
                      </p>

                    </div>

                  </div>

                  <div className="mt-auto pt-5">

                    <div className="rounded-md border border-blue-100 bg-blue-50/60 p-2.5">

                      <span className="text-[9px] font-bold uppercase tracking-wide text-[#0055FF]">
                        Marketing Focus
                      </span>

                      <p className="mt-1.5 text-[11px] font-semibold leading-relaxed text-[#475467]">
                        {item.focus}
                      </p>

                    </div>

                  </div>

                </article>

              </Reveal>
            );
          })}

        </div>

        {/* Collaboration and responsibilities */}
        <Reveal className="mt-7 lg:mt-10">

          <div className="rounded-xl border border-slate-200/50 bg-[#F5F7FA] p-4 sm:p-6 lg:p-8">

            <h3 className="text-lg font-bold tracking-tight text-[#101828] sm:text-xl lg:text-2xl">
              A collaborative approach to marketing.
            </h3>

            <p className="mt-3 max-w-3xl text-xs leading-[1.8] text-[#64748B] sm:text-sm">
              Effective marketing requires clear business
              information, coordinated implementation
              and ongoing collaboration.
            </p>

            <div className="mt-5 grid gap-3 lg:grid-cols-2 lg:gap-5">

              {responsibilities.map((item) => {
                const Icon = item.icon;

                return (
                  <article
                    key={item.title}
                    className="rounded-lg border border-slate-100 bg-white p-4 sm:p-6"
                  >

                    <div className="flex items-center gap-3">

                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-[#0055FF]">
                        <Icon size={20} />
                      </div>

                      <h4 className="text-sm font-bold text-[#101828] sm:text-base">
                        {item.title}
                      </h4>

                    </div>

                    <ul className="mt-5 space-y-3">

                      {item.items.map((feature) => (
                        <li
                          key={feature}
                          className="flex items-start gap-2 text-xs leading-relaxed text-[#475467] sm:text-sm"
                        >

                          <CheckCircle2
                            size={15}
                            className="mt-0.5 shrink-0 text-[#0055FF]"
                          />

                          {feature}

                        </li>
                      ))}

                    </ul>

                  </article>
                );
              })}

            </div>

          </div>

        </Reveal>

      </div>

    </section>
  );
};

export default MarketingStrategy;