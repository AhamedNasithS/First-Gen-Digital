
import React from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  ShoppingBag,
  MessageCircle,
  CheckCircle2,
} from "lucide-react";

import Reveal from "../../../../../components/common/Reveal";

const highlights = [
  "Custom Storefront",
  "Connected Operations",
  "Flexible Development",
];

const EcommerceCTA = () => {
  const whatsappMessage =
    "Hi First Gen Digital, I would like to discuss my e-commerce development requirements.";

  const whatsappUrl = `https://wa.me/919884322302?text=${encodeURIComponent(
    whatsappMessage
  )}`;

  return (
    <section
      id="ecommerce-cta"
      className="bg-white py-6 sm:py-10 lg:bg-[#0D1422] lg:py-0 lg:mb-10"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8">

        <div className="relative isolate overflow-hidden rounded-2xl bg-[#0D1422] px-4 py-10 text-center text-white sm:px-8 sm:py-16 lg:rounded-none lg:px-12 lg:py-24">

          {/* Top blue glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-40 -top-40 -z-10 h-96 w-96 rounded-full bg-blue-700/15 blur-[110px]"
          />

          {/* Bottom blue glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-40 -right-40 -z-10 h-96 w-96 rounded-full bg-blue-700/15 blur-[110px]"
          />

          {/* Subtle grid pattern */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10 opacity-[0.025]"
            style={{
              backgroundImage:
                "linear-gradient(#ffffff 1px, transparent 1px), linear-gradient(90deg, #ffffff 1px, transparent 1px)",
              backgroundSize: "36px 36px",
            }}
          />

          <div className="mx-auto max-w-3xl">

            {/* Heading */}
            <Reveal>

              <div className="mx-auto mb-5 flex h-12 w-12 items-center justify-center rounded-xl border border-blue-500/20 bg-blue-500/10 text-blue-300 lg:hidden">

                <ShoppingBag size={26} strokeWidth={1.6} />

              </div>

              <span className="mb-4 inline-flex items-center gap-2 rounded-md border border-white/10 bg-white/5 px-3 py-1.5 text-[9px] font-bold uppercase tracking-[0.15em] text-blue-200 sm:text-xs">

                <span className="h-1.5 w-1.5 rounded-full bg-blue-400" />

                Let's Build Your Online Store

              </span>

              <h2 className="text-[28px] font-bold leading-[1.15] tracking-[-0.035em] text-white sm:text-[38px] lg:text-[50px]">

                Your products deserve a better digital shopping experience.

              </h2>

            </Reveal>

            {/* Description */}
            <Reveal delay={0.1}>

              <p className="mx-auto mt-4 max-w-xl text-[13px] leading-[1.85] text-slate-400 sm:mt-5 sm:text-base">

                Whether you're launching your first
                online store or improving an existing
                commerce platform, we can help you
                build the right solution around your
                products and business requirements.

              </p>

            </Reveal>

            {/* CTA buttons */}
            <Reveal delay={0.2}>

              <div className="mx-auto mt-7 flex max-w-md flex-col justify-center gap-2.5 sm:mt-8 sm:max-w-none sm:flex-row sm:flex-wrap sm:gap-3">

                <Link
                  to="/contact"
                  state={{
                    service: "E-Commerce Development",
                  }}
                  className="group inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg bg-[#0055FF] px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-blue-700 active:scale-[0.98] sm:px-7"
                >

                  <span className="hidden sm:inline">
                    Start Your E-Commerce Project
                  </span>

                  <span className="sm:hidden">
                    Start Your Project
                  </span>

                  <ArrowRight
                    size={17}
                    className="shrink-0 transition-transform group-hover:translate-x-1"
                  />

                </Link>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg border border-white/10 bg-white/5 px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-white/10 sm:px-7"
                >

                  <MessageCircle size={17} />

                  <span className="hidden sm:inline">
                    Discuss Your Requirements
                  </span>

                  <span className="sm:hidden">
                    Connect on WhatsApp
                  </span>

                </a>

              </div>

            </Reveal>

            {/* Capability highlights */}
            <Reveal delay={0.25}>

              <div className="mt-7 flex flex-wrap justify-center gap-x-5 gap-y-3 border-t border-white/10 pt-5 text-[10px] text-slate-400 sm:mt-9 sm:pt-7 sm:text-xs">

                {highlights.map((item) => (
                  <span
                    key={item}
                    className="inline-flex items-center gap-1.5"
                  >

                    <CheckCircle2
                      size={14}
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

export default EcommerceCTA;