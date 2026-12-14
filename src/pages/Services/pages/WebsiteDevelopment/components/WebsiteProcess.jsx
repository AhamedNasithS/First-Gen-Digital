
import React from "react";
import { Link } from "react-router-dom";
import {
  Search,
  ClipboardList,
  PenTool,
  Code2,
  ShieldCheck,
  Rocket,
  CalendarDays,
  ArrowRight,
} from "lucide-react";

import Reveal from "../../../../../components/common/Reveal";

const processSteps = [
  {
    number: "01",
    icon: Search,
    title: "Discovery & Consultation",
    description:
      "Understand your business, target audience, website requirements and objectives.",
  },
  {
    number: "02",
    icon: ClipboardList,
    title: "Website Planning",
    description:
      "Define the sitemap, content structure, functionality, technology and project scope.",
  },
  {
    number: "03",
    icon: PenTool,
    title: "UI/UX Design",
    description:
      "Create visual designs and responsive layouts for your review and approval.",
  },
  {
    number: "04",
    icon: Code2,
    title: "Website Development",
    description:
      "Transform approved designs into a functional website with the required integrations.",
  },
  {
    number: "05",
    icon: ShieldCheck,
    title: "Testing & Review",
    description:
      "Review functionality, responsiveness, accessibility, browser compatibility and performance.",
  },
  {
    number: "06",
    icon: Rocket,
    title: "Launch & Support",
    description:
      "Deploy your website, complete the agreed handover and provide launch assistance.",
  },
];

const WebsiteProcess = () => {
  return (
    <section
      id="website-process"
      className="bg-[#F5F7FA] py-10 sm:py-16 lg:py-24"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8">

        {/* Section heading */}
        <Reveal className="mb-7 max-w-2xl sm:mb-12">
          <span className="mb-3 inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.18em] text-[#0055FF] sm:text-xs">
            <span className="h-1.5 w-1.5 rounded-full bg-[#0055FF]" />
            Our Development Process
          </span>

          <h2 className="text-[29px] font-bold leading-[1.15] tracking-[-0.035em] text-[#101828] sm:text-[38px] lg:text-[46px]">
            A clear process from concept to launch.
          </h2>

          <p className="mt-4 text-sm leading-[1.8] text-[#64748B] sm:text-base">
            A structured website development approach
            with clear milestones, communication and
            opportunities for your feedback.
          </p>
        </Reveal>

        {/* Desktop and tablet layout */}
        <div className="hidden gap-4 md:grid md:grid-cols-3 xl:grid-cols-6 xl:gap-3">

          {processSteps.map((step, index) => {
            const Icon = step.icon;

            return (
              <Reveal
                key={step.number}
                delay={index * 0.08}
                className="h-full"
              >
                <article className="group flex h-full min-h-[240px] flex-col rounded-xl border border-slate-200/50 bg-white p-4 transition-all duration-300 hover:border-blue-200 hover:shadow-lg lg:p-5">

                  <div className="flex items-center justify-between gap-2">
                    <span className="text-lg font-bold tracking-tight text-[#0055FF]">
                      {step.number}
                    </span>

                    <Icon
                      size={19}
                      strokeWidth={1.8}
                      className="text-slate-400 transition-colors group-hover:text-[#0055FF]"
                    />
                  </div>

                  <h3 className="mt-5 text-sm font-bold leading-snug text-[#101828]">
                    {step.title}
                  </h3>

                  <p className="mt-3 text-xs leading-[1.8] text-[#64748B]">
                    {step.description}
                  </p>

                  <div className="mt-auto pt-6">
                    <div className="h-[3px] overflow-hidden rounded-full bg-blue-100">
                      <div className="h-full w-2/3 rounded-full bg-[#0055FF] transition-all duration-500 group-hover:w-full" />
                    </div>
                  </div>

                </article>
              </Reveal>
            );
          })}

        </div>

        {/* Mobile timeline */}
        <div className="relative space-y-5 md:hidden">

          {processSteps.map((step, index) => {
            const Icon = step.icon;

            return (
              <div
                key={step.number}
                className="relative flex items-start gap-3"
              >

                {/* Timeline connector */}
                {index !== processSteps.length - 1 && (
                  <div
                    aria-hidden="true"
                    className="absolute bottom-[-24px] left-[17px] top-8 w-px bg-blue-200"
                  />
                )}

                {/* Number */}
                <div className="relative z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-4 border-[#F5F7FA] bg-[#0055FF] text-[10px] font-bold text-white">
                  {step.number}
                </div>

                <Reveal className="min-w-0 flex-1">
                  <article className="rounded-lg border border-slate-200/50 bg-white p-4">

                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-sm font-bold leading-snug text-[#101828]">
                        {step.title}
                      </h3>

                      <Icon
                        size={17}
                        className="shrink-0 text-[#0055FF]"
                      />
                    </div>

                    <p className="mt-2 text-xs leading-[1.8] text-[#64748B]">
                      {step.description}
                    </p>

                  </article>
                </Reveal>
              </div>
            );
          })}

        </div>

        {/* Project timeline information */}
        <Reveal className="mt-7 lg:mt-10">
          <div className="flex flex-col gap-4 rounded-xl border border-slate-200/60 bg-white p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5">

            <div className="flex items-start gap-3">

              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-[#0055FF]">
                <CalendarDays size={21} />
              </div>

              <div>
                <h4 className="text-sm font-bold text-[#101828]">
                  Every project has a unique timeline.
                </h4>

                <p className="mt-1.5 text-xs leading-relaxed text-[#64748B]">
                  Delivery schedules are agreed after
                  reviewing the scope, content readiness
                  and technical requirements.
                </p>
              </div>

            </div>

            <Link
              to="/contact"
              state={{ service: "Website Development" }}
              className="group inline-flex min-h-[44px] shrink-0 items-center gap-2 text-xs font-semibold text-[#0055FF] sm:text-sm"
            >
              Plan Your Project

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

export default WebsiteProcess;