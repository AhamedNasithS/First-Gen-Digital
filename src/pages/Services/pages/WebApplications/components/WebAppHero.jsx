
import React from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  ChevronRight,
  Code2,
  Layers,
  Workflow,
  ShieldCheck,
  LayoutDashboard,
  Users,
  CalendarDays,
  BarChart3,
  CheckCircle2,
} from "lucide-react";

import Reveal from "../../../../../components/common/Reveal";

const highlights = [
  { icon: Code2, title: "Custom Development" },
  { icon: Workflow, title: "Connected Workflows" },
  { icon: Layers, title: "Scalable Architecture" },
  { icon: ShieldCheck, title: "Secure Development" },
];

const modules = [
  {
    icon: Users,
    title: "Customer Management",
    description: "Organized business records",
  },
  {
    icon: Workflow,
    title: "Business Workflows",
    description: "Connected operations",
  },
  {
    icon: CalendarDays,
    title: "Appointments",
    description: "Scheduling and management",
  },
  {
    icon: BarChart3,
    title: "Reports & Analytics",
    description: "Business insights",
  },
];

const ApplicationPreview = () => (
  <div className="relative min-w-0">

    <div
      aria-hidden="true"
      className="pointer-events-none absolute -inset-6 rounded-full bg-blue-100/50 blur-[80px]"
    />

    <div className="relative overflow-hidden rounded-xl border border-slate-200 bg-white p-3 shadow-xl sm:rounded-2xl sm:p-5 lg:p-6">

      {/* Browser header */}
      <div className="flex items-center justify-between gap-2 border-b border-slate-100 pb-3">

        <div className="flex gap-1.5">
          <span className="h-1.5 w-1.5 rounded-full bg-red-400" />
          <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
        </div>

        <span className="text-[9px] font-semibold uppercase tracking-wide text-slate-500 sm:text-xs">
          Business Operations Platform
        </span>

        <LayoutDashboard
          size={16}
          className="shrink-0 text-[#0055FF]"
        />

      </div>

      {/* Application overview */}
      <div className="mt-4 grid grid-cols-3 gap-2 sm:gap-3">

        {[
          { title: "Workflows", value: "Connected" },
          { title: "Operations", value: "Organized" },
          { title: "Modules", value: "Flexible" },
        ].map((item) => (
          <div
            key={item.title}
            className="min-w-0 rounded-lg bg-[#F5F7FA] p-2.5 sm:p-4"
          >
            <span className="text-[9px] text-slate-500 sm:text-xs">
              {item.title}
            </span>

            <h3 className="mt-2 break-words text-xs font-bold text-[#101828] sm:text-lg">
              {item.value}
            </h3>

            <div className="mt-3 h-1 rounded-full bg-blue-100">
              <div className="h-full w-3/4 rounded-full bg-[#0055FF]" />
            </div>
          </div>
        ))}

      </div>

      {/* Module list */}
      <div className="mt-5 rounded-lg border border-slate-100 bg-[#F5F7FA] p-3 sm:p-4">

        <div className="mb-3 flex items-center justify-between gap-2">

          <h3 className="text-xs font-bold text-[#101828] sm:text-sm">
            Application Modules
          </h3>

          <span className="rounded bg-blue-50 px-2 py-1 text-[9px] font-semibold text-[#0055FF]">
            Concept Preview
          </span>

        </div>

        <div className="space-y-2">

          {modules.map((item, index) => {
            const Icon = item.icon;

            return (
              <Reveal key={item.title} delay={index * 0.06}>

                <div className="flex min-w-0 items-center gap-2.5 rounded-lg bg-white p-2.5 sm:p-3">

                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-blue-50 text-[#0055FF] sm:h-10 sm:w-10">

                    <Icon size={18} strokeWidth={1.8} />

                  </div>

                  <div className="min-w-0 flex-1">

                    <h4 className="text-[11px] font-semibold text-[#101828] sm:text-sm">
                      {item.title}
                    </h4>

                    <p className="mt-1 text-[9px] text-slate-500 sm:text-xs">
                      {item.description}
                    </p>

                  </div>

                  <CheckCircle2
                    size={15}
                    className="shrink-0 text-[#0055FF]"
                  />

                </div>

              </Reveal>
            );
          })}

        </div>
      </div>

      <div className="mt-4 flex items-center gap-2 text-[10px] text-slate-500 sm:text-xs">

        <ShieldCheck size={15} className="text-[#0055FF]" />

        Software designed around your business.

      </div>

    </div>
  </div>
);

const WebAppHero = () => {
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
            Custom Web Applications
          </span>
        </nav>

        <div className="grid items-center gap-8 py-4 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:py-8">

          {/* Main content */}
          <div className="min-w-0">

            <Reveal>
              <span className="mb-4 inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.16em] text-[#0055FF] sm:text-xs">

                <span className="h-1.5 w-1.5 rounded-full bg-[#0055FF]" />

                Custom Software Development

              </span>

              <h1 className="text-[34px] font-bold leading-[1.08] tracking-[-0.045em] text-[#101828] min-[390px]:text-[39px] sm:text-[52px] xl:text-[64px]">

                Software built around the way your business works.

              </h1>
            </Reveal>

            <Reveal delay={0.1}>

              <p className="mt-4 max-w-xl text-sm leading-[1.85] text-[#64748B] sm:mt-6 sm:text-lg">

                Replace disconnected tools and manual processes
                with custom web applications designed around your
                business operations, users and growth requirements.

              </p>

            </Reveal>

            <Reveal delay={0.2}>

              <div className="mt-6 flex flex-col gap-2.5 sm:mt-8 sm:flex-row sm:flex-wrap">

                <Link
                  to="/contact"
                  state={{ service: "Custom Web Applications" }}
                  className="group flex min-h-[46px] items-center justify-center gap-2 rounded-lg bg-[#0055FF] px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
                >

                  Discuss Your Application

                  <ArrowRight
                    size={17}
                    className="transition-transform group-hover:translate-x-1"
                  />

                </Link>

                <button
                  type="button"
                  onClick={() =>
                    document
                      .getElementById("software-solutions")
                      ?.scrollIntoView({
                        behavior: window.matchMedia(
                          "(prefers-reduced-motion: reduce)"
                        ).matches
                          ? "instant"
                          : "smooth",
                      })
                  }
                  className="flex min-h-[46px] items-center justify-center rounded-lg border border-slate-200 bg-white px-6 py-3 text-sm font-semibold text-[#101828] transition hover:text-[#0055FF]"
                >

                  Explore Solutions

                </button>

              </div>

            </Reveal>

          </div>

          <Reveal direction="right">
            <ApplicationPreview />
          </Reveal>

        </div>

        {/* Capability highlights */}
        <div className="mt-6 grid grid-cols-2 gap-2.5 sm:gap-4 lg:mt-10 lg:grid-cols-4">

          {highlights.map((item, index) => {
            const Icon = item.icon;

            return (
              <Reveal
                key={item.title}
                delay={index * 0.07}
                className="h-full"
              >

                <div className="flex h-full items-center gap-2.5 rounded-lg border border-slate-100 bg-white p-3 sm:p-4">

                  <Icon
                    size={19}
                    className="shrink-0 text-[#0055FF]"
                  />

                  <span className="text-[11px] font-semibold leading-snug text-[#475467] sm:text-sm">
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

export default WebAppHero;