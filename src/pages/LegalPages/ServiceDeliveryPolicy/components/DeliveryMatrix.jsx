
import React from "react";

import {
  CalendarDays,
  Info,
} from "lucide-react";

import { deliveryMatrix } from "../deliveryData";

const columns = [
  "Service Category",
  "Estimated Timeline",
  "Review Process",
  "Delivery Scope",
];

const DeliveryMatrix = () => {
  return (
    <div className="policy-table mt-6 overflow-hidden rounded-xl border border-slate-200">

      {/* Matrix header */}
      <div className="bg-[#E9EDF3] px-4 py-4 sm:px-5">

        <div className="flex items-center gap-2">

          <CalendarDays
            size={18}
            className="text-[#0055FF]"
          />

          <h3 className="text-sm font-bold text-[#101828]">
            Service Delivery Matrix
          </h3>

        </div>

        <p className="mt-2 text-[11px] text-slate-500">
          Indicative project planning reference
        </p>

      </div>

      {/* Desktop table */}
      <div className="policy-desktop-table hidden xl:block">

        <table className="w-full table-fixed border-collapse">

          <caption className="sr-only">
            Estimated delivery timelines by service
          </caption>

          <thead className="bg-[#F5F7FA]">
            <tr>
              {columns.map((column) => (
                <th
                  key={column}
                  scope="col"
                  className="break-words px-4 py-4 text-left text-[10px] font-bold uppercase tracking-wide text-slate-500"
                >
                  {column}
                </th>
              ))}
            </tr>
          </thead>

          <tbody>

            {deliveryMatrix.map((item, index) => (
              <tr
                key={item.service}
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

                <td className="break-words px-4 py-4 align-top text-xs font-semibold leading-relaxed text-[#0055FF]">
                  {item.timeline}
                </td>

                <td className="break-words px-4 py-4 align-top text-xs leading-[1.75] text-[#64748B]">
                  {item.review}
                </td>

                <td className="break-words px-4 py-4 align-top text-xs leading-[1.75] text-[#64748B]">
                  {item.deliverables}
                </td>

              </tr>
            ))}

          </tbody>

        </table>

      </div>

      {/* Mobile and tablet cards */}
      <div className="policy-mobile-table divide-y divide-slate-200 xl:hidden">

        {deliveryMatrix.map((item) => (
          <article
            key={item.service}
            className="bg-white p-4 sm:p-5"
          >

            <h4 className="text-sm font-bold text-[#101828]">
              {item.service}
            </h4>

            <div className="mt-3 flex items-start gap-2 rounded-lg bg-blue-50 p-3">

              <CalendarDays
                size={16}
                className="shrink-0 text-[#0055FF]"
              />

              <div>

                <p className="text-[10px] font-semibold uppercase tracking-wide text-slate-500">
                  Estimated Timeline
                </p>

                <p className="mt-1 text-xs font-bold leading-relaxed text-[#0055FF]">
                  {item.timeline}
                </p>

              </div>

            </div>

            <dl className="mt-4 space-y-3">

              <div>

                <dt className="text-[10px] font-bold uppercase tracking-wide text-slate-500">
                  Review Process
                </dt>

                <dd className="mt-1.5 text-xs leading-[1.8] text-[#475467]">
                  {item.review}
                </dd>

              </div>

              <div>

                <dt className="text-[10px] font-bold uppercase tracking-wide text-slate-500">
                  Delivery Scope
                </dt>

                <dd className="mt-1.5 text-xs leading-[1.8] text-[#475467]">
                  {item.deliverables}
                </dd>

              </div>

            </dl>

          </article>
        ))}

      </div>

      {/* Matrix note */}
      <div className="flex items-start gap-2.5 border-t border-slate-200 bg-[#F5F7FA] p-4">

        <Info
          size={17}
          className="mt-0.5 shrink-0 text-[#0055FF]"
        />

        <p className="text-[11px] leading-[1.85] text-[#64748B]">

          Timelines are indicative and depend on the
          approved requirements, development complexity,
          availability of content, client approvals and
          external platform dependencies.

        </p>

      </div>

    </div>
  );
};

export default DeliveryMatrix;