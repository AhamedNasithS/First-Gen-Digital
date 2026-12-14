
import React from "react";
import { Link } from "react-router-dom";
import {
  Activity,
  ShieldCheck,
  CreditCard,
  RefreshCw,
  Database,
  CheckCircle2,
  ArrowRight,
  Headphones,
} from "lucide-react";

import Reveal from "../../../../../components/common/Reveal";

const supportFeatures = [
  "Platform and dependency updates",
  "Security maintenance and reviews",
  "Payment integration checks",
  "Store performance optimization",
  "Product and inventory assistance",
  "Order workflow improvements",
  "Backup management options",
  "Ongoing technical support",
];

const maintenanceModules = [
  {
    icon: Activity,
    title: "Platform Health",
    description: "Platform availability checks",
    status: "Monitoring",
  },
  {
    icon: CreditCard,
    title: "Payment Integration",
    description: "Payment workflow reviews",
    status: "Review",
  },
  {
    icon: RefreshCw,
    title: "Software Updates",
    description: "Dependency and platform updates",
    status: "Scheduled",
  },
  {
    icon: ShieldCheck,
    title: "Security Maintenance",
    description: "Security configuration reviews",
    status: "Configurable",
  },
  {
    icon: Database,
    title: "Backup Management",
    description: "Data protection arrangements",
    status: "Available",
  },
];

const SupportDashboard = () => {
  return (
    <div className="rounded-xl border border-slate-200/60 bg-white p-3 shadow-sm sm:p-5 lg:p-6">

      {/* Dashboard header */}
      <div className="flex items-center justify-between gap-3 border-b border-slate-100 pb-4">

        <div>

          <span className="text-[9px] font-bold uppercase tracking-wider text-[#0055FF] sm:text-xs">
            Support Capabilities
          </span>

          <h3 className="mt-1 text-sm font-bold text-[#101828] sm:text-lg">
            Commerce Maintenance
          </h3>

        </div>

        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-emerald-50 text-emerald-600">

          <Activity size={22} strokeWidth={1.8} />

        </div>

      </div>

      {/* Maintenance module rows */}
      <div className="mt-4 space-y-2.5">

        {maintenanceModules.map((item, index) => {
          const Icon = item.icon;

          return (
            <Reveal
              key={item.title}
              delay={index * 0.06}
            >
              <div className="flex min-w-0 items-center gap-2.5 rounded-lg border border-slate-100 bg-[#F5F7FA] p-3 sm:gap-3">

                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-white text-[#0055FF] sm:h-10 sm:w-10">

                  <Icon size={17} strokeWidth={1.8} />

                </div>

                <div className="min-w-0 flex-1">

                  <h4 className="text-[11px] font-semibold leading-snug text-[#101828] sm:text-sm">
                    {item.title}
                  </h4>

                  <p className="mt-1 text-[10px] leading-relaxed text-slate-500 sm:text-xs">
                    {item.description}
                  </p>

                </div>

                <span className="shrink-0 rounded bg-emerald-50 px-2 py-1 text-[8px] font-semibold text-emerald-700 sm:text-[10px]">
                  {item.status}
                </span>

              </div>
            </Reveal>
          );
        })}

      </div>

      {/* Dashboard footer */}
      <div className="mt-4 flex items-start gap-2 border-t border-slate-100 pt-4">

        <ShieldCheck
          size={16}
          className="mt-0.5 shrink-0 text-[#0055FF]"
        />

        <p className="text-[10px] leading-relaxed text-slate-500 sm:text-xs">
          Illustrative maintenance capabilities.
          Monitoring arrangements are defined in
          the selected support plan.
        </p>

      </div>
    </div>
  );
};

const EcommerceSupport = () => {
  return (
    <section
      id="ecommerce-support"
      className="bg-[#F5F7FA] py-8 sm:py-12 lg:py-16"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8">

        <div className="grid items-center gap-7 rounded-xl border border-slate-200/50 bg-white p-4 sm:p-7 lg:grid-cols-[1.1fr_0.9fr] lg:gap-12 lg:rounded-2xl lg:p-10">

          {/* Main content */}
          <div className="min-w-0">

            <Reveal>

              <span className="mb-3 inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.18em] text-[#0055FF] sm:text-xs">

                <span className="h-1.5 w-1.5 rounded-full bg-[#0055FF]" />

                Maintenance & Support

              </span>

              <h2 className="text-[27px] font-bold leading-[1.15] tracking-[-0.035em] text-[#101828] sm:text-[36px] lg:text-[42px]">
                Keep your online store running reliably.
              </h2>

              <p className="mt-4 text-[13px] leading-[1.8] text-[#64748B] sm:text-base">
                Your online store needs continued
                attention beyond launch. Our maintenance
                options help support platform updates,
                technical improvements and connected
                commerce operations.
              </p>

            </Reveal>

            {/* Support features */}
            <Reveal delay={0.1}>

              <ul className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">

                {supportFeatures.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-2 text-xs leading-relaxed text-[#475467]"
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

            {/* Desktop support action */}
            <Reveal className="mt-6 hidden lg:block">

              <Link
                to="/services/maintenance"
                onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                className="group inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#0055FF] px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
              >

                Explore Support Options

                <ArrowRight
                  size={16}
                  className="transition-transform group-hover:translate-x-1"
                />

              </Link>

            </Reveal>

          </div>

          {/* Support dashboard */}
          <Reveal direction="right">
            <SupportDashboard />
          </Reveal>

          {/* Mobile support action */}
          <div className="lg:hidden">

            <Link
              to="/services/maintenance"
              className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-[#0055FF] px-4 py-3 text-xs font-semibold text-white"
            >

              <Headphones size={16} />

              Explore Support Options

              <ArrowRight size={15} />

            </Link>

          </div>

        </div>

      </div>
    </section>
  );
};

export default EcommerceSupport;