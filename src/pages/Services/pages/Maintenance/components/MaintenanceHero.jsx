
import React from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  ChevronRight,
  Activity,
  ShieldCheck,
  RefreshCw,
  Database,
  Zap,
  Headphones,
  CheckCircle2,
  Clock,
} from "lucide-react";

import Reveal from "../../../../../components/common/Reveal";

const highlights = [
  {
    icon: RefreshCw,
    title: "Regular Updates",
    description: "Keep your platform current.",
  },
  {
    icon: Zap,
    title: "Performance Care",
    description: "Review website performance.",
  },
  {
    icon: ShieldCheck,
    title: "Security Reviews",
    description: "Support safer operations.",
  },
  {
    icon: Headphones,
    title: "Technical Support",
    description: "Assistance when required.",
  },
];

const maintenanceMetrics = [
  {
    icon: Activity,
    title: "Website Health",
    status: "Healthy",
    progress: 94,
    color: "bg-emerald-500",
  },
  {
    icon: ShieldCheck,
    title: "Security Review",
    status: "Scheduled",
    progress: 80,
    color: "bg-[#0055FF]",
  },
  {
    icon: Zap,
    title: "Performance",
    status: "Reviewed",
    progress: 88,
    color: "bg-[#0055FF]",
  },
  {
    icon: Database,
    title: "Backup Status",
    status: "Configured",
    progress: 100,
    color: "bg-emerald-500",
  },
];

const maintenanceActivities = [
  {
    title: "Website availability review",
    status: "Reviewed",
  },
  {
    title: "Software dependency updates",
    status: "Scheduled",
  },
  {
    title: "Backup configuration review",
    status: "Configured",
  },
];

