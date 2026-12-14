
import React from "react";
import { Link } from "react-router-dom";
import {
  ShieldCheck,
  Zap,
  CheckCircle2,
  ArrowRight,
  Info,
} from "lucide-react";

import Reveal from "../../../../../components/common/Reveal";

const maintenanceAreas = [
  {
    icon: ShieldCheck,
    label: "Security Maintenance",
    title: "Website Security & Protection",
    description:
      "Support safer website operations through appropriate maintenance reviews, updates and technical configurations.",
    features: [
      "SSL certificate configuration review",
      "Supported software security updates",
      "Dependency vulnerability reviews",
      "Website access configuration review",
      "Relevant security issue investigation",
      "Backup and recovery arrangements",
    ],
    checks: [
      {
        title: "SSL Configuration",
        status: "Valid",
      },
      {
        title: "Dependency Review",
        status: "Scheduled",
      },
      {
        title: "Backup Configuration",
        status: "Available",
      },
    ],
    requirement: "Website Security Maintenance",
  },
  {
    icon: Zap,
    label: "Performance Maintenance",
    title: "Website Performance & Reliability",
    description:
      "Review relevant website performance indicators and maintain efficient, accessible customer experiences.",
    features: [
      "Website loading performance review",
      "Image and asset optimization",
      "Responsive layout compatibility",
      "Frontend performance improvements",
      "Broken functionality investigation",
      "Relevant optimization recommendations",
    ],
    checks: [
      {
        title: "Loading Performance",
        status: "Reviewed",
      },
      {
        title: "Responsive Layout",
        status: "Reviewed",
      },
      {
        title: "Asset Optimization",
        status: "Scheduled",
      },
    ],
    requirement: "Website Performance Maintenance",
  },
];

const MaintenanceAreaCard = ({ item, index }) => {
  const Icon = item.icon;

  return (
    <Reveal
      delay={index * 0.1}
      className="h-full"
    >

      <article className="group flex h-full min-w-0 flex-col rounded-xl border border-slate-200/50 bg-[#F5F7FA] p-4 transition-all duration-300 hover:border-blue-200 hover:shadow-lg sm:p-6 lg:p-8">

        <div className="flex items-center justify-between gap-3">

          <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-blue-100/60 text-[#0055FF] sm:h-12 sm:w-12">

            <Icon size={25} strokeWidth={1.8} />

          </div>

          <span className="rounded bg-white px-2.5 py-1.5 text-[9px] font-semibold text-[#0055FF]">

            {item.label}

          </span>

        </div>

        <h3 className="mt-5 text-lg font-bold tracking-tight text-[#101828] sm:text-xl lg:text-2xl">

          {item.title}

        </h3>

        <p className="mt-3 text-xs leading-[1.8] text-[#64748B] sm:text-sm">

          {item.description}

        </p>

        {/* Maintenance checklist */}
        <ul className="mt-5 space-y-3">

          {item.features.map((feature) => (
            <li
              key={feature}
              className="flex items-start gap-2.5 text-xs leading-relaxed text-[#475467] sm:text-sm"
            >

              <CheckCircle2
                size={15}
                className="mt-0.5 shrink-0 text-[#0055FF]"
              />

              {feature}

            </li>
          ))}

        </ul>

        <div className="mt-auto pt-6">

          {/* Maintenance report preview */}
          <div className="rounded-lg border border-slate-100 bg-white p-3 sm:p-4">

            <div className="flex items-center justify-between gap-3 border-b border-slate-100 pb-3">

              <h4 className="text-[10px] font-bold uppercase tracking-wide text-slate-500">

                Maintenance Review

              </h4>

              <span className="rounded bg-blue-50 px-2 py-1 text-[9px] font-medium text-[#0055FF]">

                Sample

              </span>

            </div>

            <div className="mt-3 space-y-3">

              {item.checks.map((check) => (
                <div
                  key={check.title}
                  className="flex items-center justify-between gap-3"
                >

                  <span className="text-[11px] text-[#475467]">

                    {check.title}

                  </span>

                  <span className="shrink-0 rounded bg-blue-50 px-2 py-1 text-[9px] font-semibold text-[#0055FF]">

                    {check.status}

                  </span>

                </div>
              ))}

            </div>

          </div>

          <Link
            to="/contact"
            state={{
              service: "Maintenance & Support",
              requirement: item.requirement,
            }}
            className="group mt-4 inline-flex min-h-[44px] items-center gap-2 text-xs font-semibold text-[#0055FF] sm:text-sm"
          >

            Discuss Maintenance Requirements

            <ArrowRight
              size={15}
              className="transition-transform group-hover:translate-x-1"
            />

          </Link>

        </div>

      </article>

    </Reveal>
  );
};

const SecurityPerformance = () => {
  return (
    <section
      id="security-performance"
      className="bg-white py-10 sm:py-16 lg:py-24"
    >

      <div className="mx-auto max-w-[1360px] px-5 sm:px-8">

        <Reveal className="mb-7 max-w-3xl sm:mb-10">

          <span className="mb-3 inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.18em] text-[#0055FF] sm:text-xs">

            <span className="h-1.5 w-1.5 rounded-full bg-[#0055FF]" />

            Security & Performance Maintenance

          </span>

          <h2 className="text-[29px] font-bold leading-[1.15] tracking-[-0.035em] text-[#101828] sm:text-[38px] lg:text-[46px]">

            Build a stronger foundation for ongoing reliability.

          </h2>

          <p className="mt-4 text-sm leading-[1.8] text-[#64748B] sm:text-base">

            Regular technical attention helps identify
            potential security concerns, performance issues
            and maintenance opportunities before they
            unnecessarily affect your digital operations.

          </p>

        </Reveal>

        <div className="grid gap-4 lg:grid-cols-2 lg:gap-6">

          {maintenanceAreas.map((item, index) => (
            <MaintenanceAreaCard
              key={item.title}
              item={item}
              index={index}
            />
          ))}

        </div>

        <Reveal className="mt-6">

          <div className="flex items-start gap-2.5 rounded-lg border border-slate-200 bg-[#F5F7FA] p-4">

            <Info
              size={16}
              className="mt-0.5 shrink-0 text-[#0055FF]"
            />

            <p className="text-xs leading-[1.8] text-[#64748B]">

              Maintenance reduces avoidable technical risks
              but cannot eliminate every security threat,
              service interruption or performance issue.
              All displayed review statuses are illustrative.

            </p>

          </div>

        </Reveal>

      </div>

    </section>
  );
};

export default SecurityPerformance;