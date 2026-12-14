
import React from "react";
import {
  ShieldCheck,
  Zap,
  RefreshCw,
  Database,
  Activity,
  ArrowRight,
  MessageCircle,
  CheckCircle2,
} from "lucide-react";

import Reveal from "../../../../../components/common/Reveal";

const maintenanceAreas = [
  {
    icon: ShieldCheck,
    title: "Security Review",
    status: "Review scheduled",
    progress: 85,
  },
  {
    icon: Zap,
    title: "Performance Review",
    status: "Assessment planned",
    progress: 75,
  },
  {
    icon: RefreshCw,
    title: "Website Updates",
    status: "Update workflow",
    progress: 92,
  },
  {
    icon: Database,
    title: "Backup Configuration",
    status: "Configuration review",
    progress: 80,
  },
];

const highlights = [
  "Regular website updates",
  "Practical technical care",
  "Ongoing support",
];

const MaintenanceOverview = () => (
  <div className="rounded-xl border border-white/10 bg-white/[0.05] p-5 lg:p-6">

    <div className="flex items-center justify-between gap-3 border-b border-white/10 pb-4">

      <div className="flex items-center gap-2.5">

        <Activity
          size={20}
          className="text-blue-300"
        />

        <span className="text-xs font-bold uppercase tracking-wider text-slate-300">
          Maintenance Overview
        </span>

      </div>

      <span className="rounded bg-blue-500/15 px-2 py-1 text-[9px] font-semibold text-blue-300">
        Concept
      </span>

    </div>

    <div className="mt-4 space-y-3">

      {maintenanceAreas.map((item, index) => {
        const Icon = item.icon;

        return (
          <Reveal
            key={item.title}
            delay={index * 0.08}
          >

            <article className="rounded-lg border border-white/5 bg-white/[0.05] p-3.5">

              <div className="flex items-center justify-between gap-3">

                <div className="flex items-center gap-2">

                  <Icon
                    size={16}
                    className="shrink-0 text-blue-300"
                  />

                  <h4 className="text-xs font-semibold text-white">
                    {item.title}
                  </h4>

                </div>

                <span className="text-[9px] text-slate-400">
                  {item.status}
                </span>

              </div>

              <div
                aria-hidden="true"
                className="mt-3 h-1.5 overflow-hidden rounded-full bg-slate-700"
              >

                <div
                  style={{
                    width: `${item.progress}%`,
                  }}
                  className="h-full rounded-full bg-[#0055FF]"
                />

              </div>

            </article>

          </Reveal>
        );
      })}

    </div>

    <p className="mt-4 border-t border-white/10 pt-4 text-[10px] leading-relaxed text-slate-400">
      Illustrative maintenance interface.
      Not a live website health report.
    </p>

  </div>
);

const MaintenanceCTA = () => {
  const whatsappMessage =
    "Hi First Gen Digital, I would like to discuss website maintenance and ongoing technical support for my business.";

  const whatsappUrl =
    `https://wa.me/919884322302?text=${encodeURIComponent(
      whatsappMessage
    )}`;

  const explorePlans = () => {
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    document
      .getElementById("maintenance-pricing")
      ?.scrollIntoView({
        behavior: reducedMotion ? "auto" : "smooth",
        block: "start",
      });
  };

  return (
    <section
      id="maintenance-cta"
      className="bg-white py-6 sm:py-10 lg:bg-[#0D1422] lg:py-0 lg:mb-10"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8">

        <div className="relative isolate overflow-hidden md:overflow-visible rounded-2xl bg-[#0D1422] px-4 py-10 text-white sm:px-8 sm:py-14 lg:rounded-none lg:px-0 lg:py-24">

          {/* Background glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-40 -top-40 -z-10 h-96 w-96 rounded-full bg-blue-700/20 blur-[110px]"
          />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-40 -right-40 -z-10 h-96 w-96 rounded-full bg-blue-700/15 blur-[110px]"
          />

          {/* Architectural background */}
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

                <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl border border-blue-500/20 bg-blue-500/10 text-blue-300 lg:hidden">
                  <ShieldCheck size={24} strokeWidth={1.8} />
                </div>

                <span className="mb-4 inline-flex items-center gap-2 rounded-md border border-blue-500/20 bg-blue-500/10 px-3 py-1.5 text-[9px] font-bold uppercase tracking-[0.15em] text-blue-200 sm:text-xs">

                  <span className="h-1.5 w-1.5 rounded-full bg-blue-400" />

                  Ongoing Website Care

                </span>

                <h2 className="text-[29px] font-bold leading-[1.15] tracking-[-0.035em] text-white sm:text-[38px] lg:text-[52px]">
                  Keep your website ready for what comes next.
                </h2>

                <p className="mt-4 max-w-xl text-[13px] leading-[1.85] text-slate-400 sm:mt-5 sm:text-base">
                  Your website should continue supporting
                  your business long after launch. Keep it
                  updated, reliable and aligned with your
                  evolving requirements through practical
                  ongoing maintenance.
                </p>

              </Reveal>

              {/* Contact actions */}
              <Reveal delay={0.15}>

                <div className="mt-7 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:gap-3">

                  <button
                    type="button"
                    onClick={explorePlans}
                    className="group flex min-h-[46px] items-center justify-center gap-2 rounded-lg bg-[#0055FF] px-5 py-3.5 text-xs font-semibold text-white transition hover:bg-blue-700 active:scale-[0.98] sm:text-sm"
                  >

                    Explore Maintenance Plans

                    <ArrowRight
                      size={17}
                      className="shrink-0 transition-transform group-hover:translate-x-1"
                    />

                  </button>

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

              {/* Highlights */}
              <Reveal delay={0.2}>

                <div className="mt-7 flex flex-col gap-3 border-t border-white/10 pt-5 sm:flex-row sm:flex-wrap sm:gap-x-5">

                  {highlights.map((item) => (
                    <span
                      key={item}
                      className="inline-flex items-center gap-1.5 text-[11px] text-slate-400 sm:text-xs"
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

            {/* Desktop maintenance dashboard */}
            <Reveal
              direction="right"
              className="hidden min-w-0 lg:block"
            >
              <MaintenanceOverview />
            </Reveal>

          </div>

        </div>

      </div>
    </section>
  );
};

export default MaintenanceCTA;