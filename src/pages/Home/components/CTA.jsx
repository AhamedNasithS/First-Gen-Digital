
import React from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  MessageCircle,
} from "lucide-react";

import Reveal from "../../../components/common/Reveal";

const CTA = () => {
  return (
    <section
      id="contact-cta"
      className="bg-[#F5F7FA] py-8 sm:py-12 lg:py-16"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8">

        <Reveal>

          <div className="relative isolate overflow-hidden rounded-xl bg-[#0D1422] px-5 py-9 text-center text-white shadow-xl sm:rounded-2xl sm:px-10 sm:py-14 lg:rounded-3xl lg:px-20 lg:py-20">

            {/* Top left blue glow */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -left-28 -top-28 -z-10 h-72 w-72 rounded-full bg-[#0055FF]/20 blur-[90px] sm:h-96 sm:w-96"
            />

            {/* Bottom right blue glow */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-32 -right-28 -z-10 h-72 w-72 rounded-full bg-[#0055FF]/20 blur-[90px] sm:h-96 sm:w-96"
            />

            {/* Subtle grid pattern */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 -z-10 opacity-[0.035]"
              style={{
                backgroundImage:
                  "linear-gradient(#ffffff 1px, transparent 1px), linear-gradient(90deg, #ffffff 1px, transparent 1px)",
                backgroundSize: "40px 40px",
              }}
            />

            {/* Content */}
            <div className="relative mx-auto max-w-3xl">

              <Reveal>

                <h2 className="text-[27px] font-bold leading-[1.15] tracking-[-0.035em] text-white sm:text-[38px] lg:text-[50px]">

                  Let's build something that works for your business.

                </h2>

              </Reveal>

              <Reveal delay={0.1}>

                <p className="mx-auto mt-4 max-w-xl text-xs leading-[1.85] text-slate-400 sm:mt-5 sm:text-base">

                  From your first idea to your next digital
                  transformation, we're here to help you
                  create the right solution and move your
                  business forward.

                </p>

              </Reveal>

              {/* CTA buttons */}
              <Reveal delay={0.2}>

                <div className="mx-auto mt-6 flex max-w-md flex-col justify-center gap-2.5 sm:mt-8 sm:max-w-none sm:flex-row sm:gap-3">

                  <Link
                    to="/contact"
                    className="group inline-flex min-h-[46px] items-center justify-center gap-2.5 rounded-lg bg-[#0055FF] px-6 py-3.5 text-sm font-semibold text-white transition-all hover:bg-blue-700 active:scale-[0.98] sm:px-7"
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
                    className="inline-flex min-h-[46px] items-center justify-center gap-2.5 rounded-lg border border-white/10 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white transition-all hover:bg-white/20 sm:px-7"
                  >

                    <MessageCircle size={17} />

                    Talk to Us

                  </a>

                </div>

              </Reveal>

              {/* Bottom note */}
              <Reveal delay={0.25}>

                <p className="mt-6 text-[10px] leading-relaxed text-slate-400 sm:mt-8 sm:text-xs">

                  A conversation today. A stronger digital future tomorrow.

                </p>

              </Reveal>

            </div>
          </div>

        </Reveal>

      </div>
    </section>
  );
};

export default CTA;