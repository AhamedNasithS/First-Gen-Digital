
import React from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  ChevronRight,
  Search,
  Target,
  BarChart3,
  MousePointer2,
  Globe,
  TrendingUp,
} from "lucide-react";

import Reveal from "../../../../../components/common/Reveal";

const highlights = [
  { icon: Search, title: "Search Visibility" },
  { icon: Target, title: "Relevant Audiences" },
  { icon: MousePointer2, title: "Conversion Tracking" },
  { icon: BarChart3, title: "Marketing Insights" },
];

const metrics = [
  { title: "Impressions", value: "12.8K" },
  { title: "Clicks", value: "640" },
  { title: "CTR", value: "5.0%" },
];

const SearchPerformancePreview = () => (
  <div className="relative min-w-0">

    <div
      aria-hidden="true"
      className="pointer-events-none absolute -inset-6 rounded-full bg-blue-100/50 blur-[80px]"
    />

    <div className="relative space-y-3">

      {/* Search performance dashboard */}
      <div className="rounded-xl border border-slate-200 bg-white p-3 shadow-sm sm:p-5">

        <div className="flex items-center justify-between gap-2 border-b border-slate-100 pb-3">

          <div className="flex items-center gap-2">

            <TrendingUp size={19} className="text-[#0055FF]" />

            <h3 className="text-xs font-bold text-[#101828] sm:text-sm">
              Search Performance Overview
            </h3>

          </div>

          <span className="rounded bg-blue-50 px-2 py-1 text-[9px] font-semibold text-[#0055FF]">
            Demo Data
          </span>

        </div>

        <div className="mt-4 grid grid-cols-3 gap-2 sm:gap-3">

          {metrics.map((metric) => (
            <div
              key={metric.title}
              className="min-w-0 rounded-lg bg-[#F5F7FA] p-2.5 sm:p-4"
            >

              <p className="text-[9px] text-slate-500 sm:text-xs">
                {metric.title}
              </p>

              <h4 className="mt-2 text-lg font-bold tracking-tight text-[#101828] sm:text-2xl">
                {metric.value}
              </h4>

              <span className="mt-1 block text-[9px] text-[#0055FF]">
                Sample metric
              </span>

            </div>
          ))}

        </div>

        <svg
          viewBox="0 0 400 85"
          className="mt-5 w-full"
          aria-hidden="true"
        >

          {[15, 35, 55, 75].map((y) => (
            <line
              key={y}
              x1="0"
              y1={y}
              x2="400"
              y2={y}
              stroke="#e2e8f0"
              strokeDasharray="4 4"
            />
          ))}

          <path
            d="M0 70 L30 62 L60 65 L90 48 L120 53 L150 38 L180 44 L210 28 L240 35 L270 20 L300 25 L330 12 L360 18 L400 6 V85 H0 Z"
            fill="#0055FF"
            opacity="0.07"
          />

          <path
            d="M0 70 L30 62 L60 65 L90 48 L120 53 L150 38 L180 44 L210 28 L240 35 L270 20 L300 25 L330 12 L360 18 L400 6"
            fill="none"
            stroke="#0055FF"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />

        </svg>

      </div>

      {/* Search result preview */}
      <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">

        <div className="flex items-center justify-between gap-2">

          <span className="text-[9px] font-bold uppercase tracking-wider text-slate-500">
            Search Result Preview
          </span>

          <Search size={15} className="text-[#0055FF]" />

        </div>

        <div className="mt-4 flex items-center gap-2">

          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-blue-50 text-[#0055FF]">
            <Globe size={17} />
          </div>

          <div>
            <p className="text-xs font-semibold text-[#101828]">
              Your Business
            </p>

            <p className="text-[10px] text-slate-500">
              example.com
            </p>
          </div>

        </div>

        <h4 className="mt-3 text-sm font-semibold text-[#0055FF] sm:text-lg">
          Your Business – Professional Services & Solutions
        </h4>

        <p className="mt-2 text-[11px] leading-relaxed text-slate-600 sm:text-xs">
          Discover services, explore available solutions
          and connect with a business that understands
          your requirements.
        </p>

        <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2">

          {["Our Services", "About Us", "Contact"].map((item) => (
            <span
              key={item}
              className="text-[10px] font-medium text-[#0055FF]"
            >
              {item}
            </span>
          ))}

        </div>

      </div>

      <div className="grid grid-cols-2 gap-3">

        {[
          ["Organic Search", "Search visibility"],
          ["Conversion Events", "Customer actions"],
        ].map(([title, description]) => (
          <div
            key={title}
            className="rounded-lg border border-slate-100 bg-white p-3 shadow-sm"
          >

            <h4 className="text-[11px] font-bold text-[#101828] sm:text-xs">
              {title}
            </h4>

            <p className="mt-1 text-[10px] text-slate-500">
              {description}
            </p>

          </div>
        ))}

      </div>

      <p className="text-[10px] leading-relaxed text-slate-500">
        Illustrative performance dashboard.
        Not actual campaign results or ranking guarantees.
      </p>

    </div>
  </div>
);

const MarketingHero = () => {
  const exploreServices = () => {
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    document.getElementById("search-engine-optimization")
      ?.scrollIntoView({
        behavior: reducedMotion ? "auto" : "smooth",
        block: "start",
      });
  };

  return (
    <section className="overflow-hidden bg-[#F5F7FA]">

      <div className="mx-auto max-w-[1360px] px-5 pb-8 sm:px-8 lg:pb-12">

        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-2 py-5 text-[11px] text-slate-500 sm:py-7 sm:text-xs"
        >

          <Link to="/" className="hover:text-[#0055FF]">
            Home
          </Link>

          <ChevronRight size={12} />

          <Link to="/services" className="hover:text-[#0055FF]">
            Services
          </Link>

          <ChevronRight size={12} />

          <span aria-current="page" className="text-[#0055FF]">
            Digital Marketing & SEO
          </span>

        </nav>

        <div className="grid items-center gap-8 py-4 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:py-12">

          <div className="min-w-0">

            <Reveal>

              <span className="mb-4 inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.16em] text-[#0055FF] sm:text-xs">
                <span className="h-1.5 w-1.5 rounded-full bg-[#0055FF]" />
                Digital Marketing & SEO
              </span>

              <h1 className="text-[34px] font-bold leading-[1.08] tracking-[-0.045em] text-[#101828] min-[390px]:text-[39px] sm:text-[52px] xl:text-[64px]">
                Be discovered by the customers who need you.
              </h1>

            </Reveal>

            <Reveal delay={0.1}>

              <p className="mt-4 max-w-xl text-sm leading-[1.85] text-[#64748B] sm:mt-6 sm:text-lg">
                Build a stronger online presence, reach
                relevant audiences and connect your digital
                marketing activities with meaningful
                business objectives.
              </p>

            </Reveal>

            <Reveal delay={0.2}>

              <div className="mt-6 flex flex-col gap-2.5 sm:mt-8 sm:flex-row sm:flex-wrap">

                <Link
                  to="/contact"
                  state={{ service: "Digital Marketing & SEO" }}
                  className="group flex min-h-[46px] items-center justify-center gap-2 rounded-lg bg-[#0055FF] px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
                >
                  Discuss Your Marketing Goals

                  <ArrowRight
                    size={17}
                    className="shrink-0 transition-transform group-hover:translate-x-1"
                  />
                </Link>

                <button
                  type="button"
                  onClick={exploreServices}
                  className="flex min-h-[46px] items-center justify-center rounded-lg border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-[#101828] transition hover:text-[#0055FF]"
                >
                  Explore Marketing Services
                </button>

              </div>

            </Reveal>

            {/* Marketing highlights */}
            <div className="mt-7 grid grid-cols-2 gap-3 border-t border-slate-200 pt-5 sm:mt-9">

              {highlights.map((item, index) => {
                const Icon = item.icon;

                return (
                  <Reveal
                    key={item.title}
                    delay={index * 0.06}
                  >

                    <div className="flex items-center gap-2">

                      <Icon
                        size={18}
                        className="shrink-0 text-[#0055FF]"
                      />

                      <span className="text-[11px] font-semibold text-[#475467] sm:text-sm">
                        {item.title}
                      </span>

                    </div>

                  </Reveal>
                );
              })}

            </div>

          </div>

          <Reveal direction="right">
            <SearchPerformancePreview />
          </Reveal>

        </div>

      </div>

    </section>
  );
};

export default MarketingHero;