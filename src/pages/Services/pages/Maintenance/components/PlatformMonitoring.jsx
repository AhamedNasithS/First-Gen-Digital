
import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  Activity,
  Zap,
  ShieldCheck,
  Database,
  AlertCircle,
  CheckCircle2,
  ClipboardList,
  RefreshCw,
  ArrowRight,
  Clock,
} from "lucide-react";

import Reveal from "../../../../../components/common/Reveal";

const monitoringFeatures = [
  {
    icon: Activity,
    title: "Availability Monitoring",
    description:
      "Review website availability through configured monitoring tools and scheduled checks.",
  },
  {
    icon: Zap,
    title: "Performance Reviews",
    description:
      "Assess relevant response times, loading indicators and technical performance concerns.",
  },
  {
    icon: AlertCircle,
    title: "Error Tracking",
    description:
      "Identify reported errors and operational issues using appropriate logging arrangements.",
  },
  {
    icon: ClipboardList,
    title: "Maintenance Reporting",
    description:
      "Review maintenance activities and relevant technical findings according to your support plan.",
  },
];

const MonitoringDashboard = () => {
  const [hasIssue, setHasIssue] = useState(false);

  const metrics = [
    {
      icon: Activity,
      label: "Website Status",
      value: hasIssue ? "Review Required" : "Online",
      warning: hasIssue,
    },
    {
      icon: Zap,
      label: "Response Time",
      value: hasIssue ? "1,480ms" : "240ms",
      warning: hasIssue,
    },
    {
      icon: ShieldCheck,
      label: "SSL Configuration",
      value: "Valid",
      warning: false,
    },
    {
      icon: Database,
      label: "Backup Status",
      value: "Available",
      warning: false,
    },
  ];

  return (
    <div className="min-w-0 rounded-xl border border-slate-200 bg-white p-3 text-[#101828] shadow-xl sm:p-6 lg:rounded-2xl lg:p-8">

      {/* Dashboard header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">

        <div className="flex items-center gap-3">

          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-[#0055FF]">

            <Activity size={22} />

          </div>

          <div>

            <h3 className="text-sm font-bold sm:text-lg">
              Website Health Dashboard
            </h3>

            <p className="mt-1 text-[10px] text-slate-500">
              Interactive monitoring demonstration
            </p>

          </div>

        </div>

        <div
          role="status"
          className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-[10px] font-semibold ${
            hasIssue
              ? "bg-amber-50 text-amber-700"
              : "bg-emerald-50 text-emerald-700"
          }`}
        >

          <span
            className={`h-1.5 w-1.5 rounded-full ${
              hasIssue ? "bg-amber-500" : "bg-emerald-500"
            }`}
          />

          {hasIssue ? "Review Required" : "Operational"}

        </div>

      </div>

      {/* Availability history */}
      <div className="mt-5 rounded-xl bg-[#F5F7FA] p-3 sm:p-5">

        <div className="flex items-center justify-between gap-3">

          <h4 className="text-xs font-bold text-[#101828] sm:text-sm">

            Website Availability History

          </h4>

          <span className="text-[9px] text-slate-500">
            Sample checks
          </span>

        </div>

        <div
          className="mt-5 flex h-12 items-stretch gap-[3px] sm:h-16 sm:gap-1.5"
          role="img"
          aria-label={
            hasIssue
              ? "Sample availability history with recent warnings"
              : "Sample availability history showing successful checks"
          }
        >

          {Array.from({ length: 48 }, (_, index) => (
            <div
              key={index}
              className={`min-w-0 flex-1 rounded-sm transition-colors duration-300 ${
                hasIssue && index >= 42
                  ? "bg-amber-400"
                  : "bg-emerald-500"
              }`}
            />
          ))}

        </div>

        <div className="mt-3 flex items-center justify-between text-[9px] text-slate-500">

          <span>Earlier checks</span>

          <span>Latest check</span>

        </div>

      </div>

      {/* Health metrics */}
      <div
        aria-live="polite"
        className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-4 sm:gap-4"
      >

        {metrics.map((item) => {
          const Icon = item.icon;

          return (
            <article
              key={item.label}
              className="min-w-0 rounded-lg border border-slate-100 bg-[#F5F7FA] p-3 sm:p-4"
            >

              <Icon
                size={19}
                className={
                  item.warning
                    ? "text-amber-500"
                    : "text-[#0055FF]"
                }
              />

              <p className="mt-3 text-[10px] text-slate-500 sm:text-xs">

                {item.label}

              </p>

              <h4
                className={`mt-2 break-words text-sm font-bold sm:text-lg ${
                  item.warning
                    ? "text-amber-700"
                    : "text-[#101828]"
                }`}
              >

                {item.value}

              </h4>

              <span className="mt-2 block text-[9px] text-slate-500">

                Sample metric

              </span>

            </article>
          );
        })}

      </div>

      {/* Monitoring notification */}
      <div
        role="status"
        className={`mt-4 flex items-start gap-2.5 rounded-lg p-3 sm:p-4 ${
          hasIssue
            ? "bg-amber-50 text-amber-800"
            : "bg-emerald-50 text-emerald-800"
        }`}
      >

        {hasIssue ? (
          <AlertCircle size={18} className="shrink-0" />
        ) : (
          <CheckCircle2 size={18} className="shrink-0" />
        )}

        <div>

          <h4 className="text-xs font-semibold">

            {hasIssue
              ? "Sample performance warning detected"
              : "Sample monitoring checks completed"}

          </h4>

          <p className="mt-1.5 text-[11px] leading-relaxed">

            {hasIssue
              ? "Response time has increased in this demonstration. A technical review would be required."
              : "The demonstration is currently showing normal operational indicators."}

          </p>

        </div>

      </div>

      {/* Demo controls */}
      <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">

        <div className="flex items-center gap-2 text-[10px] text-slate-500">

          <Clock size={14} />

          Demonstration monitoring status

        </div>

        <button
          type="button"
          onClick={() => setHasIssue((previous) => !previous)}
          className="flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#0055FF] px-4 py-3 text-xs font-semibold text-white transition hover:bg-blue-700"
        >

          <RefreshCw size={15} />

          {hasIssue
            ? "Reset Monitoring Demo"
            : "Simulate Performance Issue"}

        </button>

      </div>

      <p className="mt-4 text-[10px] leading-relaxed text-slate-500">

        All monitoring indicators are illustrative.
        This interface does not check a live website
        or represent actual maintenance results.

      </p>

    </div>
  );
};

