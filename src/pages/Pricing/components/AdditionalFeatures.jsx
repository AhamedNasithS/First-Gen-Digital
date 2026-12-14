
import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  Globe,
  Plug,
  Workflow,
  BarChart3,
  ArrowRight,
  Info,
} from "lucide-react";

import Reveal from "../../../components/common/Reveal";

import {
  addons,
  formatPrice,
} from "../PricingData";

const categories = [
  "All",
  "Website",
  "Integration",
  "Automation",
  "Marketing",
];

const categoryIcons = {
  Website: Globe,
  Integration: Plug,
  Automation: Workflow,
  Marketing: BarChart3,
};

const AdditionalFeatures = () => {
  const [activeCategory, setActiveCategory] =
    useState("All");

  const filteredAddons = addons.filter(
    (item) =>
      activeCategory === "All" ||
      item.category === activeCategory
  );

  return (
    <section
      id="additional-features"
      className="scroll-mt-24 bg-white py-10 sm:py-16 lg:py-24"
    >

      <div className="mx-auto max-w-[1360px] px-5 sm:px-8">

        {/* Heading and filters */}
        <div className="mb-7 flex flex-col gap-5 lg:mb-10 lg:flex-row lg:items-end lg:justify-between">

          <Reveal className="max-w-2xl">

            <span className="mb-3 inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.18em] text-[#0055FF] sm:text-xs">
              <span className="h-1.5 w-1.5 rounded-full bg-[#0055FF]" />

              Optional Add-on Features
            </span>

            <h2 className="text-[29px] font-bold leading-[1.15] tracking-[-0.035em] text-[#101828] sm:text-[38px] lg:text-[46px]">
              Add the functionality your business needs.
            </h2>

            <p className="mt-4 text-sm leading-[1.8] text-[#64748B] sm:text-base">
              Extend your website or application with
              optional features, integrations and digital
              marketing capabilities.
            </p>

          </Reveal>

          <div
            data-lenis-prevent
            className="flex max-w-full shrink-0 gap-1.5 overflow-x-auto pb-2"
            aria-label="Filter additional features"
          >

            {categories.map((category) => (
              <button
                key={category}
                type="button"
                aria-pressed={activeCategory === category}
                onClick={() => setActiveCategory(category)}
                className={`min-h-[40px] shrink-0 rounded-md px-3 py-2.5 text-xs font-semibold transition-colors ${
                  activeCategory === category
                    ? "bg-[#0D1422] text-white"
                    : "bg-[#F5F7FA] text-slate-600 hover:text-[#0055FF]"
                }`}
              >
                {category}
              </button>
            ))}

          </div>

        </div>

        <p
          role="status"
          className="mb-4 text-xs text-slate-500"
        >
          Showing {filteredAddons.length} additional features
        </p>

        {/* Add-on cards */}
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3 lg:gap-5">

          {filteredAddons.map((item, index) => {
            const Icon = categoryIcons[item.category];

            return (
              <Reveal
                key={`${activeCategory}-${item.id}`}
                delay={(index % 3) * 0.05}
                className="h-full"
              >

                <article className="group flex h-full min-w-0 flex-col rounded-xl border border-slate-200/50 bg-[#F5F7FA] p-4 transition-all duration-300 hover:border-blue-200 hover:bg-white hover:shadow-md sm:p-5">

                  <div className="flex items-center justify-between gap-3">

                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-[#0055FF]">

                      <Icon size={22} strokeWidth={1.8} />

                    </div>

                    <div className="text-right">

                      <span className="block text-[9px] text-slate-500">
                        Starting from
                      </span>

                      <p className="mt-1 text-lg font-bold tracking-tight text-[#101828]">
                        ₹{formatPrice(item.price)}
                      </p>

                    </div>

                  </div>

                  <h3 className="mt-4 text-sm font-bold leading-snug text-[#101828] sm:text-base">
                    {item.name}
                  </h3>

                  <p className="mt-2 text-xs leading-[1.8] text-[#64748B]">
                    {item.description}
                  </p>

                  <div className="mt-auto pt-4">

                    <Link
                      to="/contact"
                      state={{
                        service: item.category,
                        addon: item.name,
                        estimatedPrice: formatPrice(item.price),
                        billingCycle: "one-time",
                      }}
                      className="inline-flex min-h-[44px] items-center gap-2 text-xs font-semibold text-[#0055FF]"
                    >
                      Discuss Add-on

                      <ArrowRight
                        size={15}
                        className="transition-transform group-hover:translate-x-1"
                      />
                    </Link>

                  </div>

                </article>

              </Reveal>
            );
          })}

        </div>

        <Reveal className="mt-6">

          <div className="flex items-start gap-2.5 rounded-lg border border-slate-200/50 bg-[#F5F7FA] p-4">

            <Info
              size={17}
              className="mt-0.5 shrink-0 text-[#0055FF]"
            />

            <p className="text-xs leading-[1.8] text-[#64748B]">
              Add-on prices apply to eligible existing
              websites and limited implementation scopes.
              Features already included in your selected
              package will not need to be purchased again.
              Third-party subscriptions and usage charges
              are separate.
            </p>

          </div>

        </Reveal>

      </div>

    </section>
  );
};

export default AdditionalFeatures;