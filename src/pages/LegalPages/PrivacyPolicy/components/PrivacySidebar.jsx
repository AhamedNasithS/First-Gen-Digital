
import React, { useState, useId } from "react";

import {
  ChevronDown,
  HelpCircle,
  Mail,
  ShieldCheck,
} from "lucide-react";

import {
  privacySections,
  privacyMetadata,
} from "../privacyData";

import {
  businessContact,
} from "../../../Contact/contactData";

const SidebarPanel = ({
  title,
  subtitle,
  children,
  defaultOpen = false,
}) => {
  const [open, setOpen] = useState(defaultOpen);
  const panelId = useId();

  return (
    <div className="overflow-hidden rounded-xl border border-slate-200/50 bg-white">

      {/* Mobile header */}
      <button
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen(!open)}
        className="flex min-h-[54px] w-full items-center justify-between gap-3 p-4 text-left lg:hidden"
      >

        <div>

          <h2 className="text-sm font-bold text-[#101828]">
            {title}
          </h2>

          <p className="mt-1 text-[10px] text-slate-500">
            {subtitle}
          </p>

        </div>

        <ChevronDown
          size={18}
          className={`text-[#0055FF] transition-transform ${
            open ? "rotate-180" : ""
          }`}
        />

      </button>

      {/* Desktop header */}
      <div className="hidden items-center justify-between gap-3 px-4 pb-3 pt-5 lg:flex">

        <h2 className="text-[10px] font-bold uppercase tracking-wider text-[#101828]">

          {title}

        </h2>

        <span className="text-[10px] font-semibold text-[#0055FF]">

          {subtitle}

        </span>

      </div>

      <div
        id={panelId}
        className={`px-3 pb-3 ${
          open ? "block" : "hidden"
        } lg:block`}
      >

        {children}

      </div>

    </div>
  );
};

const PrivacySidebar = ({
  activeSection,
  onNavigate,
}) => {
  return (
    <aside
      data-lenis-prevent
      className="no-print min-w-0 space-y-3 lg:sticky lg:top-24"
    >

      {/* Table of contents */}
      <SidebarPanel
        title="On This Page"
        subtitle="14 Sections"
      >

        <nav aria-label="Privacy policy contents" className="pr-2.5 lg:max-h-[calc(100dvh-128px)] lg:self-start lg:overflow-y-auto">

          {privacySections.map((item, index) => {
            const active = activeSection === item.id;

            return (
              <button
                key={item.id}
                type="button"
                aria-current={
                  active ? "location" : undefined
                }
                onClick={() => onNavigate(item.id)}
                className={`flex min-h-[38px] w-full items-start gap-2 rounded-md px-2.5 py-2.5 text-left text-[11px] leading-relaxed transition-colors ${
                  active
                    ? "bg-blue-50 font-semibold text-[#0055FF]"
                    : "text-[#64748B] hover:bg-[#F5F7FA]"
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

      </SidebarPanel>

      {/* Clarification contact */}
      <div className="rounded-xl border border-slate-200/50 bg-[#E9EDF3] p-4">

        <div className="flex items-center gap-2">

          <HelpCircle
            size={18}
            className="text-[#0055FF]"
          />

          <h3 className="text-xs font-bold text-[#0055FF]">

            Need Policy Clarification?

          </h3>

        </div>

        <p className="mt-3 text-xs leading-[1.8] text-[#64748B]">

          Contact us regarding privacy enquiries,
          information handling and business data
          protection concerns.

        </p>

        <a
          href={`mailto:${businessContact.email}`}
          className="mt-4 flex min-h-[42px] items-center justify-center gap-2 rounded-lg bg-white px-3 py-2.5 text-xs font-semibold text-[#0055FF]"
        >

          <Mail size={15} />

          Contact Privacy Team

        </a>

      </div>

      {/* Document reference */}
      <div className="hidden rounded-xl border border-slate-200/50 bg-white p-4 lg:block">

        <div className="flex items-center gap-2">

          <ShieldCheck
            size={15}
            className="text-slate-500"
          />

          <h3 className="text-[10px] font-bold uppercase tracking-wider text-slate-500">

            Administrative Reference

          </h3>

        </div>

        <p className="mt-3 font-mono text-[10px] text-[#475467]">

          FGD-PRIVACY-V{privacyMetadata.version}

        </p>

        <p className="mt-2 text-[10px] text-slate-500">

          Document status: {privacyMetadata.status}

        </p>

      </div>

    </aside>
  );
};

export default PrivacySidebar;