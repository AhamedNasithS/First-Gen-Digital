
import React from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  ArrowDown,
  MessageSquare,
  Workflow,
  Database,
  CheckCircle2,
} from "lucide-react";

import Reveal from "../../../components/common/Reveal";
import { automationServices } from "../servicesData";

const workflowSteps = [
  {
    icon: MessageSquare,
    category: "Trigger",
    title: "New Customer Enquiry",
    description: "Receive an incoming request.",
  },
  {
    icon: Workflow,
    category: "Automation",
    title: "Process Information",
    description: "Apply business workflow rules.",
  },
  {
    icon: Database,
    category: "Integration",
    title: "Update Business System",
    description: "Organize relevant customer data.",
  },
  {
    icon: CheckCircle2,
    category: "Completion",
    title: "Send Confirmation",
    description: "Notify the customer automatically.",
  },
];

const WorkflowPreview = () => (
  <div className="rounded-xl border border-white/5 bg-white/[0.07] p-4 sm:p-6 lg:p-8">

    <div className="mb-6 flex items-center justify-between gap-2">
      <span className="text-[10px] font-semibold uppercase tracking-widest text-slate-400 sm:text-xs">
        Automated Business Workflow
      </span>

      <span className="rounded bg-blue-500/15 px-2 py-1 text-[9px] font-medium text-blue-300">
        Concept Preview
      </span>
    </div>

    <div className="flex flex-col gap-2 lg:flex-row lg:items-stretch lg:gap-3">
      {workflowSteps.map((item, index) => {
        const Icon = item.icon;

        return (
          <React.Fragment key={item.title}>

            <Reveal
              delay={index * 0.1}
              className="min-w-0 flex-1"
            >
              <div className="flex h-full items-center gap-3 rounded-lg border border-white/5 bg-[#0D1422] p-3 lg:flex-col lg:items-start lg:p-4">

                <div
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${index === 3
                      ? "bg-emerald-500/15 text-emerald-400"
                      : "bg-blue-500/15 text-blue-300"
                    }`}
                >
                  <Icon size={19} strokeWidth={1.8} />
                </div>

                <div className="min-w-0">
                  <span className="text-[9px] font-semibold uppercase tracking-wider text-slate-400">
                    {item.category}
                  </span>

                  <h4 className="mt-1 text-xs font-semibold leading-snug text-white sm:text-sm">
                    {item.title}
                  </h4>

                  <p className="mt-2 text-[10px] leading-relaxed text-slate-400 sm:text-xs">
                    {item.description}
                  </p>
                </div>

              </div>
            </Reveal>

            {index !== workflowSteps.length - 1 && (
              <div className="flex shrink-0 items-center justify-center text-blue-400">
                <ArrowDown size={16} className="lg:hidden" />
                <ArrowRight size={16} className="hidden lg:block" />
              </div>
            )}

          </React.Fragment>
        );
      })}
    </div>
  </div>
);

const AutomationServices = () => {
  return (
    <section
      id="automation"
      className="scroll-mt-24 bg-white lg:bg-[#0D1422]"
    >
      <div className="mx-auto max-w-[1360px] px-5 py-6 sm:px-8 lg:py-24">

        {/* Dark responsive container */}
        <div className="relative isolate rounded-2xl bg-[#0D1422] p-4 text-white sm:p-7 lg:rounded-none lg:p-0">

          {/* Decorative glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-28 -top-28 -z-10 h-80 w-80 rounded-full bg-blue-700/10 blur-[100px]"
          />

          <Reveal className="mb-7 max-w-2xl lg:mb-12">

            <span className="mb-3 inline-flex items-center gap-2 rounded bg-white/10 px-3 py-1.5 text-[9px] font-bold uppercase tracking-wider text-blue-200 sm:text-xs">
              04 — Automation & Integrations
            </span>

            <h2 className="text-[29px] font-bold leading-[1.15] tracking-[-0.035em] text-white sm:text-[38px] lg:text-[46px]">
              Less manual work. More connected operations.
            </h2>

            <p className="mt-4 text-[13px] leading-[1.85] text-slate-400 sm:text-base">
              Connect applications, streamline repetitive
              tasks and create efficient workflows that
              support everyday business operations.
            </p>

          </Reveal>

          {/* Automation feature cards */}
          <div className="grid grid-cols-2 gap-2.5 sm:gap-4 lg:grid-cols-3 lg:gap-5">

            {automationServices.map((item, index) => {
              const Icon = item.icon;

              return (
                <Reveal
                  key={item.title}
                  delay={(index % 3) * 0.08}
                  className="h-full"
                >
                  <article className="group h-full rounded-lg border border-white/5 bg-white/[0.06] p-3 transition-colors hover:border-blue-500/30 hover:bg-white/10 sm:rounded-xl sm:p-6">

                    <div className="flex h-8 w-8 items-center justify-center rounded-md bg-blue-500/15 text-blue-300 sm:h-10 sm:w-10">
                      <Icon size={18} strokeWidth={1.8} />
                    </div>

                    <h3 className="mt-3 text-xs font-semibold leading-snug text-white sm:text-base">
                      {item.title}
                    </h3>

                    <p className="mt-2 text-[11px] leading-[1.75] text-slate-400 sm:text-sm">
                      {item.description}
                    </p>

                  </article>
                </Reveal>
              );
            })}

          </div>

          {/* Workflow diagram */}
          <Reveal className="mt-6 lg:mt-10">
            <WorkflowPreview />
          </Reveal>

          {/* CTA */}
          <Reveal className="mt-6 flex flex-col gap-4 lg:mt-8 lg:flex-row lg:items-center lg:justify-between">

            <p className="hidden text-sm text-slate-400 lg:block">
              Connect your business systems with the right integrations.
            </p>

            <Link
              to="/services/automation"
              onClick={() => {
                window.scrollTo({
                  top: 0,
                  behavior: "smooth",
                });
              }}
              className="group flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#0055FF] px-5 py-3 text-xs font-semibold text-white transition hover:bg-blue-700 sm:text-sm"
            >
              Explore Automation Solutions

              <ArrowRight
                size={16}
                className="transition-transform group-hover:translate-x-1"
              />
            </Link>

          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default AutomationServices;