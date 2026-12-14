
import React from "react";
import { Link, NavLink } from "react-router-dom";

import {
  ChevronRight,
  Printer,
  Download,
  ShieldCheck,
} from "lucide-react";

import { refundMetadata } from "../refundData";

const policies = [
  {
    label: "Terms & Conditions",
    path: "/terms-and-conditions",
  },
  {
    label: "Privacy Policy",
    path: "/privacy-policy",
  },
  {
    label: "Cancellation & Refund",
    path: "/refund-policy",
  },
  {
    label: "Service Delivery",
    path: "/service-delivery-policy",
  },
  {
    label: "Cookie Policy",
    path: "/cookie-policy",
  },
];

const RefundHero = () => {
  return (
    <section className="bg-[#F0F2F5]">

      <div className="mx-auto max-w-[1360px] px-5 pt-5 sm:px-8 sm:pt-8">

        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="no-print flex flex-wrap items-center gap-2 text-xs text-slate-500"
        >

          <Link
            to="/"
            className="hover:text-[#0055FF]"
          >
            Home
          </Link>

          <ChevronRight size={12} />

          <span>Legal & Policies</span>

          <ChevronRight size={12} />

          <span
            aria-current="page"
            className="font-semibold text-[#0055FF]"
          >
            Cancellation & Refund
          </span>

        </nav>

        {/* Hero heading */}
        <div className="mt-6 flex flex-col gap-6 pb-7 lg:flex-row lg:items-end lg:justify-between lg:pb-10">

          <div className="min-w-0 max-w-4xl">

            <span className="inline-flex items-center gap-2 rounded-full bg-blue-100/60 px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-[#0055FF]">

              <ShieldCheck size={14} />

              Commercial Transparency

            </span>

            <h1 className="mt-4 text-[34px] font-bold leading-[1.1] tracking-[-0.045em] text-[#101828] min-[390px]:text-[40px] sm:text-[48px] lg:text-[60px]">

              Cancellation & Refund Policy

            </h1>

            <p className="mt-4 max-w-2xl text-sm leading-[1.85] text-[#64748B] sm:text-base">

              Understand our project cancellation
              procedures, refund eligibility,
              payment settlements and commercial
              resolution arrangements.

            </p>

          </div>

          {/* Document actions */}
          <div className="no-print grid shrink-0 grid-cols-2 gap-2 sm:flex">

            <button
              type="button"
              onClick={() => window.print()}
              className="flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-3 text-xs font-semibold text-[#101828]"
            >

              <Printer size={16} />

              Print Policy

            </button>

            <button
              type="button"
              onClick={() => window.print()}
              className="flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#0055FF] px-4 py-3 text-xs font-semibold text-white transition hover:bg-blue-700"
            >

              <Download size={16} />

              Save as PDF

            </button>

          </div>

        </div>

        {/* Policy navigation */}
        <nav
          aria-label="Related policies"
          data-lenis-prevent
          className="no-print flex min-w-0 gap-2 overflow-x-auto pb-4"
        >

          {policies.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end
              className={({ isActive }) =>
                `flex min-h-[40px] shrink-0 items-center whitespace-nowrap rounded-full px-4 py-2.5 text-xs font-semibold transition-colors ${
                  isActive
                    ? "bg-[#0055FF] text-white"
                    : "border border-slate-200 bg-white text-[#475467] hover:text-[#0055FF]"
                }`
              }
            >

              {item.label}

            </NavLink>
          ))}

        </nav>

        {/* Document metadata */}
        <div className="grid grid-cols-2 gap-4 rounded-xl border border-slate-200/50 bg-white p-4 sm:p-5 lg:grid-cols-4">

          {[
            ["Effective Date", refundMetadata.effectiveDate],
            ["Last Updated", refundMetadata.lastUpdated],
            ["Document Version", refundMetadata.version],
            ["Policy Status", refundMetadata.status],
          ].map(([label, value]) => (
            <div key={label} className="min-w-0">

              <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500">

                {label}

              </p>

              <p className="mt-2 break-words text-xs font-semibold text-[#101828] sm:text-sm">

                {value}

              </p>

            </div>
          ))}

        </div>

      </div>

    </section>
  );
};

export default RefundHero;