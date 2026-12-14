
import React, { useState, useId } from "react";
import { Link } from "react-router-dom";
import {
  BarChart3,
  Users,
  Activity,
  MousePointer2,
  Eye,
  TrendingUp,
  Target,
  ArrowRight,
  CalendarDays,
  Info,
} from "lucide-react";

import Reveal from "../../../../../components/common/Reveal";

const reports = {
  "7": {
    users: "1,240",
    sessions: "980",
    views: "2,840",
    events: "42",
    values: [12, 25, 20, 38, 29, 43, 48],
  },
  "30": {
    users: "5,480",
    sessions: "6,120",
    views: "12,640",
    events: "186",
    values: [
      12, 18, 15, 25, 22, 35, 28, 42,
      46, 38, 52, 45, 63, 58, 72,
    ],
  },
  "90": {
    users: "16,820",
    sessions: "21,460",
    views: "38,520",
    events: "542",
    values: [
      8, 15, 12, 24, 30, 26, 42, 38,
      52, 46, 58, 65, 60, 74, 86,
    ],
  },
};

const channels = [
  { title: "Organic Search", value: 42 },
  { title: "Direct Traffic", value: 25 },
  { title: "Paid Search", value: 18 },
  { title: "Social Media", value: 10 },
  { title: "Referral Traffic", value: 5 },
];

const analyticsFeatures = [
  {
    icon: Users,
    title: "Audience Insights",
    description:
      "Understand relevant visitor activity and website engagement.",
  },
  {
    icon: TrendingUp,
    title: "Traffic Acquisition",
    description:
      "Understand how customers discover your website.",
  },
  {
    icon: Target,
    title: "Conversion Measurement",
    description:
      "Measure configured customer actions and key events.",
  },
  {
    icon: BarChart3,
    title: "Performance Reporting",
    description:
      "Review meaningful marketing metrics and opportunities.",
  },
];

const ActivityChart = ({ values }) => {
  const gradientId = useId();

  const points = values.map((value, index) => ({
    x: 35 + (index * 445) / (values.length - 1),
    y: 180 - value * 1.65,
  }));

  const line = points
    .map((point, index) =>
      `${index === 0 ? "M" : "L"}${point.x} ${point.y}`
    )
    .join(" ");

  const area = `${line} L480 180 L35 180 Z`;

  return (
    <svg
      viewBox="0 0 500 210"
      className="w-full"
      role="img"
      aria-label="Illustrative website activity trend"
    >
      <defs>
        <linearGradient
          id={gradientId}
          x1="0"
          y1="0"
          x2="0"
          y2="1"
        >
          <stop
            offset="0%"
            stopColor="#0055FF"
            stopOpacity="0.16"
          />
          <stop
            offset="100%"
            stopColor="#0055FF"
            stopOpacity="0.01"
          />
        </linearGradient>
      </defs>

      {[0, 1, 2, 3, 4].map((item) => (
        <g key={item}>
          <line
            x1="35"
            y1={15 + item * 41.25}
            x2="480"
            y2={15 + item * 41.25}
            stroke="#e2e8f0"
            strokeDasharray="4 4"
          />

          <text
            x="25"
            y={19 + item * 41.25}
            textAnchor="end"
            fontSize="10"
            fill="#94a3b8"
          >
            {100 - item * 25}
          </text>
        </g>
      ))}

      <path d={area} fill={`url(#${gradientId})`} />

      <path
        d={line}
        stroke="#0055FF"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />

      {points.map((point, index) => (
        <circle
          key={index}
          cx={point.x}
          cy={point.y}
          r="2.5"
          fill="#0055FF"
          stroke="white"
          strokeWidth="1.5"
        />
      ))}

      <text x="35" y="202" fontSize="10" fill="#64748b">
        Start
      </text>

      <text
        x="255"
        y="202"
        textAnchor="middle"
        fontSize="10"
        fill="#64748b"
      >
        Reporting period
      </text>

      <text
        x="480"
        y="202"
        textAnchor="end"
        fontSize="10"
        fill="#64748b"
      >
        End
      </text>
    </svg>
  );
};

