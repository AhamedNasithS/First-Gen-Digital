
import React from "react";
import { Link } from "react-router-dom";
import {
  Search,
  Layers,
  Code2,
  Rocket,
  CheckCircle2,
  ArrowRight,
  Workflow,
} from "lucide-react";

import Reveal from "../../../components/common/Reveal";

const approachSteps = [
  {
    number: "01",
    icon: Search,
    title: "Understand Your Business",
    dashboardTitle: "Requirements & Discovery",
    description:
      "We start by understanding your business, challenges, target audience and what you want to achieve.",
    tags: ["Business Goals", "Requirements"],
  },
  {
    number: "02",
    icon: Layers,
    title: "Choose the Right Solution",
    dashboardTitle: "Solution Planning",
    description:
      "We identify the right technologies, features and development approach based on your actual business needs.",
    tags: ["Architecture", "Planning"],
  },
  {
    number: "03",
    icon: Code2,
    title: "Design & Develop",
    dashboardTitle: "Design & Development",
    description:
      "We transform the agreed requirements into intuitive interfaces and reliable, maintainable digital solutions.",
    tags: ["UI/UX", "Engineering"],
  },
  {
    number: "04",
    icon: Rocket,
    title: "Deliver & Support",
    dashboardTitle: "Delivery & Support",
    description:
      "We prepare your solution for launch and provide technical guidance and ongoing support where required.",
    tags: ["Deployment", "Support"],
  },
];

const ApproachDashboard = () => {
  return (
    <div className="rounded-2xl border border-slate-100 bg-[#F5F7FA] p-5 lg:p-7">

      {/* Dashboard heading */}
      <div className="mb-5 flex items-center justify-between gap-3">

        <div>
          <span className="text-[10px] font-bold uppercase tracking-wider text-[#0055FF]">
            Project Workflow
          </span>

          <h3 className="mt-1 text-base font-bold text-[#101828]">
            Development Overview
          </h3>
        </div>

        <Workflow
          size={21}
          strokeWidth={1.8}
          className="text-slate-400"
        />

      </div>

      {/* Workflow cards */}
      <div className="space-y-3">

        {approachSteps.map((step, index) => (
          <Reveal
            key={step.number}
            delay={index * 0.08}
          >

            <article className="rounded-xl border border-slate-200/50 bg-white p-4 transition hover:border-blue-200 hover:shadow-sm">

              <div className="flex items-center justify-between gap-3">

                <h4 className="text-sm font-semibold text-[#101828]">
                  {step.dashboardTitle}
                </h4>

                <CheckCircle2
                  size={16}
                  className="shrink-0 text-[#0055FF]"
                />

              </div>

              <p className="mt-2 text-xs leading-relaxed text-[#64748B]">
                {step.description}
              </p>

              <div className="mt-3 flex flex-wrap gap-2">

                {step.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded bg-[#F5F7FA] px-2 py-1 text-[10px] font-medium text-slate-500"
                  >
                    {tag}
                  </span>
                ))}

              </div>

            </article>

          </Reveal>
        ))}

      </div>

      {/* Dashboard footer */}
      <div className="mt-5 flex items-center justify-between gap-3 border-t border-slate-200 pt-4">

        <span className="text-[11px] text-slate-500">
          Structured development workflow
        </span>

        <span className="text-[10px] font-semibold text-[#0055FF]">
          Process Preview
        </span>

      </div>

    </div>
  );
};

const Approach = () => {
  return (
    <section
      id="approach"
      className="bg-white py-10 sm:py-16 lg:py-24"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8">

        <div className="grid items-center gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">

          {/* Desktop dashboard */}
          <Reveal
            direction="left"
            className="hidden lg:block"
          >
            <ApproachDashboard />
          </Reveal>

          {/* Main content */}
          <div className="min-w-0">

            <Reveal>

              <span className="mb-3 inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.18em] text-[#0055FF] sm:text-xs">

                <span className="h-1.5 w-1.5 rounded-full bg-[#0055FF]" />

                Our Approach

              </span>

              <h2 className="text-[29px] font-bold leading-[1.15] tracking-[-0.035em] text-[#101828] sm:text-[38px] lg:text-[46px]">
                Understand first. Build with purpose.
              </h2>

              <p className="mt-4 text-[13px] leading-[1.8] text-[#64748B] sm:text-base">
                Every successful digital solution begins
                with understanding the problem. Our approach
                keeps your business objectives at the center
                of every development decision.
              </p>

            </Reveal>

            {/* Responsive development stages */}
            <div className="relative mt-6 space-y-6 sm:mt-8">

              {/* Mobile timeline line */}
              <div
                aria-hidden="true"
                className="absolute bottom-10 left-[17px] top-5 w-px bg-blue-200 lg:hidden"
              />

              {approachSteps.map((step, index) => {
                const Icon = step.icon;

                return (
                  <Reveal
                    key={step.number}
                    delay={index * 0.08}
                  >

                    <div className="relative flex items-start gap-3 sm:gap-4">

                      {/* Mobile number */}
                      <div className="relative z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-4 border-white bg-[#0055FF] text-[10px] font-bold text-white lg:hidden">
                        {step.number}
                      </div>

                      {/* Desktop icon */}
                      <div className="hidden h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-[#0055FF] lg:flex">

                        <Icon size={22} strokeWidth={1.8} />

                      </div>

                      <div className="min-w-0 flex-1 pt-1">

                        <h3 className="text-sm font-bold leading-snug text-[#101828] sm:text-base">
                          {step.title}
                        </h3>

                        <p className="mt-2 text-xs leading-[1.8] text-[#64748B] sm:text-sm">
                          {step.description}
                        </p>

                      </div>

                    </div>

                  </Reveal>
                );
              })}

            </div>

            <Reveal delay={0.2}>

              <Link
                to="/contact"
                className="group mt-7 inline-flex items-center gap-2 text-xs font-semibold text-[#0055FF] sm:text-sm"
              >

                Discuss Your Requirements

                <ArrowRight
                  size={16}
                  className="transition-transform group-hover:translate-x-1"
                />

              </Link>

            </Reveal>

          </div>
        </div>
      </div>
    </section>
  );
};

export default Approach;