
import React, { useState } from "react";
import {
  Database,
  RefreshCw,
  CheckCircle2,
  Clock,
  ArrowRight,
  Layers,
  ShieldCheck,
  Workflow,
} from "lucide-react";

import Reveal from "../../../../../components/common/Reveal";

const records = [
  {
    id: "REC-001",
    name: "Customer Enquiry",
    source: "Website Form",
    destination: "CRM",
    status: "Synced",
  },
  {
    id: "REC-002",
    name: "Appointment Request",
    source: "Booking System",
    destination: "Calendar",
    status: "Synced",
  },
  {
    id: "REC-003",
    name: "Payment Record",
    source: "Payment Gateway",
    destination: "Database",
    status: "Pending",
  },
  {
    id: "REC-004",
    name: "Customer Profile",
    source: "CRM",
    destination: "Business App",
    status: "Synced",
  },
];

const benefits = [
  {
    icon: Layers,
    title: "Structured Information",
    description: "Organize records using consistent data models.",
  },
  {
    icon: Workflow,
    title: "Connected Applications",
    description: "Exchange relevant information between supported tools.",
  },
  {
    icon: ShieldCheck,
    title: "Controlled Data Access",
    description: "Apply appropriate permissions and validation rules.",
  },
];

const SyncStatus = ({ status }) => {
  const synced = status === "Synced";
  const Icon = synced ? CheckCircle2 : Clock;

  return (
    <span
      className={`inline-flex items-center gap-1 rounded-md px-2 py-1 text-[10px] font-semibold ${
        synced
          ? "bg-emerald-50 text-emerald-700"
          : "bg-amber-50 text-amber-700"
      }`}
    >
      <Icon size={12} />
      {status}
    </span>
  );
};

