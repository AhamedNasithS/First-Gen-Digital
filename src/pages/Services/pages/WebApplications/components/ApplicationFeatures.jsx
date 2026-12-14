
import React from "react";
import { Link } from "react-router-dom";
import {
  Code2,
  Users,
  ShieldCheck,
  Database,
  Workflow,
  Zap,
  BarChart3,
  Smartphone,
  Layers,
  Info,
  ArrowRight,
} from "lucide-react";

import Reveal from "../../../../../components/common/Reveal";

const features = [
  {
    icon: Code2,
    title: "Custom Business Functionality",
    description:
      "Application modules built around your specific business rules, processes and operational requirements.",
  },
  {
    icon: Users,
    title: "User & Role Management",
    description:
      "Manage user accounts, responsibilities and appropriate access to application functionality.",
  },
  {
    icon: ShieldCheck,
    title: "Secure Authentication",
    description:
      "Authentication and authorization mechanisms selected according to your application's security requirements.",
  },
  {
    icon: Database,
    title: "Structured Database Architecture",
    description:
      "Organized data models and relationships designed around your application's business information.",
  },
  {
    icon: Workflow,
    title: "Business Process Automation",
    description:
      "Simplify repetitive activities through business rules, automated actions and connected workflows.",
  },
  {
    icon: Zap,
    title: "Real-Time Functionality",
    description:
      "Live notifications, activity updates and synchronized application interactions where required.",
  },
  {
    icon: BarChart3,
    title: "Reports & Analytics",
    description:
      "Structured reporting interfaces that help users understand relevant business activities and information.",
  },
  {
    icon: Smartphone,
    title: "Responsive Application Interfaces",
    description:
      "Application experiences designed for desktop, tablet and mobile accessibility.",
  },
  {
    icon: Layers,
    title: "Scalable Development",
    description:
      "Modular and maintainable software foundations designed to support future business requirements.",
  },
];

const ApplicationFeatures = () => {
  return (
    <section
      id="application-features"
      className="bg-[#F5F7FA] py-10 sm:py-16 lg:py-24"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8">

        <Reveal className="mb-6 max-w-3xl sm:mb-10">

          <span className="mb-3 inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.18em] text-[#0055FF] sm:text-xs">

            <span className="h-1.5 w-1.5 rounded-full bg-[#0055FF]" />

            Application Capabilities

          </span>

          <h2 className="text-[29px] font-bold leading-[1.15] tracking-[-0.035em] text-[#101828] sm:text-[38px] lg:text-[46px]">

            Everything needed to build a connected application.

          </h2>

          <p className="mt-4 text-sm leading-[1.8] text-[#64748B] sm:text-base">

            Combine practical business functionality,
            thoughtful interfaces and reliable development
            foundations within a connected software platform.

          </p>

        </Reveal>

        {/* Features */}
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3 lg:gap-5">

          {features.map((item, index) => {
            const Icon = item.icon;

            return (
              <Reveal
                key={item.title}
                delay={(index % 3) * 0.07}
                className="h-full"
              >

                <article className="group flex h-full min-w-0 items-start gap-3 rounded-xl border border-slate-200/50 bg-white p-4 transition-all duration-300 hover:border-blue-200 hover:shadow-lg sm:flex-col sm:gap-0 sm:p-6">

                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-[#0055FF] transition-colors group-hover:bg-[#0055FF] group-hover:text-white sm:h-12 sm:w-12">

                    <Icon size={22} strokeWidth={1.8} />

                  </div>

                  <div className="min-w-0 sm:mt-4">

                    <h3 className="text-sm font-bold leading-snug text-[#101828] sm:text-base">

                      {item.title}

                    </h3>

                    <p className="mt-2 text-xs leading-[1.8] text-[#64748B] sm:text-sm">

                      {item.description}

                    </p>

                  </div>

                </article>

              </Reveal>
            );
          })}

        </div>

        {/* Feature note */}
        <Reveal className="mt-6">

          <div className="flex flex-col gap-4 rounded-lg border border-slate-200 bg-white p-4 lg:flex-row lg:items-center lg:justify-between">

            <div className="flex items-start gap-2.5">

              <Info
                size={17}
                className="mt-0.5 shrink-0 text-[#0055FF]"
              />

              <p className="max-w-3xl text-xs leading-[1.8] text-[#64748B]">

                Application functionality is defined
                according to your business requirements,
                development scope and technical architecture.

              </p>

            </div>

            <Link
              to="/contact"
              state={{
                service: "Custom Web Applications",
                requirement: "Application Features",
              }}
              className="group inline-flex shrink-0 items-center gap-2 text-xs font-semibold text-[#0055FF] sm:text-sm"
            >

              Discuss Custom Features

              <ArrowRight
                size={15}
                className="transition-transform group-hover:translate-x-1"
              />

            </Link>

          </div>

        </Reveal>

      </div>
    </section>
  );
};

export default ApplicationFeatures;