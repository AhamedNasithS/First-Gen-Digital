
import React from "react";
import { NavLink } from "react-router-dom";

import {
  policyNavigation,
  termsMetadata,
} from "../termsData";

const PolicyNavigation = ({ onNavigate }) => {
  const activeClass =
    "shrink-0 whitespace-nowrap rounded-md bg-white px-3 py-2.5 text-xs font-semibold text-[#0055FF] shadow-sm";

  const defaultClass =
    "shrink-0 whitespace-nowrap rounded-md px-3 py-2.5 text-xs font-medium text-[#475467] transition hover:bg-white hover:text-[#0055FF]";

  return (
    <section className="no-print border-b border-slate-200 bg-[#F0F2F5]">

      <div className="mx-auto flex max-w-[1360px] flex-col gap-4 px-5 pb-5 sm:px-8 xl:flex-row xl:items-center xl:justify-between">

        {/* Scrollable navigation */}
        <nav
          aria-label="Legal policies"
          data-lenis-prevent
          className="flex min-w-0 max-w-full gap-1 overflow-x-auto rounded-lg bg-slate-200/50 p-1.5"
        >

          {policyNavigation.map((item) => {
            if (item.section) {
              return (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => onNavigate(item.section)}
                  className={defaultClass}
                >
                  {item.label}
                </button>
              );
            }

            return (
              <NavLink
                key={item.route}
                to={item.route}
                end
                className={({ isActive }) =>
                  isActive ? activeClass : defaultClass
                }
              >
                {item.label}
              </NavLink>
            );
          })}

        </nav>

        {/* Document information */}
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-[9px] font-semibold uppercase tracking-wide text-slate-500 sm:text-[10px]">

          <span>
            Version {termsMetadata.version}
          </span>

          <span>
            Effective: {termsMetadata.effectiveDate}
          </span>

          <span className="inline-flex items-center gap-1.5 text-[#0055FF]">

            <span className="h-1.5 w-1.5 rounded-full bg-[#0055FF]" />

            {termsMetadata.status}

          </span>

        </div>

      </div>

    </section>
  );
};

export default PolicyNavigation;