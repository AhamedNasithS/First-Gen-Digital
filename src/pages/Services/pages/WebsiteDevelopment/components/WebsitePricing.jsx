
import React from "react";
import { Link } from "react-router-dom";
import { Check, Minus, ArrowRight, Info } from "lucide-react";

import Reveal from "../../../../../components/common/Reveal";

const packages = [
  {
    id: "landing",
    label: "Essential",
    title: "Landing Page",
    price: "12,999",
    description:
      "Ideal for startups, campaigns and businesses launching their digital presence.",
    recommended: false,
    features: [
      "Up to 2 website pages",
      "Responsive UI design",
      "Contact and enquiry form",
      "WhatsApp integration",
      "Basic on-page SEO",
      "Deployment assistance",
      "Domain & hosting",
    ],
  },
  {
    id: "professional",
    label: "Business",
    title: "Professional Website",
    price: "24,999",
    description:
      "A complete digital presence for growing businesses and professional service providers.",
    recommended: true,
    features: [
      "Up to 6 website pages",
      "Custom UI/UX design",
      "Mobile responsive development",
      "Contact and enquiry forms",
      "WhatsApp integration",
      "Google Analytics integration",
      "Technical SEO setup",
      "Deployment assistance",
    ],
  },
  {
    id: "corporate",
    label: "Advanced",
    title: "Corporate Website",
    price: "49,999",
    description:
      "Flexible website architecture for organizations with advanced business requirements.",
    recommended: false,
    features: [
      "Up to 12 website pages",
      "Advanced custom UI/UX",
      "Responsive development",
      "Content management integration",
      "Custom business integrations",
      "Google Analytics and tracking",
      "Advanced technical SEO",
      "Deployment assistance",
    ],
  },
];

const comparisons = [
  { feature: "Website Pages", values: ["Up to 2", "Up to 6", "Up to 12"] },
  { feature: "Responsive Design", values: [true, true, true] },
  { feature: "Custom UI/UX", values: ["Essential", "Custom", "Advanced"] },
  { feature: "Enquiry Forms", values: [true, true, true] },
  { feature: "WhatsApp Integration", values: [true, true, true] },
  { feature: "Google Analytics", values: [false, true, true] },
  { feature: "SEO Setup", values: ["Basic", "Technical", "Advanced"] },
  { feature: "CMS Integration", values: [false, "Optional", true] },
  { feature: "Custom Integrations", values: ["Optional", "Optional", true] },
  { feature: "Deployment Assistance", values: [true, true, true] },
];

const ComparisonValue = ({ value }) => {
  if (value === true) {
    return (
      <Check
        size={17}
        aria-label="Included"
        className="mx-auto text-[#0055FF]"
      />
    );
  }

  if (value === false) {
    return (
      <Minus
        size={16}
        aria-label="Not included"
        className="mx-auto text-slate-400"
      />
    );
  }

  return <span>{value}</span>;
};

const PricingCard = ({ plan, index }) => {
  return (
    <Reveal delay={index * 0.1} className="h-full">
      <article
        className={`relative flex h-full flex-col rounded-xl border bg-white p-5 transition-shadow hover:shadow-xl sm:p-6 lg:rounded-2xl lg:p-7 ${
          plan.recommended
            ? "border-2 border-[#0055FF] shadow-lg"
            : "border-slate-200"
        }`}
      >
        {plan.recommended && (
          <div className="absolute -top-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-[#0055FF] px-4 py-1.5 text-[10px] font-bold uppercase tracking-wider text-white">
            Recommended
          </div>
        )}

        {/* Package heading */}
        <div>
          <span className="text-[10px] font-bold uppercase tracking-wider text-[#0055FF] sm:text-xs">
            {plan.label}
          </span>

          <h3 className="mt-3 text-xl font-bold tracking-tight text-[#101828] sm:text-2xl">
            {plan.title}
          </h3>

          <p className="mt-3 text-sm leading-[1.75] text-[#64748B]">
            {plan.description}
          </p>
        </div>

        {/* Package price */}
        <div className="mt-6 border-b border-slate-100 pb-6">
          <span className="text-xs font-medium text-slate-500">
            Starting from
          </span>

          <div className="mt-2 flex items-baseline gap-1">
            <span
              className={`text-[34px] font-bold tracking-tight sm:text-[40px] ${
                plan.recommended
                  ? "text-[#0055FF]"
                  : "text-[#101828]"
              }`}
            >
              ₹{plan.price}
            </span>
          </div>

          <p className="mt-1 text-[11px] text-slate-500">
            One-time development cost
          </p>
        </div>

        {/* Included features */}
        <ul className="my-6 space-y-3.5">
          {plan.features.map((feature) => (
            <li
              key={feature}
              className="flex items-start gap-2.5 text-xs leading-relaxed text-[#475467] sm:text-sm"
            >
              <Check
                size={16}
                strokeWidth={2}
                className="mt-0.5 shrink-0 text-[#0055FF]"
              />

              {feature}
            </li>
          ))}
        </ul>

        {/* Package selection */}
        <div className="mt-auto pt-4">
          <Link
            to="/contact"
            state={{
              service: "Website Development",
              package: plan.title,
              estimatedPrice: plan.price,
            }}
            className={`group flex min-h-[46px] w-full items-center justify-center gap-2 rounded-lg px-4 py-3 text-sm font-semibold transition-all ${
              plan.recommended
                ? "bg-[#0055FF] text-white hover:bg-blue-700"
                : "border border-slate-200 bg-[#F5F7FA] text-[#101828] hover:border-blue-200 hover:text-[#0055FF]"
            }`}
          >
            Choose Package

            <ArrowRight
              size={16}
              className="transition-transform group-hover:translate-x-1"
            />
          </Link>
        </div>
      </article>
    </Reveal>
  );
};

