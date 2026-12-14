
import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  CheckCircle2,
  Minus,
  ChevronDown,
  ArrowRight,
  Info,
} from "lucide-react";

import Reveal from "../../../../../components/common/Reveal";

const planNames = [
  "Essential Care",
  "Professional Care",
  "Advanced Care",
];

const comparison = [
  {
    feature: "Website Health Review",
    values: ["Monthly", "Weekly", "Regular"],
  },
  {
    feature: "Availability Monitoring",
    values: ["Monthly review", "Weekly review", "Daily monitoring"],
  },
  {
    feature: "Security Configuration Review",
    values: [true, true, true],
  },
  {
    feature: "Software Dependency Review",
    values: [true, true, true],
  },
  {
    feature: "Security Updates",
    values: [false, true, true],
  },
  {
    feature: "Performance Review",
    values: ["Basic", "Regular", "Detailed"],
  },
  {
    feature: "Minor Content Update Requests",
    values: ["2 / month", "5 / month", "10 / month"],
  },
  {
    feature: "Backup Configuration Review",
    values: [false, true, true],
  },
  {
    feature: "Recovery Planning",
    values: [false, false, true],
  },
  {
    feature: "Functional Issue Investigation",
    values: [true, true, true],
  },
  {
    feature: "Minor Bug Fixes",
    values: [false, "Agreed scope", "Agreed scope"],
  },
  {
    feature: "Integration Maintenance",
    values: [false, false, "Agreed scope"],
  },
  {
    feature: "Technical Support",
    values: ["Email", "Priority", "Extended priority"],
  },
];

const FeatureValue = ({ value }) => {
  if (value === true) {
    return (
      <span
        className="inline-flex items-center justify-center"
        aria-label="Included"
      >
        <CheckCircle2
          size={17}
          className="text-emerald-600"
        />
      </span>
    );
  }

  if (value === false) {
    return (
      <span
        className="inline-flex items-center justify-center"
        aria-label="Not included"
      >
        <Minus
          size={16}
          className="text-slate-300"
        />
      </span>
    );
  }

  return (
    <span className="text-xs font-medium text-[#475467]">
      {value}
    </span>
  );
};

