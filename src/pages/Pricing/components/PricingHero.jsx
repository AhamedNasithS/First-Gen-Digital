
import React from "react";
import { Link } from "react-router-dom";
import {
  ChevronRight,
  ArrowRight,
  Calculator,
  ClipboardList,
  Wallet,
  Layers,
  ShieldCheck,
  Globe,
  ShoppingCart,
  Code2,
  Headphones,
} from "lucide-react";

import Reveal from "../../../components/common/Reveal";

import {
  websitePackages,
  specializedPackages,
  maintenanceOptions,
  formatPrice,
} from "../PricingData";

const highlights = [
  {
    icon: ClipboardList,
    title: "Clear Project Scope",
    description: "Understand what your project includes.",
  },
  {
    icon: Wallet,
    title: "Transparent Pricing",
    description: "Know your estimated investment.",
  },
  {
    icon: Layers,
    title: "Flexible Packages",
    description: "Choose according to your requirements.",
  },
  {
    icon: ShieldCheck,
    title: "Clear Commercial Terms",
    description: "Agree on charges before development.",
  },
];

const navigation = [
  ["Website Packages", "website-packages"],
  ["Package Comparison", "website-comparison"],
  ["Specialized Solutions", "specialized-solutions"],
  ["Additional Features", "additional-features"],
  ["Maintenance Plans", "maintenance-pricing"],
  ["Specialized Services", "specialized-services"],
  ["Project Estimator", "project-estimator"],
];

const scrollToSection = (id) => {
  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  document.getElementById(id)?.scrollIntoView({
    behavior: reducedMotion ? "auto" : "smooth",
    block: "start",
  });
};

const investmentItems = [
  {
    icon: Globe,
    title: "Website Development",
    price: websitePackages[0].price,
  },
  {
    icon: ShoppingCart,
    title: "E-Commerce Development",
    price: specializedPackages[1].price,
  },
  {
    icon: Code2,
    title: "Custom Web Applications",
    price: specializedPackages[2].price,
  },
  {
    icon: Headphones,
    title: "Monthly Maintenance",
    price: maintenanceOptions[0].price,
  },
];

const InvestmentOverview = () => (
  <div className="relative min-w-0">

    <div
      aria-hidden="true"
      className="pointer-events-none absolute -inset-5 rounded-full bg-blue-100/50 blur-[70px]"
    />

    <div className="relative rounded-xl border border-slate-200 bg-white p-4 shadow-lg sm:p-6">

      <div className="flex items-center justify-between gap-2 border-b border-slate-100 pb-4">

        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-emerald-500" />

          <h3 className="text-xs font-bold text-[#101828] sm:text-sm">
            Project Investment Overview
          </h3>
        </div>

        <span className="rounded bg-blue-50 px-2 py-1 text-[9px] font-medium text-[#0055FF]">
          Starting Prices
        </span>

      </div>

      <div className="mt-4 space-y-2.5">

        {investmentItems.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className="flex items-center gap-2.5 rounded-lg bg-[#F5F7FA] p-3 sm:p-4"
            >

              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-blue-50 text-[#0055FF]">
                <Icon size={17} />
              </div>

              <span className="min-w-0 flex-1 text-[11px] font-medium text-[#475467] sm:text-xs">
                {item.title}
              </span>

              <span className="shrink-0 text-xs font-bold text-[#101828] sm:text-sm">
                ₹{formatPrice(item.price)}+
              </span>

            </div>
          );
        })}

      </div>

      <button
        type="button"
        onClick={() => scrollToSection("project-estimator")}
        className="group mt-4 flex w-full items-center justify-between gap-3 rounded-lg bg-[#0D1422] p-4 text-left transition hover:bg-slate-800"
      >

        <div>
          <p className="text-[9px] font-semibold uppercase tracking-wider text-blue-300">
            Plan Your Investment
          </p>

          <h4 className="mt-1.5 text-sm font-bold text-white sm:text-base">
            Build a Cost Estimate
          </h4>
        </div>

        <Calculator
          size={24}
          className="shrink-0 text-blue-300"
        />

      </button>

      <p className="mt-3 text-[10px] leading-relaxed text-slate-500">
        Final pricing depends on your agreed project scope.
      </p>

    </div>
  </div>
);

