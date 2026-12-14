
import React from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  ChevronRight,
  Globe,
  Code2,
  TrendingUp,
  Layers,
  CheckCircle2,
  Workflow,
  Target,
  ShieldCheck,
} from "lucide-react";

import Reveal from "../../../components/common/Reveal";

const capabilities = [
  { icon: Globe, title: "Web Experiences" },
  { icon: Code2, title: "Applications" },
  { icon: TrendingUp, title: "Digital Growth" },
];

const architecture = [
  {
    icon: Target,
    title: "Business Requirements",
    description: "Understanding your goals",
  },
  {
    icon: Layers,
    title: "Technology Architecture",
    description: "Choosing the right foundation",
  },
  {
    icon: Workflow,
    title: "Digital Implementation",
    description: "Connecting design and development",
  },
];

const TechnologyDashboard = () => {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      initial={reduceMotion ? false : { opacity: 0, y: 25 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: reduceMotion ? 0 : 0.7 }}
      className="relative min-w-0 rounded-xl border border-slate-200 bg-white p-3 shadow-xl sm:rounded-2xl sm:p-5 lg:p-6"
    >
      {/* Browser header */}
      <div className="flex items-center justify-between gap-2 border-b border-slate-100 pb-3">
        <div className="flex gap-1.5">
          {[0, 1, 2].map((item) => (
            <span
              key={item}
              className="h-1.5 w-1.5 rounded-full bg-slate-300"
            />
          ))}
        </div>

        <span className="text-[8px] font-semibold uppercase tracking-wide text-slate-500 sm:text-[10px]">
          Digital Ecosystem
        </span>

        <Layers size={15} className="text-slate-400" />
      </div>

      {/* Technology overview */}
      <div className="mt-3 rounded-lg bg-[#F5F7FA] p-3 sm:mt-5 sm:p-4">
        <div className="flex items-center justify-between gap-2">
          <span className="text-[9px] font-bold uppercase tracking-wider text-[#0055FF] sm:text-[11px]">
            Technology Overview
          </span>

          <span className="rounded bg-blue-50 px-2 py-1 text-[8px] font-medium text-[#0055FF]">
            Concept Preview
          </span>
        </div>

        <div className="mt-3 grid grid-cols-3 gap-2">
          {capabilities.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="flex min-w-0 flex-col items-center justify-center gap-2 rounded-lg border border-slate-200/50 bg-white px-1 py-3 text-center sm:px-3 sm:py-5"
              >
                <Icon
                  size={22}
                  strokeWidth={1.7}
                  className="text-[#0055FF]"
                />

                <span className="text-[9px] font-semibold leading-snug text-[#101828] sm:text-xs">
                  {item.title}
                </span>
              </div>
            );
          })}
        </div>

        {/* Architecture connector */}
        <svg
          viewBox="0 0 360 65"
          className="mx-auto h-14 w-full"
          aria-hidden="true"
        >
          <motion.path
            initial={reduceMotion ? false : { pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: reduceMotion ? 0 : 1.4 }}
            d="M60 0 V20 H300 V0 M180 0 V42"
            fill="none"
            stroke="#B4CCFF"
            strokeWidth="1.5"
          />

          <rect
            x="166"
            y="36"
            width="28"
            height="28"
            rx="7"
            fill="#0055FF"
          />

          <path
            d="M174 50 L179 55 L187 45"
            stroke="white"
            strokeWidth="2"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>

      {/* Connected business systems */}
      <div className="mt-3 space-y-2 sm:mt-4">
        {architecture.map((item, index) => {
          const Icon = item.icon;

          return (
            <motion.div
              key={item.title}
              initial={reduceMotion ? false : {
                opacity: 0,
                x: 12,
              }}
              animate={{ opacity: 1, x: 0 }}
              transition={{
                duration: reduceMotion ? 0 : 0.4,
                delay: reduceMotion ? 0 : index * 0.1,
              }}
              className="flex items-center gap-2.5 rounded-lg border border-slate-100 bg-[#F5F7FA] p-2.5 sm:p-3"
            >
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-white text-[#0055FF] sm:h-10 sm:w-10">
                <Icon size={17} strokeWidth={1.8} />
              </div>

              <div className="min-w-0 flex-1">
                <h3 className="text-[11px] font-semibold text-[#101828] sm:text-sm">
                  {item.title}
                </h3>

                <p className="mt-0.5 text-[9px] text-slate-500 sm:text-xs">
                  {item.description}
                </p>
              </div>

              <CheckCircle2
                size={15}
                className="shrink-0 text-[#0055FF]"
              />
            </motion.div>
          );
        })}
      </div>

      <div className="mt-4 flex items-center justify-between gap-2 border-t border-slate-100 pt-3">
        <span className="text-[9px] text-slate-500 sm:text-xs">
          Business-first digital architecture
        </span>

        <ShieldCheck size={16} className="text-[#0055FF]" />
      </div>
    </motion.div>
  );
};

const CompanyHero = () => {
  return (
    <section className="relative overflow-hidden bg-[#F5F7FA]">
      <div className="mx-auto max-w-[1360px] px-5 pb-10 sm:px-8 sm:pb-16 lg:pb-24">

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
            Company
          </span>
        </nav>

        <div className="grid items-center gap-7 pt-4 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20 lg:pt-6">

          {/* Hero content */}
          <div className="min-w-0">
            <Reveal>
              <span className="mb-4 inline-flex items-center gap-2 rounded-md bg-blue-50 px-2.5 py-1.5 text-[9px] font-bold uppercase tracking-[0.14em] text-[#0055FF] sm:mb-6 sm:text-xs">
                <span className="h-1.5 w-1.5 rounded-full bg-[#0055FF]" />
                Your Digital Technology Partner
              </span>
            </Reveal>

            <Reveal delay={0.1}>
              <h1 className="text-[34px] font-bold leading-[1.08] tracking-[-0.045em] text-[#101828] min-[390px]:text-[39px] sm:text-[52px] xl:text-[66px]">
                Building technology{" "}
                <span className="text-[#0055FF]">
                  around your business.
                </span>
              </h1>
            </Reveal>

            <Reveal delay={0.15}>
              <p className="mt-4 max-w-[620px] text-sm leading-[1.85] text-[#64748B] sm:mt-6 sm:text-base lg:text-lg">
                We believe technology should work for your
                business, not the other way around. At First
                Gen Digital, we bring together thoughtful
                design, modern engineering and practical
                digital strategies to create solutions that
                address real business needs.
              </p>
            </Reveal>

            <Reveal delay={0.2}>
              <div className="mt-6 flex flex-col gap-2.5 sm:mt-8 sm:flex-row sm:flex-wrap">
                <Link
                  to="/services"
                  className="group flex min-h-[46px] items-center justify-center gap-2 rounded-lg bg-[#0055FF] px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
                >
                  Explore Our Services

                  <ArrowRight
                    size={17}
                    className="transition-transform group-hover:translate-x-1"
                  />
                </Link>

                <Link
                  to="/contact"
                  className="flex min-h-[46px] items-center justify-center rounded-lg border border-slate-200 bg-white px-6 py-3 text-sm font-semibold text-[#101828] transition hover:text-[#0055FF]"
                >
                  Let's Talk
                </Link>
              </div>
            </Reveal>
          </div>

          {/* Right illustration */}
          <TechnologyDashboard />
        </div>
      </div>
    </section>
  );
};

export default CompanyHero;