const MaintenanceDashboard = () => (
  <div className="relative min-w-0">

    {/* Background glow */}
    <div
      aria-hidden="true"
      className="pointer-events-none absolute -inset-6 rounded-full bg-blue-100/50 blur-[80px]"
    />

    <div className="relative rounded-xl border border-slate-200 bg-white p-3 shadow-xl sm:p-5 lg:rounded-2xl lg:p-6">

      {/* Dashboard heading */}
      <div className="flex items-center justify-between gap-2 border-b border-slate-100 pb-4">

        <div className="flex items-center gap-2.5">

          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-[#0055FF]">

            <Activity size={20} />

          </div>

          <div>

            <h3 className="text-xs font-bold text-[#101828] sm:text-sm">
              Platform Maintenance Overview
            </h3>

            <p className="mt-1 text-[10px] text-slate-500">
              Maintenance dashboard preview
            </p>

          </div>

        </div>

        <span className="shrink-0 rounded bg-blue-50 px-2 py-1 text-[9px] font-semibold text-[#0055FF]">
          Demo
        </span>

      </div>

      {/* Maintenance metrics */}
      <div className="mt-4 grid grid-cols-2 gap-2.5 sm:gap-3">

        {maintenanceMetrics.map((item) => {
          const Icon = item.icon;

          return (
            <article
              key={item.title}
              className="min-w-0 rounded-lg border border-slate-100 bg-[#F5F7FA] p-3 sm:p-4"
            >

              <div className="flex items-center gap-2">

                <Icon
                  size={15}
                  className="shrink-0 text-[#0055FF]"
                />

                <p className="text-[10px] text-slate-500 sm:text-xs">
                  {item.title}
                </p>

              </div>

              <h4 className="mt-3 text-sm font-bold text-[#101828] sm:text-lg">

                {item.status}

              </h4>

              <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-slate-200">

                <div
                  style={{ width: `${item.progress}%` }}
                  className={`h-full rounded-full ${item.color}`}
                />

              </div>

              <p className="mt-2 text-[9px] text-slate-500">
                Illustrative status
              </p>

            </article>
          );
        })}

      </div>

      {/* Maintenance activity */}
      <div className="mt-4 rounded-lg border border-slate-100">

        <div className="flex items-center gap-2 border-b border-slate-100 px-3 py-3">

          <Clock size={14} className="text-[#0055FF]" />

          <h4 className="text-[10px] font-bold uppercase tracking-wide text-slate-500">
            Maintenance Activities
          </h4>

        </div>

        {maintenanceActivities.map((item) => (
          <div
            key={item.title}
            className="flex items-center gap-2.5 border-b border-slate-100 p-3 last:border-0"
          >

            <CheckCircle2
              size={15}
              className="shrink-0 text-emerald-500"
            />

            <span className="min-w-0 flex-1 text-[11px] font-medium text-[#475467]">

              {item.title}

            </span>

            <span className="shrink-0 text-[9px] font-medium text-slate-500">

              {item.status}

            </span>

          </div>
        ))}

      </div>

      <p className="mt-4 text-[10px] leading-relaxed text-slate-500">
        Illustrative maintenance interface.
        Not connected to a live website.
      </p>

    </div>

  </div>
);

const MaintenanceHero = () => {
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

          <Link
            to="/services"
            className="hover:text-[#0055FF]"
          >
            Services
          </Link>

          <ChevronRight size={12} />

          <span
            aria-current="page"
            className="text-[#0055FF]"
          >
            Maintenance & Support
          </span>

        </nav>

        <div className="grid items-center gap-8 py-4 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:py-12">

          {/* Main hero content */}
          <div className="min-w-0">

            <Reveal>

              <span className="mb-4 inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.16em] text-[#0055FF] sm:text-xs">

                <span className="h-1.5 w-1.5 rounded-full bg-[#0055FF]" />

                Website Maintenance & Support

              </span>

              <h1 className="text-[34px] font-bold leading-[1.08] tracking-[-0.045em] text-[#101828] min-[390px]:text-[39px] sm:text-[52px] xl:text-[64px]">

                Your website deserves more than just a launch.

              </h1>

            </Reveal>

            <Reveal delay={0.1}>

              <p className="mt-4 max-w-xl text-sm leading-[1.85] text-[#64748B] sm:mt-6 sm:text-lg">

                Keep your digital platform updated, secure,
                reliable and aligned with your evolving
                business requirements through ongoing
                maintenance and technical support.

              </p>

            </Reveal>

            {/* Hero buttons */}
            <Reveal delay={0.2}>

              <div className="mt-6 flex flex-col gap-2.5 sm:mt-8 sm:flex-row sm:flex-wrap">

                <button
                  type="button"
                  onClick={explorePlans}
                  className="group flex min-h-[46px] items-center justify-center gap-2 rounded-lg bg-[#0055FF] px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
                >

                  Explore Maintenance Plans

                  <ArrowRight
                    size={17}
                    className="shrink-0 transition-transform group-hover:translate-x-1"
                  />

                </button>

                <Link
                  to="/contact"
                  state={{
                    service: "Maintenance & Support",
                    requirement: "Website Support",
                  }}
                  className="flex min-h-[46px] items-center justify-center rounded-lg border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-[#101828] transition hover:text-[#0055FF]"
                >

                  Discuss Your Requirements

                </Link>

              </div>

            </Reveal>

            {/* Maintenance highlights */}
            <div className="mt-7 grid grid-cols-2 gap-4 border-t border-slate-200 pt-5 sm:mt-9">

              {highlights.map((item, index) => {
                const Icon = item.icon;

                return (
                  <Reveal
                    key={item.title}
                    delay={index * 0.07}
                  >

                    <div className="flex items-start gap-2.5">

                      <Icon
                        size={19}
                        className="mt-0.5 shrink-0 text-[#0055FF]"
                      />

                      <div>

                        <h3 className="text-[11px] font-bold text-[#101828] sm:text-sm">
                          {item.title}
                        </h3>

                        <p className="mt-1 text-[10px] leading-relaxed text-slate-500 sm:text-xs">
                          {item.description}
                        </p>

                      </div>

                    </div>

                  </Reveal>
                );
              })}

            </div>

          </div>

          {/* Maintenance dashboard */}
          <Reveal direction="right">
            <MaintenanceDashboard />
          </Reveal>

        </div>

      </div>

    </section>
  );
};

export default MaintenanceHero;