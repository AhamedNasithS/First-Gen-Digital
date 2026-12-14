
import React, { useState, useId } from "react";
import { Link } from "react-router-dom";
import {
  CheckCircle2,
  Minus,
  ChevronDown,
  ArrowRight,
} from "lucide-react";

import Reveal from "../../../components/common/Reveal";

import {
  websitePackages,
  websiteComparison,
  formatPrice,
} from "../PricingData";

const FeatureValue = ({ value }) => {
  if (value === true) {
    return (
      <span className="inline-flex items-center justify-center">
        <CheckCircle2
          size={17}
          className="text-[#0055FF]"
          aria-hidden="true"
        />
        <span className="sr-only">Included</span>
      </span>
    );
  }

  if (value === false) {
    return (
      <span className="inline-flex items-center justify-center">
        <Minus
          size={16}
          className="text-slate-400"
          aria-hidden="true"
        />
        <span className="sr-only">Not included</span>
      </span>
    );
  }

  return (
    <span className="text-xs font-medium text-[#475467]">
      {value}
    </span>
  );
};

const PackageButton = ({ plan }) => (
  <Link
    to="/contact"
    state={{
      service: "Website Design & Development",
      package: plan.name,
      estimatedPrice: formatPrice(plan.price),
      billingCycle: "one-time",
    }}
    className={`flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg px-3 py-3 text-xs font-semibold transition ${
      plan.featured
        ? "bg-[#0055FF] text-white hover:bg-blue-700"
        : "bg-blue-50 text-[#0055FF] hover:bg-blue-100"
    }`}
  >
    Choose Package
    <ArrowRight size={14} />
  </Link>
);

const WebsiteComparison = () => {
  const [activeIndex, setActiveIndex] = useState(1);
  const comparisonId = useId();

  return (
    <section
      id="website-comparison"
      className="scroll-mt-24 bg-white py-10 sm:py-16 lg:py-24"
    >

      <div className="mx-auto max-w-[1360px] px-5 sm:px-8">

        <Reveal className="mb-7 max-w-3xl sm:mb-10 mx-auto">

          <span className="mb-3 flex justify-center items-center gap-2 text-[10px] font-bold uppercase tracking-[0.18em] text-[#0055FF] sm:text-xs">
            <span className="h-1.5 w-1.5 rounded-full bg-[#0055FF]" />

            Compare Website Packages
          </span>

          <h2 className="text-[29px] font-bold leading-[1.15] tracking-[-0.035em] text-[#101828] sm:text-[38px] lg:text-[46px] text-center">
            Understand what your project may require.
          </h2>

          <p className="mt-4 text-sm leading-[1.8] text-[#64748B] sm:text-base text-center">
            Compare the features and development coverage
            available across our website packages.
          </p>

        </Reveal>

        {/* Desktop comparison table */}
        <Reveal className="hidden lg:block">

          <div className="overflow-hidden rounded-xl border border-slate-200">

            <table className="w-full table-fixed border-collapse">

              <thead className="bg-[#F5F7FA]">

                <tr>

                  <th
                    scope="col"
                    className="w-[34%] p-5 text-left text-sm font-bold text-[#101828]"
                  >
                    Development Features
                  </th>

                  {websitePackages.map((plan) => (
                    <th
                      key={plan.id}
                      scope="col"
                      className={`p-5 text-center ${
                        plan.featured
                          ? "bg-blue-100/60"
                          : ""
                      }`}
                    >

                      <p className="text-sm font-bold text-[#101828]">
                        {plan.name}
                      </p>

                      <p className="mt-2 text-xs font-semibold text-[#0055FF]">
                        ₹{formatPrice(plan.price)}
                      </p>

                    </th>
                  ))}

                </tr>

              </thead>

              <tbody>

                {websiteComparison.map((item, index) => (
                  <tr
                    key={item.label}
                    className={`border-t border-slate-100 ${
                      index % 2 === 0
                        ? "bg-white"
                        : "bg-slate-50/60"
                    }`}
                  >

                    <th
                      scope="row"
                      className="px-5 py-4 text-left text-xs font-medium text-[#475467]"
                    >
                      {item.label}
                    </th>

                    {item.values.map((value, index) => (
                      <td
                        key={index}
                        className={`p-4 text-center ${
                          index === 1 ? "bg-blue-50/60" : ""
                        }`}
                      >
                        <FeatureValue value={value} />
                      </td>
                    ))}

                  </tr>
                ))}

                <tr className="border-t border-slate-100">

                  <td />

                  {websitePackages.map((plan) => (
                    <td
                      key={plan.id}
                      className={`p-4 ${
                        plan.featured ? "bg-blue-50/60" : ""
                      }`}
                    >
                      <PackageButton plan={plan} />
                    </td>
                  ))}

                </tr>

              </tbody>

            </table>

          </div>

        </Reveal>

        {/* Mobile and tablet comparison */}
        <div className="space-y-3 lg:hidden">

          {websitePackages.map((plan, index) => {
            const isOpen = activeIndex === index;
            const panelId = `${comparisonId}-${index}`;

            return (
              <Reveal key={plan.id}>

                <article
                  className={`overflow-hidden rounded-xl border bg-white ${
                    plan.featured
                      ? "border-blue-300"
                      : "border-slate-200"
                  }`}
                >

                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() =>
                      setActiveIndex((current) =>
                        current === index ? null : index
                      )
                    }
                    className="flex w-full items-center justify-between gap-3 bg-[#F5F7FA] p-4 text-left"
                  >

                    <div className="min-w-0">

                      <h3 className="text-sm font-bold text-[#101828]">
                        {plan.name}
                      </h3>

                      <p className="mt-1 text-xs font-semibold text-[#0055FF]">
                        ₹{formatPrice(plan.price)}
                      </p>

                    </div>

                    <ChevronDown
                      size={19}
                      className={`shrink-0 text-[#0055FF] transition-transform ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />

                  </button>

                  <div id={panelId} hidden={!isOpen}>

                    <div className="px-4 pb-4">

                      {websiteComparison.map((item) => (
                        <div
                          key={item.label}
                          className="flex items-center justify-between gap-4 border-b border-slate-100 py-3.5"
                        >

                          <span className="min-w-0 text-xs leading-relaxed text-[#475467]">
                            {item.label}
                          </span>

                          <div className="max-w-[45%] shrink-0 text-right">
                            <FeatureValue
                              value={item.values[index]}
                            />
                          </div>

                        </div>
                      ))}

                      <div className="mt-4">
                        <PackageButton plan={plan} />
                      </div>

                    </div>

                  </div>

                </article>

              </Reveal>
            );
          })}

        </div>

        <p className="mt-5 text-xs leading-[1.8] text-slate-500">
          Additional requirements can be included through
          a customized proposal. Estimated delivery depends
          on the approved scope and availability of content.
        </p>

      </div>

    </section>
  );
};

export default WebsiteComparison;