const DataSynchronization = () => {
  const [synchronized, setSynchronized] = useState(false);

  const getStatus = (record) =>
    synchronized ? "Synced" : record.status;

  return (
    <section
      id="data-synchronization"
      className="scroll-mt-24 bg-[#F5F7FA] py-10 sm:py-16 lg:py-24"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8">

        <Reveal className="mb-7 max-w-3xl sm:mb-10">
          <span className="mb-3 inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.18em] text-[#0055FF] sm:text-xs">
            <span className="h-1.5 w-1.5 rounded-full bg-[#0055FF]" />
            Business Records & Data Synchronization
          </span>

          <h2 className="text-[29px] font-bold leading-[1.15] tracking-[-0.035em] text-[#101828] sm:text-[38px] lg:text-[46px]">
            Turn scattered information into structured
            business records.
          </h2>

          <p className="mt-4 text-sm leading-[1.8] text-[#64748B] sm:text-base">
            Connect relevant business information across
            your website, customer management systems,
            booking tools and operational applications.
          </p>
        </Reveal>

        <Reveal>
          <div className="overflow-hidden rounded-xl border border-slate-200 bg-white p-3 shadow-sm sm:p-6 lg:rounded-2xl lg:p-8">

            {/* Dashboard header */}
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-5">

              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-[#0055FF]">
                  <Database size={22} />
                </div>

                <div>
                  <h3 className="text-sm font-bold text-[#101828] sm:text-xl">
                    Business Records Overview
                  </h3>

                  <p className="mt-1 text-[10px] text-slate-500 sm:text-xs">
                    Interactive synchronization demo
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setSynchronized((value) => !value)}
                className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-[#0055FF] px-4 py-3 text-xs font-semibold text-white transition hover:bg-blue-700 sm:w-auto"
              >
                <RefreshCw size={15} />

                {synchronized
                  ? "Reset Demonstration"
                  : "Simulate Synchronization"}
              </button>

            </div>

            {/* Overview cards */}
            <div
              aria-live="polite"
              className="my-5 grid grid-cols-3 gap-2 sm:gap-4"
            >
              {[
                {
                  label: "Sample Records",
                  value: records.length,
                  color: "text-[#101828]",
                },
                {
                  label: "Synchronized",
                  value: synchronized ? 4 : 3,
                  color: "text-emerald-600",
                },
                {
                  label: "Pending",
                  value: synchronized ? 0 : 1,
                  color: "text-amber-600",
                },
              ].map((item) => (
                <div
                  key={item.label}
                  className="rounded-lg bg-[#F5F7FA] p-3 sm:p-5"
                >
                  <p className="text-[10px] text-slate-500 sm:text-xs">
                    {item.label}
                  </p>

                  <h4 className={`mt-2 text-xl font-bold sm:text-3xl ${item.color}`}>
                    {item.value}
                  </h4>
                </div>
              ))}
            </div>

            {/* Desktop records table */}
            <div className="hidden overflow-hidden rounded-lg border border-slate-200 md:block">

              <table className="w-full table-fixed text-left">

                <thead className="bg-[#F5F7FA]">
                  <tr>
                    {[
                      "Business Record",
                      "Source Application",
                      "Destination",
                      "Sync Status",
                    ].map((heading) => (
                      <th
                        key={heading}
                        scope="col"
                        className="p-4 text-xs font-semibold text-slate-500"
                      >
                        {heading}
                      </th>
                    ))}
                  </tr>
                </thead>

                <tbody>
                  {records.map((record) => (
                    <tr
                      key={record.id}
                      className="border-t border-slate-100 hover:bg-slate-50"
                    >
                      <td className="p-4">
                        <p className="text-xs font-semibold text-[#101828]">
                          {record.name}
                        </p>

                        <p className="mt-1 text-[10px] text-slate-400">
                          {record.id}
                        </p>
                      </td>

                      <td className="p-4 text-xs text-slate-600">
                        {record.source}
                      </td>

                      <td className="p-4 text-xs font-medium text-[#0055FF]">
                        {record.destination}
                      </td>

                      <td className="p-4">
                        <SyncStatus status={getStatus(record)} />
                      </td>
                    </tr>
                  ))}
                </tbody>

              </table>
            </div>

            {/* Mobile record cards */}
            <div className="space-y-2.5 md:hidden">
              {records.map((record) => (
                <article
                  key={record.id}
                  className="rounded-lg border border-slate-100 bg-[#F5F7FA] p-3"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h4 className="text-xs font-bold text-[#101828]">
                        {record.name}
                      </h4>

                      <p className="mt-1 text-[10px] text-slate-400">
                        {record.id}
                      </p>
                    </div>

                    <SyncStatus status={getStatus(record)} />
                  </div>

                  <div className="mt-3 flex items-center gap-2 rounded-md bg-white p-2.5">
                    <span className="min-w-0 flex-1 text-[10px] text-slate-600">
                      {record.source}
                    </span>

                    <ArrowRight
                      size={14}
                      className="shrink-0 text-[#0055FF]"
                    />

                    <span className="min-w-0 flex-1 text-right text-[10px] font-semibold text-[#0055FF]">
                      {record.destination}
                    </span>
                  </div>
                </article>
              ))}
            </div>

            <p className="mt-4 text-[10px] leading-relaxed text-slate-500 sm:text-xs">
              All records are fictional. This demonstration
              does not connect to external applications
              or modify actual business information.
            </p>

          </div>
        </Reveal>

        {/* Synchronization benefits */}
        <div className="mt-5 grid gap-3 sm:gap-4 lg:grid-cols-3">
          {benefits.map((item, index) => {
            const Icon = item.icon;

            return (
              <Reveal
                key={item.title}
                delay={index * 0.08}
                className="h-full"
              >
                <article className="flex h-full items-start gap-3 rounded-lg border border-slate-100 bg-white p-4 sm:p-5">
                  <Icon
                    size={21}
                    className="shrink-0 text-[#0055FF]"
                  />

                  <div>
                    <h3 className="text-sm font-bold text-[#101828]">
                      {item.title}
                    </h3>

                    <p className="mt-2 text-xs leading-[1.8] text-[#64748B]">
                      {item.description}
                    </p>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default DataSynchronization;