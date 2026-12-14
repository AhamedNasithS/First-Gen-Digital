
import React from "react";
import { Link } from "react-router-dom";
import {
  Code2,
  Workflow,
  Layers,
  ArrowRight,
  ArrowDown,
  CreditCard,
  MessageCircle,
  Mail,
  Cloud,
  BarChart3,
  Globe,
  CheckCircle2,
} from "lucide-react";

import Reveal from "../../../../../components/common/Reveal";

const integrationSteps = [
  {
    icon: Code2,
    label: "Your Software",
    title: "Business Application",
    description: "Custom functionality and user interactions.",
  },
  {
    icon: Workflow,
    label: "Connected Architecture",
    title: "Integration Layer",
    description: "APIs, business rules and data exchange.",
  },
  {
    icon: Layers,
    label: "External Platforms",
    title: "Connected Services",
    description: "Supported applications and third-party tools.",
  },
];

const integrations = [
  {
    icon: CreditCard,
    title: "Payment Integrations",
    description:
      "Connect supported payment gateways and transaction workflows.",
    examples: ["Razorpay", "Payment APIs"],
  },
  {
    icon: MessageCircle,
    title: "WhatsApp & Messaging",
    description:
      "Connect customer communication and approved automated messaging workflows.",
    examples: ["WhatsApp API", "Messaging"],
  },
  {
    icon: Mail,
    title: "Email & Notifications",
    description:
      "Trigger relevant transactional emails, alerts and application notifications.",
    examples: ["Email APIs", "Notifications"],
  },
  {
    icon: Cloud,
    title: "Cloud & File Storage",
    description:
      "Manage application documents, files and supported cloud storage integrations.",
    examples: ["Cloud Storage", "Google Drive"],
  },
  {
    icon: BarChart3,
    title: "Analytics & Reporting",
    description:
      "Connect relevant analytics events and business reporting functionality.",
    examples: ["Google Analytics", "Reports"],
  },
  {
    icon: Globe,
    title: "Third-Party APIs",
    description:
      "Integrate supported external platforms and business-specific data services.",
    examples: ["REST APIs", "Webhooks"],
  },
];

const IntegrationFlow = () => (
  <div className="rounded-xl border border-white/5 bg-white/[0.05] p-4 sm:p-6 lg:p-8">

    <div className="mb-6 flex items-center justify-between gap-3">

      <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-400 sm:text-xs">

        Application Integration Architecture

      </span>

      <span className="rounded bg-blue-500/15 px-2 py-1 text-[9px] font-medium text-blue-300">

        Concept

      </span>

    </div>

    <div className="flex flex-col gap-3 lg:flex-row lg:items-stretch">

      {integrationSteps.map((item, index) => {
        const Icon = item.icon;

        return (
          <React.Fragment key={item.title}>

            <Reveal
              delay={index * 0.1}
              className="min-w-0 flex-1"
            >

              <article
                className={`flex h-full items-center gap-3 rounded-xl border p-4 lg:flex-col lg:p-6 lg:text-center ${
                  index === 1
                    ? "border-blue-500/40 bg-blue-500/10"
                    : "border-white/5 bg-[#0D1422]"
                }`}
              >

                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-blue-500/15 text-blue-300 lg:h-14 lg:w-14">

                  <Icon size={24} strokeWidth={1.8} />

                </div>

                <div className="min-w-0">

                  <span className="text-[9px] font-bold uppercase tracking-wide text-blue-300">

                    {item.label}

                  </span>

                  <h3 className="mt-2 text-sm font-semibold text-white sm:text-base">

                    {item.title}

                  </h3>

                  <p className="mt-2 text-[11px] leading-[1.75] text-slate-400 sm:text-xs">

                    {item.description}

                  </p>

                </div>

              </article>

            </Reveal>

            {index !== integrationSteps.length - 1 && (
              <div
                aria-hidden="true"
                className="flex shrink-0 items-center justify-center text-blue-400"
              >

                <ArrowDown size={19} className="lg:hidden" />

                <div className="hidden items-center gap-1 lg:flex">

                  <span className="w-5 border-t border-dashed border-blue-400 motion-safe:animate-pulse" />

                  <ArrowRight size={17} />

                </div>

              </div>
            )}

          </React.Fragment>
        );
      })}

    </div>

  </div>
);

