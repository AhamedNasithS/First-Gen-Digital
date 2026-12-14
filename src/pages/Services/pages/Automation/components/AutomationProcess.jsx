
import React from "react";
import { Link } from "react-router-dom";
import {
  Search,
  Workflow,
  Plug,
  Code2,
  ShieldCheck,
  Rocket,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";

import Reveal from "../../../../../components/common/Reveal";

const processSteps = [
  {
    icon: Search,
    title: "Business Discovery",
    description:
      "Understand your existing applications, repetitive tasks, operational challenges and automation requirements.",
    deliverable: "Defined business requirements",
  },
  {
    icon: Workflow,
    title: "Workflow Planning",
    description:
      "Identify workflow triggers, required actions, business conditions and expected outcomes.",
    deliverable: "Automation workflow blueprint",
  },
  {
    icon: Plug,
    title: "Integration Planning",
    description:
      "Review available APIs, account permissions, data structures and third-party service requirements.",
    deliverable: "Technical integration plan",
  },
  {
    icon: Code2,
    title: "Implementation",
    description:
      "Develop the agreed integration logic, business rules, API connections and notification workflows.",
    deliverable: "Configured automation workflow",
  },
  {
    icon: ShieldCheck,
    title: "Testing & Validation",
    description:
      "Test workflow triggers, successful operations, failure scenarios and data validation.",
    deliverable: "Validated workflow implementation",
  },
  {
    icon: Rocket,
    title: "Deployment & Support",
    description:
      "Deploy the agreed integration, configure production settings and complete the project handover.",
    deliverable: "Deployment and usage guidance",
  },
];

const ProcessCard = ({ step, index }) => {
  const Icon = step.icon;

  return (
    <article className="group flex h-full min-w-0 flex-col rounded-xl border border-slate-200/50 bg-[#F5F7FA] p-4 transition-all duration-300 hover:border-blue-200 hover:bg-white hover:shadow-md sm:p-6">

      <div className="flex items-center justify-between gap-3">

        <div className="flex items-center gap-2.5">

          <span className="hidden text-lg font-bold text-[#0055FF] md:inline">
            {String(index + 1).padStart(2, "0")}
          </span>

          <span className="text-[9px] font-semibold uppercase tracking-wider text-slate-400">
            Automation Stage
          </span>

        </div>

        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-blue-50 text-[#0055FF]">
          <Icon size={20} strokeWidth={1.8} />
        </div>

      </div>

      <h3 className="mt-4 text-sm font-bold leading-snug text-[#101828] sm:text-lg">
        {step.title}
      </h3>

      <p className="mt-3 text-xs leading-[1.8] text-[#64748B] sm:text-sm">
        {step.description}
      </p>

      <div className="mt-auto pt-5">

        <div className="flex items-start gap-2 rounded-lg border border-slate-100 bg-white p-3">

          <CheckCircle2
            size={15}
            className="mt-0.5 shrink-0 text-[#0055FF]"
          />

          <div>
            <span className="text-[9px] font-bold uppercase tracking-wide text-[#0055FF]">
              Key Deliverable
            </span>

            <p className="mt-1.5 text-[11px] leading-relaxed text-slate-600">
              {step.deliverable}
            </p>
          </div>

        </div>

      </div>

    </article>
  );
};

const AutomationProcess = () => {
  return (
    <section
      id="automation-process"
      className="bg-white py-10 sm:py-16 lg:py-24"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8">

        <Reveal className="mb-7 max-w-3xl sm:mb-10">

          <span className="mb-3 inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.18em] text-[#0055FF] sm:text-xs">
            <span className="h-1.5 w-1.5 rounded-full bg-[#0055FF]" />
            Our Automation Process
          </span>

          <h2 className="text-[29px] font-bold leading-[1.15] tracking-[-0.035em] text-[#101828] sm:text-[38px] lg:text-[46px]">
            A structured approach to business automation.
          </h2>

          <p className="mt-4 text-sm leading-[1.8] text-[#64748B] sm:text-base">
            From understanding your existing processes to
            implementing connected workflows, we follow
            a practical and structured integration approach.
          </p>

        </Reveal>

        {/* Responsive process layout */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 lg:gap-5">

          {processSteps.map((step, index) => (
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
                <ProcessCard step={step} index={index} />
              </Reveal>

            </div>
          ))}

        </div>

        {/* Process information */}
        <Reveal className="mt-7">

          <div className="flex flex-col gap-4 rounded-r-lg border-l-2 border-[#0055FF] bg-[#F5F7FA] p-4 sm:p-5 lg:flex-row lg:items-center lg:justify-between">

            <p className="max-w-3xl text-xs leading-[1.8] text-[#64748B] sm:text-sm">
              Every automation project starts with a clearly
              defined workflow, expected outcomes and
              integration feasibility assessment. Timelines
              depend on the agreed technical scope.
            </p>

            <Link
              to="/contact"
              state={{
                service: "Automation & Integrations",
                requirement: "Automation Workflow Planning",
              }}
              className="group inline-flex min-h-[44px] shrink-0 items-center gap-2 text-xs font-semibold text-[#0055FF] sm:text-sm"
            >
              Plan Your Automation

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

export default AutomationProcess;