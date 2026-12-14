
import React from "react";
import { Link } from "react-router-dom";
import {
  ShieldCheck,
  Workflow,
  RefreshCw,
  Activity,
  Database,
  Settings,
  ArrowRight,
  Info,
} from "lucide-react";

import Reveal from "../../../../../components/common/Reveal";

const capabilities = [
  {
    icon: ShieldCheck,
    title: "Secure API Connections",
    description:
      "Configure appropriate authentication, credential handling and authorized access to connected applications.",
  },
  {
    icon: Workflow,
    title: "Reliable Event Processing",
    description:
      "Validate incoming events and apply appropriate business rules before triggering automated actions.",
  },
  {
    icon: RefreshCw,
    title: "Failure Handling & Retries",
    description:
      "Implement suitable retry mechanisms, duplicate-event protection and failure recovery workflows.",
  },
  {
    icon: Activity,
    title: "Workflow Monitoring",
    description:
      "Configure relevant activity logs, integration status tracking and error notifications.",
  },
  {
    icon: Database,
    title: "Data Validation & Consistency",
    description:
      "Validate information, map appropriate data fields and manage synchronization between connected systems.",
  },
  {
    icon: Settings,
    title: "Maintenance & Updates",
    description:
      "Support changes to external APIs, integration requirements and business workflows through agreed maintenance arrangements.",
  },
];

const AutomationMaintenance = () => {
  return (
    <section
      id="automation-maintenance"
      className="bg-[#F5F7FA] py-10 sm:py-16 lg:py-24"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8">

        <Reveal className="mb-7 max-w-3xl sm:mb-10">

          <span className="mb-3 inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.18em] text-[#0055FF] sm:text-xs">
            <span className="h-1.5 w-1.5 rounded-full bg-[#0055FF]" />
            Reliability & Ongoing Support
          </span>

          <h2 className="text-[29px] font-bold leading-[1.15] tracking-[-0.035em] text-[#101828] sm:text-[38px] lg:text-[46px]">
            Connected systems require thoughtful engineering.
          </h2>

          <p className="mt-4 text-sm leading-[1.8] text-[#64748B] sm:text-base">
            Reliable automation involves more than connecting
            applications. Appropriate security, validation
            and operational considerations help support
            consistent workflow execution.
          </p>

        </Reveal>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3 lg:gap-5">

          {capabilities.map((item, index) => {
            const Icon = item.icon;

            return (
              <Reveal
                key={item.title}
                delay={(index % 3) * 0.08}
                className="h-full"
              >

                <article className="group flex h-full min-w-0 items-start gap-3 rounded-xl border border-slate-200/50 bg-white p-4 transition-all duration-300 hover:border-blue-200 hover:shadow-lg sm:flex-col sm:gap-0 sm:p-6 lg:p-7">

                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-[#0055FF] transition-colors group-hover:bg-[#0055FF] group-hover:text-white sm:h-12 sm:w-12">

                    <Icon size={23} strokeWidth={1.8} />

                  </div>

                  <div className="min-w-0 sm:mt-4">

                    <h3 className="text-sm font-bold leading-snug text-[#101828] sm:text-base">
                      {item.title}
                    </h3>

                    <p className="mt-2 text-xs leading-[1.8] text-[#64748B] sm:text-sm">
                      {item.description}
                    </p>

                  </div>

                </article>

              </Reveal>
            );
          })}

        </div>

        <Reveal className="mt-6">

          <div className="flex flex-col gap-4 rounded-lg border border-slate-200 bg-white p-4 sm:p-5 lg:flex-row lg:items-center lg:justify-between">

            <div className="flex items-start gap-2.5">

              <Info
                size={17}
                className="mt-0.5 shrink-0 text-[#0055FF]"
              />

              <p className="max-w-3xl text-xs leading-[1.8] text-[#64748B]">
                Monitoring frequency, error response,
                infrastructure arrangements and ongoing
                support are defined according to the
                selected maintenance scope.
              </p>

            </div>

            <Link
              to="/services/maintenance"
              onClick={() => {
                window.scrollTo({
                  top: 0,
                  behavior: "instant",
                });
              }}
              className="group inline-flex min-h-[44px] shrink-0 items-center gap-2 text-xs font-semibold text-[#0055FF] sm:text-sm"
            >
              Explore Maintenance Services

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

export default AutomationMaintenance;