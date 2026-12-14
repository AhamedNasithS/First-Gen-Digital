
import React from "react";
import { Link, NavLink } from "react-router-dom";

import {
  ChevronRight,
  ShieldCheck,
  Printer,
  Download,
  FileText,
  Cookie,
  Truck,
  RefreshCw,
} from "lucide-react";

import { policyLinks } from "../privacyData";

const policyIcons = [
  ShieldCheck,
  FileText,
  RefreshCw,
  Truck,
  Cookie,
];

const PrivacyHero = () => {
  return (
    <section className="bg-[#F0F2F5]">

      <div className="mx-auto max-w-[1360px] px-5 pt-5 sm:px-8 sm:pt-8">

        <nav
          aria-label="Breadcrumb"
          className="no-print flex flex-wrap items-center gap-2 text-xs text-slate-500"
        >

          <Link to="/" className="hover:text-[#0055FF]">
            Home
          </Link>

          <ChevronRight size={12} />

          <span>Legal & Policies</span>

          <ChevronRight size={12} />

          <span
            aria-current="page"
            className="font-semibold text-[#101828]"
          >
            Privacy Policy
          </span>

        </nav>

        <div className="mt-6 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">

          <div className="min-w-0 max-w-3xl">

            <span className="inline-flex items-center gap-2 rounded-full bg-blue-100/60 px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-[#0055FF]">

              <ShieldCheck size={13} />

              Legal & Data Protection

            </span>

            <h1 className="mt-4 text-[38px] font-bold leading-[1.1] tracking-[-0.045em] text-[#101828] sm:text-[48px] lg:text-[60px]">

              Privacy Policy

            </h1>

            <p className="mt-3 max-w-2xl text-sm leading-[1.85] text-[#64748B] sm:text-base">

              Understand how information is collected,
              processed and handled when you partner
              with or utilize services provided by
              First Gen Digital.

            </p>

          </div>

          {/* Print actions */}
          <div className="no-print grid shrink-0 grid-cols-2 gap-2 sm:flex">

            <button
              type="button"
              onClick={() => window.print()}
              className="flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-3 text-xs font-semibold text-[#101828] sm:px-5"
            >

              <Printer size={16} />

              Print Document

            </button>

            <button
              type="button"
              onClick={() => window.print()}
              className="flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#0055FF] px-3 py-3 text-xs font-semibold text-white transition hover:bg-blue-700 sm:px-5"
            >

              <Download size={16} />

              Save as PDF

            </button>

          </div>

        </div>

        {/* Related policy navigation */}
        <nav
          aria-label="Legal policy navigation"
          data-lenis-prevent
          className="no-print mt-6 flex min-w-0 gap-2 overflow-x-auto pb-3"
        >

          {policyLinks.map((item, index) => {
            const Icon = policyIcons[index];

            return (
              <NavLink
                key={item.path}
                to={item.path}
                end
                className={({ isActive }) =>
                  `flex min-h-[38px] shrink-0 items-center gap-2 whitespace-nowrap rounded-full px-4 py-2 text-[11px] font-semibold transition-colors ${
                    isActive
                      ? "bg-[#0055FF] text-white"
                      : "border border-slate-200/50 bg-white text-[#475467] hover:text-[#0055FF]"
                  }`
                }
              >

                <Icon size={14} />

                {item.title}

              </NavLink>
            );
          })}

        </nav>

      </div>

    </section>
  );
};

export default PrivacyHero;