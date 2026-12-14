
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
    title: "Business & Product Discovery",
    description:
      "Understand your products, target customers, commerce model and operational requirements.",
    deliverables: "Business requirements and project objectives",
  },
  {
    number: "02",
    icon: ClipboardList,
    title: "Store & System Planning",
    description:
      "Define the storefront structure, product catalog, administration modules and integration requirements.",
    deliverables: "Commerce architecture and project scope",
  },
  {
    number: "03",
    icon: PenTool,
    title: "Storefront UI/UX",
    description:
      "Design customer-facing shopping experiences and essential administration interfaces.",
    deliverables: "Responsive interface designs",
  },
  {
    number: "04",
    icon: Code2,
    title: "Development & Integration",
    description:
      "Develop the storefront, business logic, administration modules, payment and shipping integrations.",
    deliverables: "Functional commerce platform",
  },
  {
    number: "05",
    icon: ShieldCheck,
    title: "Commerce Testing",
    description:
      "Test shopping flows, inventory updates, payment scenarios, order processing and responsive layouts.",
    deliverables: "Functional testing and customer review",
  },
  {
    number: "06",
    icon: Rocket,
    title: "Launch & Handover",
    description:
      "Prepare the store for production, configure the agreed services and complete administration handover.",
    deliverables: "Store deployment and launch assistance",
  },
];

const EcommerceProcess = () => {
  return (
    <section
      id="ecommerce-process"
      className="bg-white py-10 sm:py-16 lg:py-24"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8">

        {/* Heading */}
        <Reveal className="mx-auto mb-7 max-w-3xl text-left sm:mb-12 sm:text-center">

          <span className="mb-3 inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.18em] text-[#0055FF] sm:text-xs">
            <span className="h-1.5 w-1.5 rounded-full bg-[#0055FF]" />
            Our Development Process
          </span>

          <h2 className="text-[29px] font-bold leading-[1.15] tracking-[-0.035em] text-[#101828] sm:text-[38px] lg:text-[46px]">
            A structured approach to launching your store.
          </h2>

          <p className="mt-4 text-sm leading-[1.8] text-[#64748B] sm:text-base">
            From understanding your products to
            preparing your store for launch, we follow
            a structured commerce development approach.
          </p>

        </Reveal>

        {/* Desktop and tablet process */}
        <div className="hidden gap-4 md:grid md:grid-cols-2 lg:grid-cols-3 lg:gap-5">

          {processSteps.map((step, index) => {
            const Icon = step.icon;

            return (
              <Reveal
                key={step.number}
                delay={(index % 3) * 0.08}
                className="h-full"
              >

                <article className="group flex h-full flex-col rounded-xl border border-slate-200/50 bg-[#F5F7FA] p-5 transition-all duration-300 hover:border-blue-200 hover:bg-white hover:shadow-lg lg:p-6">

                  <div className="flex items-center justify-between gap-3">

                    <div className="flex items-center gap-2">

                      <span className="text-xl font-bold tracking-tight text-[#0055FF]">
                        {step.number}
                      </span>

                      <span className="text-[9px] font-semibold uppercase tracking-wider text-slate-400">
                        Development Stage
                      </span>

                    </div>

                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-50 text-[#0055FF]">

                      <Icon size={19} strokeWidth={1.8} />

                    </div>

                  </div>

                  <h3 className="mt-4 text-base font-bold leading-snug text-[#101828] lg:text-lg">
                    {step.title}
                  </h3>

                  <p className="mt-3 text-xs leading-[1.8] text-[#64748B] sm:text-sm">
                    {step.description}
                  </p>

                  <div className="mt-auto pt-5">

                    <div className="rounded-md border border-slate-100 bg-white p-3">

                      <span className="text-[9px] font-bold uppercase tracking-wider text-[#0055FF]">
                        Key Deliverable
                      </span>

                      <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                        {step.deliverables}
                      </p>

                    </div>

                  </div>

                </article>
              </Reveal>
            );
          })}

        </div>

        {/* Mobile timeline */}
        <div className="space-y-5 md:hidden">

          {processSteps.map((step, index) => {
            const Icon = step.icon;

            return (
              <div
                key={step.number}
                className="relative flex items-start gap-3"
              >

                {index !== processSteps.length - 1 && (
                  <div
                    aria-hidden="true"
                    className="absolute bottom-[-24px] left-[17px] top-8 w-px bg-blue-200"
                  />
                )}

                {/* Step number */}
                <div className="relative z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-4 border-white bg-[#0055FF] text-[10px] font-bold text-white">
                  {step.number}
                </div>

                {/* Step content */}
                <Reveal className="min-w-0 flex-1">

                  <article className="rounded-lg border border-slate-100 bg-[#F5F7FA] p-3.5">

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

                    <div className="mt-3 rounded-md bg-white p-2.5">

                      <span className="text-[9px] font-bold uppercase tracking-wide text-[#0055FF]">
                        Key Deliverable
                      </span>

                      <p className="mt-1 text-[11px] leading-relaxed text-slate-600">
                        {step.deliverables}
                      </p>

                    </div>

                  </article>

                </Reveal>

              </div>
            );
          })}

        </div>

        {/* Timeline information */}
        <Reveal className="mt-7 lg:mt-10">

          <div className="flex flex-col gap-4 rounded-xl border border-slate-200/60 bg-[#F5F7FA] p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5">

            <div className="flex items-start gap-3">

              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-[#0055FF]">

                <CalendarDays size={21} />

              </div>

              <div>

                <h4 className="text-sm font-bold text-[#101828]">
                  A timeline built around your requirements.
                </h4>

                <p className="mt-1.5 text-xs leading-[1.75] text-[#64748B]">
                  Development schedules depend on
                  catalog size, functionality, integrations
                  and project approvals.
                </p>

              </div>

            </div>

            <Link
              to="/contact"
              state={{
                service: "E-Commerce Development",
                requirement: "Project Planning",
              }}
              className="group inline-flex min-h-[44px] shrink-0 items-center gap-2 text-xs font-semibold text-[#0055FF] sm:text-sm"
            >

              Plan Your Store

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

export default EcommerceProcess;