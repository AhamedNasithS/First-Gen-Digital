
import React from "react";
import { Link } from "react-router-dom";

import {
  ChevronRight,
  Printer,
  Download,
  FileText,
} from "lucide-react";

import Reveal from "../../../../components/common/Reveal";

const TermsHero = () => {
  const handlePrint = () => {
    window.print();
  };

  return (
    <section className="relative isolate overflow-hidden bg-[#F0F2F5]">

      <div className="mx-auto max-w-[1360px] px-5 sm:px-8">

        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="no-print flex flex-wrap items-center gap-2 py-5 text-[11px] text-slate-500 sm:py-7 sm:text-xs"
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
            Terms & Conditions
          </span>

        </nav>

        <div className="flex flex-col gap-6 pb-8 lg:flex-row lg:items-end lg:justify-between lg:pb-12">

          <Reveal className="min-w-0 max-w-4xl">

            <span className="inline-flex items-center gap-2 rounded-full bg-slate-200 px-3 py-1.5 text-[9px] font-bold uppercase tracking-wider text-[#475467] sm:text-[10px]">

              <FileText size={12} />

              Commercial Service Governance

            </span>

            <h1 className="mt-4 text-[33px] font-bold leading-[1.1] tracking-[-0.045em] text-[#101828] min-[390px]:text-[38px] sm:text-[48px] lg:text-[60px]">

              Terms & Conditions &
              Commercial Governance

            </h1>

            <p className="mt-4 max-w-2xl text-sm leading-[1.85] text-[#64748B] sm:text-base">

              Review our commercial framework governing
              website development, technology services,
              project modifications, payment structures,
              delivery arrangements and ongoing support.

            </p>

          </Reveal>

          {/* Document actions */}
          <div className="no-print grid shrink-0 grid-cols-2 gap-2 sm:flex">

            <button
              type="button"
              onClick={handlePrint}
              className="flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-3 text-xs font-semibold text-[#101828] transition hover:text-[#0055FF] sm:px-5"
            >

              <Printer size={16} />

              Print Page

            </button>

            <button
              type="button"
              onClick={handlePrint}
              className="flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#0055FF] px-3 py-3 text-xs font-semibold text-white transition hover:bg-blue-700 sm:px-5"
            >

              <Download size={16} />

              Save as PDF

            </button>

          </div>

        </div>

      </div>

    </section>
  );
};

export default TermsHero;