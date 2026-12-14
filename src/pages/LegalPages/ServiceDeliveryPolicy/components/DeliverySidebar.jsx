
import React, { useState, useId } from "react";

import { Link } from "react-router-dom";

import {
  ListTree,
  ChevronDown,
  HelpCircle,
  ArrowRight,
} from "lucide-react";

import { deliverySections } from "../deliveryData";

const IndexLinks = ({
  activeSection,
  onNavigate,
}) => (
  <nav
    aria-label="Service delivery policy contents"
    className="space-y-1 pr-2.5 lg:max-h-[calc(100dvh-128px)] lg:self-start lg:overflow-y-auto"
  >

    {deliverySections.map((item, index) => {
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

          <span>{item.title}</span>

        </button>
      );
    })}

  </nav>
);

const DeliverySidebar = ({
  activeSection,
  onNavigate,
}) => {
  const [mobileOpen, setMobileOpen] =
    useState(false);

  const panelId = useId();

  const activeItem = deliverySections.find(
    (item) => item.id === activeSection
  );

  const handleMobileNavigate = (id) => {
    setMobileOpen(false);

    window.requestAnimationFrame(() => {
      onNavigate(id);
    });
  };

  return (
    <aside
      data-lenis-prevent
      className="no-print min-w-0 space-y-4 lg:sticky lg:top-24"
    >

      {/* Desktop */}
      <div className="hidden rounded-xl border border-slate-200/50 bg-white p-4 lg:block">

        <div className="mb-4 flex items-center gap-3 border-b border-slate-100 pb-4">

          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-[#0055FF]">
            <ListTree size={22} />
          </div>

          <div>
            <h2 className="text-sm font-bold text-[#101828]">
              Delivery Index
            </h2>

            <p className="mt-1 text-[10px] text-slate-500">
              {deliverySections.length} Sections
            </p>
          </div>

        </div>

        <IndexLinks
          activeSection={activeSection}
          onNavigate={onNavigate}
        />

      </div>

      {/* Mobile */}
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white lg:hidden">

        <button
          type="button"
          aria-expanded={mobileOpen}
          aria-controls={panelId}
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
              Delivery Index
            </h2>

            <p className="mt-1 text-[11px] leading-relaxed text-slate-500">
              {activeItem?.title || "Browse policy sections"}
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
          id={panelId}
          hidden={!mobileOpen}
          className="border-t border-slate-100 p-3"
        >
          <IndexLinks
            activeSection={activeSection}
            onNavigate={handleMobileNavigate}
          />
        </div>

      </div>

      {/* Assistance card */}
      <div className="hidden rounded-xl bg-[#E9EDF3] p-4 lg:block">

        <div className="flex items-center gap-2">

          <HelpCircle
            size={18}
            className="text-[#0055FF]"
          />

          <h3 className="text-xs font-bold text-[#101828]">
            Delivery Assistance
          </h3>

        </div>

        <p className="mt-3 text-xs leading-[1.85] text-[#64748B]">

          Need clarification regarding project
          milestones, delivery schedules or
          handover arrangements?

        </p>

        <Link
          to="/contact"
          state={{
            service: "General Enquiry",
            subject: "Service Delivery Enquiry",
            requirement: "Project Delivery Clarification",
          }}
          className="mt-4 flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-white px-3 py-2.5 text-xs font-semibold text-[#0055FF]"
        >
          Contact Our Team
          <ArrowRight size={15} />
        </Link>

      </div>

    </aside>
  );
};

export default DeliverySidebar;