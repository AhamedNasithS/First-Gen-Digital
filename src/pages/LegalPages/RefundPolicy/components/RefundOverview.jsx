
import React from "react";

import {
  ClipboardCheck,
  Wallet,
  ShieldCheck,
} from "lucide-react";

import Reveal from "../../../../components/common/Reveal";

const principles = [
  {
    icon: ClipboardCheck,
    title: "Clear Cancellation Procedures",
    description:
      "Understand how to submit cancellation requests and communicate changes to an active engagement.",
  },
  {
    icon: Wallet,
    title: "Scope-Based Refund Assessment",
    description:
      "Refund requests are assessed according to completed work, payments and agreed commercial terms.",
  },
  {
    icon: ShieldCheck,
    title: "Transparent Commercial Settlement",
    description:
      "Relevant settlement arrangements and approved refund details are communicated clearly.",
  },
];

const RefundOverview = () => {
  return (
    <section className="no-print bg-[#F0F2F5] py-6 sm:py-8">

      <div className="mx-auto max-w-[1360px] px-5 sm:px-8">

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">

          {principles.map((item, index) => {
            const Icon = item.icon;

            return (
              <Reveal
                key={item.title}
                delay={index * 0.08}
                className="h-full"
              >

                <article className="flex h-full min-w-0 items-start gap-3 rounded-xl border border-slate-200/50 bg-white p-4 sm:p-6">

                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-[#0055FF]">

                    <Icon
                      size={23}
                      strokeWidth={1.8}
                    />

                  </div>

                  <div className="min-w-0">

                    <h2 className="text-sm font-bold leading-snug text-[#101828] sm:text-base">

                      {item.title}

                    </h2>

                    <p className="mt-2 text-xs leading-[1.85] text-[#64748B]">

                      {item.description}

                    </p>

                  </div>

                </article>

              </Reveal>
            );
          })}

        </div>

      </div>

    </section>
  );
};

export default RefundOverview;