const MaintenanceComparison = () => {
  const [activeIndex, setActiveIndex] = useState(1);

  return (
    <section
      id="maintenance-comparison"
      className="scroll-mt-24 bg-[#F5F7FA] py-10 sm:py-16 lg:py-24"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8">

        <Reveal className="mb-7 max-w-3xl sm:mb-10">

          <span className="mb-3 inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.18em] text-[#0055FF] sm:text-xs">
            <span className="h-1.5 w-1.5 rounded-full bg-[#0055FF]" />
            Compare Maintenance Plans
          </span>

          <h2 className="text-[29px] font-bold leading-[1.15] tracking-[-0.035em] text-[#101828] sm:text-[38px] lg:text-[46px]">
            Find the maintenance coverage that fits your requirements.
          </h2>

          <p className="mt-4 text-sm leading-[1.8] text-[#64748B] sm:text-base">
            Compare service coverage, maintenance frequency
            and technical assistance before choosing your plan.
          </p>

        </Reveal>

        {/* Desktop comparison table */}
        <Reveal className="hidden md:block">

          <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">

            <table className="w-full table-fixed border-collapse">

              <thead className="bg-slate-50">

                <tr>

                  <th
                    scope="col"
                    className="w-[34%] p-4 text-left text-xs font-bold text-[#101828] lg:p-6 lg:text-sm"
                  >
                    Maintenance Features
                  </th>

                  {planNames.map((name, index) => (
                    <th
                      key={name}
                      scope="col"
                      className={`p-4 text-center text-xs font-bold lg:text-sm ${
                        index === 1
                          ? "bg-blue-100/60 text-[#0055FF]"
                          : "text-[#101828]"
                      }`}
                    >
                      {name}
                    </th>
                  ))}

                </tr>

              </thead>

              <tbody>

                {comparison.map((row, rowIndex) => (
                  <tr
                    key={row.feature}
                    className={`border-t border-slate-100 ${
                      rowIndex % 2 === 0
                        ? "bg-white"
                        : "bg-slate-50/60"
                    }`}
                  >

                    <th
                      scope="row"
                      className="p-3.5 text-left text-xs font-medium text-[#475467] lg:px-6 lg:py-4"
                    >
                      {row.feature}
                    </th>

                    {row.values.map((value, index) => (
                      <td
                        key={index}
                        className={`p-3.5 text-center ${
                          index === 1
                            ? "bg-blue-50/70"
                            : ""
                        }`}
                      >
                        <FeatureValue value={value} />
                      </td>
                    ))}

                  </tr>
                ))}

                <tr className="border-t border-slate-100">

                  <td className="p-4" />

                  {planNames.map((plan, index) => (
                    <td
                      key={plan}
                      className={`p-3 lg:p-5 ${
                        index === 1
                          ? "bg-blue-50/70"
                          : ""
                      }`}
                    >
                      <Link
                        to="/contact"
                        state={{
                          service: "Maintenance & Support",
                          package: plan,
                        }}
                        className={`flex min-h-[44px] items-center justify-center gap-2 rounded-lg px-3 py-3 text-xs font-semibold ${
                          index === 1
                            ? "bg-[#0055FF] text-white"
                            : "bg-blue-50 text-[#0055FF]"
                        }`}
                      >
                        Choose Plan
                        <ArrowRight size={14} />
                      </Link>
                    </td>
                  ))}

                </tr>

              </tbody>

            </table>

          </div>

        </Reveal>

        {/* Mobile comparison cards */}
        <div className="space-y-3 md:hidden">

          {planNames.map((plan, index) => {
            const isOpen = activeIndex === index;

            return (
              <Reveal key={plan}>

                <article
                  className={`overflow-hidden rounded-xl border bg-white ${
                    index === 1
                      ? "border-blue-300"
                      : "border-slate-200"
                  }`}
                >

                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`comparison-panel-${index}`}
                    onClick={() =>
                      setActiveIndex(isOpen ? null : index)
                    }
                    className="flex min-h-[56px] w-full items-center justify-between gap-3 p-4 text-left"
                  >

                    <span className="text-sm font-bold text-[#101828]">
                      {plan}
                    </span>

                    <ChevronDown
                      size={18}
                      className={`shrink-0 text-[#0055FF] transition-transform ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />

                  </button>

                  <div
                    id={`comparison-panel-${index}`}
                    hidden={!isOpen}
                  >

                    <div className="border-t border-slate-100 px-4 pb-4">

                      {comparison.map((row) => (
                        <div
                          key={row.feature}
                          className="flex items-center justify-between gap-4 border-b border-slate-100 py-3"
                        >

                          <span className="min-w-0 text-xs leading-relaxed text-[#475467]">
                            {row.feature}
                          </span>

                          <div className="max-w-[42%] shrink-0 text-right">
                            <FeatureValue
                              value={row.values[index]}
                            />
                          </div>

                        </div>
                      ))}

                      <Link
                        to="/contact"
                        state={{
                          service: "Maintenance & Support",
                          package: plan,
                        }}
                        className="mt-4 flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-[#0055FF] px-4 py-3 text-xs font-semibold text-white"
                      >
                        Choose {plan}
                        <ArrowRight size={15} />
                      </Link>

                    </div>

                  </div>

                </article>

              </Reveal>
            );
          })}

        </div>

        <Reveal className="mt-5">

          <div className="flex items-start gap-2.5">

            <Info
              size={16}
              className="mt-0.5 shrink-0 text-[#0055FF]"
            />

            <p className="text-xs leading-[1.8] text-[#64748B]">
              Coverage applies within the agreed maintenance
              scope. Monitoring frequency is not a guaranteed
              incident response time or uptime commitment.
            </p>

          </div>

        </Reveal>

      </div>
    </section>
  );
};

export default MaintenanceComparison;