const ApplicationIntegrations = () => {
  return (
    <section
      id="application-integrations"
      className="bg-white lg:bg-[#0D1422]"
    >
      <div className="mx-auto max-w-[1360px] px-5 py-6 sm:px-8 lg:py-24">

        <div className="relative isolate overflow-hidden rounded-2xl bg-[#0D1422] p-4 text-white sm:p-7 lg:rounded-none lg:p-0">

          {/* Background glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-32 -top-32 -z-10 h-96 w-96 rounded-full bg-blue-700/15 blur-[100px]"
          />

          {/* Heading */}
          <Reveal className="mb-7 max-w-3xl lg:mb-12">

            <span className="mb-3 inline-flex items-center gap-2 rounded-md bg-white/5 px-3 py-1.5 text-[9px] font-bold uppercase tracking-wider text-blue-200 sm:text-xs">

              API Integrations & Automation

            </span>

            <h2 className="text-[28px] font-bold leading-[1.15] tracking-[-0.035em] text-white sm:text-[38px] lg:text-[46px]">

              Connect your software with the tools your business depends on.

            </h2>

            <p className="mt-4 text-[13px] leading-[1.85] text-slate-400 sm:text-base">

              Bring your applications and external
              services together through structured
              integrations, data exchange and
              business-specific automation.

            </p>

          </Reveal>

          {/* Integration architecture */}
          <Reveal>

            <IntegrationFlow />

          </Reveal>

          {/* Integration features */}
          <div className="mt-5 grid grid-cols-2 gap-2.5 sm:gap-4 lg:mt-8 lg:grid-cols-3 lg:gap-5">

            {integrations.map((item, index) => {
              const Icon = item.icon;

              return (
                <Reveal
                  key={item.title}
                  delay={(index % 3) * 0.08}
                  className="h-full"
                >

                  <article className="group flex h-full min-w-0 flex-col rounded-lg border border-white/5 bg-white/[0.06] p-3 transition-colors hover:border-blue-500/30 hover:bg-white/10 sm:rounded-xl sm:p-6">

                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-500/15 text-blue-300">

                      <Icon size={20} strokeWidth={1.8} />

                    </div>

                    <h3 className="mt-3 text-xs font-semibold leading-snug text-white sm:text-base">

                      {item.title}

                    </h3>

                    <p className="mt-2 text-[11px] leading-[1.75] text-slate-400 sm:text-sm">

                      {item.description}

                    </p>

                    <div className="mt-auto pt-4">

                      <div className="flex flex-wrap gap-1.5">

                        {item.examples.map((example) => (
                          <span
                            key={example}
                            className="rounded bg-white/5 px-2 py-1 text-[9px] font-medium text-blue-200 sm:text-[10px]"
                          >

                            {example}

                          </span>
                        ))}

                      </div>

                    </div>

                  </article>

                </Reveal>
              );
            })}

          </div>

          {/* Information and CTA */}
          <Reveal className="mt-6 lg:mt-9">

            <div className="flex flex-col gap-5 border-t border-white/10 pt-5 lg:flex-row lg:items-center lg:justify-between">

              <div className="flex items-start gap-2">

                <CheckCircle2
                  size={16}
                  className="mt-0.5 shrink-0 text-blue-400"
                />

                <p className="max-w-xl text-xs leading-[1.8] text-slate-400">

                  Integration availability depends on
                  supported APIs, account permissions
                  and third-party service requirements.

                </p>

              </div>

              <Link
                to="/contact"
                state={{
                  service: "Custom Web Applications",
                  requirement: "API Integrations & Automation",
                }}
                className="group flex min-h-[46px] shrink-0 items-center justify-center gap-2 rounded-lg bg-[#0055FF] px-5 py-3 text-xs font-semibold text-white transition hover:bg-blue-700 sm:text-sm"
              >

                Discuss Integration Requirements

                <ArrowRight
                  size={16}
                  className="shrink-0 transition-transform group-hover:translate-x-1"
                />

              </Link>

            </div>

          </Reveal>

        </div>

      </div>
    </section>
  );
};

export default ApplicationIntegrations;