const PricingHero = () => {
  return (
    <section className="bg-white">

      <div className="overflow-hidden bg-[#F5F7FA]">

        <div className="mx-auto max-w-[1360px] px-5 sm:px-8">

          {/* Breadcrumb */}
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-2 py-5 text-xs text-slate-500"
          >
            <Link to="/" className="hover:text-[#0055FF]">
              Home
            </Link>

            <ChevronRight size={13} />

            <span
              aria-current="page"
              className="text-[#0055FF]"
            >
              Pricing
            </span>
          </nav>

          {/* Hero content */}
          <div className="grid items-center gap-8 pb-10 pt-3 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16 lg:py-10">

            <div className="min-w-0">

              <Reveal>

                <span className="mb-4 inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.17em] text-[#0055FF] sm:text-xs">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#0055FF]" />

                  Transparent Project Pricing
                </span>

                <h1 className="text-[36px] font-bold leading-[1.08] tracking-[-0.045em] text-[#101828] sm:text-[52px] xl:text-[68px]">
                  Clear pricing.
                  <br />
                  Confident decisions.
                </h1>

                <p className="mt-5 max-w-xl text-sm leading-[1.85] text-[#64748B] sm:text-lg">
                  Understand your investment before starting
                  your digital project. Explore flexible
                  packages, clear service coverage and pricing
                  designed around your business requirements.
                </p>

              </Reveal>

              <Reveal delay={0.1}>

                <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">

                  <button
                    type="button"
                    onClick={() =>
                      scrollToSection("website-packages")
                    }
                    className="flex min-h-[46px] items-center justify-center gap-2 rounded-lg bg-[#0055FF] px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
                  >
                    Explore Pricing
                    <ArrowRight size={17} />
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      scrollToSection("project-estimator")
                    }
                    className="flex min-h-[46px] items-center justify-center gap-2 rounded-lg border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-[#101828] hover:text-[#0055FF]"
                  >
                    <Calculator size={17} />
                    Estimate Your Project
                  </button>

                </div>

              </Reveal>

            </div>

            <Reveal direction="right">
              <InvestmentOverview />
            </Reveal>

          </div>

        </div>

      </div>

      {/* Pricing highlights */}
      <div className="mx-auto max-w-[1360px] px-5 py-6 sm:px-8 lg:py-9">

        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">

          {highlights.map((item, index) => {
            const Icon = item.icon;

            return (
              <Reveal key={item.title} delay={index * 0.07}>

                <div className="flex min-w-0 items-start gap-2.5">

                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-[#0055FF]">
                    <Icon size={19} />
                  </div>

                  <div className="min-w-0">

                    <h3 className="text-xs font-bold text-[#101828] sm:text-sm">
                      {item.title}
                    </h3>

                    <p className="mt-1.5 text-[10px] leading-relaxed text-slate-500 sm:text-xs">
                      {item.description}
                    </p>

                  </div>

                </div>

              </Reveal>
            );
          })}

        </div>

      </div>

      {/* Pricing section navigation */}
      <div className="border-y border-slate-100">

        <div
          data-lenis-prevent
          className="mx-auto flex max-w-[1360px] items-center gap-5 overflow-x-auto px-5 sm:px-8"
        >

          {navigation.map(([label, id]) => (
            <button
              key={id}
              type="button"
              onClick={() => scrollToSection(id)}
              className="shrink-0 whitespace-nowrap border-b-2 border-transparent py-4 text-xs font-semibold text-slate-600 transition hover:border-[#0055FF] hover:text-[#0055FF]"
            >
              {label}
            </button>
          ))}

        </div>

      </div>

    </section>
  );
};

export default PricingHero;