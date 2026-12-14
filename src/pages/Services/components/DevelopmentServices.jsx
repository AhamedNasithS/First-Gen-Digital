
import React from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  CheckCircle2,
} from "lucide-react";

import Reveal from "../../../components/common/Reveal";
import ServicePreview from "./ServicePreview";
import { developmentServices } from "../servicesData";

const DevelopmentRow = ({ service, index }) => {
  const reversed = index % 2 !== 0;

  return (
    <article className="grid items-center gap-5 lg:grid-cols-2 lg:gap-16">

      {/* Service content */}
      <div
        className={`order-1 min-w-0 ${reversed ? "lg:order-2" : "lg:order-1"
          }`}
      >
        <Reveal>
          <div className="flex flex-wrap items-center justify-between gap-2 lg:justify-start">

            <span className="text-sm font-bold tracking-wider text-[#0055FF]">
              {service.number}
            </span>

            <span className="rounded bg-blue-50 px-2 py-1 text-[9px] font-semibold uppercase tracking-wide text-[#0055FF] sm:text-[11px]">
              {service.category}
            </span>

          </div>

          <h3 className="mt-3 text-[23px] font-bold leading-[1.2] tracking-tight text-[#101828] sm:text-[28px] lg:text-[32px]">
            {service.title}
          </h3>

          <p className="mt-4 text-[13px] leading-[1.8] text-[#64748B] sm:text-base">
            {service.description}
          </p>
        </Reveal>

        {/* Features */}
        <Reveal delay={0.1}>
          <ul className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">

            {service.features.map((feature) => (
              <li
                key={feature}
                className="flex items-start gap-2 text-xs leading-relaxed text-[#475467] sm:text-sm"
              >
                <CheckCircle2
                  size={15}
                  strokeWidth={1.8}
                  className="mt-0.5 shrink-0 text-[#0055FF]"
                />

                {feature}
              </li>
            ))}

          </ul>
        </Reveal>

        {/* Desktop CTA */}
        <Reveal delay={0.15} className="hidden lg:block">
          <Link
            to={service.path}
            onClick={() => {
              window.scrollTo({
                top: 0,
                behavior: "smooth",
              });
            }}
            className="group mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#0055FF]"
          >
            Explore {service.category}

            <ArrowRight
              size={16}
              className="transition-transform group-hover:translate-x-1"
            />
          </Link>
        </Reveal>
      </div>

      {/* Interface preview */}
      <Reveal
        direction={reversed ? "left" : "right"}
        className={`order-2 min-w-0 ${reversed ? "lg:order-1" : "lg:order-2"
          }`}
      >
        <ServicePreview type={service.preview} />
      </Reveal>

      {/* Mobile CTA after preview */}
      <div className="order-3 lg:hidden">
        <Link
          to={service.path}
          className="flex min-h-[44px] items-center justify-between rounded-lg border border-blue-100 bg-blue-50 px-4 py-3 text-xs font-semibold text-[#0055FF]"
        >
          Explore {service.category}

          <ArrowRight size={15} />
        </Link>
      </div>

    </article>
  );
};

const DevelopmentServices = () => {
  return (
    <section
      id="development"
      className="scroll-mt-24 bg-white py-10 sm:py-16 lg:py-24"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8">

        {/* Section heading */}
        <Reveal className="mb-9 max-w-2xl sm:mb-14 lg:mb-16 mx-auto">

          <span className="mb-3 flex items-center justify-center gap-2 text-[10px] font-bold uppercase tracking-[0.18em] text-[#0055FF] sm:text-xs">
            <span className="h-1.5 w-1.5 rounded-full bg-[#0055FF]" />
            Design & Development
          </span>

          <h2 className="text-[29px] font-bold leading-[1.15] tracking-[-0.035em] text-[#101828] sm:text-[38px] lg:text-[46px] text-center">
            Build a stronger digital foundation.
          </h2>

          <p className="mt-4 text-[13px] leading-[1.8] text-[#64748B] sm:text-base text-center mx-auto">
            Establish your digital presence with websites,
            applications and platforms designed around real
            business requirements.
          </p>

        </Reveal>

        {/* Services */}
        <div className="space-y-10 sm:space-y-16 lg:space-y-24">

          {developmentServices.map((service, index) => (
            <DevelopmentRow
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

export default DevelopmentServices;