
import React, { useState } from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  ChevronRight,
  Monitor,
  Code2,
  TrendingUp,
  Layers,
  Workflow,
  CheckCircle2,
} from "lucide-react";

import Reveal from "../../../components/common/Reveal";

const categories = [
  { label: "All Services", id: "development" },
  { label: "Development", id: "development" },
  { label: "Automation", id: "automation" },
  { label: "Digital Growth", id: "digital-growth" },
  { label: "Support", id: "maintenance" },
];

const capabilities = [
  {
    icon: Monitor,
    title: "Web",
    description: "Digital presence",
  },
  {
    icon: Code2,
    title: "Applications",
    description: "Business systems",
  },
  {
    icon: TrendingUp,
    title: "Growth",
    description: "Online visibility",
  },
];

const delivery = [
  {
    icon: Code2,
    title: "Design & Development",
    tags: ["Web", "Applications", "Commerce"],
  },
  {
    icon: Workflow,
    title: "Automation & Integration",
    tags: ["Workflows", "APIs"],
  },
  {
    icon: TrendingUp,
    title: "Digital Growth",
    tags: ["SEO", "Analytics"],
  },
];

const ServiceDashboard = () => {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      initial={reduceMotion ? false : { opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: reduceMotion ? 0 : 0.7 }}
      className="min-w-0 rounded-xl border border-slate-200 bg-white p-3 shadow-xl sm:rounded-2xl sm:p-5 lg:p-6"
    >
      {/* Dashboard header */}
      <div className="flex items-center justify-between gap-2 border-b border-slate-100 pb-3">
        <div className="flex gap-1.5">
          {["bg-red-400", "bg-amber-400", "bg-emerald-400"].map(
            (color) => (
              <span
                key={color}
                className={`h-1.5 w-1.5 rounded-full ${color}`}
              />
            )
          )}
        </div>

        <span className="text-[9px] font-semibold uppercase tracking-wide text-slate-500 sm:text-[10px]">
          Digital Service Ecosystem
        </span>

        <span className="rounded bg-emerald-50 px-2 py-1 text-[8px] font-semibold text-emerald-600">
          Preview
        </span>
      </div>

      {/* Capability cards */}
      <div className="mt-3 grid grid-cols-3 gap-2 sm:mt-5 sm:gap-3">
        {capabilities.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className="min-w-0 rounded-lg bg-[#F5F7FA] p-2.5 sm:p-4"
            >
              <Icon
                size={19}
                strokeWidth={1.8}
                className="text-[#0055FF]"
              />

              <h3 className="mt-3 text-xs font-bold text-[#101828] sm:text-lg">
                {item.title}
              </h3>

              <p className="mt-1 text-[9px] leading-relaxed text-slate-500 sm:text-[11px]">
                {item.description}
              </p>
            </div>
          );
        })}
      </div>

      {/* Service architecture */}
      <div className="mt-3 rounded-lg border border-slate-100 bg-[#F5F7FA] p-3 sm:mt-4 sm:p-4">
        <div className="mb-3 flex items-center justify-between">
          <span className="text-[10px] font-semibold text-[#101828] sm:text-xs">
            Service Architecture
          </span>

          <Layers size={16} className="text-[#0055FF]" />
        </div>

        <div className="space-y-3">
          {delivery.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={item.title}
                initial={reduceMotion ? false : {
                  opacity: 0,
                  x: 10,
                }}
                animate={{ opacity: 1, x: 0 }}
                transition={{
                  duration: reduceMotion ? 0 : 0.4,
                  delay: reduceMotion ? 0 : index * 0.1,
                }}
                className="rounded-md bg-white p-2.5 sm:p-3"
              >
                <div className="flex items-center gap-2">
                  <Icon
                    size={14}
                    className="shrink-0 text-[#0055FF]"
                  />

                  <span className="flex-1 text-[10px] font-semibold text-[#101828] sm:text-xs">
                    {item.title}
                  </span>

                  <CheckCircle2
                    size={13}
                    className="text-[#0055FF]"
                  />
                </div>

                <div className="mt-2 flex flex-wrap gap-1.5">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded bg-blue-50 px-2 py-1 text-[8px] font-medium text-[#0055FF] sm:text-[10px]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      <div className="mt-3 flex items-center gap-2 text-[10px] text-slate-500 sm:text-xs">
        <CheckCircle2 size={14} className="text-emerald-500" />
        Connected services. Practical solutions.
      </div>
    </motion.div>
  );
};