const PlatformMonitoring = () => {
  return (
    <section
      id="platform-monitoring"
      className="scroll-mt-24 bg-white lg:bg-[#0D1422]"
    >

      <div className="mx-auto max-w-[1360px] px-5 py-6 sm:px-8 lg:py-24">

        <div className="relative isolate overflow-hidden rounded-2xl bg-[#0D1422] p-4 text-white sm:p-7 lg:rounded-none lg:p-0">

          {/* Background glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-32 -top-32 -z-10 h-96 w-96 rounded-full bg-blue-700/15 blur-[100px]"
          />

          <Reveal className="mb-7 max-w-3xl lg:mb-10">

            <span className="mb-3 inline-flex rounded-md bg-white/5 px-3 py-1.5 text-[9px] font-bold uppercase tracking-wider text-blue-200 sm:text-xs">

              Platform Health & Monitoring

            </span>

            <h2 className="text-[28px] font-bold leading-[1.15] tracking-[-0.035em] text-white sm:text-[38px] lg:text-[46px]">

              Understand the health of your digital platform.

            </h2>

            <p className="mt-4 text-[13px] leading-[1.85] text-slate-400 sm:text-base">

              Appropriate monitoring helps identify website
              availability concerns, performance changes
              and technical issues that require attention.

            </p>

          </Reveal>

          <Reveal>
            <MonitoringDashboard />
          </Reveal>

          {/* Monitoring capabilities */}
          <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2 sm:gap-4 lg:mt-8 lg:grid-cols-4">

            {monitoringFeatures.map((item, index) => {
              const Icon = item.icon;

              return (
                <Reveal
                  key={item.title}
                  delay={index * 0.07}
                  className="h-full"
                >

                  <article className="flex h-full min-w-0 items-start gap-3 rounded-lg border border-white/5 bg-white/[0.06] p-4 transition-colors hover:border-blue-500/30 sm:flex-col sm:p-5">

                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-blue-500/15 text-blue-300">

                      <Icon size={21} strokeWidth={1.8} />

                    </div>

                    <div className="min-w-0">

                      <h3 className="text-xs font-semibold text-white sm:text-sm">

                        {item.title}

                      </h3>

                      <p className="mt-2 text-[11px] leading-[1.8] text-slate-400 sm:text-xs">

                        {item.description}

                      </p>

                    </div>

                  </article>

                </Reveal>
              );
            })}

          </div>

          <Reveal className="mt-6">

            <div className="flex flex-col gap-4 border-t border-white/10 pt-5 lg:flex-row lg:items-center lg:justify-between">

              <p className="max-w-3xl text-xs leading-[1.8] text-slate-400">

                Monitoring frequency, alert handling and
                technical response arrangements depend on
                the selected maintenance plan and infrastructure.

              </p>

              <Link
                to="/contact"
                state={{
                  service: "Maintenance & Support",
                  requirement: "Website Monitoring",
                }}
                className="group flex min-h-[46px] shrink-0 items-center justify-center gap-2 rounded-lg bg-[#0055FF] px-5 py-3 text-xs font-semibold text-white transition hover:bg-blue-700"
              >

                Discuss Monitoring Requirements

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

export default PlatformMonitoring;