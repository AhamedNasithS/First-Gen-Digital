
import React from "react";

import {
  Info,
  ShieldCheck,
  ArrowUp,
} from "lucide-react";

import {
  refundSections,
  refundMatrix,
  refundMetadata,
} from "../refundData";

const RefundMatrix = () => (
  <div className="policy-table mt-6 overflow-hidden rounded-xl border border-slate-200">

    <div className="bg-[#E9EDF3] px-4 py-4 sm:px-5">

      <h3 className="text-sm font-bold text-[#101828]">

        Refund Eligibility Matrix

      </h3>

      <p className="mt-1 text-[11px] text-slate-500">

        General commercial assessment reference

      </p>

    </div>

    {/* Desktop table */}
    <div className="policy-desktop-table hidden xl:block">

      <table className="w-full table-fixed border-collapse">

        <caption className="sr-only">

          Refund eligibility by service and cancellation stage

        </caption>

        <thead className="bg-[#F5F7FA]">

          <tr>

            {[
              "Service Category",
              "Cancellation Stage",
              "Refund Eligibility",
              "Assessment Conditions",
            ].map((item) => (
              <th
                key={item}
                scope="col"
                className="break-words px-4 py-4 text-left text-[10px] font-bold uppercase tracking-wide text-slate-500"
              >

                {item}

              </th>
            ))}

          </tr>

        </thead>

        <tbody>

          {refundMatrix.map((item, index) => (
            <tr
              key={`${item.service}-${item.stage}`}
              className={`border-t border-slate-100 ${
                index % 2 === 0
                  ? "bg-white"
                  : "bg-slate-50/60"
              }`}
            >

              <th
                scope="row"
                className="break-words px-4 py-4 text-left align-top text-xs font-semibold leading-relaxed text-[#101828]"
              >

                {item.service}

              </th>

              <td className="break-words px-4 py-4 align-top text-xs leading-relaxed text-[#64748B]">

                {item.stage}

              </td>

              <td className="break-words px-4 py-4 align-top text-xs font-semibold leading-relaxed text-[#0055FF]">

                {item.eligibility}

              </td>

              <td className="break-words px-4 py-4 align-top text-xs leading-[1.75] text-[#64748B]">

                {item.condition}

              </td>

            </tr>
          ))}

        </tbody>

      </table>

    </div>

    {/* Mobile and tablet matrix */}
    <div className="policy-mobile-table divide-y divide-slate-200 xl:hidden">

      {refundMatrix.map((item) => (
        <article
          key={`${item.service}-${item.stage}`}
          className="bg-white p-4 sm:p-5"
        >

          <h4 className="text-sm font-bold text-[#101828]">

            {item.service}

          </h4>

          <dl className="mt-4 space-y-3">

            <div>

              <dt className="text-[10px] font-bold uppercase tracking-wide text-slate-500">

                Cancellation Stage

              </dt>

              <dd className="mt-1.5 text-xs leading-relaxed text-[#475467]">

                {item.stage}

              </dd>

            </div>

            <div>

              <dt className="text-[10px] font-bold uppercase tracking-wide text-slate-500">

                Refund Eligibility

              </dt>

              <dd className="mt-1.5 text-xs font-semibold text-[#0055FF]">

                {item.eligibility}

              </dd>

            </div>

            <div>

              <dt className="text-[10px] font-bold uppercase tracking-wide text-slate-500">

                Assessment Conditions

              </dt>

              <dd className="mt-1.5 text-xs leading-[1.85] text-[#475467]">

                {item.condition}

              </dd>

            </div>

          </dl>

        </article>
      ))}

    </div>

  </div>
);

const PolicyNote = ({ note }) => (
  <div className="mt-5 rounded-lg bg-[#F0F2F5] p-4 sm:p-5">

    <div className="flex items-start gap-3">

      <Info
        size={19}
        className="mt-0.5 shrink-0 text-[#0055FF]"
      />

      <div className="min-w-0">

        <h3 className="text-xs font-bold text-[#101828] sm:text-sm">

          {note.title}

        </h3>

        <p className="mt-2 text-xs leading-[1.85] text-[#475467] sm:text-sm">

          {note.text}

        </p>

      </div>

    </div>

  </div>
);

const RefundContent = () => {
  const scrollToTop = () => {
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    window.scrollTo({
      top: 0,
      behavior: reducedMotion ? "auto" : "smooth",
    });
  };

  return (
    <article className="min-w-0 rounded-xl border border-slate-200/50 bg-white p-4 shadow-sm sm:p-7 lg:p-10">

      {/* Policy introduction */}
      <div className="mb-8 rounded-lg bg-[#E0E7FF] p-4 sm:mb-10 sm:p-6">

        <div className="flex items-start gap-3">

          <ShieldCheck
            size={24}
            className="shrink-0 text-[#0055FF]"
          />

          <div>

            <h2 className="text-sm font-bold text-[#101828]">

              Cancellation & Commercial Resolution

            </h2>

            <p className="mt-2 text-xs leading-[1.85] text-[#475467] sm:text-sm">

              Our cancellation and refund framework
              considers the approved engagement,
              project progress, payments received
              and applicable legal obligations.

            </p>

          </div>

        </div>

      </div>

      {/* Policy sections */}
      <div className="space-y-9 sm:space-y-12">

        {refundSections.map((section, index) => (
          <section
            key={section.id}
            id={section.id}
            data-refund-section
            aria-labelledby={`${section.id}-heading`}
            className="policy-section scroll-mt-28 border-b border-slate-100 pb-8 last:border-0 sm:pb-10"
          >

            <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-[#0055FF]">

              Section{" "}
              {String(index + 1).padStart(2, "0")}
              {" / "}
              {section.category}

            </p>

            <h2
              id={`${section.id}-heading`}
              className="mt-3 text-[23px] font-bold leading-[1.25] tracking-[-0.025em] text-[#101828] sm:text-[28px] lg:text-[31px]"
            >

              {String(index + 1).padStart(2, "0")}.
              {" "}
              {section.title}

            </h2>

            <div className="mt-4 space-y-4">

              {section.paragraphs.map(
                (paragraph, paragraphIndex) => (
                  <p
                    key={paragraphIndex}
                    className="break-words text-sm leading-[1.9] text-[#475467]"
                  >

                    {paragraph}

                  </p>
                )
              )}

            </div>

            {section.points && (
              <ul className="mt-5 space-y-3 pl-1">

                {section.points.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-3 text-sm leading-[1.85] text-[#475467]"
                  >

                    <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0055FF]" />

                    {point}

                  </li>
                ))}

              </ul>
            )}

            {section.matrix && <RefundMatrix />}

            {section.note && (
              <PolicyNote note={section.note} />
            )}

          </section>
        ))}

      </div>

      {/* Document footer */}
      <div className="mt-6 flex flex-col gap-3 border-t border-slate-100 pt-5 sm:flex-row sm:items-center sm:justify-between">

        <p className="text-[10px] text-slate-500">

          Document Reference: FGD-REFUND-V
          {refundMetadata.version}

        </p>

        <button
          type="button"
          onClick={scrollToTop}
          className="no-print flex min-h-[40px] items-center justify-center gap-2 rounded-lg bg-[#F0F2F5] px-4 py-2.5 text-xs font-semibold text-[#475467] hover:text-[#0055FF]"
        >

          <ArrowUp size={15} />

          Back to Top

        </button>

      </div>

    </article>
  );
};

export default RefundContent;