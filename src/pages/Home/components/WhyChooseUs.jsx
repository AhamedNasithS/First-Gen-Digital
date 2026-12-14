
import React from "react";
import {
  Target,
  Code2,
  MessageSquare,
  Layers,
  Headphones,
  Handshake,
  ShieldCheck,
} from "lucide-react";

import Reveal from "../../../components/common/Reveal";

const advantages = [
  {
    icon: Target,
    title: "Business-First Approach",
    description:
      "We understand your business goals before choosing the right technology and development strategy.",
  },
  {
    icon: Code2,
    title: "Quality Engineering",
    description:
      "Clean architecture, reusable components and thoughtful development practices.",
  },
  {
    icon: MessageSquare,
    title: "Transparent Communication",
    description:
      "Clear updates, honest conversations and visibility throughout every project stage.",
  },
  {
    icon: Layers,
    title: "Scalable Solutions",
    description:
      "Flexible digital systems designed to evolve alongside your growing business.",
  },
  {
    icon: Headphones,
    title: "Reliable Support",
    description:
      "Ongoing assistance to help keep your digital platforms updated and running smoothly.",
  },
  {
    icon: Handshake,
    title: "Long-Term Partnership",
    description:
      "We focus on building lasting relationships and creating value beyond project delivery.",
  },
];

const WhyChooseUs = () => {
  return (
    <section
      id="why-choose-us"
      className="bg-[#F5F7FA] py-10 sm:py-16 lg:py-24"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8">

        <div className="grid items-stretch gap-6 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">

          {/* Left introduction */}
          <div className="flex h-full flex-col">

            <Reveal>

              <span className="mb-3 inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.18em] text-[#0055FF] sm:text-xs">
                <span className="h-1.5 w-1.5 rounded-full bg-[#0055FF]" />
                Why First Gen Digital
              </span>

              <h2 className="text-[29px] font-bold leading-[1.15] tracking-[-0.035em] text-[#101828] sm:text-[38px] lg:text-[46px]">
                More than development. A reliable digital partner.
              </h2>

              <p className="mt-4 text-[13px] leading-[1.85] text-[#64748B] sm:text-base">
                We combine technical expertise with a deep
                understanding of business needs to create
                meaningful digital experiences. Our approach
                goes beyond delivering software — we help
                businesses build a stronger digital foundation.
              </p>

            </Reveal>

            <Reveal delay={0.1} className="mt-3 md:mt-auto">
              <div className="rounded-xl border border-blue-100 bg-white p-4 sm:p-5">

                <div className="flex items-center gap-2.5">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-50 text-[#0055FF]">
                    <Target size={19} strokeWidth={1.8} />
                  </div>

                  <h3 className="text-sm font-bold text-[#101828] sm:text-base">
                    A Clear Path to Better Digital Solutions
                  </h3>
                </div>

                <div className="mt-5 grid grid-cols-3 gap-2">
                  {[
                    { number: "01", title: "Understand" },
                    { number: "02", title: "Develop" },
                    { number: "03", title: "Support" },
                  ].map((step) => (
                    <div
                      key={step.number}
                      className="rounded-lg bg-[#F5F7FA] p-3"
                    >
                      <span className="text-xs font-bold text-[#0055FF]">
                        {step.number}
                      </span>

                      <p className="mt-1 text-xs font-semibold text-[#101828]">
                        {step.title}
                      </p>
                    </div>
                  ))}
                </div>

              </div>
            </Reveal>

            {/* Commitment card */}
            <Reveal delay={0.15} className="mt-3 md:mt-auto">

              <div className="rounded-xl border border-slate-200/60 bg-white p-4 sm:p-6">

                <div className="flex items-center gap-2.5">

                  <ShieldCheck
                    size={21}
                    strokeWidth={1.8}
                    className="text-[#0055FF]"
                  />

                  <h3 className="text-sm font-bold text-[#101828] sm:text-base">
                    Our Commitment
                  </h3>

                </div>

                <p className="mt-3 text-xs leading-[1.8] text-[#64748B] sm:text-sm">
                  Deliver the right technology, communicate
                  clearly and create solutions that bring
                  meaningful value to your business.
                </p>

              </div>

            </Reveal>

          </div>

          {/* Feature cards */}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4">

            {advantages.map((item, index) => {
              const Icon = item.icon;

              return (
                <Reveal
                  key={item.title}
                  delay={(index % 2) * 0.1}
                  className="h-full"
                >

                  <article className="group flex h-full items-start gap-3 rounded-xl border border-slate-200/40 bg-white p-4 transition-all duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg sm:flex-col sm:gap-0 sm:p-5 lg:p-6">

                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-[#0055FF] transition-colors group-hover:bg-[#0055FF] group-hover:text-white sm:h-11 sm:w-11">

                      <Icon size={20} strokeWidth={1.8} />

                    </div>

                    <div className="min-w-0 sm:mt-4">

                      <h3 className="text-sm font-bold leading-snug text-[#101828] sm:text-base">
                        {item.title}
                      </h3>

                      <p className="mt-2 text-xs leading-[1.75] text-[#64748B] sm:text-sm">
                        {item.description}
                      </p>

                    </div>

                  </article>

                </Reveal>
              );
            })}

          </div>

        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;