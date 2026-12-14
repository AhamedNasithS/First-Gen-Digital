
import React from "react";
import { Link } from "react-router-dom";

import {
  FileText,
  Search,
  ClipboardCheck,
  Wallet,
  ArrowRight,
  Info,
} from "lucide-react";

import Reveal from "../../../../components/common/Reveal";

import { refundProcess } from "../refundData";

const icons = [
  FileText,
  Search,
  ClipboardCheck,
  Wallet,
];

const RefundProcess = () => {
  return (
    <section
      id="refund-request-process"
      className="bg-white py-10 sm:py-16 lg:py-24"
    >

      <div className="mx-auto max-w-[1360px] px-5 sm:px-8">

        <Reveal className="mb-7 max-w-3xl sm:mb-10">

          <span className="mb-3 inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-wider text-[#0055FF]">

            <span className="h-1.5 w-1.5 rounded-full bg-[#0055FF]" />

            Refund Request Procedure

          </span>

          <h2 className="text-[29px] font-bold leading-[1.15] tracking-[-0.035em] text-[#101828] sm:text-[38px] lg:text-[46px]">

            How to request a cancellation or refund.

          </h2>

          <p className="mt-4 text-sm leading-[1.85] text-[#64748B] sm:text-base">

            Follow our structured request process
            to communicate your requirements and
            initiate an appropriate commercial review.

          </p>

        </Reveal>

        {/* Refund workflow */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">

          {refundProcess.map((item, index) => {
            const Icon = icons[index];

            return (
              <div
                key={item.number}
                className="relative flex min-w-0 items-start gap-3 sm:block"
              >

                {/* Mobile timeline connector */}
                {index !== refundProcess.length - 1 && (
                  <div
                    aria-hidden="true"
                    className="absolute -bottom-5 left-[17px] top-8 w-px bg-blue-200 sm:hidden"
                  />
                )}

                <span className="relative z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-4 border-white bg-[#0055FF] text-[10px] font-bold text-white sm:hidden">

                  {item.number}

                </span>

                <Reveal
                  delay={index * 0.08}
                  className="min-w-0 flex-1 sm:h-full"
                >

                  <article className="flex h-full flex-col rounded-xl border border-slate-200/50 bg-[#F5F7FA] p-4 sm:p-6">

                    <div className="flex items-center justify-between gap-2">

                      <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-blue-50 text-[#0055FF]">

                        <Icon
                          size={23}
                          strokeWidth={1.8}
                        />

                      </div>

                      <span className="hidden text-sm font-bold text-[#0055FF] sm:inline">

                        {item.number}

                      </span>

                    </div>

                    <h3 className="mt-5 text-sm font-bold leading-snug text-[#101828] sm:text-base">

                      {item.title}

                    </h3>

                    <p className="mt-3 text-xs leading-[1.85] text-[#64748B] sm:text-sm">

                      {item.description}

                    </p>

                  </article>

                </Reveal>

              </div>
            );
          })}

        </div>

        {/* Required information */}
        <Reveal className="mt-6">

          <div className="rounded-xl border border-slate-200/50 bg-[#F0F2F5] p-4 sm:p-6">

            <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">

              <div className="min-w-0">

                <div className="flex items-center gap-2">

                  <Info
                    size={18}
                    className="text-[#0055FF]"
                  />

                  <h3 className="text-sm font-bold text-[#101828]">

                    Information required for assessment

                  </h3>

                </div>

                <p className="mt-3 text-xs leading-[1.85] text-[#64748B]">

                  Please provide your name, business
                  contact details, project reference,
                  relevant payment reference and
                  cancellation or refund reason.
                  Do not share payment card credentials.

                </p>

              </div>

              <Link
                to="/contact"
                state={{
                  service: "General Enquiry",
                  subject: "Cancellation & Refund Request",
                  requirement: "Refund Assessment",
                  requestType: "Refund Request",
                }}
                className="no-print flex min-h-[46px] shrink-0 items-center justify-center gap-2 rounded-lg bg-[#0055FF] px-5 py-3 text-xs font-semibold text-white transition hover:bg-blue-700"
              >

                Submit a Request

                <ArrowRight size={16} />

              </Link>

            </div>

          </div>

        </Reveal>

      </div>

    </section>
  );
};

export default RefundProcess;