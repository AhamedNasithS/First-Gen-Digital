
import React from "react";
import { Link } from "react-router-dom";
import {
  MessageCircle,
  CreditCard,
  CalendarDays,
  Workflow,
  Layers,
  CheckCircle2,
  ArrowRight,
  Info,
} from "lucide-react";

import Reveal from "../../../../../components/common/Reveal";

const packages = [
  {
    icon: MessageCircle,
    title: "WhatsApp Automation",
    label: "Messaging Integration",
    price: "4,999",
    description:
      "Connect an existing application with a basic WhatsApp notification workflow.",
    features: [
      "One supported messaging provider",
      "One automation workflow",
      "Message template configuration",
      "Basic integration testing",
    ],
  },
  {
    icon: CreditCard,
    title: "Payment Integration",
    label: "Transaction Integration",
    price: "7,999",
    description:
      "Connect supported online payment functionality with an existing application.",
    features: [
      "One supported payment gateway",
      "Server-side payment verification",
      "Basic payment status workflow",
      "Integration testing",
    ],
  },
  {
    icon: CalendarDays,
    title: "Booking Automation",
    label: "Scheduling Workflow",
    price: "9,999",
    description:
      "Automate confirmations and reminders for an existing booking application.",
    features: [
      "Existing booking system integration",
      "Booking confirmation workflow",
      "Basic reminder configuration",
      "Relevant business notifications",
    ],
  },
  {
    icon: Workflow,
    title: "Custom API Integration",
    label: "Connected Applications",
    price: "14,999",
    description:
      "Connect existing software with a supported third-party application.",
    features: [
      "One supported external API",
      "Authentication configuration",
      "Basic data mapping and validation",
      "Agreed integration workflow",
    ],
  },
];

const customFeatures = [
  {
    title: "Multiple Applications",
    description: "Connect several supported business systems.",
  },
  {
    title: "Advanced Workflows",
    description: "Implement complex conditions and business rules.",
  },
  {
    title: "Custom API Development",
    description: "Build integration services around your requirements.",
  },
];

const pricingFactors = [
  {
    title: "Integration Complexity",
    description:
      "Number of applications, APIs and required workflow actions.",
  },
  {
    title: "Third-Party Charges",
    description:
      "Provider subscriptions, API usage and messaging charges.",
  },
  {
    title: "Ongoing Maintenance",
    description:
      "Monitoring, updates and support requirements after deployment.",
  },
];

