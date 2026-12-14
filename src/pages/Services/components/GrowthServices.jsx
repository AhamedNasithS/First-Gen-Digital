
import React from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  CheckCircle2,
} from "lucide-react";

import Reveal from "../../../components/common/Reveal";
import ServicePreview from "./ServicePreview";
import { growthServices } from "../servicesData";

const GrowthCard = ({ service, index }) => {
  const Icon = service.icon;

  return (
    <Reveal delay={index * 0.1} className="h-full">

      <article className="flex h-full min-w-0 flex-col rounded-xl border border-slate-200/40 bg-white p-4 transition-shadow duration-300 hover:shadow-lg sm:p-6 lg:rounded-2xl lg:p-8">

        {/* Header */}
        <div className="flex items-center justify-between gap-3">

          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-50 text-[#0055FF] sm:h-12 sm:w-12">
            <Icon size={22} strokeWidth={1.8} />
          </div>

          <span className="text-xs font-bold tracking-wider text-[#0055FF]">
            {service.number}
          </span>

        </div>

        <h3 className="mt-4 text-xl font-bold leading-tight tracking-tight text-[#101828] sm:text-2xl">
          {service.title}
        </h3>

        <p className="mt-3 text-[13px] leading-[1.8] text-[#64748B] sm:text-sm">
          {service.description}
        </p>

        {/* Feature list */}
        <ul className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">

          {service.features.map((feature) => (
            <li
              key={feature}
              className="flex items-start gap-2 text-xs leading-relaxed text-[#475467] sm:text-sm"
            >
              <CheckCircle2
                size={14}
                className="mt-0.5 shrink-0 text-[#0055FF]"
              />

              {feature}
            </li>
          ))}

        </ul>

        {/* Preview interface */}
        <div className="mt-6">
          <ServicePreview type={service.preview} />
        </div>

        {/* Link */}
        <div className="mt-auto pt-6">
          <Link
            to={service.path}
            onClick={() => {
              window.scrollTo({
                top: 0,
                behavior: "smooth",
              });
            }}
            className="group inline-flex items-center gap-2 text-xs font-semibold text-[#0055FF] sm:text-sm"
          >
            Explore {service.title}

            <ArrowRight
              size={16}
              className="transition-transform group-hover:translate-x-1"
            />
          </Link>
        </div>

      </article>
    </Reveal>
  );
};

const GrowthServices = () => {
  return (
    <section
      id="digital-growth"
      className="scroll-mt-24 bg-[#F5F7FA] py-10 sm:py-16 lg:py-24"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8">

        <Reveal className="mb-7 max-w-2xl sm:mb-10 mx-auto">

          <span className="mb-3 flex items-center justify-center gap-2 text-[10px] font-bold uppercase tracking-[0.18em] text-[#0055FF] sm:text-xs">
            <span className="h-1.5 w-1.5 rounded-full bg-[#0055FF]" />
            Digital Growth
          </span>

          <h2 className="text-[29px] font-bold leading-[1.15] tracking-[-0.035em] text-[#101828] sm:text-[38px] lg:text-[46px] mx-auto text-center">
            Help the right customers discover your business.
          </h2>

          <p className="mt-4 text-[13px] leading-[1.8] text-[#64748B] sm:text-base text-center">
            Strengthen your online presence through
            thoughtful digital marketing, search engine
            optimization and audience-focused strategies.
          </p>

        </Reveal>

        <div className="grid grid-cols-1 gap-4">

          {growthServices.map((service, index) => (
            <GrowthCard
              key={service.number}
              service={service}
              index={index}
            />
          ))}

        </div>
      </div>
    </section>
  );
};

export default GrowthServices;