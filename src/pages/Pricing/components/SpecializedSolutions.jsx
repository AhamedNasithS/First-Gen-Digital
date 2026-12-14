
import React from "react";
import { Link } from "react-router-dom";
import {
  CalendarDays,
  ShoppingBag,
  LayoutDashboard,
  CheckCircle2,
  ArrowRight,
} from "lucide-react";

import Reveal from "../../../components/common/Reveal";

import {
  specializedPackages,
  formatPrice,
} from "../PricingData";

const BookingPreview = () => (
  <div className="rounded-lg border border-slate-200 bg-white p-3">

    <div className="flex items-center gap-2 border-b border-slate-100 pb-3">

      <CalendarDays size={15} className="text-[#0055FF]" />

      <span className="text-[10px] font-bold text-[#101828]">
        Appointment Scheduler
      </span>

    </div>

    <div className="mt-3 grid grid-cols-[1fr_0.65fr] gap-2">

      <div className="rounded-md bg-[#F5F7FA] p-2">

        <p className="mb-2 text-center text-[9px] font-semibold text-slate-500">
          Select Appointment Date
        </p>

        <div className="grid grid-cols-7 gap-1">

          {Array.from({ length: 28 }, (_, index) => (
            <div
              key={index}
              className={`flex aspect-square items-center justify-center rounded text-[8px] ${
                index === 10
                  ? "bg-[#0055FF] font-semibold text-white"
                  : "bg-white text-slate-500"
              }`}
            >
              {index + 1}
            </div>
          ))}

        </div>

      </div>

      <div className="space-y-1.5">

        {["09:00 AM", "10:30 AM", "11:30 AM", "02:00 PM"].map(
          (time, index) => (
            <div
              key={time}
              className={`rounded-md px-1 py-2 text-center text-[9px] font-medium ${
                index === 2
                  ? "border border-blue-200 bg-blue-50 text-[#0055FF]"
                  : "bg-[#F5F7FA] text-slate-500"
              }`}
            >
              {time}
            </div>
          )
        )}

      </div>

    </div>

    <div className="mt-3 rounded bg-[#0055FF] py-2 text-center text-[10px] font-semibold text-white">
      Confirm Appointment
    </div>

  </div>
);

const CommercePreview = () => (
  <div className="rounded-lg border border-slate-200 bg-white p-3">

    <div className="flex items-center justify-between border-b border-slate-100 pb-3">

      <span className="text-[11px] font-bold text-[#101828]">
        Online Store
      </span>

      <ShoppingBag
        size={16}
        className="text-[#0055FF]"
      />

    </div>

    <div className="mt-3 grid grid-cols-3 gap-2">

      {[1, 2, 3].map((item) => (
        <div
          key={item}
          className="rounded-md border border-slate-100 bg-[#F5F7FA] p-2"
        >

          <div className="flex aspect-square items-center justify-center rounded bg-blue-50">

            <ShoppingBag
              size={25}
              strokeWidth={1.3}
              className="text-blue-400"
            />

          </div>

          <p className="mt-2 text-[9px] font-semibold text-[#101828]">
            Product {item}
          </p>

          <p className="mt-1 text-[10px] font-bold text-[#0055FF]">
            ₹{item * 499}
          </p>

          <div className="mt-2 rounded bg-[#0055FF] py-1.5 text-center text-[8px] font-medium text-white">
            Add to Cart
          </div>

        </div>
      ))}

    </div>

    <p className="mt-3 text-[9px] text-slate-500">
      Sample product catalogue interface
    </p>

  </div>
);

const ApplicationPreview = () => (
  <div className="rounded-lg border border-slate-700 bg-[#0D1422] p-3">

    <div className="flex items-center gap-2 border-b border-white/10 pb-3">

      <LayoutDashboard
        size={15}
        className="text-blue-300"
      />

      <span className="text-[10px] font-semibold text-white">
        Business Management Dashboard
      </span>

    </div>

    <div className="mt-3 grid grid-cols-3 gap-2">

      {[
        ["Records", "128"],
        ["Active Tasks", "24"],
        ["Completed", "86"],
      ].map(([label, value]) => (
        <div
          key={label}
          className="rounded bg-white/[0.07] p-2"
        >

          <p className="text-[8px] text-slate-400">
            {label}
          </p>

          <p className="mt-1 text-sm font-bold text-blue-200">
            {value}
          </p>

        </div>
      ))}

    </div>

    <div className="mt-3 rounded bg-white/5 p-2">

      <svg
        viewBox="0 0 300 65"
        className="w-full"
        aria-hidden="true"
      >

        {[15, 35, 55].map((y) => (
          <line
            key={y}
            x1="0"
            y1={y}
            x2="300"
            y2={y}
            stroke="#334155"
            strokeDasharray="4 4"
          />
        ))}

        <path
          d="M0 55 L30 42 L60 48 L90 27 L120 35 L150 18 L180 25 L210 9 L240 17 L270 6 L300 12"
          fill="none"
          stroke="#60a5fa"
          strokeWidth="2"
          strokeLinejoin="round"
        />

      </svg>

    </div>

    <p className="mt-2 text-[9px] text-slate-400">
      Illustrative business application data
    </p>

  </div>
);

