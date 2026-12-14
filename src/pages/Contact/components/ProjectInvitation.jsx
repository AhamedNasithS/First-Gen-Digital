
import React from "react";
import { Link } from "react-router-dom";
import {
  ArrowUpRight,
  Wallet,
  CheckSquare,
  SlidersHorizontal,
} from "lucide-react";

import Reveal from "../../../components/common/Reveal";

const workflow = [
  {
    title: "Discovery & Requirements",
    stage: "Stage 01",
  },
  {
    title: "UI Design & Architecture",
    stage: "Stage 02",
  },
  {
    title: "Development & Delivery",
    stage: "Stage 03",
  },
];

const ProjectWorkflow = () => (
  <div className="min-w-0 rounded-xl border border-slate-200/60 bg-white p-4 shadow-sm sm:p-6">

    {/* Window heading */}
    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">

      <div className="flex items-center gap-3">

        <div className="flex gap-1.5">
          {[0, 1, 2].map((item) => (
            <span
              key={item}
              className="h-2 w-2 rounded-full bg-slate-300"
            />
          ))}
        </div>

        <span className="font-mono text-[10px] font-semibold text-slate-500">
          PROJECT_SCOPE.v2
        </span>

      </div>

      <span className="text-[9px] font-bold uppercase tracking-wide text-[#0055FF]">
        Project Workflow
      </span>

    </div>

    {/* Workflow stages */}
    <div className="mt-4 space-y-2.5">

      {workflow.map((item, index) => (
        <div
          key={item.title}
          className="flex min-w-0 items-center gap-2.5 rounded-md bg-[#F5F7FA] p-3"
        >

          <CheckSquare
            size={15}
            className="shrink-0 text-[#0055FF]"
          />

          <span className="min-w-0 flex-1 text-[11px] font-medium leading-relaxed text-[#475467]">
            {index + 1}. {item.title}
          </span>

          <span className="shrink-0 text-[9px] font-semibold text-slate-500">
            {item.stage}
          </span>

        </div>
      ))}

    </div>

    <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-4">

      <div className="flex items-center gap-2">

        <SlidersHorizontal
          size={15}
          className="text-slate-500"
        />

        <span className="text-[10px] text-slate-500">
          Customizable project scope
        </span>

      </div>

      <span className="text-[10px] font-semibold text-[#0055FF]">
        Flexible Engagement
      </span>

    </div>

  </div>
);

const ProjectInvitation = ({ onSelectEnquiry }) => {
  return (
    <section className="bg-[#F5F7FA] py-6 sm:py-10 lg:py-14">

      <div className="mx-auto max-w-[1360px] px-5 sm:px-8">

        <div className="relative isolate overflow-hidden rounded-2xl border border-slate-200/50 bg-[#F8FAFC] p-5 sm:p-8 lg:p-12">

          {/* Decorative background */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-32 -right-24 -z-10 h-80 w-80 rounded-full bg-blue-100/60"
          />

          <div className="grid items-center gap-7 lg:grid-cols-[1.4fr_1fr] lg:gap-12">

            {/* Main content */}
            <div className="min-w-0">

              <Reveal>

                <span className="inline-flex rounded-full bg-blue-100/60 px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-[#0055FF]">

                  Planning a New Project?

                </span>

                <h2 className="mt-4 max-w-3xl text-[28px] font-bold leading-[1.15] tracking-[-0.035em] text-[#101828] sm:text-[36px] lg:text-[46px]">

                  Tell us more about what you want to build.

                </h2>

                <p className="mt-4 max-w-2xl text-sm leading-[1.85] text-[#64748B] sm:text-base">

                  If you already have a website,
                  e-commerce platform, booking system,
                  automation or custom software requirement
                  in mind, our enquiry form will help us
                  understand your needs in greater detail.

                </p>

              </Reveal>

              <Reveal delay={0.1}>

                <div className="mt-6 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap">

                  <button
                    type="button"
                    onClick={() =>
                      onSelectEnquiry("New Project")
                    }
                    className="group flex min-h-[46px] items-center justify-center gap-2 rounded-lg bg-[#0055FF] px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
                  >

                    Start a Project

                    <ArrowUpRight
                      size={17}
                      className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    />

                  </button>

                  <Link
                    to="/pricing"
                    className="flex min-h-[46px] items-center justify-center gap-2 rounded-lg border border-slate-200/50 bg-white px-5 py-3 text-sm font-semibold text-[#101828] transition hover:text-[#0055FF]"
                  >

                    Explore Pricing

                    <Wallet size={17} />

                  </Link>

                </div>

              </Reveal>

            </div>

            {/* Technical preview */}
            <Reveal direction="right">

              <ProjectWorkflow />

            </Reveal>

          </div>

        </div>

      </div>

    </section>
  );
};

export default ProjectInvitation;