
import React from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  MessageCircle,
} from "lucide-react";

import Reveal from "../../../components/common/Reveal";

const ServicesCTA = () => {
  return (
    <section
      id="services-cta"
      className="bg-white py-6 sm:py-10 lg:bg-[#0D1422] lg:py-0 lg:mb-5"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8">

        <div className="relative isolate rounded-xl bg-[#0D1422] px-5 py-9 text-left text-white sm:rounded-2xl sm:px-10 sm:py-14 sm:text-center lg:rounded-none lg:px-16 lg:py-24">

          {/* Background blue glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-32 -top-32 -z-10 h-80 w-80 rounded-full bg-blue-700/15 blur-[100px]"
          />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-32 -left-32 -z-10 h-80 w-80 rounded-full bg-blue-700/10 blur-[100px]"
          />

          {/* Content */}
          <div className="mx-auto max-w-3xl">

            <Reveal>

              <span className="mb-4 inline-flex items-center gap-2 rounded-md bg-white/5 px-3 py-1.5 text-[9px] font-bold uppercase tracking-[0.16em] text-blue-200 sm:text-xs">

                <span className="h-1.5 w-1.5 rounded-full bg-blue-400" />

                Let's Get Started

              </span>

              <h2 className="text-[28px] font-bold leading-[1.15] tracking-[-0.035em] text-white sm:text-[38px] lg:text-[50px]">

                <span className="hidden md:inline">

                  The right digital solution starts with a conversation.

                </span>

                <span className="md:hidden">

                  Ready to build meaningful technology?

                </span>

              </h2>

            </Reveal>

            <Reveal delay={0.1}>

              <p className="mx-auto mt-4 max-w-xl text-[13px] leading-[1.85] text-slate-400 sm:mt-5 sm:text-base">

                Whether you need a professional website,
                a custom application or a connected
                business solution, we're here to help
                you identify the right approach.

              </p>

            </Reveal>

            {/* Action buttons */}
            <Reveal delay={0.2}>

              <div className="mt-6 flex flex-col gap-2.5 sm:mt-8 sm:flex-row sm:justify-center sm:gap-3">

                <Link
                  to="/contact"
                  className="group inline-flex min-h-[46px] items-center justify-center gap-2.5 rounded-lg bg-[#0055FF] px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-blue-700 active:scale-[0.98]"
                >

                  Start Your Project

                  <ArrowRight
                    size={17}
                    className="transition-transform group-hover:translate-x-1"
                  />

                </Link>

                <a
                  href="https://wa.me/919884322302"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[46px] items-center justify-center gap-2.5 rounded-lg border border-white/10 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-white/10"
                >

                  <MessageCircle size={17} />

                  Talk to Us

                </a>

              </div>

            </Reveal>

            {/* Bottom note */}
            <Reveal delay={0.25}>

              <p className="mt-6 text-[10px] leading-relaxed text-slate-400 sm:mt-8 sm:text-xs">

                Clear requirements. Thoughtful solutions.
                Meaningful digital experiences.

              </p>

            </Reveal>

          </div>
        </div>
      </div>
    </section>
  );
};

export default ServicesCTA;