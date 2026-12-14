
import React from "react";
import { Link } from "react-router-dom";
import {
  Search,
  ClipboardList,
  Target,
  Settings,
  TrendingUp,
  BarChart3,
  CheckCircle2,
  ArrowRight,
  CalendarDays,
} from "lucide-react";

import Reveal from "../../../../../components/common/Reveal";

const processSteps = [
  {
    icon: Search,
    title: "Business Discovery",
    description:
      "Understand your business, target customers, services and current marketing requirements.",
    deliverable: "Defined marketing objectives",
  },
  {
    icon: ClipboardList,
    title: "Research & Audit",
    description:
      "Review your website, search presence, competitors and available marketing information.",
    deliverable: "Marketing assessment",
  },
  {
    icon: Target,
    title: "Marketing Strategy",
    description:
      "Define suitable channels, audience priorities, campaign objectives and measurement requirements.",
    deliverable: "Marketing action plan",
  },
  {
    icon: Settings,
    title: "Setup & Implementation",
    description:
      "Implement agreed SEO activities, campaign settings and analytics configurations.",
    deliverable: "Configured marketing activities",
  },
  {
    icon: TrendingUp,
    title: "Monitor & Optimize",
    description:
      "Review available performance information and refine agreed marketing activities.",
    deliverable: "Ongoing improvements",
  },
  {
    icon: BarChart3,
    title: "Reporting & Review",
    description:
      "Share relevant performance insights and review opportunities for the next marketing period.",
    deliverable: "Performance report",
  },
];

const MarketingProcess = () => {
  return (
    <section
      id="marketing-process"
      className="bg-white py-10 sm:py-16 lg:py-24"
    >

      <div className="mx-auto max-w-[1360px] px-5 sm:px-8">

        <Reveal className="mb-7 max-w-3xl sm:mb-10">

          <span className="mb-3 inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.18em] text-[#0055FF] sm:text-xs">

            <span className="h-1.5 w-1.5 rounded-full bg-[#0055FF]" />

            Our Marketing Process

          </span>

          <h2 className="text-[29px] font-bold leading-[1.15] tracking-[-0.035em] text-[#101828] sm:text-[38px] lg:text-[46px]">
            A structured approach to digital marketing.
          </h2>

          <p className="mt-4 text-sm leading-[1.8] text-[#64748B] sm:text-base">
            From understanding your business to reviewing
            ongoing marketing performance, we follow a
            structured and collaborative approach.
          </p>

        </Reveal>

        {/* Desktop grid and mobile timeline */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 xl:gap-3">

          {processSteps.map((step, index) => {
            const Icon = step.icon;

            return (
              <div
                key={step.title}
                className="relative flex min-w-0 items-start gap-3 md:block"
              >

                {/* Mobile timeline connector */}
                {index !== processSteps.length - 1 && (
                  <div
                    aria-hidden="true"
                    className="absolute -bottom-5 left-[17px] top-8 w-px bg-blue-200 md:hidden"
                  />
                )}

                <div className="relative z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-4 border-white bg-[#0055FF] text-[10px] font-bold text-white md:hidden">

                  {String(index + 1).padStart(2, "0")}

                </div>

                <Reveal
                  delay={(index % 3) * 0.08}
                  className="min-w-0 flex-1 md:h-full"
                >

                  <article className="group flex h-full min-w-0 flex-col rounded-xl border border-slate-200/50 bg-[#F5F7FA] p-4 transition-all duration-300 hover:border-blue-200 hover:bg-white hover:shadow-lg sm:p-5">

                    <div className="flex items-center justify-between gap-2">

                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-[#0055FF]">

                        <Icon size={20} strokeWidth={1.8} />

                      </div>

                      <span className="hidden text-sm font-bold text-[#0055FF] md:inline">

                        {String(index + 1).padStart(2, "0")}

                      </span>

                    </div>

                    <h3 className="mt-4 text-sm font-bold leading-snug text-[#101828]">

                      {step.title}

                    </h3>

                    <p className="mt-3 text-xs leading-[1.8] text-[#64748B]">

                      {step.description}

                    </p>

                    <div className="mt-auto pt-5">

                      <div className="flex items-start gap-2 rounded-md border border-slate-100 bg-white p-2.5">

                        <CheckCircle2
                          size={13}
                          className="mt-0.5 shrink-0 text-[#0055FF]"
                        />

                        <div>

                          <span className="text-[9px] font-bold uppercase tracking-wide text-[#0055FF]">

                            Deliverable

                          </span>

                          <p className="mt-1 text-[10px] leading-relaxed text-slate-600">

                            {step.deliverable}

                          </p>

                        </div>

                      </div>

                    </div>

                    <div className="mt-4 h-0.5 rounded-full bg-blue-100">

                      <div className="h-full w-2/3 rounded-full bg-[#0055FF]" />

                    </div>

                  </article>

                </Reveal>

              </div>
            );
          })}

        </div>

        {/* Ongoing marketing engagement */}
        <Reveal className="mt-7">

          <div className="flex flex-col gap-4 rounded-xl border border-slate-200/60 bg-[#F5F7FA] p-4 sm:p-5 lg:flex-row lg:items-center lg:justify-between">

            <div className="flex items-start gap-3">

              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-[#0055FF]">

                <CalendarDays size={21} />

              </div>

              <div>

                <h4 className="text-sm font-bold text-[#101828]">

                  Marketing is an ongoing process.

                </h4>

                <p className="mt-2 text-xs leading-[1.8] text-[#64748B]">

                  Reporting schedules, optimization activities
                  and review meetings are defined according
                  to the selected marketing engagement.

                </p>

              </div>

            </div>

            <Link
              to="/contact"
              state={{
                service: "Digital Marketing & SEO",
                requirement: "Marketing Strategy Consultation",
              }}
              className="group inline-flex min-h-[44px] shrink-0 items-center gap-2 text-xs font-semibold text-[#0055FF] sm:text-sm"
            >

              Plan Your Marketing

              <ArrowRight
                size={16}
                className="transition-transform group-hover:translate-x-1"
              />

            </Link>

          </div>

        </Reveal>

      </div>

    </section>
  );
};

export default MarketingProcess;