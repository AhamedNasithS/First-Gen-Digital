
import React from "react";
import {
  HeartPulse,
  ShoppingBag,
  GraduationCap,
  Building2,
  BriefcaseBusiness,
  Utensils,
  Factory,
  Rocket,
} from "lucide-react";

import Reveal from "../../../components/common/Reveal";

const industries = [
  {
    icon: HeartPulse,
    title: "Healthcare",
    description: "Patient portals, booking and clinic management.",
  },
  {
    icon: ShoppingBag,
    title: "Retail & E-Commerce",
    description: "Online stores and connected shopping experiences.",
  },
  {
    icon: GraduationCap,
    title: "Education",
    description: "Learning platforms and institutional websites.",
  },
  {
    icon: Building2,
    title: "Real Estate",
    description: "Property listings and enquiry management.",
  },
  {
    icon: BriefcaseBusiness,
    title: "Professional Services",
    description: "Digital presence and business workflow solutions.",
  },
  {
    icon: Utensils,
    title: "Food & Hospitality",
    description: "Reservations, ordering and customer experiences.",
  },
  {
    icon: Factory,
    title: "Manufacturing",
    description: "Operational tools and process automation.",
  },
  {
    icon: Rocket,
    title: "Startups",
    description: "MVP development and scalable digital products.",
  },
];

const Industries = () => {
  return (
    <section
      id="industries"
      className="bg-white py-10 sm:py-16 lg:py-24"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8">

        {/* Section heading */}
        <Reveal className="mx-auto mb-6 max-w-2xl text-center sm:mb-10">

          <span className="mb-3 inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.18em] text-[#0055FF] sm:text-xs">
            <span className="h-1.5 w-1.5 rounded-full bg-[#0055FF]" />
            Industries We Serve
          </span>

          <h2 className="text-[29px] font-bold leading-[1.15] tracking-[-0.035em] text-[#101828] sm:text-[38px] lg:text-[46px]">
            Digital solutions across industries.
          </h2>

        </Reveal>

        {/* Industry grid */}
        <div className="grid grid-cols-2 gap-2.5 sm:gap-4 lg:grid-cols-4 lg:gap-5">

          {industries.map((industry, index) => {
            const Icon = industry.icon;

            return (
              <Reveal
                key={industry.title}
                delay={(index % 4) * 0.07}
                className="h-full"
              >

                <article className="group h-full rounded-lg border border-transparent bg-[#F5F7FA] p-3 transition-all duration-300 hover:-translate-y-1 hover:border-blue-100 hover:bg-white hover:shadow-lg sm:rounded-xl sm:p-5 lg:p-6">

                  <div className="flex h-8 w-8 items-center justify-center rounded-md bg-blue-100/60 text-[#0055FF] transition-colors group-hover:bg-[#0055FF] group-hover:text-white sm:h-10 sm:w-10">

                    <Icon size={19} strokeWidth={1.8} />

                  </div>

                  <h3 className="mt-3 text-xs font-bold leading-snug text-[#101828] sm:text-base">
                    {industry.title}
                  </h3>

                  <p className="mt-2 text-[11px] leading-relaxed text-[#64748B] sm:text-sm">
                    {industry.description}
                  </p>

                </article>

              </Reveal>
            );
          })}

        </div>

      </div>
    </section>
  );
};

export default Industries;