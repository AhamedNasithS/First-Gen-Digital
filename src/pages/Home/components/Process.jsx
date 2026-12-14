
import React from "react";
import {
  Search,
  ClipboardList,
  PenTool,
  Code2,
  ShieldCheck,
  Rocket,
} from "lucide-react";

import Reveal from "../../../components/common/Reveal";

const processSteps = [
  {
    number: "01",
    icon: Search,
    title: "Discovery",
    description:
      "Understand your business, audience, requirements and project goals.",
  },
  {
    number: "02",
    icon: ClipboardList,
    title: "Strategy & Planning",
    description:
      "Define the project scope, technology, architecture and development roadmap.",
  },
  {
    number: "03",
    icon: PenTool,
    title: "UI/UX Design",
    description:
      "Create intuitive, responsive interfaces aligned with your brand identity.",
  },
  {
    number: "04",
    icon: Code2,
    title: "Development",
    description:
      "Transform approved designs into functional, scalable digital products.",
  },
  {
    number: "05",
    icon: ShieldCheck,
    title: "Testing & Quality",
    description:
      "Validate functionality, responsiveness, performance and user experience.",
  },
  {
    number: "06",
    icon: Rocket,
    title: "Launch & Support",
    description:
      "Deploy your solution and provide assistance for continued improvement.",
  },
];

const Process = () => {
  return (
    <section
      id="process"
      className="bg-white py-10 sm:py-16 lg:py-24"
    >

      <div className="mx-auto max-w-[1360px] px-5 sm:px-8">

        {/* Heading */}
        <Reveal className="mx-auto mb-8 max-w-xl text-center lg:mb-12">

          <span className="mb-3 inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.18em] text-[#0055FF] sm:text-xs">
            <span className="h-1.5 w-1.5 rounded-full bg-[#0055FF]" />
            Our Development Process
          </span>

          <h2 className="text-[29px] font-bold leading-[1.15] tracking-[-0.035em] text-[#101828] sm:text-[38px] lg:text-[46px]">
            From your first idea to the final launch.
          </h2>

        </Reveal>

        {/* Desktop and tablet process */}
        <div className="hidden gap-4 md:grid md:grid-cols-3 xl:grid-cols-6 xl:gap-3">

          {processSteps.map((step, index) => {
            const Icon = step.icon;

            return (
              <Reveal
                key={step.number}
                delay={(index % 6) * 0.08}
                className="h-full"
              >

                <article className="group relative flex h-full min-h-[220px] flex-col overflow-hidden rounded-xl bg-[#F5F7FA] p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg xl:p-4">

                  {/* Step number */}
                  <span className="text-sm font-bold tracking-wider text-[#0055FF]">
                    {step.number}
                  </span>

                  {/* Icon */}
                  <div className="mt-5 text-[#101828] transition-colors group-hover:text-[#0055FF]">
                    <Icon size={24} strokeWidth={1.6} />
                  </div>

                  <h3 className="mt-3 text-sm font-bold leading-snug text-[#101828]">
                    {step.title}
                  </h3>

                  <p className="mt-3 text-xs leading-[1.75] text-[#64748B]">
                    {step.description}
                  </p>

                  {/* Bottom line */}
                  <div className="mt-auto pt-6">

                    <div className="h-[3px] w-full overflow-hidden rounded-full bg-blue-100">

                      <div className="h-full w-2/3 rounded-full bg-[#0055FF] transition-all duration-500 group-hover:w-full" />

                    </div>

                  </div>

                </article>

              </Reveal>
            );
          })}

        </div>

        {/* Dedicated mobile timeline */}
        <div className="relative rounded-xl bg-[#F5F7FA] p-4 md:hidden">

          {/* Connecting line */}
          <div className="absolute bottom-12 left-[32px] top-10 w-px bg-blue-200" />

          <div className="relative space-y-6">

            {processSteps.map((step, index) => (
              <Reveal
                key={step.number}
                delay={0.05}
              >

                <div className="flex items-start gap-3">

                  <div className="relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-4 border-[#F5F7FA] bg-[#0055FF] text-[9px] font-bold text-white">
                    {step.number}
                  </div>

                  <div className="flex-1 pb-1 pt-1">

                    <h3 className="text-sm font-bold text-[#101828]">
                      {step.title}
                    </h3>

                    <p className="mt-2 text-xs leading-[1.8] text-[#64748B]">
                      {step.description}
                    </p>

                  </div>

                </div>

              </Reveal>
            ))}

          </div>

        </div>

      </div>
    </section>
  );
};

export default Process;