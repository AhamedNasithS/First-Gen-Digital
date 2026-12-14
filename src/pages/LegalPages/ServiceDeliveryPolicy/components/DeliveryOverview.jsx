
import React from "react";

import {
  ClipboardList,
  CalendarDays,
  PackageCheck,
} from "lucide-react";

import Reveal from "../../../../components/common/Reveal";

const principles = [
  {
    icon: ClipboardList,
    title: "Clearly Defined Scope",
    description:
      "Development activities follow the approved project requirements, deliverables and commercial arrangements.",
  },
  {
    icon: CalendarDays,
    title: "Structured Milestones",
    description:
      "Project activities are organized into relevant development stages and agreed review procedures.",
  },
  {
    icon: PackageCheck,
    title: "Organized Project Handover",
    description:
      "Final delivery includes agreed deployment, access transfer and relevant project documentation.",
  },
];

const DeliveryOverview = () => {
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
                    <Icon size={23} strokeWidth={1.8} />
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

export default DeliveryOverview;