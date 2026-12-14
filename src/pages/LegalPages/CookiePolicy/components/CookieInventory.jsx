
import React from "react";

import { Database, Info } from "lucide-react";

import { cookieInventory } from "../cookieData";

const CookieInventory = () => {
  return (
    <div className="policy-table mt-6 overflow-hidden rounded-xl border border-slate-200">

      <div className="bg-[#E9EDF3] p-4 sm:p-5">
        <div className="flex items-center gap-2">
          <Database
            size={18}
            className="text-[#0055FF]"
          />
          <h3 className="text-sm font-bold text-[#101828]">
            Cookie & Storage Inventory
          </h3>
        </div>

        <p className="mt-2 text-[11px] text-slate-500">
          Implementation reference — subject to production audit
        </p>
      </div>

      {/* Desktop */}
      <div className="policy-desktop-table hidden overflow-x-auto xl:block">

        <table className="w-full table-fixed border-collapse">

          <caption className="sr-only">
            Cookie and browser storage inventory
          </caption>

          <thead className="bg-[#F5F7FA]">
            <tr>
              {[
                "Name",
                "Provider / Type",
                "Category",
                "Purpose",
                "Duration",
                "Status",
              ].map((column) => (
                <th
                  key={column}
                  scope="col"
                  className="break-words px-3 py-4 text-left text-[9px] font-bold uppercase tracking-wide text-slate-500"
                >
                  {column}
                </th>
              ))}
            </tr>
          </thead>

          <tbody>
            {cookieInventory.map((item, index) => (
              <tr
                key={item.name}
                className={`border-t border-slate-100 ${
                  index % 2 === 0
                    ? "bg-white"
                    : "bg-slate-50/60"
                }`}
              >

                <th
                  scope="row"
                  className="break-all px-3 py-4 text-left align-top font-mono text-[11px] font-semibold text-[#101828]"
                >
                  {item.name}
                </th>

                <td className="break-words px-3 py-4 align-top text-[11px] leading-relaxed text-[#475467]">
                  {item.provider}
                  <span className="mt-1 block text-slate-500">
                    {item.type}
                  </span>
                </td>

                <td className="break-words px-3 py-4 align-top text-[11px] font-semibold text-[#0055FF]">
                  {item.category}
                </td>

                <td className="break-words px-3 py-4 align-top text-[11px] leading-relaxed text-[#64748B]">
                  {item.purpose}
                </td>

                <td className="break-words px-3 py-4 align-top text-[11px] leading-relaxed text-[#64748B]">
                  {item.duration}
                </td>

                <td className="break-words px-3 py-4 align-top text-[11px] leading-relaxed text-[#475467]">
                  {item.status}
                </td>

              </tr>
            ))}
          </tbody>

        </table>

      </div>

      {/* Mobile and tablet */}
      <div className="policy-mobile-table divide-y divide-slate-200 xl:hidden">

        {cookieInventory.map((item) => (
          <article
            key={item.name}
            className="bg-white p-4 sm:p-5"
          >

            <div className="flex flex-wrap items-start justify-between gap-2">

              <h4 className="break-all font-mono text-xs font-bold text-[#101828]">
                {item.name}
              </h4>

              <span className="rounded-md bg-blue-50 px-2.5 py-1 text-[10px] font-semibold text-[#0055FF]">
                {item.category}
              </span>

            </div>

            <dl className="mt-4 grid grid-cols-1 gap-3 min-[390px]:grid-cols-2">

              {[
                ["Provider", item.provider],
                ["Storage Type", item.type],
                ["Duration", item.duration],
                ["Status", item.status],
              ].map(([label, value]) => (
                <div key={label} className="min-w-0">
                  <dt className="text-[10px] font-bold uppercase tracking-wide text-slate-500">
                    {label}
                  </dt>

                  <dd className="mt-1.5 break-words text-xs leading-relaxed text-[#475467]">
                    {value}
                  </dd>
                </div>
              ))}

              <div className="min-[390px]:col-span-2">
                <dt className="text-[10px] font-bold uppercase tracking-wide text-slate-500">
                  Purpose
                </dt>

                <dd className="mt-1.5 text-xs leading-[1.8] text-[#475467]">
                  {item.purpose}
                </dd>
              </div>

            </dl>

          </article>
        ))}

      </div>

      <div className="flex items-start gap-2.5 border-t border-slate-200 bg-[#F5F7FA] p-4">

        <Info
          size={17}
          className="mt-0.5 shrink-0 text-[#0055FF]"
        />

        <p className="text-[11px] leading-[1.85] text-[#64748B]">
          Optional provider entries are illustrative until
          the production website has been audited.
          Actual cookie names and storage durations
          depend on the implemented configurations.
        </p>

      </div>

    </div>
  );
};

export default CookieInventory;