
import React from "react";
import {
  Unlink,
  Workflow,
  AlertCircle,
  CheckCircle2,
  Clock,
  Database,
  RefreshCw,
  Eye,
} from "lucide-react";

import Reveal from "../../../../../components/common/Reveal";

const manualSteps = [
  "Collect customer enquiries manually",
  "Copy information into spreadsheets",
  "Send individual confirmation messages",
  "Update separate business applications",
  "Manually track customer follow-ups",
];

const connectedSteps = [
  "Capture enquiries through connected forms",
  "Automatically organize customer records",
  "Trigger relevant customer notifications",
  "Synchronize connected business systems",
  "Schedule follow-ups using business rules",
];

const benefits = [
  {
    icon: Clock,
    title: "Less Manual Work",
    description:
      "Reduce repetitive activities through configured automation.",
  },
  {
    icon: Database,
    title: "Connected Information",
    description:
      "Keep relevant information organized across supported systems.",
  },
  {
    icon: RefreshCw,
    title: "Consistent Processes",
    description:
      "Execute repeatable workflows using defined business rules.",
  },
  {
    icon: Eye,
    title: "Better Visibility",
    description:
      "Understand workflow activity and connected business operations.",
  },
];

const WorkflowCard = ({ connected }) => {
  const Icon = connected ? Workflow : Unlink;
  const StatusIcon = connected ? CheckCircle2 : AlertCircle;
  const steps = connected ? connectedSteps : manualSteps;

  return (
    <article className="h-full rounded-xl border border-slate-200/50 bg-[#F5F7FA] p-4 sm:p-6">

      <div className="flex items-start justify-between gap-3">

        <div className="flex items-center gap-3">

          <div
            className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ${
              connected
                ? "bg-blue-100/60 text-[#0055FF]"
                : "bg-red-50 text-red-600"
            }`}
          >
            <Icon size={22} strokeWidth={1.8} />
          </div>

          <h3 className="text-sm font-bold text-[#101828] sm:text-lg">
            {connected
              ? "Connected Business Workflow"
              : "Disconnected Business Workflow"}
          </h3>

        </div>

        <span
          className={`shrink-0 rounded px-2 py-1 text-[9px] font-semibold ${
            connected
              ? "bg-blue-50 text-[#0055FF]"
              : "bg-red-50 text-red-600"
          }`}
        >
          {connected ? "Automated" : "Manual"}
        </span>

      </div>

      <div className="mt-5 space-y-2.5">

        {steps.map((step, index) => (
          <div
            key={step}
            className="flex items-center gap-3 rounded-lg border border-slate-100 bg-white p-3 sm:p-4"
          >

            <StatusIcon
              size={17}
              className={`shrink-0 ${
                connected ? "text-[#0055FF]" : "text-red-500"
              }`}
            />

            <p className="flex-1 text-xs leading-relaxed text-[#475467] sm:text-sm">
              {step}
            </p>

            <span className="text-[10px] text-slate-400">
              0{index + 1}
            </span>

          </div>
        ))}

      </div>

    </article>
  );
};

const ConnectedBusiness = () => {
  return (
    <section
      id="connected-business"
      className="bg-white py-10 sm:py-16 lg:py-24"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8">

        <Reveal className="mb-7 max-w-3xl sm:mb-10">

          <span className="mb-3 inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.18em] text-[#0055FF] sm:text-xs">

            <span className="h-1.5 w-1.5 rounded-full bg-[#0055FF]" />

            Why Business Automation?

          </span>

          <h2 className="text-[29px] font-bold leading-[1.15] tracking-[-0.035em] text-[#101828] sm:text-[38px] lg:text-[46px]">
            Your business tools should work together.
          </h2>

          <p className="mt-4 text-sm leading-[1.8] text-[#64748B] sm:text-base">

            Disconnected applications and repetitive processes
            create unnecessary work. Connected workflows help
            information move between the tools your business uses.

          </p>

        </Reveal>

        <div className="grid gap-4 lg:grid-cols-2 lg:gap-6">

          <Reveal className="h-full">
            <WorkflowCard connected={false} />
          </Reveal>

          <Reveal delay={0.1} className="h-full">
            <WorkflowCard connected />
          </Reveal>

        </div>

        <div className="mt-5 grid grid-cols-2 gap-2.5 sm:gap-4 lg:mt-8 lg:grid-cols-4">

          {benefits.map((item, index) => {
            const Icon = item.icon;

            return (
              <Reveal
                key={item.title}
                delay={index * 0.07}
                className="h-full"
              >

                <article className="h-full rounded-lg border border-slate-100 bg-[#F5F7FA] p-3.5 sm:p-5">

                  <Icon
                    size={21}
                    className="text-[#0055FF]"
                  />

                  <h3 className="mt-3 text-xs font-bold leading-snug text-[#101828] sm:text-sm">
                    {item.title}
                  </h3>

                  <p className="mt-2 text-[11px] leading-[1.75] text-[#64748B] sm:text-xs">
                    {item.description}
                  </p>

                </article>

              </Reveal>
            );
          })}

        </div>

      </div>
    </section>
  );
};

export default ConnectedBusiness;