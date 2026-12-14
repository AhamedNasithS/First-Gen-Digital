
import React from "react";
import { Link } from "react-router-dom";
import {
  Code2,
  CheckCircle2,
  ArrowRight,
  Layers,
  Users,
  Workflow,
  Zap,
  Cloud,
  Settings,
  Info,
} from "lucide-react";

import Reveal from "../../../../../components/common/Reveal";

const startingPrice = "1,49,999";

const includedFeatures = [
  "Custom responsive application interfaces",
  "Frontend and backend development",
  "Structured database architecture",
  "User authentication and authorization",
  "Essential administration modules",
  "Business-specific application functionality",
  "REST API development",
  "Functional testing and deployment assistance",
];

const pricingFactors = [
  {
    icon: Layers,
    title: "Application Scope & Complexity",
    description:
      "The number of features, business rules and application modules required.",
  },
  {
    icon: Users,
    title: "User Roles & Permissions",
    description:
      "Different user responsibilities, access levels and administration requirements.",
  },
  {
    icon: Workflow,
    title: "Third-Party Integrations",
    description:
      "External APIs, payment systems, messaging tools and connected platforms.",
  },
  {
    icon: Zap,
    title: "Real-Time Functionality",
    description:
      "Live updates, notifications and synchronized application interactions.",
  },
  {
    icon: Cloud,
    title: "Infrastructure & Deployment",
    description:
      "Hosting environment, storage, expected usage and deployment requirements.",
  },
  {
    icon: Settings,
    title: "Ongoing Maintenance",
    description:
      "Post-launch assistance, software updates and future functionality.",
  },
];

