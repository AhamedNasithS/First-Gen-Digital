
import React from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  MessageCircle,
  Layers,
  CheckCircle2,
} from "lucide-react";

import Reveal from "../../../../../components/common/Reveal";

const highlights = [
  "Business-focused software",
  "Flexible architecture",
  "Connected functionality",
];

const ApplicationCTA = () => {
  const whatsappMessage =
    "Hi First Gen Digital, I would like to discuss my custom web application development requirements.";

  const whatsappUrl = `https://wa.me/919884322302?text=${encodeURIComponent(
    whatsappMessage
  )}`;

  return (
    <section
      id="application-cta"
      className="bg-white py-6 sm:py-10 lg:bg-[#0D1422] lg:py-0 lg:mb-10"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8">

        <div className="relative isolate overflow-hidden rounded-2xl bg-[#0D1422] px-4 py-10 text-center text-white sm:px-8 sm:py-16 lg:rounded-none lg:px-12 lg:py-24">

          {/* Background glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-40 -top-40 -z-10 h-96 w-96 rounded-full bg-blue-700/15 blur-[110px]"
          />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-40 -right-40 -z-10 h-96 w-96 rounded-full bg-blue-700/15 blur-[110px]"
          />

          {/* Architectural grid */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10 opacity-[0.035]"
            style={{
              backgroundImage:
                "linear-gradient(#ffffff 1px, transparent 1px), linear-gradient(90deg, #ffffff 1px, transparent 1px)",
              backgroundSize: "40px 40px",
            }}
          />

          <div className="mx-auto max-w-4xl">

            <Reveal>

              <div className="mx-auto mb-5 flex h-12 w-12 items-center justify-center rounded-xl border border-blue-500/20 bg-blue-500/10 text-blue-300 lg:hidden">

                <Layers size={25} strokeWidth={1.8} />

              </div>

              <span className="mb-4 inline-flex items-center gap-2 rounded-md border border-white/10 bg-white/5 px-3 py-1.5 text-[9px] font-bold uppercase tracking-[0.15em] text-blue-200 sm:text-xs">

                <span className="h-1.5 w-1.5 rounded-full bg-blue-400" />

                Let's Build the Right Software

              </span>

              <h2 className="text-[28px] font-bold leading-[1.15] tracking-[-0.035em] text-white sm:text-[38px] lg:text-[50px]">

                Your business has unique requirements.
                Your software should reflect them.

              </h2>

            </Reveal>

            <Reveal delay={0.1}>

              <p className="mx-auto mt-4 max-w-2xl text-[13px] leading-[1.85] text-slate-400 sm:mt-5 sm:text-base">

                Whether you need to simplify internal
                operations, connect business systems or
                develop a completely new application,
                let's build software around the way
                your business works.

              </p>

            </Reveal>

            {/* Contact actions */}
            <Reveal delay={0.2}>

              <div className="mx-auto mt-7 flex max-w-md flex-col justify-center gap-2.5 sm:mt-8 sm:max-w-none sm:flex-row sm:flex-wrap sm:gap-3">

                <Link
                  to="/contact"
                  state={{
                    service: "Custom Web Applications",
                  }}
                  className="group inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg bg-[#0055FF] px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-blue-700 active:scale-[0.98] sm:px-7"
                >

                  Discuss Your Application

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
                    Talk to Us
                  </span>

                  <span className="sm:hidden">
                    Connect on WhatsApp
                  </span>

                </a>

              </div>

            </Reveal>

            {/* Highlights */}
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

export default ApplicationCTA;