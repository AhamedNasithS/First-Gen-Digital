
import React from "react";

import {
  Search,
  ClipboardCheck,
  Layers,
  Code2,
  ShieldCheck,
  Rocket,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";

import Reveal from "../../../../components/common/Reveal";

import { deliveryLifecycle } from "../deliveryData";

const icons = [
  Search,
  ClipboardCheck,
  Layers,
  Code2,
  ShieldCheck,
  Rocket,
];

const DeliveryLifecycle = () => {
  return (
    <section
      id="delivery-lifecycle"
      className="no-print bg-[#F0F2F5] py-6 lg:bg-[#0D1422] lg:py-20 lg:mb-10"
    >

      <div className="mx-auto max-w-[1360px] px-5 sm:px-8">

        <div className="relative isolate overflow-hidden rounded-2xl bg-[#0D1422] p-4 text-white sm:p-8 lg:rounded-none lg:p-0">

          {/* Background glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-32 -top-40 -z-10 h-96 w-96 rounded-full bg-blue-700/15 blur-[100px]"
          />

          {/* Section heading */}
          <Reveal className="mb-7 max-w-3xl sm:mb-10">

            <span className="inline-flex rounded-md bg-white/5 px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-blue-300">

              Project Execution Lifecycle

            </span>

            <h2 className="mt-4 text-[29px] font-bold leading-[1.15] tracking-[-0.035em] text-white sm:text-[38px] lg:text-[46px]">

              From requirements to final delivery.

            </h2>

            <p className="mt-4 text-sm leading-[1.85] text-slate-400 sm:text-base">

              A structured development approach covering
              business discovery, technical planning,
              implementation, quality review and
              production handover.

            </p>

          </Reveal>

          {/* Execution stages */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">

            {deliveryLifecycle.map((item, index) => {
              const Icon = icons[index];

              return (
                <div
                  key={item.number}
                  className="relative flex min-w-0 items-start gap-2.5 sm:block"
                >

                  {/* Mobile timeline connector */}
                  {index !== deliveryLifecycle.length - 1 && (
                    <span
                      aria-hidden="true"
                      className="absolute -bottom-5 left-[15px] top-8 w-px bg-blue-400/30 sm:hidden"
                    />
                  )}

                  <span className="relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-2 border-[#0D1422] bg-[#0055FF] text-[10px] font-bold text-white sm:hidden">

                    {item.number}

                  </span>

                  <Reveal
                    delay={(index % 3) * 0.08}
                    className="min-w-0 flex-1 sm:h-full"
                  >

                    <article className="flex h-full min-w-0 flex-col rounded-xl border border-white/10 bg-white/5 p-4 transition-colors hover:border-blue-400/40 sm:p-6">

                      <div className="flex items-center justify-between gap-2">

                        <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-blue-500/10 text-blue-300">

                          <Icon size={23} strokeWidth={1.8} />

                        </div>

                        <span className="hidden text-2xl font-bold text-slate-600 sm:inline">

                          {item.number}

                        </span>

                      </div>

                      <h3 className="mt-5 text-sm font-bold leading-snug text-white sm:text-lg">

                        {item.title}

                      </h3>

                      <p className="mt-3 text-xs leading-[1.85] text-slate-400 sm:text-sm">

                        {item.description}

                      </p>

                      <div className="mt-auto pt-5">

                        <div className="border-t border-white/10 pt-4">

                          <p className="text-[10px] font-bold uppercase tracking-wide text-blue-300">

                            Stage Output

                          </p>

                          <div className="mt-2 flex items-start gap-2">

                            <ArrowRight
                              size={14}
                              className="mt-0.5 shrink-0 text-blue-300"
                            />

                            <span className="text-xs leading-relaxed text-slate-300">

                              {item.output}

                            </span>

                          </div>

                        </div>

                      </div>

                    </article>

                  </Reveal>

                </div>
              );
            })}

          </div>

          {/* Lifecycle principles */}
          <Reveal className="mt-6">

            <div className="grid grid-cols-1 gap-3 rounded-xl border border-white/10 bg-white/5 p-4 sm:grid-cols-2 lg:grid-cols-4">

              {[
                "Approved requirements",
                "Defined development stages",
                "Client review procedures",
                "Agreed final deliverables",
              ].map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-2"
                >

                  <CheckCircle2
                    size={15}
                    className="shrink-0 text-blue-400"
                  />

                  <span className="text-xs text-slate-300">
                    {item}
                  </span>

                </div>
              ))}

            </div>

          </Reveal>

        </div>

      </div>

    </section>
  );
};

export default DeliveryLifecycle;