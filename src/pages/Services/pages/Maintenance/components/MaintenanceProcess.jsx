
import React from "react";
import { Link } from "react-router-dom";
import {
  Search,
  ClipboardList,
  Settings,
  RefreshCw,
  Headphones,
  ArrowRight,
  CheckCircle2,
  CalendarDays,
} from "lucide-react";

import Reveal from "../../../../../components/common/Reveal";

const steps = [
  {
    icon: Search,
    title: "Website Assessment",
    description:
      "Understand your existing website, technology, current condition and technical requirements.",
    deliverable: "Initial website assessment",
  },
  {
    icon: ClipboardList,
    title: "Maintenance Planning",
    description:
      "Define appropriate service coverage, maintenance frequency and ongoing support arrangements.",
    deliverable: "Agreed maintenance scope",
  },
  {
    icon: Settings,
    title: "Initial Configuration",
    description:
      "Configure required access, supported monitoring tools and initial maintenance arrangements.",
    deliverable: "Maintenance setup",
  },
  {
    icon: RefreshCw,
    title: "Ongoing Maintenance",
    description:
      "Perform agreed website reviews, updates, technical corrections and maintenance activities.",
    deliverable: "Scheduled website care",
  },
  {
    icon: Headphones,
    title: "Reporting & Support",
    description:
      "Review completed activities, respond to support requests and discuss future requirements.",
    deliverable: "Ongoing technical assistance",
  },
];

const MaintenanceProcess = () => {
  return (
    <section
      id="maintenance-process"
      className="bg-white py-10 sm:py-16 lg:py-24"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8">

        <Reveal className="mb-7 max-w-3xl sm:mb-10">

          <span className="mb-3 inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.18em] text-[#0055FF] sm:text-xs">
            <span className="h-1.5 w-1.5 rounded-full bg-[#0055FF]" />
            Our Maintenance Process
          </span>

          <h2 className="text-[29px] font-bold leading-[1.15] tracking-[-0.035em] text-[#101828] sm:text-[38px] lg:text-[46px]">
            A straightforward approach to ongoing website care.
          </h2>

          <p className="mt-4 text-sm leading-[1.8] text-[#64748B] sm:text-base">
            From the initial assessment to ongoing website
            support, we follow a structured approach designed
            around your agreed maintenance requirements.
          </p>

        </Reveal>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 xl:gap-3">

          {steps.map((step, index) => {
            const Icon = step.icon;

            return (
              <div
                key={step.title}
                className="relative flex min-w-0 items-start gap-3 md:block"
              >

                {/* Mobile timeline connector */}
                {index !== steps.length - 1 && (
                  <div
                    aria-hidden="true"
                    className="absolute -bottom-5 left-[17px] top-8 w-px bg-blue-200 md:hidden"
                  />
                )}

                <div className="relative z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-4 border-white bg-[#0055FF] text-[10px] font-bold text-white md:hidden">
                  {String(index + 1).padStart(2, "0")}
                </div>

                <Reveal
                  delay={index * 0.07}
                  className="min-w-0 flex-1 md:h-full"
                >

                  <article className="group flex h-full min-w-0 flex-col rounded-xl border border-slate-200/50 bg-[#F5F7FA] p-4 transition-all hover:border-blue-200 hover:bg-white hover:shadow-md sm:p-5">

                    <div className="flex items-center justify-between gap-2">

                      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-50 text-[#0055FF]">
                        <Icon size={21} strokeWidth={1.8} />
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

                      <div className="flex items-start gap-2 rounded-lg border border-slate-100 bg-white p-3">

                        <CheckCircle2
                          size={14}
                          className="mt-0.5 shrink-0 text-[#0055FF]"
                        />

                        <div>

                          <span className="text-[9px] font-bold uppercase tracking-wide text-[#0055FF]">
                            Outcome
                          </span>

                          <p className="mt-1 text-[11px] leading-relaxed text-slate-600">
                            {step.deliverable}
                          </p>

                        </div>

                      </div>

                    </div>

                  </article>

                </Reveal>

              </div>
            );
          })}

        </div>

        <Reveal className="mt-7">

          <div className="flex flex-col gap-4 rounded-xl border border-slate-200/50 bg-[#F5F7FA] p-4 sm:p-6 lg:flex-row lg:items-center lg:justify-between">

            <div className="flex items-start gap-3">

              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-[#0055FF]">
                <CalendarDays size={23} />
              </div>

              <div>

                <h4 className="text-sm font-bold text-[#101828] sm:text-base">
                  Ongoing care, not just one-time fixes.
                </h4>

                <p className="mt-2 text-xs leading-[1.8] text-[#64748B]">
                  Maintenance schedules and technical support
                  are planned according to your selected
                  service agreement.
                </p>

              </div>

            </div>

            <Link
              to="/contact"
              state={{
                service: "Maintenance & Support",
                requirement: "Maintenance Planning",
              }}
              className="group inline-flex min-h-[44px] shrink-0 items-center gap-2 text-xs font-semibold text-[#0055FF] sm:text-sm"
            >
              Discuss Maintenance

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

export default MaintenanceProcess;