const PricingCard = ({ plan, index }) => {
  const Icon = plan.icon;

  return (
    <Reveal delay={index * 0.08} className="h-full">

      <article className="flex h-full min-w-0 flex-col rounded-xl border border-slate-200 bg-white p-4 transition-all duration-300 hover:border-blue-200 hover:shadow-lg sm:p-6">

        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-50 text-[#0055FF]">
          <Icon size={22} strokeWidth={1.8} />
        </div>

        <span className="mt-4 text-[9px] font-bold uppercase tracking-wide text-[#0055FF]">
          {plan.label}
        </span>

        <h3 className="mt-2 text-base font-bold leading-snug text-[#101828] sm:text-lg">
          {plan.title}
        </h3>

        <p className="mt-3 text-xs leading-[1.8] text-[#64748B]">
          {plan.description}
        </p>

        <div className="mt-5 border-y border-slate-100 py-5">
          <span className="text-[11px] text-slate-500">
            Starting from
          </span>

          <h4 className="mt-1 text-[30px] font-bold tracking-tight text-[#0055FF] sm:text-[34px]">
            ₹{plan.price}
          </h4>

          <p className="mt-1 text-[10px] text-slate-500">
            One-time implementation cost
          </p>
        </div>

        <ul className="my-5 space-y-3">
          {plan.features.map((feature) => (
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

        <div className="mt-auto pt-3">
          <Link
            to="/contact"
            state={{
              service: "Automation & Integrations",
              package: plan.title,
              estimatedPrice: plan.price,
            }}
            className="group flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-blue-50 px-3 py-3 text-xs font-semibold text-[#0055FF] transition-colors hover:bg-[#0055FF] hover:text-white"
          >
            Discuss Integration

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

const AutomationPricing = () => {
  return (
    <section
      id="automation-pricing"
      className="scroll-mt-24 bg-[#F5F7FA] py-10 sm:py-16 lg:py-24"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8">

        <Reveal className="mb-7 max-w-3xl sm:mb-10">

          <span className="mb-3 inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.18em] text-[#0055FF] sm:text-xs">
            <span className="h-1.5 w-1.5 rounded-full bg-[#0055FF]" />
            Automation & Integration Pricing
          </span>

          <h2 className="text-[29px] font-bold leading-[1.15] tracking-[-0.035em] text-[#101828] sm:text-[38px] lg:text-[46px]">
            The right integration. The right project scope.
          </h2>

          <p className="mt-4 text-sm leading-[1.8] text-[#64748B] sm:text-base">
            Choose an integration based on your immediate
            business requirements or discuss a complete
            custom automation solution.
          </p>

        </Reveal>

        <h3 className="mb-4 text-sm font-bold text-[#101828] sm:text-lg">
          Individual Integration Packages
        </h3>

        {/* Pricing cards */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4 xl:gap-5">

          {packages.map((plan, index) => (
            <PricingCard
              key={plan.title}
              plan={plan}
              index={index}
            />
          ))}

        </div>

        {/* Custom automation package */}
        <Reveal className="mt-6 lg:mt-8">

          <article className="rounded-xl border border-slate-200 bg-white p-4 sm:p-6 lg:rounded-2xl lg:p-8">

            <div className="flex items-center gap-3">

              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-[#0055FF]">
                <Layers size={23} />
              </div>

              <span className="text-[10px] font-bold uppercase tracking-wider text-[#0055FF]">
                Custom Automation Solutions
              </span>

            </div>

            <h3 className="mt-4 text-xl font-bold tracking-tight text-[#101828] sm:text-2xl">
              Need a connected business workflow?
            </h3>

            <p className="mt-3 max-w-3xl text-xs leading-[1.8] text-[#64748B] sm:text-sm">
              For businesses requiring multiple integrations,
              advanced automation rules or custom software,
              we provide project-based quotations after
              understanding the complete requirements.
            </p>

            <div className="mt-5 grid gap-2.5 sm:grid-cols-3 sm:gap-4">

              {customFeatures.map((item) => (
                <div
                  key={item.title}
                  className="rounded-lg bg-[#F5F7FA] p-3.5 sm:p-4"
                >
                  <CheckCircle2
                    size={17}
                    className="text-[#0055FF]"
                  />

                  <h4 className="mt-3 text-xs font-bold text-[#101828] sm:text-sm">
                    {item.title}
                  </h4>

                  <p className="mt-2 text-[11px] leading-[1.75] text-[#64748B]">
                    {item.description}
                  </p>
                </div>
              ))}

            </div>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">

              <Link
                to="/contact"
                state={{
                  service: "Automation & Integrations",
                  package: "Custom Automation Solution",
                }}
                className="group flex min-h-[46px] items-center justify-center gap-2 rounded-lg bg-[#0055FF] px-5 py-3 text-xs font-semibold text-white transition hover:bg-blue-700 sm:text-sm"
              >
                Request Custom Automation Quote

                <ArrowRight
                  size={16}
                  className="transition-transform group-hover:translate-x-1"
                />
              </Link>

              <span className="text-center text-xs text-slate-500 sm:text-left">
                Project-based pricing
              </span>

            </div>

          </article>

        </Reveal>

        {/* Pricing considerations */}
        <Reveal className="mt-6">

          <div className="rounded-xl border border-slate-200/60 bg-white p-4 sm:p-6">

            <h3 className="text-sm font-bold text-[#101828]">
              What influences integration pricing?
            </h3>

            <div className="mt-4 grid gap-4 sm:grid-cols-3">

              {pricingFactors.map((factor) => (
                <div
                  key={factor.title}
                  className="border-l-2 border-blue-200 pl-3"
                >
                  <h4 className="text-xs font-bold text-[#101828]">
                    {factor.title}
                  </h4>

                  <p className="mt-2 text-[11px] leading-[1.75] text-[#64748B]">
                    {factor.description}
                  </p>
                </div>
              ))}

            </div>

            <div className="mt-5 flex items-start gap-2 border-t border-slate-100 pt-4">

              <Info
                size={16}
                className="mt-0.5 shrink-0 text-[#0055FF]"
              />

              <p className="text-[11px] leading-[1.8] text-slate-500">
                Prices are indicative and apply to limited
                integration scopes. New application development,
                provider subscriptions, hosting, messaging fees,
                transaction charges, applicable taxes and ongoing
                maintenance are quoted separately.
              </p>

            </div>

          </div>

        </Reveal>

      </div>
    </section>
  );
};

export default AutomationPricing;