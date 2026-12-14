
import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowRight,
  CalendarDays,
  CheckCircle2,
  BadgeCheck,
} from "lucide-react";
import { megaMenuData } from "./navigationData";

const ServiceSpotlight = ({ onClose }) => {
  return (
    <div className="relative flex h-full min-h-[350px] flex-col overflow-hidden rounded-2xl bg-[#0D1422] p-6 text-white">

      {/* Decorative background */}
      <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-blue-600/10 blur-3xl" />

      <div className="relative z-10 flex h-full flex-col">
        <span className="w-fit rounded-full bg-blue-600/20 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-blue-200">
          Free Architecture Session
        </span>

        <h3 className="mt-4 text-xl font-bold tracking-tight">
          Not sure where to start?
        </h3>

        <p className="mt-3 text-sm leading-relaxed text-slate-300">
          Let's understand your business and identify the
          right digital solution for your requirements.
        </p>

        <div className="my-6 grid grid-cols-2 divide-x divide-white/10 rounded-xl bg-white/5 p-4">
          <div>
            <h4 className="text-xl font-bold">30 Min</h4>
            <p className="mt-1 text-xs text-slate-300">
              Discovery Session
            </p>
          </div>

          <div className="pl-4">
            <h4 className="text-xl font-bold">Zero</h4>
            <p className="mt-1 text-xs text-slate-300">
              Commitment Required
            </p>
          </div>
        </div>

        <Link
          to="/contact"
          onClick={onClose}
          className="mt-auto flex items-center justify-center gap-3 rounded-lg bg-[#0055FF] px-4 py-3 text-sm font-semibold transition hover:bg-blue-700"
        >
          Discuss Your Project
          <CalendarDays size={17} />
        </Link>
      </div>
    </div>
  );
};

const SolutionSpotlight = ({ onClose }) => {
  return (
    <div className="flex h-full flex-col rounded-2xl border border-slate-200 bg-[#F6F8FA] p-6">

      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="rounded bg-blue-100 px-2 py-1 text-[10px] font-bold uppercase tracking-wide text-[#0055FF]">
          Spotlight Architecture
        </span>

        <span className="flex items-center gap-1.5 text-xs text-slate-500">
          <span className="h-2 w-2 rounded-full bg-emerald-500" />
          Solution Preview
        </span>
      </div>

      <h3 className="mt-4 text-lg font-bold tracking-tight text-[#101828]">
        Simplify your business operations.
      </h3>

      <p className="mt-2 text-sm leading-relaxed text-slate-500">
        Discover connected digital solutions designed
        around the way your business works.
      </p>

      {/* Appointment scheduler preview */}
      <div className="my-5 rounded-xl border border-slate-200 bg-white p-4 shadow-sm">

        <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
          <CalendarDays
            size={17}
            className="shrink-0 text-[#0055FF]"
          />
          <span className="text-xs font-semibold text-slate-900">
            Appointment Scheduler
          </span>
        </div>

        <div className="grid grid-cols-3 gap-2 py-4">
          {["09:00 AM", "11:30 AM", "02:00 PM"].map(
            (time, index) => (
              <div
                key={time}
                className={`rounded border px-1 py-2 text-center text-[10px] font-medium ${
                  index === 1
                    ? "border-blue-500 bg-blue-50 text-[#0055FF]"
                    : "border-slate-200 bg-slate-50 text-slate-500"
                }`}
              >
                {time}
              </div>
            )
          )}
        </div>

        <div className="flex items-center gap-2">
          <CheckCircle2
            size={15}
            className="text-emerald-500"
          />
          <span className="text-xs text-slate-600">
            Simplified appointment management
          </span>
        </div>
      </div>

      <Link
        to="/solutions"
        onClick={onClose}
        className="mt-auto flex items-center justify-center gap-3 rounded-lg bg-[#0055FF] px-4 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
      >
        Explore Business Solutions
        <ArrowRight size={16} />
      </Link>
    </div>
  );
};

const DesktopMegaMenu = ({ type, onClose }) => {
  const groups = megaMenuData[type] || [];
  const isServices = type === "services";

  return (
    <motion.div
      initial={{ opacity: 0, y: -10, scale: 0.99 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -10, scale: 0.99 }}
      transition={{ duration: 0.2 }}
      id="desktop-mega-menu"
      className="absolute left-0 right-0 top-full mx-auto hidden max-w-[1360px] px-6 pt-4 lg:block"
    >
      <div
        className="max-h-[calc(100dvh-110px)] overflow-y-auto rounded-2xl border border-slate-200 bg-white p-7 shadow-2xl"
        data-lenis-prevent
      >
        <div className="grid grid-cols-[1fr_1fr_1.05fr] gap-7">

          {groups.map((group, groupIndex) => (
            <div
              key={group.title}
              className={
                groupIndex === 1
                  ? "border-l border-slate-200 pl-6"
                  : ""
              }
            >
              <h3 className="mb-5 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-500">
                <span className="h-1.5 w-1.5 rounded-full bg-[#0055FF]" />
                {group.title}
              </h3>

              <div className="space-y-2">
                {group.items.map((item) => {
                  const Icon = item.icon;

                  return (
                    <Link
                      key={item.path}
                      to={item.path}
                      onClick={onClose}
                      className="group flex items-start gap-3 rounded-xl p-3 transition-colors hover:bg-blue-50/70"
                    >
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-slate-100 text-[#0055FF] transition group-hover:border-blue-200 group-hover:bg-blue-100">
                        <Icon size={19} strokeWidth={1.8} />
                      </div>

                      <div>
                        <h4 className="text-sm font-semibold leading-snug text-[#101828] group-hover:text-[#0055FF]">
                          {item.title}
                        </h4>

                        <p className="mt-1 text-[13px] leading-relaxed text-slate-500">
                          {item.description}
                        </p>
                      </div>
                    </Link>
                  );
                })}
              </div>
            </div>
          ))}

          {isServices ? (
            <ServiceSpotlight onClose={onClose} />
          ) : (
            <SolutionSpotlight onClose={onClose} />
          )}
        </div>

        {/* Bottom navigation strip */}
        <div className="mt-6 flex items-center justify-between gap-5 rounded-xl bg-[#F5F7FA] px-4 py-4">
          <div className="flex items-center gap-2 text-xs text-slate-500">
            <BadgeCheck
              size={17}
              className="shrink-0 text-[#0055FF]"
            />

            {isServices
              ? "Need custom business engineering? Let's build the right solution."
              : "Designed for businesses, enterprises and growing startups."}
          </div>

          <Link
            to={isServices ? "/services" : "/solutions"}
            onClick={onClose}
            className="flex shrink-0 items-center gap-2 text-sm font-semibold text-[#0055FF] hover:underline"
          >
            {isServices
              ? "Explore All Services"
              : "Explore All Business Solutions"}

            <ArrowRight size={15} />
          </Link>
        </div>
      </div>
    </motion.div>
  );
};

export default DesktopMegaMenu;