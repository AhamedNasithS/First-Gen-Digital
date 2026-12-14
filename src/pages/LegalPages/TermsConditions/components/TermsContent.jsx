
import React from "react";

import {
  Info,
  CheckCircle2,
  ArrowUpRight,
} from "lucide-react";

import { termsSections } from "../termsData";

// Reusable commercial matrix
const PolicyTable = ({ table }) => (
  <div className="policy-table mt-6 overflow-hidden rounded-xl border border-slate-200/60 bg-white">

    <div className="flex flex-wrap items-center justify-between gap-2 bg-slate-200/60 px-4 py-3.5 sm:px-5">

      <h3 className="text-xs font-bold uppercase tracking-wide text-[#101828]">

        {table.title}

      </h3>

      <span className="text-[10px] font-semibold text-[#0055FF]">

        Commercial Reference

      </span>

    </div>

    {/* Desktop table */}
    <div className="policy-desktop-table hidden overflow-x-auto xl:block">

      <table className="w-full table-fixed border-collapse">

        <caption className="sr-only">
          {table.title}
        </caption>

        <thead className="bg-[#F5F7FA]">

          <tr>

            {table.columns.map((column) => (
              <th
                key={column}
                scope="col"
                className="break-words px-4 py-3.5 text-left text-[10px] font-bold uppercase tracking-wide text-slate-500"
              >
                {column}
              </th>
            ))}

          </tr>

        </thead>

        <tbody>

          {table.rows.map((row, rowIndex) => (
            <tr
              key={rowIndex}
              className="border-t border-slate-100"
            >

              {row.map((value, index) => {
                if (index === 0) {
                  return (
                    <th
                      key={index}
                      scope="row"
                      className="break-words px-4 py-4 text-left align-top text-xs font-semibold leading-[1.7] text-[#101828]"
                    >
                      {value}
                    </th>
                  );
                }

                return (
                  <td
                    key={index}
                    className={`break-words px-4 py-4 align-top text-xs leading-[1.7] ${
                      index === 1
                        ? "font-semibold text-[#0055FF]"
                        : "text-[#64748B]"
                    }`}
                  >
                    {value}
                  </td>
                );
              })}

            </tr>
          ))}

        </tbody>

      </table>

    </div>

    {/* Mobile and tablet cards */}
    <div className="policy-mobile-table divide-y divide-slate-200 xl:hidden">

      {table.rows.map((row, rowIndex) => (
        <article
          key={rowIndex}
          className="p-4 sm:p-5"
        >

          <h4 className="text-sm font-bold leading-relaxed text-[#101828]">

            {row[0]}

          </h4>

          <dl className="mt-4 space-y-3">

            {row.slice(1).map((value, index) => (
              <div key={index}>

                <dt className="text-[10px] font-semibold uppercase tracking-wide text-slate-500">

                  {table.columns[index + 1]}

                </dt>

                <dd
                  className={`mt-1.5 text-xs leading-[1.8] ${
                    index === 0
                      ? "font-semibold text-[#0055FF]"
                      : "text-[#475467]"
                  }`}
                >

                  {value}

                </dd>

              </div>
            ))}

          </dl>

        </article>
      ))}

    </div>

  </div>
);

// Reusable information note
const PolicyNote = ({ note }) => (
  <div className="mt-5 rounded-lg bg-slate-200/60 p-4 sm:p-5">

    <div className="flex items-start gap-2.5">

      <Info
        size={17}
        className="mt-0.5 shrink-0 text-[#0055FF]"
      />

      <div>

        <h3 className="text-xs font-bold text-[#101828]">

          {note.title}

        </h3>

        <p className="mt-2 text-xs leading-[1.85] text-[#475467]">

          {note.text}

        </p>

      </div>

    </div>

  </div>
);

