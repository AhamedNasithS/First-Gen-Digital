
import React from "react";
import {
  Monitor,
  Code2,
  Database,
  Workflow,
  Layers,
  ArrowDownUp,
  CheckCircle2,
} from "lucide-react";

import Reveal from "../../../../../components/common/Reveal";

const architectureLayers = [
  {
    icon: Monitor,
    number: "01",
    title: "Presentation Layer",
    description:
      "Responsive user interfaces, administration dashboards and reusable application components.",
    technologies: ["React.js", "Next.js", "Tailwind CSS"],
  },
  {
    icon: Code2,
    number: "02",
    title: "Application Layer",
    description:
      "Business rules, authentication, authorization and application functionality.",
    technologies: ["Node.js", "Express.js", "REST APIs"],
  },
  {
    icon: Database,
    number: "03",
    title: "Data Layer",
    description:
      "Structured data models, application records and controlled database access.",
    technologies: ["PostgreSQL", "MongoDB", "Prisma"],
  },
  {
    icon: Workflow,
    number: "04",
    title: "Integration Layer",
    description:
      "Connected external platforms, automated workflows and supported third-party services.",
    technologies: ["Webhooks", "External APIs", "Socket.IO"],
  },
];

const principles = [
  "Modular and reusable application components",
  "Clear separation of application responsibilities",
  "Structured business logic and data management",
  "Flexible API-based integrations",
  "Maintainable foundations for future improvements",
];

const SoftwareArchitecture = () => {
  return (
    <section
      id="software-architecture"
      className="bg-white py-10 sm:py-16 lg:py-24"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8">

        <div className="grid items-center gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">

          {/* Main content */}
          <div className="min-w-0">

            <Reveal>
              <span className="mb-3 inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.18em] text-[#0055FF] sm:text-xs">
                <span className="h-1.5 w-1.5 rounded-full bg-[#0055FF]" />
                Software Architecture
              </span>

              <h2 className="text-[29px] font-bold leading-[1.15] tracking-[-0.035em] text-[#101828] sm:text-[38px] lg:text-[46px]">
                Structured software. Designed for maintainability.
              </h2>

              <p className="mt-4 text-sm leading-[1.85] text-[#64748B] sm:text-base">
                We design applications with clear architecture,
                organized responsibilities and maintainable
                development practices, creating foundations
                that can evolve alongside your business.
              </p>
            </Reveal>

            <Reveal delay={0.1}>
              <ul className="mt-6 space-y-3.5">

                {principles.map((item) => (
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

            <Reveal className="mt-6">
              <div className="flex items-start gap-3 rounded-lg border-l-2 border-[#0055FF] bg-[#F5F7FA] p-4">

                <Layers
                  size={20}
                  className="shrink-0 text-[#0055FF]"
                />

                <p className="text-xs leading-[1.8] text-[#64748B] sm:text-sm">
                  The architecture is selected based on your
                  application's complexity, expected usage,
                  security requirements and future plans.
                </p>

              </div>
            </Reveal>

          </div>

          {/* Architecture diagram */}
          <div className="min-w-0 rounded-xl border border-slate-200/50 bg-[#F5F7FA] p-3 sm:p-5 lg:rounded-2xl lg:p-6">

            <div className="mb-4 flex flex-wrap items-center justify-between gap-2">

              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 sm:text-xs">
                Application Architecture
              </span>

              <span className="rounded bg-blue-100/60 px-2 py-1 text-[9px] font-semibold text-[#0055FF]">
                Concept Model
              </span>

            </div>

            {architectureLayers.map((layer, index) => {
              const Icon = layer.icon;

              return (
                <React.Fragment key={layer.number}>

                  <Reveal delay={index * 0.08}>

                    <article className="group rounded-lg border border-slate-200/60 bg-white p-3.5 transition-all duration-300 hover:border-blue-200 hover:shadow-md sm:p-5">

                      <div className="flex items-start gap-3">

                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-[#0055FF] sm:h-12 sm:w-12">

                          <Icon size={23} strokeWidth={1.8} />

                        </div>

                        <div className="min-w-0 flex-1">

                          <div className="flex flex-wrap items-center justify-between gap-2">

                            <h3 className="text-sm font-bold text-[#101828] sm:text-base">
                              {layer.title}
                            </h3>

                            <span className="text-[10px] font-semibold text-[#0055FF]">
                              {layer.number}
                            </span>

                          </div>

                          <p className="mt-2 text-xs leading-[1.75] text-[#64748B]">
                            {layer.description}
                          </p>

                          <div className="mt-3 flex flex-wrap gap-1.5">

                            {layer.technologies.map((technology) => (
                              <span
                                key={technology}
                                className="rounded bg-[#F5F7FA] px-2 py-1 text-[10px] font-medium text-slate-600"
                              >
                                {technology}
                              </span>
                            ))}

                          </div>

                        </div>

                      </div>

                    </article>

                  </Reveal>

                  {index !== architectureLayers.length - 1 && (
                    <div
                      aria-hidden="true"
                      className="flex justify-center py-2 text-[#0055FF]"
                    >
                      <ArrowDownUp size={17} />
                    </div>
                  )}

                </React.Fragment>
              );
            })}

            <p className="mt-4 text-[10px] leading-relaxed text-slate-500">
              Illustrative architecture. Actual technologies
              and layers depend on the project requirements.
            </p>

          </div>

        </div>
      </div>
    </section>
  );
};

export default SoftwareArchitecture;
