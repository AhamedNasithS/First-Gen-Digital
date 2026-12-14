
import React from "react";
import { Link } from "react-router-dom";
import {
  Search,
  Code2,
  KeyRound,
  ClipboardList,
  CheckCircle2,
  ArrowRight,
} from "lucide-react";

import Reveal from "../../../../../components/common/Reveal";

const assessmentSteps = [
  {
    icon: Search,
    title: "Website Assessment",
    description:
      "Review your existing website, functionality, performance and reported technical concerns.",
  },
  {
    icon: Code2,
    title: "Technology Compatibility",
    description:
      "Understand your website's technology stack, dependencies and maintainability.",
  },
  {
    icon: KeyRound,
    title: "Access & Configuration",
    description:
      "Identify the authorized source code, hosting and administration access required for maintenance.",
  },
  {
    icon: ClipboardList,
    title: "Maintenance Planning",
    description:
      "Define suitable maintenance coverage, initial improvements and ongoing support requirements.",
  },
];

const highlights = [
  "Websites developed by other agencies",
  "Existing React and JavaScript websites",
  "Business and corporate websites",
  "Supported custom web applications",
];

const ExistingWebsiteSupport = () => {
  return (
    <section
      id="existing-website-support"
      className="bg-white py-10 sm:py-16 lg:py-24"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8">

        <div className="grid items-center gap-7 lg:grid-cols-2 lg:gap-16">

          {/* Main content */}
          <div className="min-w-0">

            <Reveal>

              <span className="mb-3 inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.18em] text-[#0055FF] sm:text-xs">
                <span className="h-1.5 w-1.5 rounded-full bg-[#0055FF]" />
                Existing Website Support
              </span>

              <h2 className="text-[29px] font-bold leading-[1.15] tracking-[-0.035em] text-[#101828] sm:text-[38px] lg:text-[46px]">
                You don't need a new website to receive professional support.
              </h2>

              <p className="mt-4 text-sm leading-[1.8] text-[#64748B] sm:text-base">
                Already have a website? We can assess your
                existing digital platform and identify
                practical maintenance options without
                unnecessarily rebuilding your entire website.
              </p>

            </Reveal>

            <Reveal delay={0.1}>

              <ul className="mt-5 space-y-3">

                {highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-xs leading-relaxed text-[#475467] sm:text-sm"
                  >
                    <CheckCircle2
                      size={16}
                      className="mt-0.5 shrink-0 text-[#0055FF]"
                    />

                    {item}
                  </li>
                ))}

              </ul>

            </Reveal>

            {/* Desktop CTA */}
            <Reveal className="mt-6 hidden lg:block">

              <Link
                to="/contact"
                state={{
                  service: "Maintenance & Support",
                  requirement: "Existing Website Assessment",
                }}
                className="group inline-flex min-h-[46px] items-center gap-2 rounded-lg bg-[#0055FF] px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
              >
                Request Website Assessment

                <ArrowRight
                  size={16}
                  className="transition-transform group-hover:translate-x-1"
                />
              </Link>

            </Reveal>

          </div>

          {/* Assessment steps */}
          <div className="space-y-3">

            {assessmentSteps.map((item, index) => {
              const Icon = item.icon;

              return (
                <Reveal
                  key={item.title}
                  delay={index * 0.08}
                >

                  <article className="group flex min-w-0 items-start gap-3 rounded-xl border border-slate-100 bg-[#F5F7FA] p-4 transition-all hover:border-blue-200 hover:shadow-md sm:gap-4 sm:p-6">

                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-blue-100/60 text-[#0055FF]">
                      <Icon size={22} strokeWidth={1.8} />
                    </div>

                    <div className="min-w-0 flex-1">

                      <h3 className="text-sm font-bold text-[#101828] sm:text-base">
                        {item.title}
                      </h3>

                      <p className="mt-2 text-xs leading-[1.8] text-[#64748B] sm:text-sm">
                        {item.description}
                      </p>

                    </div>

                    <span className="hidden text-xs font-semibold text-slate-400 sm:block">
                      0{index + 1}
                    </span>

                  </article>

                </Reveal>
              );
            })}

          </div>

          {/* Mobile CTA */}
          <div className="lg:hidden">

            <Link
              to="/contact"
              state={{
                service: "Maintenance & Support",
                requirement: "Existing Website Assessment",
              }}
              className="flex min-h-[46px] w-full items-center justify-center gap-2 rounded-lg bg-[#0055FF] px-4 py-3 text-xs font-semibold text-white"
            >
              Request Website Assessment
              <ArrowRight size={16} />
            </Link>

          </div>

        </div>

        <Reveal className="mt-6">

          <p className="text-xs leading-[1.8] text-slate-500">
            Existing websites require an initial technical
            assessment. Support depends on available
            documentation, authorized access, technology
            compatibility and the condition of the codebase.
          </p>

        </Reveal>

      </div>
    </section>
  );
};

export default ExistingWebsiteSupport;