const previews = {
  booking: BookingPreview,
  commerce: CommercePreview,
  application: ApplicationPreview,
};

const SpecializedSolutions = () => {
  return (
    <section
      id="specialized-solutions"
      className="scroll-mt-24 bg-[#F5F7FA] py-10 sm:py-16 lg:py-24"
    >

      <div className="mx-auto max-w-[1360px] px-5 sm:px-8">

        <Reveal className="mb-7 max-w-3xl sm:mb-10 mx-auto">

          <span className="mb-3 flex justify-center items-center gap-2 text-[10px] font-bold uppercase tracking-[0.18em] text-[#0055FF] sm:text-xs">

            <span className="h-1.5 w-1.5 rounded-full bg-[#0055FF]" />

            Specialized Digital Solutions

          </span>

          <h2 className="text-[29px] font-bold leading-[1.15] tracking-[-0.035em] text-[#101828] sm:text-[38px] lg:text-[46px] text-center">
            Powerful solutions for specialized business requirements.
          </h2>

          <p className="mt-4 text-sm leading-[1.8] text-[#64748B] sm:text-base text-center">
            Go beyond a traditional website with digital
            solutions designed around business operations,
            customer transactions and custom workflows.
          </p>

        </Reveal>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 lg:gap-5">

          {specializedPackages.map((plan, index) => {
            const Preview = previews[plan.type];

            return (
              <Reveal
                key={plan.id}
                delay={index * 0.08}
                className="h-full"
              >

                <article className="flex h-full min-w-0 flex-col rounded-xl border border-slate-200/60 bg-white p-4 transition-all hover:border-blue-200 hover:shadow-lg sm:p-6">

                  <div className="rounded-lg bg-[#F5F7FA] p-3">
                    <Preview />

                    <p className="mt-2 text-center text-[9px] text-slate-500">
                      Interface concept
                    </p>
                  </div>

                  <span className="mt-5 text-[10px] font-bold uppercase tracking-wide text-[#0055FF]">
                    {plan.label}
                  </span>

                  <h3 className="mt-2 text-lg font-bold tracking-tight text-[#101828] sm:text-xl">
                    {plan.name}
                  </h3>

                  <p className="mt-3 text-xs leading-[1.8] text-[#64748B] sm:text-sm">
                    {plan.description}
                  </p>

                  <div className="mt-5 border-y border-slate-100 py-4">

                    <span className="text-[10px] text-slate-500">
                      Starting from
                    </span>

                    <h4 className="mt-1 text-[30px] font-bold tracking-tight text-[#101828] sm:text-[34px]">
                      ₹{formatPrice(plan.price)}
                    </h4>

                    <p className="mt-1 text-[10px] text-slate-500">
                      Project-based development
                    </p>

                  </div>

                  <ul className="my-5 space-y-3">

                    {plan.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-2 text-xs leading-relaxed text-[#475467]"
                      >

                        <CheckCircle2
                          size={15}
                          className="mt-0.5 shrink-0 text-[#0055FF]"
                        />

                        {feature}

                      </li>
                    ))}

                  </ul>

                  <div className="mt-auto pt-4">

                    <Link
                      to="/contact"
                      state={{
                        service: plan.name,
                        package: plan.name,
                        estimatedPrice: formatPrice(plan.price),
                        billingCycle: "one-time",
                      }}
                      className={`flex min-h-[46px] w-full items-center justify-center gap-2 rounded-lg px-4 py-3 text-xs font-semibold transition ${
                        plan.type === "application"
                          ? "bg-[#0055FF] text-white hover:bg-blue-700"
                          : "bg-[#F5F7FA] text-[#101828] hover:bg-blue-50"
                      }`}
                    >
                      Discuss Your Requirements
                      <ArrowRight size={15} />
                    </Link>

                    <Link
                      to={plan.route}
                      className="mt-3 block text-center text-xs font-semibold text-[#0055FF] hover:underline"
                    >
                      Explore Solution
                    </Link>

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

export default SpecializedSolutions;