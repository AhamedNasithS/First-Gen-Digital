
import React from "react";
import {
  LockKeyhole,
  ShieldCheck,
  Database,
  Zap,
  Activity,
  Layers,
} from "lucide-react";

import Reveal from "../../../../../components/common/Reveal";

const capabilities = [
  {
    icon: LockKeyhole,
    title: "Secure Authentication",
    description:
      "Appropriate authentication mechanisms, password handling and session management for application users.",
  },
  {
    icon: ShieldCheck,
    title: "Role-Based Access Control",
    description:
      "Define user permissions and enforce authorized access to application resources and functionality.",
  },
  {
    icon: Database,
    title: "Data Protection",
    description:
      "Structured validation, controlled data access and suitable data protection practices.",
  },
  {
    icon: Zap,
    title: "Performance Optimization",
    description:
      "Efficient application rendering, optimized API requests and database access patterns.",
  },
  {
    icon: Activity,
    title: "Application Monitoring",
    description:
      "Configure suitable logging, error tracking and monitoring based on operational requirements.",
  },
  {
    icon: Layers,
    title: "Maintainable Architecture",
    description:
      "Organized code, reusable components and modular development practices for future improvements.",
  },
];

const ApplicationSecurity = () => {
  return (
    <section
      id="application-security"
      className="bg-[#F5F7FA] py-10 sm:py-16 lg:py-24"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8">

        <Reveal className="mb-7 max-w-3xl sm:mb-10">

          <span className="mb-3 inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.18em] text-[#0055FF] sm:text-xs">
            <span className="h-1.5 w-1.5 rounded-full bg-[#0055FF]" />
            Security & Reliability
          </span>

          <h2 className="text-[29px] font-bold leading-[1.15] tracking-[-0.035em] text-[#101828] sm:text-[38px] lg:text-[46px]">
            Reliable foundations for your business applications.
          </h2>

          <p className="mt-4 text-sm leading-[1.8] text-[#64748B] sm:text-base">
            Application reliability begins with thoughtful
            engineering, appropriate security controls and
            maintainable development practices.
          </p>

        </Reveal>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3 lg:gap-5">

          {capabilities.map((item, index) => {
            const Icon = item.icon;

            return (
              <Reveal
                key={item.title}
                delay={(index % 3) * 0.08}
                className="h-full"
              >

                <article className="group flex h-full min-w-0 items-start gap-3 rounded-xl border border-slate-200/50 bg-white p-4 transition-all duration-300 hover:border-blue-200 hover:shadow-lg sm:flex-col sm:gap-0 sm:p-6 lg:p-7">

                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-[#0055FF] transition-colors group-hover:bg-[#0055FF] group-hover:text-white sm:h-12 sm:w-12">

                    <Icon size={23} strokeWidth={1.8} />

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

        <Reveal className="mt-6">
          <div className="flex items-start gap-2.5 rounded-lg border border-slate-200 bg-white p-4">

            <ShieldCheck
              size={17}
              className="mt-0.5 shrink-0 text-[#0055FF]"
            />

            <p className="text-xs leading-[1.8] text-[#64748B]">
              Security controls, monitoring and reliability
              requirements are defined according to the
              application, infrastructure and agreed project scope.
            </p>

          </div>
        </Reveal>

      </div>
    </section>
  );
};

export default ApplicationSecurity;