const ServicesHero = () => {
  const [activeTab, setActiveTab] = useState("All Services");
  const reduceMotion = useReducedMotion();

  const navigateToSection = (category) => {
    setActiveTab(category.label);

    document.getElementById(category.id)?.scrollIntoView({
      behavior: reduceMotion ? "instant" : "smooth",
      block: "start",
    });
  };

  return (
    <section className="overflow-hidden bg-[#F5F7FA]">
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-2 py-3 text-xs text-slate-500 sm:py-5"
        >
          <Link to="/" className="hover:text-[#0055FF]">
            Home
          </Link>

          <ChevronRight size={13} />

          <span
            aria-current="page"
            className="font-medium text-[#0055FF]"
          >
            Services
          </span>
        </nav>

        <div className="grid items-center gap-7 pb-8 pt-3 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20 lg:pb-16 lg:pt-6">
          {/* Main content */}
          <div className="min-w-0">
            <Reveal>
              <span className="mb-4 inline-flex items-center gap-2 rounded bg-blue-50 px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-[#0055FF] sm:text-xs">
                <span className="h-1.5 w-1.5 rounded-full bg-[#0055FF]" />
                Our Digital Services
              </span>

              <h1 className="text-[34px] font-bold leading-[1.08] tracking-[-0.045em] text-[#101828] min-[390px]:text-[39px] sm:text-[52px] xl:text-[66px]">
                <span className="text-[#0055FF]">
                  Digital expertise
                </span>{" "}
                for every stage of your business.
              </h1>
            </Reveal>

            <Reveal delay={0.1}>
              <p className="mt-4 max-w-xl text-sm leading-[1.85] text-[#64748B] sm:mt-6 sm:text-lg">
                From establishing your online presence to
                improving business operations, we provide
                practical digital services that connect
                technology with your business objectives.
              </p>
            </Reveal>

            <Reveal delay={0.2}>
              <div className="mt-6 flex flex-col gap-2.5 sm:mt-8 sm:flex-row sm:flex-wrap">
                <button
                  type="button"
                  onClick={() =>
                    navigateToSection(categories[0])
                  }
                  className="group flex min-h-[46px] items-center justify-center gap-3 rounded-lg bg-[#0055FF] px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
                >
                  Explore Our Services

                  <ArrowRight
                    size={17}
                    className="transition-transform group-hover:translate-x-1"
                  />
                </button>

                <Link
                  to="/contact"
                  className="flex min-h-[46px] items-center justify-center rounded-lg border border-slate-200 bg-white px-6 py-3 text-sm font-semibold text-[#101828] transition hover:text-[#0055FF]"
                >
                  Talk to Us
                </Link>
              </div>
            </Reveal>
          </div>

          {/* Right dashboard */}
          <ServiceDashboard />
        </div>

        {/* Responsive section navigation */}
        <div
          className="flex overflow-x-auto pb-5 sm:justify-center lg:pb-10"
          data-lenis-prevent
        >
          <nav
            aria-label="Service categories"
            className="inline-flex w-max shrink-0 items-center gap-1 rounded-full border border-slate-200 bg-white p-1.5"
          >
            {categories.map((category) => (
              <button
                key={category.label}
                type="button"
                aria-pressed={activeTab === category.label}
                onClick={() => navigateToSection(category)}
                className={`whitespace-nowrap rounded-full px-3 py-2 text-[10px] font-semibold transition-colors sm:px-5 sm:text-xs ${
                  activeTab === category.label
                    ? "bg-[#0D1422] text-white"
                    : "text-slate-600 hover:bg-slate-100"
                }`}
              >
                {category.label}
              </button>
            ))}
          </nav>
        </div>
      </div>
    </section>
  );
};

export default ServicesHero;