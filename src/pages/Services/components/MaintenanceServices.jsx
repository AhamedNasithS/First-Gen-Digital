
import React from "react";
import { Link } from "react-router-dom";
import {
  Activity,
  ShieldCheck,
  RefreshCw,
  Database,
  Zap,
  Headphones,
  CheckCircle2,
  ArrowRight,
  Wrench,
} from "lucide-react";

import Reveal from "../../../components/common/Reveal";

const features = [
  "Regular software updates",
  "Security monitoring",
  "Performance optimization",
  "Backup management",
  "Bug fixes and improvements",
  "Technical assistance",
  "Dependency maintenance",
  "Ongoing platform improvements",
];

const healthItems = [
  {
    icon: ShieldCheck,
    title: "Security Updates",
    status: "Available",
  },
  {
    icon: Zap,
    title: "Performance Review",
    status: "Available",
  },
  {
    icon: Database,
    title: "Backup Management",
    status: "Configurable",
  },
  {
    icon: RefreshCw,
    title: "Software Updates",
    status: "Scheduled",
  },
];

const supportCategories = [
  {
    icon: ShieldCheck,
    title: "Preventive Care",
    description: "Reduce avoidable technical issues.",
  },
  {
    icon: Wrench,
    title: "Improvements",
    description: "Keep your platform evolving.",
  },
  {
    icon: Headphones,
    title: "Ongoing Support",
    description: "Technical guidance when required.",
  },
];