// Change request pricing
const ChangeRequestCard = ({ data }) => (
  <div className="mt-6 rounded-xl border border-slate-200/50 bg-white p-5 sm:p-6">

    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

      <div>

        <span className="text-[10px] font-bold uppercase tracking-wider text-[#0055FF]">

          Change Request Assessment

        </span>

        <div className="mt-2 flex flex-wrap items-baseline gap-2">

          <span className="text-3xl font-bold tracking-tight text-[#101828]">

            {data.price}

          </span>

          <span className="text-xs text-slate-500">

            / hour

          </span>

        </div>

        <p className="mt-1 text-xs font-semibold text-[#475467]">

          {data.unit}

        </p>

        <p className="mt-3 max-w-md text-xs leading-[1.8] text-[#64748B]">

          {data.description}

        </p>

      </div>

      <div className="flex shrink-0 items-center gap-2 rounded-lg bg-[#F5F7FA] p-3">

        <ArrowUpRight
          size={16}
          className="text-[#0055FF]"
        />

        <span className="max-w-[180px] text-[11px] font-semibold leading-relaxed text-[#475467]">

          {data.timeline}

        </span>

      </div>

    </div>

  </div>
);

// Delivery workflow
const DeliveryWorkflow = ({ workflow }) => (
  <div className="mt-7">

    <h3 className="mb-4 text-base font-bold text-[#101828]">

      Official Delivery Workflow

    </h3>

    <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 xl:grid-cols-4">

      {workflow.map((step, index) => (
        <article
          key={step.title}
          className="rounded-lg border border-slate-200/40 bg-white/70 p-4"
        >

          <div className="flex items-center justify-between gap-2">

            <span className="text-[10px] font-bold uppercase tracking-wide text-[#0055FF]">

              Stage 0{index + 1}

            </span>

            <CheckCircle2
              size={16}
              className="text-[#0055FF]"
            />

          </div>

          <h4 className="mt-3 text-xs font-bold leading-snug text-[#101828]">

            {step.title}

          </h4>

          <p className="mt-2 text-[11px] leading-[1.8] text-[#64748B]">

            {step.description}

          </p>

        </article>
      ))}

    </div>

  </div>
);

// Individual legal section
const PolicySection = ({ section, index }) => (
  <section
    id={section.id}
    aria-labelledby={`${section.id}-heading`}
    data-policy-section
    className="policy-section scroll-mt-28 border-b border-slate-200/60 pb-9 last:border-0 sm:pb-12"
  >

    <p className="text-[10px] font-bold uppercase tracking-[0.15em] text-[#0055FF]">

      Section {String(index + 1).padStart(2, "0")}
      {" / "}
      {section.category}

    </p>

    <h2
      id={`${section.id}-heading`}
      className="mt-3 text-[23px] font-bold leading-[1.25] tracking-[-0.025em] text-[#101828] sm:text-[28px] lg:text-[31px]"
    >

      {index + 1}. {section.title}

    </h2>

    <div className="mt-4 space-y-4">

      {section.paragraphs?.map((paragraph, index) => (
        <p
          key={index}
          className="break-words text-sm leading-[1.9] text-[#475467]"
        >

          {paragraph}

        </p>
      ))}

    </div>

    {/* Additional policy points */}
    {section.points && (
      <ul className="mt-5 space-y-3 pl-1">

        {section.points.map((point, index) => (
          <li
            key={index}
            className="flex items-start gap-3 text-sm leading-[1.85] text-[#475467]"
          >

            <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-slate-400" />

            {point}

          </li>
        ))}

      </ul>
    )}

    {section.table && (
      <PolicyTable table={section.table} />
    )}

    {section.changeRequest && (
      <ChangeRequestCard
        data={section.changeRequest}
      />
    )}

    {section.workflow && (
      <DeliveryWorkflow
        workflow={section.workflow}
      />
    )}

    {section.note && (
      <PolicyNote note={section.note} />
    )}

  </section>
);

const TermsContent = () => {
  return (
    <article
      aria-label="Terms and conditions"
      className="min-w-0 space-y-9 sm:space-y-12"
    >

      {termsSections.map((section, index) => (
        <PolicySection
          key={section.id}
          section={section}
          index={index}
        />
      ))}

    </article>
  );
};

export default TermsContent;