const ApplicationPricing = () => {
  return (
    <section
      id="application-pricing"
      className="scroll-mt-24 bg-[#F5F7FA] py-10 sm:py-16 lg:py-24"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8">

        <Reveal className="mb-7 max-w-3xl sm:mb-12">

          <span className="mb-3 inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.18em] text-[#0055FF] sm:text-xs">
            <span className="h-1.5 w-1.5 rounded-full bg-[#0055FF]" />
            Custom Software Pricing
          </span>

          <h2 className="text-[29px] font-bold leading-[1.15] tracking-[-0.035em] text-[#101828] sm:text-[38px] lg:text-[46px]">
            Custom software requires a tailored development approach.
          </h2>

          <p className="mt-4 text-sm leading-[1.8] text-[#64748B] sm:text-base">
            Every application is different. We define the
            development scope and project quotation based
            on your business requirements and technical needs.
          </p>

        </Reveal>

        <div className="grid items-start gap-5 lg:grid-cols-2 lg:gap-8">

          {/* Main pricing card */}
          <Reveal className="h-full">

            <article className="overflow-hidden rounded-xl border border-blue-200 bg-white shadow-sm sm:rounded-2xl">

              <div className="h-1 bg-[#0055FF]" />

              <div className="p-5 sm:p-7 lg:p-9">

                <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-blue-50 text-[#0055FF]">
                  <Code2 size={25} strokeWidth={1.8} />
                </div>

                <span className="mt-4 inline-block text-[10px] font-bold uppercase tracking-wider text-[#0055FF]">
                  Custom Development
                </span>

                <h3 className="mt-3 text-xl font-bold tracking-tight text-[#101828] sm:text-2xl">
                  Custom Web Applications
                </h3>

                <div className="mt-5 border-b border-slate-100 pb-6">

                  <p className="text-xs font-medium text-slate-500">
                    Starting from
                  </p>

                  <div className="mt-1 break-words text-[34px] font-bold tracking-tight text-[#101828] sm:text-[42px]">
                    ₹{startingPrice}
                  </div>

                  <p className="mt-2 text-xs leading-relaxed text-slate-500">
                    Project-based development cost
                  </p>

                </div>

                <p className="mt-5 text-sm leading-[1.8] text-[#64748B]">
                  A custom application foundation designed
                  around an agreed set of business workflows
                  and functional requirements.
                </p>

                <h4 className="mt-6 text-xs font-bold uppercase tracking-wider text-[#101828]">
                  Development Scope May Include
                </h4>

                <ul className="mt-4 space-y-3.5">

                  {includedFeatures.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-2.5 text-xs leading-relaxed text-[#475467] sm:text-sm"
                    >
                      <CheckCircle2
                        size={16}
                        className="mt-0.5 shrink-0 text-[#0055FF]"
                      />

                      {feature}
                    </li>
                  ))}

                </ul>

                <Link
                  to="/contact"
                  state={{
                    service: "Custom Web Applications",
                    package: "Custom Application Development",
                    estimatedPrice: startingPrice,
                  }}
                  className="group mt-7 flex min-h-[46px] items-center justify-center gap-2 rounded-lg bg-[#0055FF] px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-blue-700"
                >

                  Discuss Your Application

                  <ArrowRight
                    size={17}
                    className="shrink-0 transition-transform group-hover:translate-x-1"
                  />

                </Link>

                <p className="mt-3 text-center text-[10px] leading-relaxed text-slate-500">
                  Final pricing is determined after project discovery.
                </p>

              </div>

            </article>

          </Reveal>

          {/* Pricing factors */}
          <Reveal delay={0.1}>

            <article className="rounded-xl border border-slate-200/60 bg-white p-4 sm:p-6 lg:rounded-2xl lg:p-7">

              <h3 className="text-lg font-bold tracking-tight text-[#101828] sm:text-xl">
                What influences your project cost?
              </h3>

              <p className="mt-3 text-xs leading-[1.8] text-[#64748B] sm:text-sm">
                We evaluate several factors before defining
                the most appropriate development approach.
              </p>

              <div className="mt-5 space-y-2.5">

                {pricingFactors.map((factor) => {
                  const Icon = factor.icon;

                  return (
                    <div
                      key={factor.title}
                      className="flex items-start gap-3 rounded-lg bg-[#F5F7FA] p-3.5"
                    >

                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-blue-50 text-[#0055FF]">

                        <Icon size={18} strokeWidth={1.8} />

                      </div>

                      <div className="min-w-0">

                        <h4 className="text-xs font-bold text-[#101828] sm:text-sm">

                          {factor.title}

                        </h4>

                        <p className="mt-1.5 text-[11px] leading-[1.75] text-[#64748B] sm:text-xs">

                          {factor.description}

                        </p>

                      </div>

                    </div>
                  );
                })}

              </div>

              <div className="mt-5 rounded-lg border border-blue-100 bg-blue-50/40 p-4">

                <p className="text-xs font-bold text-[#101828]">
                  Need a more advanced solution?
                </p>

                <p className="mt-2 text-xs leading-relaxed text-[#64748B]">
                  We can define a custom quotation for
                  specialized software, complex integrations
                  and advanced business workflows.
                </p>

                <Link
                  to="/contact"
                  state={{
                    service: "Custom Web Applications",
                    requirement: "Advanced Software Development",
                  }}
                  className="mt-3 inline-flex items-center gap-2 text-xs font-semibold text-[#0055FF]"
                >

                  Request Custom Quote
                  <ArrowRight size={15} />

                </Link>

              </div>

            </article>

          </Reveal>

        </div>

        {/* Pricing disclaimer */}
        <Reveal className="mt-6">

          <div className="flex items-start gap-2.5 rounded-lg border border-slate-200 bg-white p-4">

            <Info
              size={17}
              className="mt-0.5 shrink-0 text-[#0055FF]"
            />

            <p className="text-xs leading-[1.8] text-[#64748B]">
              Pricing is indicative. Final development costs
              depend on the agreed functionality and scope.
              Hosting, infrastructure, third-party subscriptions,
              applicable taxes and ongoing maintenance are
              quoted separately unless explicitly included.
            </p>

          </div>

        </Reveal>

      </div>
    </section>
  );
};

export default ApplicationPricing;