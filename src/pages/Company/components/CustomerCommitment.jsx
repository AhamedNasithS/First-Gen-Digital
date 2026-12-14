
import React from "react";
import {
  MessageSquare,
  Wallet,
  ClipboardList,
  Headphones,
  Check,
} from "lucide-react";

import Reveal from "../../../components/common/Reveal";

const commitments = [
  {
    icon: MessageSquare,
    title: "Clear Communication",
    description:
      "Stay informed throughout your project with clear updates and meaningful conversations.",
    features: [
      "Regular project updates",
      "Clear communication channels",
      "Open discussions and feedback",
    ],
  },
  {
    icon: Wallet,
    title: "Transparent Pricing and Scope",
    description:
      "Understand what you are paying for, what is included and how your project is structured.",
    features: [
      "Clearly defined requirements",
      "Transparent quotations",
      "Agreed project deliverables",
    ],
  },
  {
    icon: ClipboardList,
    title: "Structured Process",
    description:
      "A planned development approach with defined stages and clear project expectations.",
    features: [
      "Requirements and planning",
      "Development milestones",
      "Testing before delivery",
    ],
  },
  {
    icon: Headphones,
    title: "Maintenance & Support",
    description:
      "Continued technical guidance and maintenance options to support your digital journey.",
    features: [
      "Post-launch guidance",
      "Maintenance options",
      "Future improvement planning",
    ],
  },
];

const CustomerCommitment = () => {
  return (
    <section
      id="customer-commitment"
      className="bg-[#F5F7FA] pb-8 pt-2 sm:pb-12 lg:pb-16"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8">

        <Reveal>

          <div className="relative isolate overflow-hidden rounded-xl bg-[#0D1422] p-4 text-white shadow-xl sm:rounded-2xl sm:p-8 lg:p-12">

            {/* Decorative background glow */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-32 -top-32 -z-10 h-80 w-80 rounded-full bg-blue-700/10 blur-[100px]"
            />

            {/* Section introduction */}
            <Reveal>

              <div className="max-w-3xl mx-auto">

                <span className="mb-3 flex items-center justify-center gap-2 text-[10px] font-bold uppercase tracking-[0.18em] text-blue-300 sm:text-xs">

                  <span className="h-1.5 w-1.5 rounded-full bg-blue-400" />

                  Our Commitment

                </span>

                {/* Desktop title */}
                <h2 className="hidden text-[38px] font-bold leading-[1.15] tracking-[-0.035em] text-white md:block lg:text-[44px] text-center">

                  A clear process. A professional relationship.

                </h2>

                {/* Mobile title */}
                <h2 className="text-[26px] font-bold leading-tight tracking-tight text-white md:hidden text-center">

                  Customer Commitment

                </h2>

                <p className="mt-4 max-w-2xl text-xs leading-[1.85] text-slate-400 sm:text-sm lg:text-base text-center mx-auto">

                  We believe a successful partnership is
                  built on clear communication, mutual
                  understanding and a shared commitment
                  to delivering the right solution.

                </p>

              </div>

            </Reveal>

            {/* Commitment cards */}
            <div className="mt-6 grid grid-cols-1 gap-3 md:mt-10 md:grid-cols-2 md:gap-6 xl:grid-cols-4 xl:gap-8">

              {commitments.map((item, index) => {
                const Icon = item.icon;

                return (
                  <Reveal
                    key={item.title}
                    delay={index * 0.1}
                    className="h-full"
                  >

                    <article className="group h-full rounded-lg border border-white/5 bg-white/[0.05] p-4 transition-colors hover:bg-white/[0.08] md:rounded-xl md:p-5 xl:border-0 xl:bg-white/[0.05] xl:p-6 xl:hover:bg-white/[0.08]">

                      {/* Feature icon and title */}
                      <div className="flex items-center gap-3 md:flex-col md:items-start md:gap-4">

                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/5 text-blue-200 md:h-11 md:w-11">

                          <Icon
                            size={21}
                            strokeWidth={1.7}
                          />

                        </div>

                        <h3 className="text-sm font-semibold leading-snug text-white sm:text-base lg:text-lg">

                          {item.title}

                        </h3>

                      </div>

                      {/* Description */}
                      <p className="mt-3 text-xs leading-[1.8] text-slate-400 sm:text-sm">

                        {item.description}

                      </p>

                      {/* Mobile feature list */}
                      <ul className="mt-4 space-y-2 md:hidden">

                        {item.features.map((feature) => (
                          <li
                            key={feature}
                            className="flex items-start gap-2 text-[11px] leading-relaxed text-slate-300"
                          >

                            <Check
                              size={13}
                              className="mt-0.5 shrink-0 text-blue-400"
                            />

                            {feature}

                          </li>
                        ))}

                      </ul>

                    </article>

                  </Reveal>
                );
              })}

            </div>
          </div>

        </Reveal>
      </div>
    </section>
  );
};

export default CustomerCommitment;