const AnalyticsDashboard = () => {
  const [period, setPeriod] = useState("30");

  const report = reports[period];

  const metrics = [
    {
      icon: Users,
      label: "Active Users",
      value: report.users,
    },
    {
      icon: Activity,
      label: "Sessions",
      value: report.sessions,
    },
    {
      icon: Eye,
      label: "Page Views",
      value: report.views,
    },
    {
      icon: MousePointer2,
      label: "Key Events",
      value: report.events,
    },
  ];

  return (
    <div className="min-w-0 rounded-xl border border-slate-200 bg-white p-3 shadow-sm sm:p-6 lg:rounded-2xl lg:p-8">

      {/* Dashboard header */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-5">

        <div className="flex items-center gap-3">

          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-[#0055FF]">
            <BarChart3 size={22} />
          </div>

          <div>
            <h3 className="text-sm font-bold text-[#101828] sm:text-xl">
              Website Analytics Overview
            </h3>

            <p className="mt-1 text-[10px] text-slate-500 sm:text-xs">
              Illustrative analytics report
            </p>
          </div>

        </div>

        <div className="flex w-full items-center gap-2 rounded-md border border-slate-200 bg-[#F5F7FA] px-3 py-2.5 sm:w-auto">

          <CalendarDays
            size={15}
            className="shrink-0 text-[#0055FF]"
          />

          <select
            aria-label="Select demonstration reporting period"
            value={period}
            onChange={(event) => setPeriod(event.target.value)}
            className="w-full bg-transparent text-xs font-medium text-slate-700 outline-none"
          >
            <option value="7">Last 7 days</option>
            <option value="30">Last 30 days</option>
            <option value="90">Last 90 days</option>
          </select>

        </div>

      </div>

      {/* Analytics metrics */}
      <div
        aria-live="polite"
        className="mt-5 grid grid-cols-2 gap-2.5 sm:grid-cols-4 sm:gap-4"
      >

        {metrics.map((metric) => {
          const Icon = metric.icon;

          return (
            <article
              key={metric.label}
              className="min-w-0 rounded-lg border border-slate-100 bg-[#F5F7FA] p-3 sm:p-5"
            >

              <Icon size={18} className="text-[#0055FF]" />

              <p className="mt-3 text-[10px] text-slate-500 sm:text-xs">
                {metric.label}
              </p>

              <h4 className="mt-2 text-xl font-bold tracking-tight text-[#101828] sm:text-2xl lg:text-[30px]">
                {metric.value}
              </h4>

              <span className="mt-2 block text-[9px] text-[#0055FF]">
                Sample metric
              </span>

            </article>
          );
        })}

      </div>

      {/* Charts */}
      <div className="mt-5 grid gap-3 lg:grid-cols-[1.65fr_0.85fr] lg:gap-5">

        <article className="min-w-0 rounded-xl border border-slate-100 bg-[#F5F7FA] p-3 sm:p-5">

          <div className="flex items-center justify-between gap-2">

            <h4 className="text-xs font-bold text-[#101828] sm:text-sm">
              Website Activity Trend
            </h4>

            <span className="rounded bg-blue-50 px-2 py-1 text-[9px] font-semibold text-[#0055FF]">
              Demo
            </span>

          </div>

          <div className="mt-5">
            <ActivityChart values={report.values} />
          </div>

          <div className="mt-3 flex items-center justify-center gap-2 text-[10px] text-slate-500">

            <span className="h-2 w-2 rounded-full bg-[#0055FF]" />

            Sample activity index

          </div>

        </article>

        {/* Traffic sources */}
        <article className="rounded-xl border border-slate-100 bg-[#F5F7FA] p-4 sm:p-5">

          <h4 className="text-xs font-bold text-[#101828] sm:text-sm">
            Traffic Acquisition
          </h4>

          <p className="mt-2 text-[10px] text-slate-500">
            Illustrative channel distribution
          </p>

          <div className="mt-5 space-y-4">

            {channels.map((channel) => (
              <div key={channel.title}>

                <div className="mb-2 flex items-center justify-between gap-2">

                  <span className="text-[11px] font-medium text-[#475467]">
                    {channel.title}
                  </span>

                  <span className="text-[11px] font-semibold text-[#101828]">
                    {channel.value}%
                  </span>

                </div>

                <div className="h-1.5 overflow-hidden rounded-full bg-slate-200">

                  <div
                    style={{ width: `${channel.value}%` }}
                    className="h-full rounded-full bg-[#0055FF]"
                  />

                </div>

              </div>
            ))}

          </div>

        </article>

      </div>

      <p className="mt-5 text-[10px] leading-relaxed text-slate-500 sm:text-xs">
        All figures are fictional demonstration data.
        Changing the reporting period updates the sample
        metrics and activity chart. Traffic distribution
        is a fixed illustrative example.
      </p>

    </div>
  );
};

const MarketingAnalytics = () => {
  return (
    <section
      id="marketing-analytics"
      className="scroll-mt-24 bg-[#F5F7FA] py-10 sm:py-16 lg:py-24"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8">

        <Reveal className="mb-7 max-w-3xl sm:mb-10">

          <span className="mb-3 inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.18em] text-[#0055FF] sm:text-xs">
            <span className="h-1.5 w-1.5 rounded-full bg-[#0055FF]" />
            Google Analytics & Reporting
          </span>

          <h2 className="text-[29px] font-bold leading-[1.15] tracking-[-0.035em] text-[#101828] sm:text-[38px] lg:text-[46px]">
            Make informed decisions with meaningful
            marketing insights.
          </h2>

          <p className="mt-4 text-sm leading-[1.8] text-[#64748B] sm:text-base">
            Understand website activity, acquisition channels
            and relevant customer interactions through
            appropriately configured analytics and reporting.
          </p>

        </Reveal>

        <Reveal>
          <AnalyticsDashboard />
        </Reveal>

        {/* Analytics capabilities */}
        <div className="mt-5 grid grid-cols-2 gap-3 lg:mt-7 lg:grid-cols-4 lg:gap-4">

          {analyticsFeatures.map((item, index) => {
            const Icon = item.icon;

            return (
              <Reveal
                key={item.title}
                delay={index * 0.07}
                className="h-full"
              >

                <article className="h-full rounded-lg border border-slate-100 bg-white p-3.5 sm:p-5">

                  <Icon size={21} className="text-[#0055FF]" />

                  <h3 className="mt-3 text-xs font-bold leading-snug text-[#101828] sm:text-sm">
                    {item.title}
                  </h3>

                  <p className="mt-2 text-[11px] leading-[1.8] text-[#64748B] sm:text-xs">
                    {item.description}
                  </p>

                </article>

              </Reveal>
            );
          })}

        </div>

        <Reveal className="mt-6">

          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">

            <div className="flex items-start gap-2">

              <Info
                size={16}
                className="mt-0.5 shrink-0 text-[#0055FF]"
              />

              <p className="max-w-3xl text-xs leading-[1.8] text-[#64748B]">
                Actual reporting requires configured analytics,
                appropriate permissions and sufficient
                measurement data.
              </p>

            </div>

            <Link
              to="/contact"
              state={{
                service: "Digital Marketing & SEO",
                requirement: "Google Analytics & Reporting",
              }}
              className="inline-flex min-h-[44px] shrink-0 items-center gap-2 text-xs font-semibold text-[#0055FF] sm:text-sm"
            >
              Discuss Analytics Requirements

              <ArrowRight size={16} />
            </Link>

          </div>

        </Reveal>

      </div>
    </section>
  );
};

export default MarketingAnalytics;