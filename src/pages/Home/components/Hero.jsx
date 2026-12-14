
import React from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Activity,
  Zap,
  Layers,
  ShieldCheck,
  Globe,
} from "lucide-react";

import Reveal from "../../../components/common/Reveal";

const highlights = [
  { icon: Zap, title: "Performance-focused engineering" },
  { icon: Layers, title: "Scalable digital solutions" },
  { icon: ShieldCheck, title: "Reliable technology partner" },
];

const HeroDashboard = () => {
  const reduceMotion = useReducedMotion();

  const chartPath =
    "M0 120 C35 120 40 75 75 85 S125 120 155 65 S205 95 245 70 S300 100 335 30 S400 65 440 20";

  return (
    <div className="relative min-w-0">

      <div className="pointer-events-none absolute -inset-5 rounded-full bg-blue-100/40 blur-[70px]" />

      <motion.div
        initial={reduceMotion ? false : { opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="relative rounded-xl border border-slate-200 bg-white p-3 shadow-xl sm:rounded-2xl sm:p-5 lg:p-6"
      >

        {/* Dashboard navigation */}
        <div className="flex items-center justify-between gap-2 border-b border-slate-100 pb-3">

          <div className="flex items-center gap-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-red-500" />
            <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />

            <span className="ml-1 text-[9px] font-medium text-slate-500 sm:text-xs">
              Digital Workspace
            </span>
          </div>

          <div className="flex items-center gap-1 rounded bg-blue-50 px-2 py-1 text-[8px] font-semibold text-[#0055FF] sm:text-[10px]">
            <Activity size={11} />
            System Preview
          </div>
        </div>

        {/* Overview */}
        <div className="my-3 grid grid-cols-2 gap-2 sm:my-5 sm:gap-3">
          {[
            {
              label: "Platform Status",
              value: "Operational",
              detail: "System Preview",
            },
            {
              label: "Infrastructure",
              value: "Optimized",
              detail: "Performance Focused",
            },
          ].map((item) => (
            <div
              key={item.label}
              className="min-w-0 rounded-lg bg-[#F5F7FA] p-3 sm:p-4"
            >
              <p className="text-[8px] font-semibold uppercase tracking-wide text-slate-500 sm:text-[10px]">
                {item.label}
              </p>

              <h3 className="mt-1.5 text-sm font-bold tracking-tight text-[#101828] sm:text-xl">
                {item.value}
              </h3>

              <p className="mt-1 text-[9px] text-[#0055FF] sm:text-xs">
                {item.detail}
              </p>
            </div>
          ))}
        </div>

        {/* Responsive chart */}
        <div className="rounded-lg bg-[#F5F7FA] p-3 sm:p-5 lg:bg-[#0D1422]">

          <div className="flex items-center justify-between gap-2">

            <div>
              <p className="text-[9px] text-slate-500 sm:text-xs lg:text-slate-400">
                Performance Overview
              </p>

              <h4 className="mt-1 text-sm font-bold text-[#101828] sm:text-lg lg:text-white">
                Digital Growth
              </h4>
            </div>

            <ArrowUpRight
              size={18}
              className="text-[#0055FF] lg:text-blue-400"
            />
          </div>

          <svg
            viewBox="0 0 440 145"
            className="mt-3 w-full sm:mt-5"
            aria-hidden="true"
          >
            <defs>
              <linearGradient
                id="homeHeroGradient"
                x1="0"
                y1="0"
                x2="0"
                y2="1"
              >
                <stop offset="0%" stopColor="#0055FF" stopOpacity=".25" />
                <stop offset="100%" stopColor="#0055FF" stopOpacity="0" />
              </linearGradient>
            </defs>

            {[30, 60, 90, 120].map((y) => (
              <line
                key={y}
                x1="0"
                y1={y}
                x2="440"
                y2={y}
                stroke="#94a3b8"
                strokeOpacity=".2"
                strokeDasharray="4 6"
              />
            ))}

            <path
              d={`${chartPath} L440 145 L0 145 Z`}
              fill="url(#homeHeroGradient)"
            />

            <motion.path
              initial={reduceMotion ? false : { pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: reduceMotion ? 0 : 1.6 }}
              d={chartPath}
              fill="none"
              stroke="#337DFF"
              strokeWidth="3"
              strokeLinecap="round"
            />
          </svg>

          <div className="mt-2 flex justify-between text-[8px] text-slate-500 sm:text-[10px]">
            {["MON", "TUE", "WED", "THU", "FRI", "SAT"].map(
              (day) => <span key={day}>{day}</span>
            )}
          </div>
        </div>

        {/* Bottom card */}
        <div className="mt-3 flex items-center gap-3 rounded-lg bg-[#F5F7FA] p-3 sm:mt-4">

          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-[#0055FF] text-white sm:h-10 sm:w-10">
            <Globe size={18} />
          </div>

          <div className="min-w-0 flex-1">
            <p className="text-[11px] font-semibold text-[#101828] sm:text-sm">
              Connected Digital Ecosystem
            </p>

            <p className="mt-0.5 text-[9px] text-slate-500 sm:text-xs">
              Websites, applications and integrations
            </p>
          </div>

          <ArrowUpRight size={15} className="shrink-0 text-slate-400" />
        </div>
      </motion.div>
    </div>
  );
};

const Hero = () => {
  return (
    <section className="relative overflow-hidden bg-[#F5F7FA]">

      <div className="mx-auto max-w-[1360px] px-5 pb-6 pt-10 sm:px-8 sm:pb-10 sm:pt-16">

        <div className="grid min-w-0 items-center gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">

          {/* Hero text */}
          <div className="min-w-0">

            <Reveal>
              <span className="mb-4 inline-flex items-center gap-2 text-[9px] font-bold uppercase tracking-[0.16em] text-[#0055FF] sm:mb-6 sm:text-xs">
                <span className="h-1.5 w-1.5 rounded-full bg-[#0055FF]" />
                Your Technology Partner
              </span>
            </Reveal>

            <Reveal delay={0.1}>
              <h1 className="text-[34px] font-bold leading-[1.08] tracking-[-0.045em] text-[#101828] min-[390px]:text-[39px] sm:text-[52px] xl:text-[68px]">
                Building{" "}
                <span className="text-[#0055FF]">
                  digital experiences
                </span>{" "}
                that move businesses forward.
              </h1>
            </Reveal>

            <Reveal delay={0.15}>
              <p className="mt-4 max-w-[600px] text-[13px] leading-[1.8] text-[#64748B] sm:mt-6 sm:text-base lg:text-lg">
                We build modern websites, powerful web
                applications and connected digital solutions
                that help businesses grow, operate smarter
                and create meaningful customer experiences.
              </p>
            </Reveal>

            <Reveal delay={0.2}>
              <div className="mt-6 grid grid-cols-1 gap-2.5 sm:mt-8 sm:flex sm:flex-wrap sm:gap-3">

                <Link
                  to="/contact"
                  className="group flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#0055FF] px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700 sm:px-6 sm:py-4"
                >
                  Start Your Project

                  <ArrowRight
                    size={16}
                    className="transition-transform group-hover:translate-x-1"
                  />
                </Link>

                <Link
                  to="/services"
                  className="flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-[#101828] transition hover:text-[#0055FF] sm:px-6 sm:py-4"
                >
                  Explore Services
                  <ArrowUpRight size={16} />
                </Link>

              </div>
            </Reveal>
          </div>

          {/* Dashboard */}
          <HeroDashboard />
        </div>

        {/* Mobile compact highlights */}
        <div className="mt-6 grid gap-2 border-t border-slate-200 pt-4 sm:mt-10 sm:grid-cols-3 sm:gap-4 lg:mt-16">

          {highlights.map((item, index) => {
            const Icon = item.icon;

            return (
              <Reveal key={item.title} delay={index * 0.08}>
                <div className="flex items-center gap-2.5 rounded-lg bg-white/60 p-2.5 sm:justify-center sm:p-4">

                  <Icon
                    size={17}
                    className="shrink-0 text-[#0055FF]"
                  />

                  <span className="text-[11px] font-medium text-[#475467] sm:text-xs lg:text-sm">
                    {item.title}
                  </span>

                </div>
              </Reveal>
            );
          })}

        </div>
      </div>
    </section>
  );
};

export default Hero;