const WebsitePricing = () => {
  return (
    <section
      id="website-pricing"
      className="scroll-mt-24 bg-[#F5F7FA] py-10 sm:py-16 lg:py-24"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8">

        {/* Section heading */}
        <Reveal className="mb-9 max-w-2xl sm:mb-12">
          <span className="mb-3 inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.18em] text-[#0055FF] sm:text-xs">
            <span className="h-1.5 w-1.5 rounded-full bg-[#0055FF]" />
            Website Development Pricing
          </span>

          <h2 className="text-[29px] font-bold leading-[1.15] tracking-[-0.035em] text-[#101828] sm:text-[38px] lg:text-[46px]">
            Find the right website package for your business.
          </h2>

          <p className="mt-4 text-sm leading-[1.8] text-[#64748B] sm:text-base">
            Flexible website development packages based on
            your business requirements, functionality and
            digital growth objectives.
          </p>
        </Reveal>

        {/* Pricing cards */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-5">
          {packages.map((plan, index) => (
            <PricingCard
              key={plan.id}
              plan={plan}
              index={index}
            />
          ))}
        </div>

        {/* Desktop pricing comparison */}
        <Reveal className="mt-10 hidden md:block lg:mt-14">
          <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
            <table className="w-full table-fixed">
              <thead className="bg-slate-50">
                <tr>
                  <th
                    scope="col"
                    className="p-4 text-left text-xs font-bold text-[#101828] lg:text-sm"
                  >
                    Compare Packages
                  </th>

                  {packages.map((plan) => (
                    <th
                      key={plan.id}
                      scope="col"
                      className={`p-4 text-center text-xs font-bold lg:text-sm ${
                        plan.recommended
                          ? "text-[#0055FF]"
                          : "text-[#101828]"
                      }`}
                    >
                      {plan.title}
                    </th>
                  ))}
                </tr>
              </thead>

              <tbody>
                {comparisons.map((item) => (
                  <tr
                    key={item.feature}
                    className="border-t border-slate-100 hover:bg-slate-50"
                  >
                    <th
                      scope="row"
                      className="p-4 text-left text-xs font-medium text-[#101828] lg:text-sm"
                    >
                      {item.feature}
                    </th>

                    {item.values.map((value, index) => (
                      <td
                        key={index}
                        className="p-4 text-center text-xs text-[#64748B] lg:text-sm"
                      >
                        <ComparisonValue value={value} />
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Reveal>

        {/* Mobile comparison */}
        <div className="mt-8 space-y-2.5 md:hidden">
          <h3 className="mb-4 text-lg font-bold text-[#101828]">
            Compare Packages
          </h3>

          {comparisons.map((item) => (
            <Reveal key={item.feature}>
              <div className="rounded-lg border border-slate-200 bg-white p-3">
                <h4 className="text-xs font-bold text-[#101828]">
                  {item.feature}
                </h4>

                <div className="mt-3 grid grid-cols-3 gap-2">
                  {item.values.map((value, index) => (
                    <div
                      key={index}
                      className="rounded-md bg-[#F5F7FA] p-2 text-center"
                    >
                      <p className="mb-2 text-[9px] font-semibold text-[#0055FF]">
                        {packages[index].label}
                      </p>

                      <div className="break-words text-[11px] text-[#475467]">
                        <ComparisonValue value={value} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Pricing disclaimer */}
        <Reveal className="mt-6">
          <div className="flex flex-col gap-4 rounded-lg border border-slate-200 bg-white p-4 lg:flex-row lg:items-center lg:justify-between">

            <div className="flex items-start gap-2.5">
              <Info
                size={17}
                className="mt-0.5 shrink-0 text-[#0055FF]"
              />

              <p className="max-w-3xl text-xs leading-[1.8] text-[#64748B]">
                Prices are indicative starting prices.
                Final quotations depend on project scope,
                functionality and integrations. Domain,
                hosting, third-party subscriptions, taxes
                where applicable and ongoing maintenance
                are quoted separately unless included in
                your agreed package.
              </p>
            </div>

            <Link
              to="/contact"
              state={{ service: "Custom Website Development" }}
              className="inline-flex shrink-0 items-center gap-2 text-xs font-semibold text-[#0055FF] sm:text-sm"
            >
              Request Custom Quote
              <ArrowRight size={15} />
            </Link>

          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default WebsitePricing;