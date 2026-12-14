
import React from "react";
import { Link } from "react-router-dom";
import {
  CheckCircle2,
  ArrowRight,
  Clock,
  Users,
  Info,
} from "lucide-react";

import Reveal from "../../../components/common/Reveal";

import {
  websitePackages,
  formatPrice,
} from "../PricingData";

const WebsitePackageCard = ({ plan, index }) => (
  <Reveal
    delay={index * 0.08}
    className="h-full"
  >

    <article
      className={`relative flex h-full min-w-0 flex-col rounded-xl bg-white p-5 transition-all duration-300 sm:p-6 lg:p-7 ${
        plan.featured
          ? "border-2 border-[#0055FF] shadow-lg shadow-blue-100/50"
          : "border border-slate-200 hover:border-blue-200 hover:shadow-lg"
      }`}
    >

      {plan.featured && (
        <span className="mb-4 w-fit rounded-md bg-[#0055FF] px-3 py-1.5 text-[10px] font-semibold text-white absolute top-2 right-2 sm:top-5 sm:right-5">
          Recommended Package
        </span>
      )}

      <span className="text-[10px] font-bold uppercase tracking-wider text-[#0055FF]">
        {plan.label}
      </span>

      <h3 className="mt-3 text-xl font-bold tracking-tight text-[#101828] sm:text-2xl">
        {plan.name}
      </h3>

      <p className="mt-3 text-xs leading-[1.8] text-[#64748B] sm:text-sm">
        {plan.description}
      </p>

      {/* Price */}
      <div className="mt-5 border-y border-slate-100 py-5">

        <p className="text-[11px] text-slate-500">
          Starting from
        </p>

        <h4 className="mt-1 text-[36px] font-bold tracking-tight text-[#101828] sm:text-[40px]">
          ₹{formatPrice(plan.price)}
        </h4>

        <p className="mt-2 text-xs text-slate-500">
          One-time development cost
        </p>

      </div>

      {/* Ideal customer */}
      <div className="mt-4 space-y-3 rounded-lg bg-[#F5F7FA] p-3">

        <div className="flex items-start gap-2">

          <Users
            size={15}
            className="mt-0.5 shrink-0 text-[#0055FF]"
          />

          <div>
            <p className="text-[10px] font-semibold text-slate-500">
              Ideal For
            </p>

            <p className="mt-1 text-xs font-semibold text-[#101828]">
              {plan.idealFor}
            </p>
          </div>

        </div>

        <div className="flex items-start gap-2">

          <Clock
            size={15}
            className="mt-0.5 shrink-0 text-[#0055FF]"
          />

          <div>
            <p className="text-[10px] font-semibold text-slate-500">
              Estimated Delivery
            </p>

            <p className="mt-1 text-xs font-semibold text-[#101828]">
              {plan.delivery}
            </p>
          </div>

        </div>

      </div>

      {/* Features */}
      <h4 className="mt-6 text-[11px] font-bold uppercase tracking-wide text-[#101828]">
        Package Includes
      </h4>

      <ul className="mt-4 space-y-3">

        {plan.features.map((feature) => (
          <li
            key={feature}
            className="flex items-start gap-2.5 text-xs leading-relaxed text-[#475467] sm:text-sm"
          >

            <CheckCircle2
              size={15}
              className="mt-0.5 shrink-0 text-[#0055FF]"
            />

            {feature}

          </li>
        ))}

      </ul>

      {/* Package action */}
      <div className="mt-auto pt-7">

        <Link
          to="/contact"
          state={{
            service: "Website Design & Development",
            package: plan.name,
            estimatedPrice: formatPrice(plan.price),
            billingCycle: "one-time",
          }}
          className={`group flex min-h-[46px] w-full items-center justify-center gap-2 rounded-lg px-4 py-3 text-sm font-semibold transition-colors ${
            plan.featured
              ? "bg-[#0055FF] text-white hover:bg-blue-700"
              : "bg-[#F5F7FA] text-[#101828] hover:bg-blue-50 hover:text-[#0055FF]"
          }`}
        >
          Choose This Package

          <ArrowRight
            size={16}
            className="transition-transform group-hover:translate-x-1"
          />
        </Link>

        <Link
          to="/services/website-development"
          onClick={() => {
            window.scrollTo({
              top: 0,
              behavior: "smooth",
            });
          }}
          className="mt-3 flex min-h-[36px] items-center justify-center text-xs font-semibold text-[#0055FF] hover:underline"
        >
          Explore Website Development
        </Link>

      </div>

    </article>

  </Reveal>
);

const WebsitePackages = () => {
  return (
    <section
      id="website-packages"
      className="scroll-mt-24 bg-[#F5F7FA] py-10 sm:py-16 lg:py-24"
    >

      <div className="mx-auto max-w-[1360px] px-5 sm:px-8">

        <Reveal className="mb-7 max-w-3xl sm:mb-10 mx-auto">

          <span className="mb-3 flex justify-center items-center gap-2 text-[10px] font-bold uppercase tracking-[0.18em] text-[#0055FF] sm:text-xs">
            <span className="h-1.5 w-1.5 rounded-full bg-[#0055FF]" />

            Website Development Packages
          </span>

          <h2 className="text-[29px] font-bold leading-[1.15] tracking-[-0.035em] text-[#101828] sm:text-[38px] lg:text-[46px] text-center">
            The right website for every stage of your business.
          </h2>

          <p className="mt-4 text-sm leading-[1.8] text-[#64748B] sm:text-base text-center">
            From focused landing pages to comprehensive
            corporate websites, choose a development
            package that fits your business requirements.
          </p>

        </Reveal>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 lg:gap-6">

          {websitePackages.map((plan, index) => (
            <WebsitePackageCard
              key={plan.id}
              plan={plan}
              index={index}
            />
          ))}

        </div>

        <Reveal className="mt-6">

          <div className="flex items-start gap-3 rounded-lg border border-slate-200 bg-white p-4 sm:p-5">

            <Info
              size={18}
              className="mt-0.5 shrink-0 text-[#0055FF]"
            />

            <p className="text-xs leading-[1.8] text-[#64748B]">
              All prices are indicative starting costs.
              Final pricing depends on the approved
              requirements, design complexity and
              functionality. Hosting, domain registration,
              premium services and applicable taxes are
              separate unless included in the proposal.
            </p>

          </div>

        </Reveal>

      </div>

    </section>
  );
};

export default WebsitePackages;