
import React from "react";
import { Target, Eye, CheckCircle2 } from "lucide-react";

import Reveal from "../../../components/common/Reveal";

const purpose = [
  {
    icon: Target,
    label: "Our Mission",
    title: "Make technology meaningful and accessible.",
    description:
      "To help businesses solve real challenges through thoughtfully designed websites, applications and digital solutions. We aim to make modern technology practical, accessible and aligned with the unique needs of every business.",
    commitment: "Purpose-driven development",
  },
  {
    icon: Eye,
    label: "Our Vision",
    title: "Build a more connected digital future.",
    description:
      "To become a trusted technology partner for businesses at every stage of growth, creating digital experiences that simplify operations, strengthen relationships and open new opportunities for the future.",
    commitment: "Long-term digital value",
  },
];

const MissionVision = () => {
  return (
    <section
      id="mission-vision"
      className="bg-[#F5F7FA] py-10 sm:py-16 lg:py-24"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8">

        <Reveal className="mb-6 max-w-3xl sm:mb-10 mx-auto">
          <span className="mb-3 flex items-center justify-center w-full gap-2 text-[10px] font-bold uppercase tracking-[0.18em] text-[#0055FF] sm:text-xs">
            <span className="h-1.5 w-1.5 rounded-full bg-[#0055FF]" />
            Our Mission & Vision
          </span>

          <h2 className="text-[29px] font-bold leading-[1.15] tracking-[-0.035em] text-[#101828] sm:text-[38px] lg:text-[46px] text-center mx-auto w-full">
            Driven by purpose. Built for the future.
          </h2>
        </Reveal>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:gap-6">
          {purpose.map((item, index) => {
            const Icon = item.icon;

            return (
              <Reveal
                key={item.label}
                delay={index * 0.12}
                className="h-full"
              >
                <article className="group relative flex h-full flex-col overflow-hidden rounded-xl border border-slate-200/40 bg-white p-5 transition-all duration-300 hover:border-blue-200 hover:shadow-lg sm:p-8 lg:rounded-2xl lg:p-10">

                  {/* Decorative background */}
                  <div className="pointer-events-none absolute -right-20 -top-20 h-48 w-48 rounded-full bg-blue-50/70 blur-3xl" />

                  <div className="relative flex h-full flex-col">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-[#0055FF] transition-colors group-hover:bg-[#0055FF] group-hover:text-white sm:h-14 sm:w-14">
                      <Icon size={25} strokeWidth={1.7} />
                    </div>

                    <span className="mt-5 text-[10px] font-bold uppercase tracking-[0.16em] text-[#0055FF] sm:text-xs">
                      {item.label}
                    </span>

                    <h3 className="mt-3 text-xl font-bold leading-snug tracking-tight text-[#101828] sm:text-2xl lg:text-[28px]">
                      {item.title}
                    </h3>

                    <p className="mt-4 text-sm leading-[1.85] text-[#64748B] sm:text-base">
                      {item.description}
                    </p>

                    <div className="mt-auto pt-6 sm:pt-8">
                      <div className="flex items-center gap-2 border-t border-slate-100 pt-4">

                        <CheckCircle2
                          size={16}
                          className="shrink-0 text-[#0055FF]"
                        />

                        <span className="text-xs font-medium text-slate-500 sm:text-sm">
                          {item.commitment}
                        </span>
                      </div>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default MissionVision;