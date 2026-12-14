
import React from "react";
import {
  Wallet,
  ClipboardList,
  CheckCircle2,
  Rocket,
  Code2,
  Info,
} from "lucide-react";

import Reveal from "../../../components/common/Reveal";

const paymentModels = [
  {
    icon: Wallet,
    label: "STANDARD DEVELOPMENT",
    title: "Standard Website Development",
    description:
      "A simple payment structure for clearly defined website development projects.",
    suitableFor:
      "Landing pages, professional websites and standard business websites.",
    milestones: [
      {
        icon: ClipboardList,
        title: "Project Confirmation",
        percentage: 50,
        description:
          "Confirm the project scope, commercial proposal and development schedule.",
      },
      {
        icon: Rocket,
        title: "Final Approval & Launch",
        percentage: 50,
        description:
          "Complete the agreed final review and payment before production launch or handover.",
      },
    ],
  },
  {
    icon: Code2,
    label: "EXTENDED DEVELOPMENT",
    title: "Milestone-Based Development",
    description:
      "A structured payment approach for projects involving multiple development stages.",
    suitableFor:
      "E-commerce platforms, booking systems and custom web applications.",
    milestones: [
      {
        icon: ClipboardList,
        title: "Project Initiation",
        percentage: 40,
        description:
          "Approve the project requirements, architecture and development scope.",
      },
      {
        icon: Code2,
        title: "Development Milestone",
        percentage: 30,
        description:
          "Review the agreed development milestone and implemented functionality.",
      },
      {
        icon: Rocket,
        title: "Final Delivery",
        percentage: 30,
        description:
          "Complete final acceptance and payment before production delivery or handover.",
      },
    ],
  },
];

const commercialHighlights = [
  "Agreed project scope before development",
  "Clearly defined payment milestones",
  "Separate quotations for additional work",
  "Transparent recurring service charges",
];

const PaymentStructure = () => {
  return (
    <section
      id="payment-structure"
      className="scroll-mt-24 bg-white lg:bg-[#0D1422]"
    >

      <div className="mx-auto max-w-[1360px] px-5 py-6 sm:px-8 lg:py-24">

        <div className="relative isolate overflow-hidden rounded-2xl bg-[#0D1422] p-4 text-white sm:p-8 lg:rounded-none lg:p-0">

          {/* Background glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-32 -top-32 -z-10 h-96 w-96 rounded-full bg-blue-700/15 blur-[100px]"
          />

          {/* Heading */}
          <Reveal className="mb-7 max-w-3xl lg:mb-10">

            <span className="mb-3 inline-flex rounded-md bg-white/5 px-3 py-1.5 text-[9px] font-bold uppercase tracking-wider text-blue-200 sm:text-xs">
              Transparent Payment Structure
            </span>

            <h2 className="text-[28px] font-bold leading-[1.15] tracking-[-0.035em] text-white sm:text-[38px] lg:text-[46px]">
              Know when you pay and what happens next.
            </h2>

            <p className="mt-4 text-[13px] leading-[1.85] text-slate-400 sm:text-base">
              We define the payment schedule alongside
              the project scope, so you understand
              your investment throughout the development
              process.
            </p>

          </Reveal>

          {/* Payment model cards */}
          <div className="grid items-stretch gap-4 lg:grid-cols-2 lg:gap-6">

            {paymentModels.map((model, index) => {
              const Icon = model.icon;

              return (
                <Reveal
                  key={model.title}
                  delay={index * 0.1}
                  className="h-full"
                >

                  <article className="flex h-full min-w-0 flex-col rounded-xl border border-white/10 bg-white/[0.05] p-4 sm:p-6 lg:p-8">

                    <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-blue-500/10 text-blue-300">
                      <Icon size={24} strokeWidth={1.8} />
                    </div>

                    <span className="mt-5 text-[10px] font-bold uppercase tracking-wider text-blue-300">
                      {model.label}
                    </span>

                    <h3 className="mt-2 text-lg font-bold tracking-tight text-white sm:text-xl lg:text-2xl">
                      {model.title}
                    </h3>

                    <p className="mt-3 text-xs leading-[1.8] text-slate-400 sm:text-sm">
                      {model.description}
                    </p>

                    {/* Payment milestones */}
                    <div className="mt-5 space-y-3">

                      {model.milestones.map(
                        (milestone, milestoneIndex) => {
                          const MilestoneIcon =
                            milestone.icon;

                          return (
                            <div
                              key={milestone.title}
                              className="rounded-lg border border-white/5 bg-[#0D1422] p-3.5 sm:p-5"
                            >

                              <div className="flex items-center gap-3">

                                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-blue-500/10 text-blue-300">
                                  <MilestoneIcon size={19} />
                                </div>

                                <div className="min-w-0 flex-1">

                                  <p className="text-[9px] font-semibold uppercase tracking-wide text-blue-300">
                                    Milestone {milestoneIndex + 1}
                                  </p>

                                  <h4 className="mt-1 text-xs font-semibold text-white sm:text-sm">
                                    {milestone.title}
                                  </h4>

                                </div>

                                <span className="shrink-0 text-xl font-bold tabular-nums text-blue-300 sm:text-2xl">
                                  {milestone.percentage}%
                                </span>

                              </div>

                              <p className="mt-3 text-[11px] leading-[1.8] text-slate-400 sm:text-xs">
                                {milestone.description}
                              </p>

                              <div
                                aria-hidden="true"
                                className="mt-4 h-1.5 overflow-hidden rounded-full bg-slate-700"
                              >

                                <div
                                  style={{
                                    width: `${milestone.percentage}%`,
                                  }}
                                  className="h-full rounded-full bg-[#0055FF]"
                                />

                              </div>

                            </div>
                          );
                        }
                      )}

                    </div>

                    {/* Suitable project types */}
                    <div className="mt-auto pt-5">

                      <div className="border-t border-white/10 pt-4">

                        <p className="text-[10px] font-semibold uppercase tracking-wide text-blue-300">
                          Suitable For
                        </p>

                        <p className="mt-2 text-xs leading-relaxed text-slate-400">
                          {model.suitableFor}
                        </p>

                      </div>

                    </div>

                  </article>

                </Reveal>
              );
            })}

          </div>

          {/* Commercial transparency */}
          <Reveal className="mt-6">

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">

              {commercialHighlights.map((item) => (
                <div
                  key={item}
                  className="flex items-start gap-2.5 rounded-lg border border-white/5 bg-white/5 p-3.5"
                >

                  <CheckCircle2
                    size={16}
                    className="mt-0.5 shrink-0 text-blue-400"
                  />

                  <span className="text-xs leading-relaxed text-slate-300">
                    {item}
                  </span>

                </div>
              ))}

            </div>

          </Reveal>

          {/* Commercial notes */}
          <Reveal className="mt-6">

            <div className="flex items-start gap-3 rounded-lg border border-white/10 bg-white/5 p-4">

              <Info
                size={18}
                className="mt-0.5 shrink-0 text-blue-300"
              />

              <p className="text-[11px] leading-[1.8] text-slate-400 sm:text-xs">
                The displayed payment schedules are
                indicative examples. Final payment terms,
                milestone acceptance criteria, delivery
                arrangements and applicable taxes will be
                defined in the agreed commercial proposal.
                Recurring maintenance and marketing
                services follow their own billing schedules.
              </p>

            </div>

          </Reveal>

        </div>

      </div>

    </section>
  );
};

export default PaymentStructure;