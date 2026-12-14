
import React, { useState, useId } from "react";

import {
  ListTree,
  ChevronDown,
  Settings2,
  ArrowRight,
} from "lucide-react";

import { cookieSections } from "../cookieData";

const CookieSidebar = ({
  activeSection,
  onNavigate,
}) => {
  const [open, setOpen] = useState(false);
  const panelId = useId();

  const activeItem = cookieSections.find(
    (item) => item.id === activeSection
  );

  const navigate = (id) => {
    setOpen(false);

    window.requestAnimationFrame(() => {
      onNavigate(id);
    });
  };

  return (
    <aside
      data-lenis-prevent
      className="no-print min-w-0 space-y-4 lg:sticky lg:top-24"
    >

      <div className="overflow-hidden rounded-xl border border-slate-200/50 bg-white">

        {/* Mobile heading */}
        <button
          type="button"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={() => setOpen(!open)}
          className="flex min-h-[64px] w-full items-center gap-3 p-4 text-left lg:hidden"
        >
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-[#0055FF]">
            <ListTree size={21} />
          </div>

          <div className="min-w-0 flex-1">
            <h2 className="text-sm font-bold text-[#101828]">
              Cookie Policy Index
            </h2>

            <p className="mt-1 text-[11px] text-slate-500">
              {activeItem?.title || "Browse all sections"}
            </p>
          </div>

          <ChevronDown
            size={20}
            className={`shrink-0 text-[#0055FF] transition-transform ${
              open ? "rotate-180" : ""
            }`}
          />
        </button>

        {/* Desktop heading */}
        <div className="hidden items-center gap-3 border-b border-slate-100 p-4 lg:flex">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-[#0055FF]">
            <ListTree size={22} />
          </div>

          <div>
            <h2 className="text-sm font-bold text-[#101828]">
              Cookie Policy Index
            </h2>
            <p className="mt-1 text-[10px] text-slate-500">
              {cookieSections.length} Sections
            </p>
          </div>
        </div>

        {/* Navigation */}
        <nav
          id={panelId}
          aria-label="Cookie policy sections"
          className={`space-y-1 lg:max-h-[calc(100dvh-128px)] lg:self-start lg:overflow-y-auto p-3 ${
            open ? "block" : "hidden"
          } lg:block`}
        >

          {cookieSections.map((item, index) => {
            const active = item.id === activeSection;

            return (
              <button
                key={item.id}
                type="button"
                aria-current={active ? "location" : undefined}
                onClick={() => navigate(item.id)}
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

      </div>

      {/* Preference management shortcut */}
      <div className="rounded-xl bg-[#E9EDF3] p-4">

        <div className="flex items-center gap-2">
          <Settings2
            size={18}
            className="text-[#0055FF]"
          />

          <h3 className="text-xs font-bold text-[#101828]">
            Your Privacy Controls
          </h3>
        </div>

        <p className="mt-3 text-xs leading-[1.8] text-[#64748B]">
          Review and update your optional tracking
          preferences whenever required.
        </p>

        <button
          type="button"
          onClick={() => navigate("cookie-preferences")}
          className="mt-4 flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-white px-3 py-2.5 text-xs font-semibold text-[#0055FF]"
        >
          Manage Preferences
          <ArrowRight size={15} />
        </button>

      </div>

    </aside>
  );
};

export default CookieSidebar;