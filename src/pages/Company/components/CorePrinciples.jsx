
import React from "react";
import {
  Target,
  MessageSquare,
  PenTool,
  ShieldCheck,
  RefreshCw,
  TrendingUp,
  Check,
} from "lucide-react";

import Reveal from "../../../components/common/Reveal";

const principles = [
  {
    icon: Target,
    title: "Business First",
    description:
      "Every technology decision starts with understanding your business goals, customers and practical requirements.",
    value: "Purpose",
  },
  {
    icon: MessageSquare,
    title: "Clarity & Transparency",
    description:
      "We believe in clear communication, realistic expectations and an open approach throughout development.",
    value: "Trust",
  },
  {
    icon: PenTool,
    title: "Thoughtful Design",
    description:
      "Design should do more than look good. It should make digital experiences intuitive, accessible and meaningful.",
    value: "Experience",
  },
  {
    icon: ShieldCheck,
    title: "Reliable Engineering",
    description:
      "We focus on clean code, maintainable architecture and thoughtful engineering practices from the beginning.",
    value: "Quality",
  },
  {
    icon: RefreshCw,
    title: "Continuous Improvement",
    description:
      "Technology evolves, and so do business needs. We believe in learning, refining and improving our solutions.",
    value: "Progress",
  },
  {
    icon: TrendingUp,
    title: "Long-Term Value",
    description:
      "Our goal is to build digital foundations that remain useful, adaptable and aligned with your future growth.",
    value: "Growth",
  },
];

const CorePrinciples = () => {
  return (
    <section
      id="core-principles"
      className="bg-[#F5F7FA] py-10 sm:py-16 lg:py-24"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8">

        {/* Section heading */}
        <Reveal className="mb-6 max-w-2xl sm:mb-10 mx-auto">

          <span className="mb-3 flex items-center justify-center gap-2 text-[10px] font-bold uppercase tracking-[0.18em] text-[#0055FF] sm:text-xs">
            <span className="h-1.5 w-1.5 rounded-full bg-[#0055FF]" />
            Our Core Principles
          </span>

          <h2 className="text-[29px] font-bold leading-[1.15] tracking-[-0.035em] text-[#101828] sm:text-[38px] lg:text-[46px] text-center">
            Principles that guide every project.
          </h2>
        </Reveal>

        {/* Principle grid */}
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3 lg:gap-5">
          {principles.map((item, index) => {
            const Icon = item.icon;

            return (
              <Reveal
                key={item.title}
                delay={(index % 3) * 0.08}
                className="h-full"
              >
                <article className="group flex h-full items-start gap-3 rounded-xl border border-slate-200/50 bg-white p-4 transition-all duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg sm:flex-col sm:gap-0 sm:p-6 lg:p-7">

                  {/* Principle icon */}
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-[#0055FF] transition-colors group-hover:bg-[#0055FF] group-hover:text-white sm:h-12 sm:w-12">
                    <Icon size={22} strokeWidth={1.7} />
                  </div>

                  {/* Principle content */}
                  <div className="flex min-w-0 flex-1 flex-col sm:mt-5">

                    <h3 className="text-sm font-bold leading-snug text-[#101828] sm:text-lg">
                      {item.title}
                    </h3>

                    <p className="mt-2 text-xs leading-[1.8] text-[#64748B] sm:mt-3 sm:text-sm">
                      {item.description}
                    </p>

                    {/* Bottom metadata */}
                    <div className="mt-auto pt-4 sm:pt-6">
                      <div className="flex items-center justify-between gap-2 border-t border-slate-100 pt-3">

                        <span className="text-[9px] font-medium uppercase tracking-wider text-slate-400 sm:text-[10px]">
                          Principle 0{index + 1}
                        </span>

                        <span className="flex items-center gap-1 text-[10px] font-semibold text-[#0055FF] sm:text-xs">
                          <Check size={13} />
                          {item.value}
                        </span>
                      </div>
                    </div>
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

export default CorePrinciples;