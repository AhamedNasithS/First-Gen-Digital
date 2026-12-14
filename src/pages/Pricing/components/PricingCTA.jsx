
import React from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  MessageCircle,
  CheckCircle2,
  Calculator,
} from "lucide-react";

import Reveal from "../../../components/common/Reveal";

const highlights = [
  "Clear project scope",
  "Transparent pricing",
  "No payment for enquiry",
];

const PricingCTA = () => {
  const whatsappMessage =
    "Hi First Gen Digital, I would like to discuss my project requirements and get a detailed quotation.";

  const whatsappUrl =
    `https://wa.me/919884322302?text=${encodeURIComponent(
      whatsappMessage
    )}`;

  const scrollToEstimator = () => {
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    document
      .getElementById("project-estimator")
      ?.scrollIntoView({
        behavior: reducedMotion ? "auto" : "smooth",
        block: "start",
      });
  };

  return (
    <section
      id="pricing-cta"
      className="bg-white py-6 sm:py-10 lg:bg-[#0D1422] lg:mb-10"
    >

      <div className="mx-auto max-w-[1360px] px-5 sm:px-8">

        <div className="relative isolate overflow-hidden lg:overflow-auto rounded-2xl bg-[#0D1422] px-4 py-12 text-center text-white sm:px-8 sm:py-16 lg:rounded-none lg:py-24">

          {/* Background glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-0 -z-10 h-80 w-80 -translate-x-1/2 rounded-full bg-blue-700/15 blur-[110px]"
          />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-40 -right-40 -z-10 h-96 w-96 rounded-full bg-blue-700/10 blur-[100px]"
          />

          {/* Technical background grid */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10 opacity-[0.025]"
            style={{
              backgroundImage:
                "linear-gradient(#ffffff 1px, transparent 1px), linear-gradient(90deg, #ffffff 1px, transparent 1px)",
              backgroundSize: "40px 40px",
            }}
          />

          <div className="mx-auto max-w-3xl">

            <Reveal>

              <span className="mb-5 inline-flex items-center gap-2 rounded-md border border-blue-500/20 bg-blue-500/10 px-3 py-1.5 text-[9px] font-bold uppercase tracking-[0.15em] text-blue-200 sm:text-xs">

                <span className="h-1.5 w-1.5 rounded-full bg-blue-400" />

                Let's Discuss Your Project

              </span>

              <h2 className="text-[29px] font-bold leading-[1.15] tracking-[-0.035em] text-white sm:text-[38px] lg:text-[52px]">

                Ready to discuss your project requirements?

              </h2>

              <p className="mx-auto mt-5 max-w-2xl text-[13px] leading-[1.85] text-slate-400 sm:text-base">

                Let's understand your business, define
                the right development scope and build
                a digital solution that fits your
                requirements and investment.

              </p>

            </Reveal>

            {/* Primary CTA buttons */}
            <Reveal delay={0.1}>

              <div className="mt-7 flex flex-col justify-center gap-2.5 sm:mt-8 sm:flex-row sm:flex-wrap sm:gap-3">

                <Link
                  to="/contact"
                  state={{
                    requirement: "Detailed Project Proposal",
                    requestType: "Pricing Enquiry",
                  }}
                  className="group flex min-h-[46px] items-center justify-center gap-2 rounded-lg bg-[#0055FF] px-6 py-3.5 text-xs font-semibold text-white transition hover:bg-blue-700 sm:text-sm"
                >

                  Request Detailed Proposal

                  <ArrowRight
                    size={17}
                    className="shrink-0 transition-transform group-hover:translate-x-1"
                  />

                </Link>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-[46px] items-center justify-center gap-2 rounded-lg border border-white/10 bg-white/5 px-6 py-3.5 text-xs font-semibold text-white transition hover:bg-white/10 sm:text-sm"
                >

                  <MessageCircle size={17} />

                  Connect on WhatsApp

                </a>

              </div>

            </Reveal>

            {/* Estimator shortcut */}
            <Reveal delay={0.15}>

              <button
                type="button"
                onClick={scrollToEstimator}
                className="mx-auto mt-4 inline-flex min-h-[44px] items-center justify-center gap-2 text-xs font-semibold text-blue-300 transition hover:text-white"
              >

                <Calculator size={15} />

                Calculate Your Project Estimate

              </button>

            </Reveal>

            {/* Commercial highlights */}
            <Reveal delay={0.2}>

              <div className="mt-7 flex flex-col items-center justify-center gap-3 border-t border-white/10 pt-6 sm:flex-row sm:flex-wrap sm:gap-x-6">

                {highlights.map((item) => (
                  <span
                    key={item}
                    className="inline-flex items-center gap-2 text-[11px] text-slate-400 sm:text-xs"
                  >

                    <CheckCircle2
                      size={15}
                      className="shrink-0 text-blue-400"
                    />

                    {item}

                  </span>
                ))}

              </div>

            </Reveal>

          </div>

        </div>

      </div>

    </section>
  );
};

export default PricingCTA;