const HealthDashboard = () => (
  <div className="rounded-xl bg-[#F5F7FA] p-3 sm:p-5 lg:p-6">

    {/* Dashboard title */}
    <div className="mb-4 flex items-center justify-between gap-2">

      <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
        Platform Health Overview
      </span>

      <span className="rounded bg-emerald-50 px-2 py-1 text-[9px] font-semibold text-emerald-600">
        Support Preview
      </span>

    </div>

    {/* Main monitoring card */}
    <div className="rounded-lg border border-slate-100 bg-white p-4">

      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="text-xs text-slate-500">
            Platform Monitoring
          </p>

          <h3 className="mt-2 text-2xl font-bold tracking-tight text-[#101828]">
            Health Checks
          </h3>
        </div>

        <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-emerald-50 text-emerald-600">
          <Activity size={24} />
        </div>
      </div>

      <svg
        viewBox="0 0 400 65"
        className="mt-4 w-full"
        aria-hidden="true"
      >
        {[15, 35, 55].map((y) => (
          <line
            key={y}
            x1="0"
            y1={y}
            x2="400"
            y2={y}
            stroke="#e2e8f0"
            strokeDasharray="4 4"
          />
        ))}

        <path
          d="M0 38 L30 38 L42 25 L58 50 L75 30 L100 38 L135 38 L150 18 L164 47 L182 30 L205 38 L240 38 L255 23 L270 47 L287 38 L330 38 L345 23 L360 42 L380 38 L400 38"
          stroke="#10b981"
          strokeWidth="2"
          strokeLinejoin="round"
          fill="none"
        />
      </svg>

      <p className="mt-2 text-[10px] text-slate-500">
        Illustrative monitoring interface
      </p>

    </div>

    {/* Maintenance status */}
    <div className="mt-3 space-y-2">

      {healthItems.map((item) => {
        const Icon = item.icon;

        return (
          <div
            key={item.title}
            className="flex items-center gap-3 rounded-lg bg-white p-3"
          >
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-blue-50 text-[#0055FF]">
              <Icon size={16} strokeWidth={1.8} />
            </div>

            <span className="min-w-0 flex-1 text-[11px] font-semibold text-[#101828] sm:text-sm">
              {item.title}
            </span>

            <span className="shrink-0 rounded bg-emerald-50 px-2 py-1 text-[9px] font-medium text-emerald-600">
              {item.status}
            </span>

          </div>
        );
      })}

    </div>
  </div>
);

const MaintenanceServices = () => {
  return (
    <section
      id="maintenance"
      className="scroll-mt-24 bg-white py-10 sm:py-16 lg:py-24"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8">

        {/* Section heading */}
        <Reveal className="mb-7 max-w-2xl sm:mb-10 mx-auto">

          <span className="mb-3 flex items-center justify-center gap-2 text-[10px] font-bold uppercase tracking-[0.18em] text-[#0055FF] sm:text-xs">
            <span className="h-1.5 w-1.5 rounded-full bg-[#0055FF]" />
            07 — Maintenance & Support
          </span>

          <h2 className="text-[29px] font-bold leading-[1.15] tracking-[-0.035em] text-[#101828] sm:text-[38px] lg:text-[46px] text-center">
            Your digital platform deserves continued attention.
          </h2>

          <p className="mt-4 text-[13px] leading-[1.8] text-[#64748B] sm:text-base text-center">
            Keep your websites and applications updated,
            reliable and aligned with your evolving business
            requirements.
          </p>

        </Reveal>

        <div className="grid items-center gap-6 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">

          {/* Dashboard */}
          <Reveal direction="left" className="order-2 lg:order-1">
            <HealthDashboard />
          </Reveal>

          {/* Main content */}
          <div className="order-1 lg:order-2">

            <Reveal>
              <h3 className="text-xl font-bold leading-snug tracking-tight text-[#101828] sm:text-2xl lg:text-[30px]">
                Comprehensive platform support and
                maintenance services.
              </h3>

              <p className="mt-3 text-[13px] leading-[1.8] text-[#64748B] sm:text-sm">
                We provide flexible technical maintenance
                options to support your digital platforms
                beyond their initial launch.
              </p>
            </Reveal>

            {/* Support feature list */}
            <Reveal delay={0.1}>
              <ul className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">

                {features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-2 text-xs leading-relaxed text-[#475467] sm:text-sm"
                  >
                    <CheckCircle2
                      size={15}
                      className="mt-0.5 shrink-0 text-[#0055FF]"
                    />

                    {feature}
                  </li>
                ))}

              </ul>
            </Reveal>

            {/* Support categories */}
            <div className="mt-6 grid grid-cols-1 gap-2.5 sm:grid-cols-3">

              {supportCategories.map((item, index) => {
                const Icon = item.icon;

                return (
                  <Reveal
                    key={item.title}
                    delay={index * 0.08}
                    className="h-full"
                  >
                    <div className="flex h-full items-start gap-3 rounded-lg bg-[#F5F7FA] p-3 sm:flex-col">

                      <Icon
                        size={19}
                        className="shrink-0 text-[#0055FF]"
                      />

                      <div>
                        <h4 className="text-xs font-bold text-[#101828]">
                          {item.title}
                        </h4>

                        <p className="mt-1 text-[11px] leading-relaxed text-slate-500">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  </Reveal>
                );
              })}

            </div>

            {/* Desktop CTA */}
            <Reveal className="mt-6 hidden lg:flex lg:flex-wrap lg:items-center lg:gap-4">

              <Link
                to="/services/maintenance"
                onClick={() => {
                  window.scrollTo({
                    top: 0,
                    behavior: "smooth",
                  });
                }}
                className="group inline-flex items-center gap-2 rounded-lg bg-[#0055FF] px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
              >
                Explore Maintenance Plans

                <ArrowRight
                  size={16}
                  className="transition-transform group-hover:translate-x-1"
                />
              </Link>

              <Link
                to="/contact"
                onClick={() => {
                  window.scrollTo({
                    top: 0,
                    behavior: "smooth",
                  });
                }}
                className="text-sm font-semibold text-slate-600 hover:text-[#0055FF]"
              >
                Discuss Your Requirements
              </Link>

            </Reveal>
          </div>

          {/* Mobile CTA */}
          <div className="order-3 lg:hidden">
            <Link
              to="/services/maintenance"
              className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-[#0055FF] px-4 py-3 text-xs font-semibold text-white"
            >
              Explore Maintenance Plans
              <ArrowRight size={16} />
            </Link>
          </div>

        </div>
      </div>
    </section>
  );
};

export default MaintenanceServices;