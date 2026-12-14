
import React from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  ChevronRight,
  Workflow,
  Zap,
  Plug,
  Activity,
  FileText,
  MessageCircle,
  CheckCircle2,
  Database,
} from "lucide-react";

import Reveal from "../../../../../components/common/Reveal";

const highlights = [
  { icon: Workflow, title: "Connected Systems" },
  { icon: Zap, title: "Automated Workflows" },
  { icon: Plug, title: "API Integrations" },
  { icon: Activity, title: "Business Efficiency" },
];

const workflowSteps = [
  {
    icon: FileText,
    title: "Customer Enquiry Received",
    description: "Website form submission",
    type: "Trigger",
  },
  {
    icon: Workflow,
    title: "Process Business Information",
    description: "Validate and route customer details",
    type: "Process",
  },
  {
    icon: MessageCircle,
    title: "Automated Confirmation",
    description: "Send customer notification",
    type: "Action",
  },
  {
    icon: Database,
    title: "Update Business Records",
    description: "Save structured enquiry information",
    type: "Action",
  },
];

const WorkflowPreview = () => (
  <div className="relative min-w-0">

    <div
      aria-hidden="true"
      className="pointer-events-none absolute -inset-6 rounded-full bg-blue-100/50 blur-[80px]"
    />

    <div className="relative rounded-xl border border-slate-200 bg-white p-3 shadow-xl sm:rounded-2xl sm:p-5 lg:p-6">

      <div className="flex items-center justify-between gap-2 border-b border-slate-100 pb-4">

        <div>
          <span className="text-[9px] font-bold uppercase tracking-wider text-[#0055FF]">
            Automation Workspace
          </span>

          <h3 className="mt-1 text-base font-bold text-[#101828] sm:text-xl">
            Workflow Overview
          </h3>
        </div>

        <span className="rounded bg-blue-50 px-2 py-1 text-[9px] font-semibold text-[#0055FF]">
          Concept Preview
        </span>

      </div>

      <div className="mt-4 space-y-2">

        {workflowSteps.map((item, index) => {
          const Icon = item.icon;

          return (
            <Reveal
              key={item.title}
              delay={index * 0.08}
            >

              <div className="flex min-w-0 items-center gap-2.5 rounded-lg border border-slate-100 bg-[#F5F7FA] p-3 sm:gap-3 sm:p-4">

                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-white text-[#0055FF] sm:h-11 sm:w-11">

                  <Icon size={20} strokeWidth={1.8} />

                </div>

                <div className="min-w-0 flex-1">

                  <h4 className="text-[11px] font-semibold leading-snug text-[#101828] sm:text-sm">
                    {item.title}
                  </h4>

                  <p className="mt-1 text-[10px] leading-relaxed text-slate-500 sm:text-xs">
                    {item.description}
                  </p>

                </div>

                <CheckCircle2
                  size={16}
                  className="shrink-0 text-emerald-500"
                />

              </div>

            </Reveal>
          );
        })}

      </div>

      <div className="mt-4 grid grid-cols-3 gap-2 sm:gap-3">

        {[
          { title: "Trigger", detail: "Receive" },
          { title: "Process", detail: "Connect" },
          { title: "Action", detail: "Execute" },
        ].map((item) => (
          <div
            key={item.title}
            className="rounded-lg border border-slate-100 bg-[#F5F7FA] p-3"
          >

            <p className="text-[10px] text-slate-500">
              {item.title}
            </p>

            <h4 className="mt-1 text-xs font-bold text-[#101828] sm:text-sm">
              {item.detail}
            </h4>

            <div className="mt-3 h-1 rounded-full bg-blue-100" />

          </div>
        ))}

      </div>

      <p className="mt-4 text-[10px] leading-relaxed text-slate-500">
        Illustrative workflow — no live customer data.
      </p>

    </div>
  </div>
);

const AutomationHero = () => {
  const exploreCapabilities = () => {
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    document
      .getElementById("automation-capabilities")
      ?.scrollIntoView({
        behavior: reducedMotion ? "instant" : "smooth",
        block: "start",
      });
  };

  return (
    <section className="overflow-hidden bg-[#F5F7FA]">
      <div className="mx-auto max-w-[1360px] px-5 pb-8 sm:px-8 lg:pb-12">

        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-2 py-5 text-[11px] text-slate-500 sm:py-7 sm:text-xs"
        >

          <Link to="/" className="hover:text-[#0055FF]">
            Home
          </Link>

          <ChevronRight size={12} />

          <Link to="/services" className="hover:text-[#0055FF]">
            Services
          </Link>

          <ChevronRight size={12} />

          <span aria-current="page" className="text-[#0055FF]">
            Automation & Integrations
          </span>

        </nav>

        <div className="grid items-center gap-8 py-4 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:py-8">

          <div className="min-w-0">

            <Reveal>

              <span className="mb-4 inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.16em] text-[#0055FF] sm:text-xs">

                <span className="h-1.5 w-1.5 rounded-full bg-[#0055FF]" />

                Business Automation & Integrations

              </span>

              <h1 className="text-[34px] font-bold leading-[1.08] tracking-[-0.045em] text-[#101828] min-[390px]:text-[39px] sm:text-[52px] xl:text-[64px]">

                Connect your systems.{" "}

                <span className="text-[#0055FF]">
                  Simplify your business.
                </span>

              </h1>

            </Reveal>

            <Reveal delay={0.1}>

              <p className="mt-4 max-w-xl text-sm leading-[1.85] text-[#64748B] sm:mt-6 sm:text-lg">

                Connect your applications, automate repetitive
                tasks and create smarter workflows that simplify
                everyday business operations.

              </p>

            </Reveal>

            <Reveal delay={0.2}>

              <div className="mt-6 flex flex-col gap-2.5 sm:mt-8 sm:flex-row sm:flex-wrap">

                <Link
                  to="/contact"
                  state={{ service: "Automation & Integrations" }}
                  className="group flex min-h-[46px] items-center justify-center gap-2 rounded-lg bg-[#0055FF] px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
                >

                  Discuss Your Automation Needs

                  <ArrowRight
                    size={17}
                    className="shrink-0 transition-transform group-hover:translate-x-1"
                  />

                </Link>

                <button
                  type="button"
                  onClick={exploreCapabilities}
                  className="flex min-h-[46px] items-center justify-center rounded-lg border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-[#101828] transition hover:text-[#0055FF]"
                >

                  Explore Solutions

                </button>

              </div>

            </Reveal>

          </div>

          <Reveal direction="right">
            <WorkflowPreview />
          </Reveal>

        </div>

        {/* Capability highlights */}
        <div className="mt-6 grid grid-cols-2 gap-2.5 sm:gap-4 lg:mt-10 lg:grid-cols-4">

          {highlights.map((item, index) => {
            const Icon = item.icon;

            return (
              <Reveal
                key={item.title}
                delay={index * 0.07}
                className="h-full"
              >

                <div className="flex h-full items-center gap-2.5 rounded-lg border border-slate-100 bg-white p-3 sm:p-4">

                  <Icon
                    size={19}
                    className="shrink-0 text-[#0055FF]"
                  />

                  <span className="text-[11px] font-semibold leading-snug text-[#475467] sm:text-sm">
                    {item.title}
                  </span>

                </div>

              </Reveal>
            );
          })}

        </div>

      </div>
    </section>
  );
};

export default AutomationHero;