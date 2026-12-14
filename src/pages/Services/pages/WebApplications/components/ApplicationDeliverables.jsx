
import React from "react";
import {
  PenTool,
  Code2,
  Database,
  Rocket,
  CheckCircle2,
  FileText,
} from "lucide-react";

import Reveal from "../../../../../components/common/Reveal";

const deliverables = [
  {
    icon: PenTool,
    number: "01",
    title: "Application Design",
    description:
      "Thoughtfully designed interfaces and structured user experiences.",
    items: [
      "Application UI/UX designs",
      "Responsive interface layouts",
      "Defined user workflows",
      "Reusable UI components",
    ],
  },
  {
    icon: Code2,
    number: "02",
    title: "Functional Software",
    description:
      "A working application based on the approved development scope.",
    items: [
      "Frontend application",
      "Backend services",
      "Business functionality",
      "Agreed administration modules",
    ],
  },
  {
    icon: Database,
    number: "03",
    title: "Connected Architecture",
    description:
      "Structured application services and connected business information.",
    items: [
      "Database structure",
      "Application APIs",
      "Agreed third-party integrations",
      "User access configuration",
    ],
  },
  {
    icon: Rocket,
    number: "04",
    title: "Deployment & Handover",
    description:
      "A structured application launch and agreed project handover.",
    items: [
      "Deployment assistance",
      "Configuration documentation",
      "Agreed source code handover",
      "Application usage guidance",
    ],
  },
];

const ApplicationDeliverables = () => {
  return (
    <section
      id="application-deliverables"
      className="bg-[#F5F7FA] py-10 sm:py-16 lg:py-24"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8">

        <Reveal className="mb-7 max-w-3xl sm:mb-10">

          <span className="mb-3 inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.18em] text-[#0055FF] sm:text-xs">
            <span className="h-1.5 w-1.5 rounded-full bg-[#0055FF]" />
            Project Deliverables
          </span>

          <h2 className="text-[29px] font-bold leading-[1.15] tracking-[-0.035em] text-[#101828] sm:text-[38px] lg:text-[46px]">
            From business requirements to fully functional software.
          </h2>

          <p className="mt-4 text-sm leading-[1.8] text-[#64748B] sm:text-base">
            We define clear project deliverables so you
            understand what is included throughout the
            application development process.
          </p>

        </Reveal>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 xl:grid-cols-4 xl:gap-5">

          {deliverables.map((item, index) => {
            const Icon = item.icon;

            return (
              <Reveal
                key={item.number}
                delay={index * 0.08}
                className="h-full"
              >

                <article className="group flex h-full flex-col rounded-xl border border-slate-200/50 bg-white p-4 transition-all duration-300 hover:border-blue-200 hover:shadow-lg sm:p-6">

                  <div className="flex items-center justify-between gap-2">

                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-50 text-[#0055FF]">

                      <Icon size={22} strokeWidth={1.8} />

                    </div>

                    <span className="text-xs font-bold tracking-wider text-[#0055FF]">

                      {item.number}

                    </span>

                  </div>

                  <h3 className="mt-4 text-base font-bold leading-snug text-[#101828] sm:text-lg">

                    {item.title}

                  </h3>

                  <p className="mt-2 text-xs leading-[1.8] text-[#64748B] sm:text-sm">

                    {item.description}

                  </p>

                  <ul className="mt-5 space-y-3 border-t border-slate-100 pt-4">

                    {item.items.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-2 text-xs leading-relaxed text-[#475467]"
                      >

                        <CheckCircle2
                          size={14}
                          className="mt-0.5 shrink-0 text-[#0055FF]"
                        />

                        {feature}

                      </li>
                    ))}

                  </ul>

                </article>

              </Reveal>
            );
          })}

        </div>

        <Reveal className="mt-6">

          <div className="flex items-start gap-3 rounded-lg border border-slate-200/60 bg-white p-4">

            <FileText
              size={18}
              className="mt-0.5 shrink-0 text-[#0055FF]"
            />

            <p className="text-xs leading-[1.8] text-[#64748B]">
              Final deliverables, intellectual property ownership,
              documentation, access credentials and support terms
              are defined in the agreed project scope.
            </p>

          </div>

        </Reveal>

      </div>
    </section>
  );
};

export default ApplicationDeliverables;