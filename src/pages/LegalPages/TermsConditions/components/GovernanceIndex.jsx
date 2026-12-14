
import React, { useState } from "react";

import {
  ListTree,
  ChevronDown,
  ShieldCheck,
} from "lucide-react";

import { termsSections } from "../termsData";

const IndexLinks = ({
  activeSection,
  onNavigate,
}) => (
  <nav
    aria-label="Terms and conditions contents"
    className="space-y-1 max-h-[calc(100vh-150px)] h-full overflow-y-auto"
  >

    {termsSections.map((item, index) => {
      const active = activeSection === item.id;

      return (
        <button
          key={item.id}
          type="button"
          aria-current={active ? "location" : undefined}
          onClick={() => onNavigate(item.id)}
          className={`flex min-h-[40px] w-full items-start gap-2 rounded-md px-3 py-2.5 text-left text-xs leading-relaxed transition-colors ${
            active
              ? "bg-blue-50 font-semibold text-[#0055FF]"
              : "text-[#64748B] hover:bg-[#F5F7FA] hover:text-[#0055FF]"
          }`}
        >

          <span className="shrink-0 tabular-nums">

            {String(index + 1).padStart(2, "0")}.

          </span>

          <span>{item.shortTitle}</span>

        </button>
      );
    })}

  </nav>
);

const GovernanceIndex = ({
  activeSection,
  onNavigate,
}) => {
  const [mobileOpen, setMobileOpen] =
    useState(false);

  const handleMobileNavigate = (id) => {
    setMobileOpen(false);

    // Allow the mobile index to collapse before scrolling.
    window.requestAnimationFrame(() => {
      onNavigate(id);
    });
  };

  const currentSection = termsSections.find(
    (item) => item.id === activeSection
  );

  return (
    <aside className="no-print min-w-0 lg:sticky lg:top-28 lg:self-start">

      {/* Desktop index */}
      <div className="hidden lg:block">

        <div
          data-lenis-prevent
          className="rounded-xl border border-slate-200/50 bg-white p-4 xl:p-5"
        >

          <div className="mb-4 flex items-center gap-3 border-b border-slate-100 pb-4">

            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-[#0055FF]">

              <ListTree size={22} />

            </div>

            <div>

              <h2 className="text-sm font-bold text-[#101828]">

                Governance Index

              </h2>

              <p className="mt-1 text-[10px] text-slate-500">

                Document navigation

              </p>

            </div>

          </div>

          <IndexLinks
            activeSection={activeSection}
            onNavigate={onNavigate}
          />

        </div>

        {/* Governance note */}
        <div className="mt-4 rounded-xl border border-slate-200/50 bg-slate-200/60 p-4">

          <div className="flex items-center gap-2">

            <ShieldCheck
              size={18}
              className="shrink-0 text-[#0055FF]"
            />

            <h3 className="text-xs font-bold text-[#0055FF]">

              Commercial Governance

            </h3>

          </div>

          <p className="mt-2 text-[11px] leading-[1.8] text-[#64748B]">

            Review these terms alongside the approved
            commercial proposal and project-specific
            agreement before commencing development.

          </p>

        </div>

      </div>

      {/* Mobile index */}
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white lg:hidden">

        <button
          type="button"
          aria-expanded={mobileOpen}
          aria-controls="mobile-governance-index"
          onClick={() =>
            setMobileOpen((previous) => !previous)
          }
          className="flex min-h-[64px] w-full items-center gap-3 p-4 text-left"
        >

          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-[#0055FF]">

            <ListTree size={21} />

          </div>

          <div className="min-w-0 flex-1">

            <h2 className="text-sm font-bold text-[#101828]">

              Governance Index

            </h2>

            <p className="mt-1 text-[11px] leading-relaxed text-slate-500">

              {currentSection?.shortTitle ||
                "Browse all 10 sections"}

            </p>

          </div>

          <ChevronDown
            size={20}
            className={`shrink-0 text-[#0055FF] transition-transform ${
              mobileOpen ? "rotate-180" : ""
            }`}
          />

        </button>

        <div
          id="mobile-governance-index"
          hidden={!mobileOpen}
        >

          <div className="border-t border-slate-100 p-3">

            <IndexLinks
              activeSection={activeSection}
              onNavigate={handleMobileNavigate}
            />

          </div>

        </div>

      </div>

    </aside>
  );
};

export default GovernanceIndex;