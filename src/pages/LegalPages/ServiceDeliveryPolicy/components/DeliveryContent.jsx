
import React from "react";

import { Link } from "react-router-dom";

import {
  ShieldCheck,
  Info,
  ArrowRight,
  ArrowUp,
} from "lucide-react";

import DeliveryMatrix from "./DeliveryMatrix.jsx";

import {
  deliverySections,
  deliveryMetadata,
} from "../deliveryData";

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

const DeliveryContent = () => {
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

      {/* Document introduction */}
      <div className="mb-8 rounded-lg bg-[#E0E7FF] p-4 sm:mb-10 sm:p-6">

        <div className="flex items-start gap-3">

          <ShieldCheck
            size={25}
            className="shrink-0 text-[#0055FF]"
          />

          <div>

            <h2 className="text-sm font-bold text-[#101828]">

              Project Delivery & Execution Framework

            </h2>

            <p className="mt-2 text-xs leading-[1.85] text-[#475467] sm:text-sm">

              Our service delivery framework establishes
              the general development, review, deployment
              and handover procedures applicable to
              approved digital projects.

            </p>

          </div>

        </div>

      </div>

      {/* Policy sections */}
      <div className="space-y-9 sm:space-y-12">

        {deliverySections.map((section, index) => (
          <section
            key={section.id}
            id={section.id}
            data-delivery-section
            aria-labelledby={`${section.id}-heading`}
            className="policy-section scroll-mt-28 border-b border-slate-100 pb-8 last:border-0 sm:pb-10"
          >

            <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-[#0055FF]">

              Section {String(index + 1).padStart(2, "0")}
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

              {section.paragraphs?.map(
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

            {/* Structured policy points */}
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

            {/* Service delivery matrix */}
            {section.matrix && <DeliveryMatrix />}

            {/* Additional policy information */}
            {section.note && (
              <PolicyNote note={section.note} />
            )}

            {/* Related page */}
            {section.link && (
              <Link
                to={section.link.path}
                onClick={() => {
                  window.scroll({
                    top: 0,
                    behavior: "instant",
                  })
                }}
                className="no-print mt-5 inline-flex min-h-[44px] items-center gap-2 text-xs font-semibold text-[#0055FF] hover:underline"
              >

                {section.link.label}

                <ArrowRight
                  size={15}
                  className="shrink-0"
                />

              </Link>
            )}

          </section>
        ))}

      </div>

      {/* Document footer */}
      <div className="mt-6 flex flex-col gap-3 border-t border-slate-100 pt-5 sm:flex-row sm:items-center sm:justify-between">

        <p className="text-[10px] text-slate-500">

          Document Reference: FGD-DELIVERY-V
          {deliveryMetadata.version}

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

export default DeliveryContent;