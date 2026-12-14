
import React from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  ArrowUpRight,
} from "lucide-react";

import Reveal from "../../../components/common/Reveal";

const CompanyCTA = () => {
  return (
    <section
      id="company-cta"
      className="bg-white py-8 sm:py-12 lg:py-16"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8">

        <Reveal>

          <div className="relative isolate overflow-hidden rounded-xl bg-[#F5F7FA] px-4 py-9 text-center sm:rounded-2xl sm:px-10 sm:py-14 lg:px-20 lg:py-20">

            {/* Subtle decorative background */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-20 -top-20 -z-10 h-64 w-64 rounded-full bg-blue-100/50 blur-[80px]"
            />

            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-28 -left-20 -z-10 h-64 w-64 rounded-full bg-blue-100/30 blur-[90px]"
            />

            {/* Main content */}
            <div className="mx-auto max-w-3xl">

              <Reveal>

                <span className="mb-4 inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.18em] text-[#0055FF] sm:text-xs">

                  <span className="h-1.5 w-1.5 rounded-full bg-[#0055FF]" />

                  Let's Work Together

                </span>

                <h2 className="text-[27px] font-bold leading-[1.15] tracking-[-0.035em] text-[#101828] sm:text-[38px] lg:text-[48px]">

                  Let's build the right solution for your business.

                </h2>

              </Reveal>

              <Reveal delay={0.1}>

                <p className="mx-auto mt-4 max-w-xl text-[13px] leading-[1.85] text-[#64748B] sm:mt-5 sm:text-base">

                  Whether you're establishing your online
                  presence, improving business operations
                  or exploring new digital opportunities,
                  we're here to help you find the right
                  way forward.

                </p>

              </Reveal>

              {/* CTA actions */}
              <Reveal delay={0.2}>

                <div className="mx-auto mt-6 flex max-w-md flex-col justify-center gap-2.5 sm:mt-8 sm:max-w-none sm:flex-row sm:gap-3">

                  <Link
                    to="/contact"
                    className="group inline-flex min-h-[46px] items-center justify-center gap-2.5 rounded-lg bg-[#0055FF] px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-blue-700 active:scale-[0.98]"
                  >

                    Start a Conversation

                    <ArrowRight
                      size={17}
                      className="transition-transform group-hover:translate-x-1"
                    />

                  </Link>

                  <Link
                    to="/services"
                    className="inline-flex min-h-[46px] items-center justify-center gap-2.5 rounded-lg border border-slate-200 bg-white px-6 py-3.5 text-sm font-semibold text-[#101828] transition-colors hover:border-blue-200 hover:text-[#0055FF]"
                  >

                    Explore Our Services

                    <ArrowUpRight size={16} />

                  </Link>

                </div>

              </Reveal>

            </div>

          </div>

        </Reveal>

      </div>
    </section>
  );
};

export default CompanyCTA;