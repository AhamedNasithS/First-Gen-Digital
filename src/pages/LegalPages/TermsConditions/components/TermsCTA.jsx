
import React from "react";
import { Link } from "react-router-dom";

import {
  FileText,
  ArrowRight,
} from "lucide-react";

import Reveal from "../../../../components/common/Reveal";

const TermsCTA = () => {
  return (
    <section className="no-print bg-[#F5F7FA] pb-10 pt-5 sm:pb-16 lg:pb-20">

      <div className="mx-auto max-w-[1360px] px-5 sm:px-8">

        <Reveal>

          <div className="rounded-xl border border-slate-200/40 bg-[#E9EDF3] p-5 sm:p-8 lg:p-10">

            <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">

              <div className="max-w-2xl">

                <span className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-wider text-[#0055FF]">

                  <FileText size={14} />

                  Need Commercial Clarity?

                </span>

                <h2 className="mt-3 text-[24px] font-bold leading-[1.2] tracking-[-0.025em] text-[#101828] sm:text-[30px] lg:text-[36px]">

                  Have questions about milestone terms
                  or quotations?

                </h2>

                <p className="mt-3 text-sm leading-[1.85] text-[#64748B]">

                  Discuss your project requirements,
                  payment arrangements and commercial
                  proposal directly with our team.

                </p>

              </div>

              <div className="flex shrink-0 flex-col gap-2.5 sm:flex-row sm:flex-wrap">

                <Link
                  to="/contact"
                  state={{
                    service: "General Enquiry",
                    requirement: "Commercial Terms Consultation",
                    requestType: "Commercial Enquiry",
                    subject: "Commercial Terms & Quotations",
                  }}
                  className="group flex min-h-[46px] items-center justify-center gap-2 rounded-lg bg-[#0055FF] px-5 py-3 text-xs font-semibold text-white transition hover:bg-blue-700"
                >

                  Contact Commercial Desk

                  <ArrowRight
                    size={16}
                    className="transition-transform group-hover:translate-x-1"
                  />

                </Link>

                <Link
                  to="/pricing"
                  className="flex min-h-[46px] items-center justify-center rounded-lg border border-slate-200/50 bg-white px-5 py-3 text-xs font-semibold text-[#101828] transition hover:text-[#0055FF]"
                >

                  Review Pricing Terms

                </Link>

              </div>

            </div>

          </div>

        </Reveal>

      </div>

    </section>
  );
};

export default TermsCTA;