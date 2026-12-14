
import React from "react";
import { Link } from "react-router-dom";
import {
  ShoppingBag,
  Layers,
  CheckCircle2,
  ArrowRight,
  Info,
} from "lucide-react";

import Reveal from "../../../../../components/common/Reveal";

const startingPrice = "39,999";

const includedFeatures = [
  "Custom responsive storefront",
  "Product and category management",
  "Product variants and filters",
  "Shopping cart and checkout",
  "Payment gateway integration",
  "Customer account management",
  "Order management dashboard",
  "Basic inventory management",
  "Shipping configuration",
  "Basic technical SEO",
  "Administration dashboard",
  "Deployment and launch assistance",
];

const advancedFeatures = [
  "Advanced commerce workflows",
  "Wholesale and B2B functionality",
  "Multi-vendor requirements",
  "Advanced inventory management",
  "Custom third-party integrations",
  "Business-specific architecture",
];

const EcommercePricing = () => {
  return (
    <section
      id="ecommerce-pricing"
      className="scroll-mt-24 bg-[#F5F7FA] py-10"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8">

        <Reveal className="mb-7 max-w-3xl sm:mb-10">
          <span className="mb-3 inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.18em] text-[#0055FF] sm:text-xs">
            <span className="h-1.5 w-1.5 rounded-full bg-[#0055FF]" />
            E-Commerce Development Pricing
          </span>

          <h2 className="text-[29px] font-bold leading-[1.15] tracking-[-0.035em] text-[#101828] sm:text-[38px] lg:text-[46px]">
            An online store built around your requirements.
          </h2>

          <p className="mt-4 text-sm leading-[1.8] text-[#64748B] sm:text-base">
            Flexible commerce development based on your
            product catalog, required functionality and
            everyday business operations.
          </p>
        </Reveal>

        <div className="grid items-stretch gap-4 lg:grid-cols-[1.65fr_1fr] lg:gap-6">

          {/* Main package */}
          <Reveal className="h-full">
            <article className="flex h-full flex-col rounded-xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7 lg:rounded-2xl lg:p-9">

              <div className="flex flex-col justify-between gap-5 border-b border-slate-100 pb-6 sm:flex-row sm:items-start">

                <div className="min-w-0">

                  <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-blue-50 text-[#0055FF]">
                    <ShoppingBag size={23} strokeWidth={1.8} />
                  </div>

                  <span className="mt-4 inline-block text-[10px] font-bold uppercase tracking-wider text-[#0055FF]">
                    Complete Commerce Foundation
                  </span>

                  <h3 className="mt-3 text-xl font-bold tracking-tight text-[#101828] sm:text-2xl">
                    E-Commerce Development
                  </h3>

                  <p className="mt-3 max-w-md text-xs leading-[1.8] text-[#64748B] sm:text-sm">
                    A complete online shopping foundation
                    with customer-facing functionality
                    and essential administration tools.
                  </p>

                </div>

                <div className="shrink-0 rounded-lg bg-[#F5F7FA] p-4 sm:bg-transparent sm:p-0 sm:text-right">

                  <span className="text-xs font-medium text-slate-500">
                    Starting from
                  </span>

                  <div className="mt-1 text-[34px] font-bold tracking-tight text-[#101828] sm:text-[40px]">
                    ₹{startingPrice}
                  </div>

                  <span className="text-[10px] text-slate-500">
                    One-time development cost
                  </span>

                </div>
              </div>

              <h4 className="mt-6 text-xs font-bold uppercase tracking-wide text-[#101828]">
                Proposed Package Inclusions
              </h4>

              {/* Package features */}
              <ul className="mt-5 grid grid-cols-1 gap-3.5 sm:grid-cols-2">

                {includedFeatures.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-2.5 text-xs leading-relaxed text-[#475467] sm:text-sm"
                  >
                    <CheckCircle2
                      size={16}
                      strokeWidth={1.8}
                      className="mt-0.5 shrink-0 text-[#0055FF]"
                    />

                    {feature}
                  </li>
                ))}

              </ul>

              <div className="mt-auto pt-7">
                <Link
                  to="/contact"
                  state={{
                    service: "E-Commerce Development",
                    package: "Complete Commerce Foundation",
                    estimatedPrice: startingPrice,
                  }}
                  className="group inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-lg bg-[#0055FF] px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700 sm:w-auto"
                >
                  Discuss Your E-Commerce Project

                  <ArrowRight
                    size={16}
                    className="shrink-0 transition-transform group-hover:translate-x-1"
                  />
                </Link>
              </div>

            </article>
          </Reveal>

          {/* Custom requirements */}
          <Reveal delay={0.1} className="h-full">
            <article className="flex h-full flex-col rounded-xl border border-slate-200 bg-white p-5 sm:p-7 lg:rounded-2xl">

              <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-slate-100 text-[#0055FF]">
                <Layers size={23} strokeWidth={1.8} />
              </div>

              <span className="mt-4 text-[10px] font-bold uppercase tracking-wider text-[#0055FF]">
                Advanced Requirements
              </span>

              <h3 className="mt-3 text-xl font-bold leading-tight text-[#101828] sm:text-2xl">
                Advanced Commerce Solutions
              </h3>

              <p className="mt-3 text-xs leading-[1.8] text-[#64748B] sm:text-sm">
                Customized platforms for businesses
                with specialized operations, advanced
                functionality or complex integrations.
              </p>

              <div className="mt-5 rounded-lg bg-[#F5F7FA] p-4">
                <span className="text-xs text-slate-500">
                  Project-Based Pricing
                </span>

                <h4 className="mt-2 text-2xl font-bold text-[#101828]">
                  Custom Quote
                </h4>
              </div>

              <ul className="mt-5 space-y-3">
                {advancedFeatures.map((feature) => (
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

              <div className="mt-auto pt-6">
                <Link
                  to="/contact"
                  state={{
                    service: "E-Commerce Development",
                    package: "Advanced Commerce Solutions",
                  }}
                  className="group flex min-h-[46px] w-full items-center justify-center gap-2 rounded-lg bg-[#0D1422] px-4 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
                >
                  Request Custom Quote

                  <ArrowRight
                    size={16}
                    className="transition-transform group-hover:translate-x-1"
                  />
                </Link>
              </div>

            </article>
          </Reveal>

        </div>

        {/* Pricing information */}
        <Reveal className="mt-6">
          <div className="flex items-start gap-2.5 rounded-lg border border-slate-200 bg-white p-4">

            <Info
              size={17}
              className="mt-0.5 shrink-0 text-[#0055FF]"
            />

            <p className="text-xs leading-[1.85] text-[#64748B]">
              Pricing is indicative and depends on the
              selected platform, product catalog size,
              design requirements and functionality.
              Domain, hosting, platform subscriptions,
              payment gateway charges, paid extensions,
              shipping charges and applicable taxes are
              quoted separately unless specified in the
              agreed project scope.
            </p>

          </div>
        </Reveal>

      </div>
    </section>
  );
};

export default EcommercePricing;