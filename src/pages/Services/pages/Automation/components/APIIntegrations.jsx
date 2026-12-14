
import React from "react";
import { Link } from "react-router-dom";
import {
  Globe,
  LayoutDashboard,
  Cloud,
  Workflow,
  Code2,
  ShieldCheck,
  Database,
  AlertCircle,
  Settings,
  ArrowDown,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";

import Reveal from "../../../../../components/common/Reveal";

const connectedSystems = [
  {
    icon: Globe,
    title: "Websites & Web Applications",
    description: "Forms, storefronts and application interfaces.",
  },
  {
    icon: LayoutDashboard,
    title: "Business Applications",
    description: "CRM, booking and administration systems.",
  },
  {
    icon: Cloud,
    title: "External Services",
    description: "Payments, messaging and cloud platforms.",
  },
];

const integrationLayers = [
  "Authentication",
  "Data Validation",
  "Business Rules",
  "Event Processing",
];

const capabilities = [
  {
    icon: Code2,
    title: "REST API Integration",
    description:
      "Connect supported applications using structured API requests and responses.",
  },
  {
    icon: Workflow,
    title: "Webhook Processing",
    description:
      "Receive and process relevant events from connected external platforms.",
  },
  {
    icon: ShieldCheck,
    title: "Secure Authentication",
    description:
      "Configure appropriate API credentials, authorization and access permissions.",
  },
  {
    icon: Database,
    title: "Data Transformation",
    description:
      "Map and validate information between different application data structures.",
  },
  {
    icon: AlertCircle,
    title: "Error Handling & Retries",
    description:
      "Handle integration failures using appropriate logging and retry strategies.",
  },
  {
    icon: Settings,
    title: "Custom Business Logic",
    description:
      "Create integration rules that reflect your specific operational requirements.",
  },
];

const APIIntegrations = () => {
  return (
    <section
      id="api-integrations"
      className="scroll-mt-24 bg-white lg:bg-[#0D1422]"
    >
      <div className="mx-auto max-w-[1360px] px-5 py-6 sm:px-8 lg:py-24">

        <div className="relative isolate overflow-hidden rounded-2xl bg-[#0D1422] p-4 text-white sm:p-7 lg:rounded-none lg:p-0">

          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-32 -top-32 -z-10 h-96 w-96 rounded-full bg-blue-700/15 blur-[100px]"
          />

          <Reveal className="mb-7 max-w-3xl lg:mb-10">
            <span className="mb-3 inline-flex items-center gap-2 rounded-md bg-white/5 px-3 py-1.5 text-[9px] font-bold uppercase tracking-wider text-blue-200 sm:text-xs">
              Third-Party API Integrations
            </span>

            <h2 className="text-[28px] font-bold leading-[1.15] tracking-[-0.035em] text-white sm:text-[38px] lg:text-[46px]">
              Different applications. One connected workflow.
            </h2>

            <p className="mt-4 text-[13px] leading-[1.85] text-slate-400 sm:text-base">
              Connect the applications your business already
              depends on through supported APIs, webhooks
              and custom integration logic.
            </p>
          </Reveal>

          {/* Integration architecture */}
          <Reveal>
            <div className="rounded-xl border border-white/10 bg-white/[0.05] p-3 sm:p-5 lg:p-7">

              <div className="mb-5 flex items-center justify-between gap-2">
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                  Connected System Architecture
                </span>

                <span className="rounded bg-blue-500/10 px-2 py-1 text-[9px] font-semibold text-blue-300">
                  Concept
                </span>
              </div>

              {/* Connected platforms */}
              <div className="grid gap-2.5 md:grid-cols-3 md:gap-4">
                {connectedSystems.map((system) => {
                  const Icon = system.icon;

                  return (
                    <article
                      key={system.title}
                      className="flex items-start gap-3 rounded-lg border border-white/10 bg-white/[0.06] p-3 sm:p-4 lg:flex-col"
                    >
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-blue-500/15 text-blue-300">
                        <Icon size={20} />
                      </div>

                      <div className="min-w-0">
                        <h3 className="text-xs font-semibold text-white sm:text-sm">
                          {system.title}
                        </h3>

                        <p className="mt-2 text-[11px] leading-[1.75] text-slate-400">
                          {system.description}
                        </p>
                      </div>
                    </article>
                  );
                })}
              </div>

              {/* Connection lines */}
              <div
                aria-hidden="true"
                className="hidden h-16 grid-cols-3 md:grid"
              >
                {[0, 1, 2].map((item) => (
                  <div
                    key={item}
                    className="flex justify-center"
                  >
                    <div className="h-full border-l border-dashed border-blue-400/70" />
                  </div>
                ))}
              </div>

              <div
                aria-hidden="true"
                className="flex justify-center py-3 text-blue-400 md:hidden"
              >
                <ArrowDown size={20} />
              </div>

              {/* Custom integration layer */}
              <div className="rounded-xl border border-blue-500/25 bg-[#0D1422] p-3 sm:p-5">

                <div className="flex items-center gap-2.5">
                  <Workflow
                    size={21}
                    className="shrink-0 text-blue-300"
                  />

                  <h3 className="text-sm font-bold text-white sm:text-lg">
                    Custom Integration Layer
                  </h3>
                </div>

                <p className="mt-3 text-xs leading-[1.8] text-slate-400">
                  Process, validate and route information
                  according to configured business rules.
                </p>

                <div className="mt-4 grid grid-cols-2 gap-2 sm:gap-3 lg:grid-cols-4">
                  {integrationLayers.map((item) => (
                    <div
                      key={item}
                      className="rounded-md border border-white/5 bg-white/[0.06] p-3"
                    >
                      <CheckCircle2
                        size={15}
                        className="mb-2 text-blue-400"
                      />

                      <p className="text-[11px] font-medium text-slate-200 sm:text-xs">
                        {item}
                      </p>
                    </div>
                  ))}
                </div>

              </div>

            </div>
          </Reveal>

          {/* Integration capabilities */}
          <div className="mt-6 grid grid-cols-2 gap-2.5 sm:gap-4 lg:grid-cols-3 lg:gap-5">

            {capabilities.map((item, index) => {
              const Icon = item.icon;

              return (
                <Reveal
                  key={item.title}
                  delay={(index % 3) * 0.07}
                  className="h-full"
                >
                  <article className="h-full min-w-0 rounded-lg border border-white/5 bg-white/[0.06] p-3.5 transition-colors hover:border-blue-500/30 sm:rounded-xl sm:p-6">

                    <Icon
                      size={21}
                      strokeWidth={1.8}
                      className="text-blue-300"
                    />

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

          <Reveal className="mt-7">
            <div className="flex flex-col gap-4 border-t border-white/10 pt-5 lg:flex-row lg:items-center lg:justify-between">

              <p className="max-w-2xl text-xs leading-[1.8] text-slate-400">
                Integration feasibility depends on API
                availability, account permissions, rate limits
                and the capabilities of each external platform.
              </p>

              <Link
                to="/contact"
                state={{
                  service: "Automation & Integrations",
                  requirement: "Custom API Integration",
                }}
                className="group flex min-h-[46px] shrink-0 items-center justify-center gap-2 rounded-lg bg-[#0055FF] px-5 py-3 text-xs font-semibold text-white transition hover:bg-blue-700 sm:text-sm"
              >
                Discuss Your API Requirements

                <ArrowRight
                  size={16}
                  className="transition-transform group-hover:translate-x-1"
                />
              </Link>

            </div>
          </Reveal>

        </div>
      </div>
    </section>
  );
};

export default APIIntegrations;