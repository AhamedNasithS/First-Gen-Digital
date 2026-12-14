
import React from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Monitor,
  Code2,
  Workflow,
  TrendingUp,
  Layers,
} from "lucide-react";

import Reveal from "../../../components/common/Reveal";

const capabilities = [
  {
    icon: Monitor,
    title: "Modern Web Experiences",
    description: "Responsive, performance-focused websites",
    category: "Frontend",
  },
  {
    icon: Code2,
    title: "Custom Web Applications",
    description: "Scalable business applications",
    category: "Full Stack",
  },
  {
    icon: Workflow,
    title: "Automation & Integrations",
    description: "Connected systems and smarter workflows",
    category: "Automation",
  },
  {
    icon: TrendingUp,
    title: "Digital Growth Solutions",
    description: "SEO, analytics and digital marketing",
    category: "Growth",
  },
];

const About = () => {
  return (
    <section
      id="about"
      className="bg-white py-10 sm:py-16 lg:py-24"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8">

        <div className="grid items-center gap-7 lg:grid-cols-2 lg:gap-20">

          {/* Company introduction */}
          <div>

            <Reveal>
              <span className="mb-3 inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.18em] text-[#0055FF] sm:mb-5 sm:text-xs">
                <span className="h-1.5 w-1.5 rounded-full bg-[#0055FF]" />
                About Us
              </span>

              <h2 className="text-[29px] font-bold leading-[1.15] tracking-[-0.035em] text-[#101828] sm:text-[38px] lg:text-[46px]">
                Technology with a purpose.
              </h2>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="mt-4 space-y-3 text-[13px] leading-[1.8] text-[#64748B] sm:mt-5 sm:text-base">

                <p>
                  At First Gen Digital, we believe technology
                  should solve real problems, create meaningful
                  experiences and help businesses move forward.
                </p>

                <p>
                  From modern websites and custom applications
                  to automation and digital marketing, we bring
                  strategy and engineering together to deliver
                  practical digital solutions.
                </p>

              </div>
            </Reveal>

            <Reveal delay={0.2}>
              <div className="relative mt-5 overflow-hidden rounded-lg bg-[#F5F7FA] p-4 sm:mt-7 sm:rounded-xl sm:p-6">

                <div className="absolute left-0 top-4 h-7 w-[3px] rounded-r bg-[#0055FF]" />

                <h3 className="text-sm font-bold text-[#101828] sm:text-base">
                  Built around your business.
                </h3>

                <p className="mt-2 text-xs leading-[1.8] text-[#64748B] sm:text-sm">
                  Every business is different. We focus on
                  understanding your goals before building
                  the right technology, delivering long-term
                  value beyond development.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.25}>
              <Link
                to="/company"
                className="group mt-5 inline-flex items-center gap-2 text-xs font-semibold text-[#0055FF] sm:mt-7 sm:text-sm"
              >
                Learn More About Us

                <ArrowRight
                  size={15}
                  className="transition-transform group-hover:translate-x-1"
                />
              </Link>
            </Reveal>
          </div>

          {/* Technology overview */}
          <Reveal direction="right">
            <div className="rounded-xl border border-slate-100 bg-[#F5F7FA] p-3 sm:rounded-2xl sm:p-6 lg:p-7">

              <div className="mb-3 flex items-center justify-between gap-2 sm:mb-5">

                <div className="flex items-center gap-2">
                  <Layers
                    size={15}
                    className="shrink-0 text-[#0055FF]"
                  />

                  <span className="text-[9px] font-bold uppercase tracking-wide text-slate-500 sm:text-xs">
                    Technology Ecosystem
                  </span>
                </div>

                <span className="rounded bg-blue-100 px-2 py-1 text-[8px] font-semibold uppercase text-[#0055FF] sm:text-[10px]">
                  Connected
                </span>

              </div>

              <div className="space-y-2 sm:space-y-3">

                {capabilities.map((item, index) => {
                  const Icon = item.icon;

                  return (
                    <Reveal
                      key={item.title}
                      delay={index * 0.08}
                    >
                      <div className="group flex items-center gap-2.5 rounded-lg border border-slate-200/60 bg-white p-2.5 transition hover:border-blue-200 sm:gap-3 sm:rounded-xl sm:p-4">

                        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-slate-100 text-[#0055FF] sm:h-11 sm:w-11">
                          <Icon
                            size={17}
                            strokeWidth={1.8}
                          />
                        </div>

                        <div className="min-w-0 flex-1">
                          <h3 className="text-[11px] font-semibold leading-snug text-[#101828] sm:text-sm">
                            {item.title}
                          </h3>

                          <p className="mt-1 text-[10px] leading-relaxed text-[#64748B] sm:text-xs">
                            {item.description}
                          </p>

                          <span className="mt-1.5 inline-block rounded bg-blue-50 px-1.5 py-0.5 text-[8px] font-medium text-[#0055FF] sm:hidden">
                            {item.category}
                          </span>
                        </div>

                        <span className="hidden shrink-0 rounded-md bg-blue-50 px-2.5 py-1.5 text-[10px] font-semibold text-[#0055FF] sm:block">
                          {item.category}
                        </span>

                      </div>
                    </Reveal>
                  );
                })}

              </div>
            </div>
          </Reveal>

        </div>
      </div>
    </section>
  );
};

export default About;
