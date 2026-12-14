
import React from "react";
import { Link } from "react-router-dom";
import {
  Workflow,
  Zap,
  ShieldCheck,
  Settings,
  Database,
  Bell,
  MessageCircle,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";

import Reveal from "../../../../../components/common/Reveal";

const workflowSteps = [
  {
    icon: Zap,
    title: "Business Event",
    description: "Receive a configured trigger",
    label: "Trigger",
  },
  {
    icon: ShieldCheck,
    title: "Validate Information",
    description: "Review incoming data",
    label: "Validate",
  },
  {
    icon: Settings,
    title: "Execute Workflow",
    description: "Apply business conditions",
    label: "Process",
  },
  {
    icon: Database,
    title: "Update Business Records",
    description: "Synchronize relevant information",
    label: "Update",
  },
  {
    icon: Bell,
    title: "Send Notifications",
    description: "Notify appropriate recipients",
    label: "Action",
  },
];

const highlights = [
  "Business-focused workflows",
  "Connected applications",
  "Practical automation",
];

const WorkflowBlueprint = () => (
  <div className="rounded-xl border border-white/10 bg-white/[0.05] p-5 lg:p-6">

    <div className="flex items-center justify-between gap-3 border-b border-white/10 pb-4">

      <div className="flex items-center gap-2.5">

        <Workflow
          size={20}
          className="text-blue-300"
        />

        <span className="text-xs font-bold uppercase tracking-wider text-slate-300">
          Automation Blueprint
        </span>

      </div>

      <span className="rounded bg-blue-500/15 px-2 py-1 text-[9px] font-semibold text-blue-300">
        Concept
      </span>

    </div>

    <div className="mt-4 space-y-2.5">

      {workflowSteps.map((step, index) => {
        const Icon = step.icon;

        return (
          <Reveal
            key={step.title}
            delay={index * 0.08}
          >

            <div className="flex min-w-0 items-center gap-3 rounded-lg border border-white/5 bg-[#0D1422] p-3 transition-colors hover:border-blue-500/30">

              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-blue-500/10 text-blue-300">
                <Icon size={18} strokeWidth={1.8} />
              </div>

              <div className="min-w-0 flex-1">

                <h4 className="text-xs font-semibold text-white">
                  {step.title}
                </h4>

                <p className="mt-1 text-[10px] text-slate-400">
                  {step.description}
                </p>

              </div>

              <span className="shrink-0 rounded bg-white/5 px-2 py-1 text-[9px] font-medium text-blue-300">
                {step.label}
              </span>

            </div>

          </Reveal>
        );
      })}

    </div>

    <div className="mt-4 flex items-start gap-2 border-t border-white/10 pt-4">

      <CheckCircle2
        size={15}
        className="shrink-0 text-blue-400"
      />

      <p className="text-[10px] leading-relaxed text-slate-400">
        Illustrative workflow designed around
        configurable business requirements.
      </p>

    </div>

  </div>
);

const AutomationCTA = () => {
  const whatsappMessage =
    "Hi First Gen Digital, I would like to discuss automation and integration requirements for my business.";

  const whatsappUrl = `https://wa.me/919884322302?text=${encodeURIComponent(
    whatsappMessage
  )}`;

  return (
    <section
      id="automation-cta"
      className="bg-white py-6 sm:py-10 lg:bg-[#0D1422] lg:py-0 lg:mb-10"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8">

        <div className="relative isolate overflow-hidden md:overflow-visible rounded-2xl bg-[#0D1422] px-4 py-10 text-white sm:px-8 sm:py-14 lg:rounded-none lg:px-0 lg:py-24">

          {/* Background glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-40 -top-40 -z-10 h-96 w-96 rounded-full bg-blue-700/15 blur-[110px]"
          />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-40 -right-40 -z-10 h-96 w-96 rounded-full bg-blue-700/15 blur-[110px]"
          />

          {/* Subtle grid pattern */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10 opacity-[0.03]"
            style={{
              backgroundImage:
                "linear-gradient(#ffffff 1px, transparent 1px), linear-gradient(90deg, #ffffff 1px, transparent 1px)",
              backgroundSize: "40px 40px",
            }}
          />

          <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">

            {/* Main CTA content */}
            <div className="min-w-0">

              <Reveal>

                <span className="mb-4 inline-flex items-center gap-2 rounded-md border border-white/10 bg-white/5 px-3 py-1.5 text-[9px] font-bold uppercase tracking-[0.15em] text-blue-200 sm:text-xs">
                  <span className="h-1.5 w-1.5 rounded-full bg-blue-400" />

                  Connect. Automate. Simplify.
                </span>

                <h2 className="text-[29px] font-bold leading-[1.15] tracking-[-0.035em] text-white sm:text-[38px] lg:text-[50px]">

                  <span className="hidden lg:inline">
                    Stop managing disconnected processes.
                    Build a smarter workflow.
                  </span>

                  <span className="lg:hidden">
                    Build a smarter connected workflow.
                  </span>

                </h2>

                <p className="mt-4 max-w-xl text-[13px] leading-[1.85] text-slate-400 sm:mt-5 sm:text-base">
                  Connect your digital tools, automate repetitive
                  activities and build workflows around the
                  way your business operates.
                </p>

              </Reveal>

              {/* Contact buttons */}
              <Reveal delay={0.15}>

                <div className="mt-7 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:gap-3">

                  <Link
                    to="/contact"
                    state={{
                      service: "Automation & Integrations",
                    }}
                    className="group flex min-h-[46px] items-center justify-center gap-2 rounded-lg bg-[#0055FF] px-5 py-3.5 text-xs font-semibold text-white transition hover:bg-blue-700 active:scale-[0.98] sm:text-sm"
                  >
                    Discuss Your Automation

                    <ArrowRight
                      size={17}
                      className="shrink-0 transition-transform group-hover:translate-x-1"
                    />
                  </Link>

                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex min-h-[46px] items-center justify-center gap-2 rounded-lg border border-white/10 bg-white/5 px-5 py-3.5 text-xs font-semibold text-white transition hover:bg-white/10 sm:text-sm"
                  >

                    <MessageCircle size={17} />

                    <span className="hidden sm:inline">
                      Talk to Us
                    </span>

                    <span className="sm:hidden">
                      Connect on WhatsApp
                    </span>

                  </a>

                </div>

              </Reveal>

              {/* Service highlights */}
              <Reveal delay={0.2}>

                <div className="mt-7 flex flex-wrap gap-x-4 gap-y-3 border-t border-white/10 pt-5">

                  {highlights.map((item) => (
                    <span
                      key={item}
                      className="inline-flex items-center gap-1.5 text-[10px] text-slate-400 sm:text-xs"
                    >

                      <CheckCircle2
                        size={14}
                        className="shrink-0 text-blue-400"
                      />

                      {item}

                    </span>
                  ))}

                </div>

              </Reveal>

            </div>

            {/* Desktop-only workflow dashboard */}
            <Reveal
              direction="right"
              className="hidden min-w-0 lg:block"
            >
              <WorkflowBlueprint />
            </Reveal>

          </div>

        </div>

      </div>
    </section>
  );
};

export default AutomationCTA;