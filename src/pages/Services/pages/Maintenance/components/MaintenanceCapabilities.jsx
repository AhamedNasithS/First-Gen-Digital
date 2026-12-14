
import React from "react";
import { Link } from "react-router-dom";
import {
  RefreshCw,
  ShieldCheck,
  Zap,
  Database,
  Bug,
  FileText,
  Headphones,
  Activity,
  ArrowRight,
  CheckCircle2,
  Info,
} from "lucide-react";

import Reveal from "../../../../../components/common/Reveal";

const capabilities = [
  {
    icon: RefreshCw,
    title: "Website & Software Updates",
    description:
      "Maintain supported website software and relevant application dependencies.",
    features: [
      "Software update reviews",
      "Dependency maintenance",
      "Compatibility checks",
    ],
  },
  {
    icon: ShieldCheck,
    title: "Security Maintenance",
    description:
      "Review relevant website security requirements and address agreed technical concerns.",
    features: [
      "Security configuration reviews",
      "Dependency vulnerability checks",
      "Appropriate security updates",
    ],
  },
  {
    icon: Zap,
    title: "Performance Optimization",
    description:
      "Identify opportunities to improve website loading and technical efficiency.",
    features: [
      "Loading performance review",
      "Asset optimization",
      "Technical recommendations",
    ],
  },
  {
    icon: Database,
    title: "Backup Management",
    description:
      "Configure appropriate backup arrangements for supported website environments.",
    features: [
      "Backup configuration",
      "Backup schedule review",
      "Recovery planning",
    ],
  },
  {
    icon: Bug,
    title: "Bug Fixes & Troubleshooting",
    description:
      "Investigate reported website issues and resolve problems within the agreed scope.",
    features: [
      "Functional issue investigation",
      "Responsive layout fixes",
      "Supported software corrections",
    ],
  },
  {
    icon: FileText,
    title: "Website Content Updates",
    description:
      "Keep existing website pages aligned with your latest business information.",
    features: [
      "Text and image updates",
      "Service information changes",
      "Contact detail updates",
    ],
  },
  {
    icon: Headphones,
    title: "Technical Assistance",
    description:
      "Receive technical guidance for relevant website and application requirements.",
    features: [
      "Technical consultations",
      "Support request handling",
      "Website configuration guidance",
    ],
  },
  {
    icon: Activity,
    title: "Website Monitoring",
    description:
      "Configure suitable website availability and operational monitoring arrangements.",
    features: [
      "Availability checks",
      "Relevant error monitoring",
      "Maintenance activity reporting",
    ],
  },
];

const MaintenanceCapabilities = () => {
  return (
    <section
      id="maintenance-capabilities"
      className="scroll-mt-24 bg-[#F5F7FA] py-10 sm:py-16 lg:py-24"
    >

      <div className="mx-auto max-w-[1360px] px-5 sm:px-8">

        <Reveal className="mb-7 max-w-3xl sm:mb-10">

          <span className="mb-3 inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.18em] text-[#0055FF] sm:text-xs">

            <span className="h-1.5 w-1.5 rounded-full bg-[#0055FF]" />

            Maintenance Capabilities

          </span>

          <h2 className="text-[29px] font-bold leading-[1.15] tracking-[-0.035em] text-[#101828] sm:text-[38px] lg:text-[46px]">

            The ongoing attention your website needs.

          </h2>

          <p className="mt-4 text-sm leading-[1.8] text-[#64748B] sm:text-base">

            From regular updates to technical assistance,
            our maintenance services are designed around
            your website's ongoing operational requirements.

          </p>

        </Reveal>

        {/* Maintenance service cards */}
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 xl:grid-cols-4 xl:gap-5">

          {capabilities.map((item, index) => {
            const Icon = item.icon;

            return (
              <Reveal
                key={item.title}
                delay={(index % 4) * 0.07}
                className="h-full"
              >

                <article className="group flex h-full min-w-0 flex-col rounded-xl border border-slate-200/50 bg-white p-4 transition-all duration-300 hover:border-blue-200 hover:shadow-lg sm:p-5 lg:p-6">

                  <div className="flex items-center justify-between gap-3">

                    <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-blue-50 text-[#0055FF] transition-colors group-hover:bg-[#0055FF] group-hover:text-white">

                      <Icon size={23} strokeWidth={1.8} />

                    </div>

                    <span className="text-[10px] font-semibold text-slate-400">

                      {String(index + 1).padStart(2, "0")}

                    </span>

                  </div>

                  <h3 className="mt-4 text-base font-bold leading-snug text-[#101828]">

                    {item.title}

                  </h3>

                  <p className="mt-3 text-xs leading-[1.8] text-[#64748B] sm:text-sm">

                    {item.description}

                  </p>

                  <ul className="mt-4 space-y-2.5">

                    {item.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-2 text-xs leading-relaxed text-[#475467]"
                      >

                        <CheckCircle2
                          size={14}
                          className="mt-0.5 shrink-0 text-[#0055FF]"
                        />

                        {feature}

                      </li>
                    ))}

                  </ul>

                  <div className="mt-auto pt-5">

                    <div className="border-t border-slate-100 pt-2">

                      <Link
                        to="/contact"
                        state={{
                          service: "Maintenance & Support",
                          requirement: item.title,
                        }}
                        className="inline-flex min-h-[44px] items-center gap-2 text-xs font-semibold text-[#0055FF]"
                      >

                        Discuss Support

                        <ArrowRight
                          size={15}
                          className="transition-transform group-hover:translate-x-1"
                        />

                      </Link>

                    </div>

                  </div>

                </article>

              </Reveal>
            );
          })}

        </div>

        <Reveal className="mt-6">

          <div className="flex items-start gap-2.5 rounded-lg border border-slate-200 bg-white p-4">

            <Info
              size={17}
              className="mt-0.5 shrink-0 text-[#0055FF]"
            />

            <p className="text-xs leading-[1.8] text-[#64748B]">

              Maintenance activities depend on your
              website's technology, hosting environment,
              available access and selected support plan.

            </p>

          </div>

        </Reveal>

      </div>

    </section>
  );
};

export default MaintenanceCapabilities;