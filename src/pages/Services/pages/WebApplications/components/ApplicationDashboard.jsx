
import React, { useState } from "react";
import {
  LayoutDashboard,
  Users,
  Workflow,
  CalendarDays,
  BarChart3,
  Settings,
  Smartphone,
  Layers,
  Search,
  CheckCircle2,
} from "lucide-react";

import Reveal from "../../../../../components/common/Reveal";

const navigation = [
  { icon: LayoutDashboard, label: "Overview" },
  { icon: Users, label: "Customers" },
  { icon: Workflow, label: "Operations" },
  { icon: CalendarDays, label: "Appointments" },
  { icon: BarChart3, label: "Reports" },
  { icon: Settings, label: "Settings" },
];

const overviewCards = [
  { icon: Users, title: "Customers", detail: "Customer records" },
  { icon: Workflow, title: "Operations", detail: "Business workflows" },
  { icon: CalendarDays, title: "Tasks", detail: "Activity management" },
  { icon: BarChart3, title: "Reports", detail: "Reporting modules" },
];

// Demonstration records only.
const moduleRecords = {
  Overview: [
    ["Customer enquiry", "Demo User A", "Normal", "New"],
    ["Review application", "Demo User B", "High", "In Progress"],
    ["Update records", "Demo User A", "Normal", "Completed"],
    ["Prepare report", "Demo User C", "Normal", "Pending"],
  ],
  Customers: [
    ["Demo Customer A", "Demo User A", "Normal", "New"],
    ["Demo Customer B", "Demo User B", "Normal", "In Progress"],
  ],
  Operations: [
    ["Internal request", "Demo User A", "Normal", "Pending"],
    ["Approval workflow", "Demo User B", "High", "In Progress"],
  ],
  Appointments: [
    ["Sample Appointment A", "Demo User A", "Normal", "Pending"],
    ["Sample Appointment B", "Demo User B", "Normal", "Completed"],
  ],
  Reports: [
    ["Activity report", "Demo User A", "Normal", "Completed"],
    ["Operations report", "Demo User B", "Normal", "Pending"],
  ],
  Settings: [
    ["Access configuration", "Demo Admin", "High", "In Progress"],
    ["Application preferences", "Demo Admin", "Normal", "Completed"],
  ],
};

const interfaceFeatures = [
  {
    icon: LayoutDashboard,
    title: "Intuitive Navigation",
    description:
      "Organized application modules and clear navigation.",
  },
  {
    icon: Users,
    title: "Role-Based Interfaces",
    description:
      "Relevant functionality for different user responsibilities.",
  },
  {
    icon: Smartphone,
    title: "Responsive Layouts",
    description:
      "Consistent application experiences across devices.",
  },
  {
    icon: Layers,
    title: "Consistent Design System",
    description:
      "Reusable components and familiar interaction patterns.",
  },
];

const Status = ({ status }) => {
  const colors = {
    New: "bg-blue-50 text-[#0055FF]",
    "In Progress": "bg-blue-50 text-[#0055FF]",
    Completed: "bg-emerald-50 text-emerald-700",
    Pending: "bg-amber-50 text-amber-700",
  };

  return (
    <span
      className={`inline-block rounded px-2 py-1 text-[9px] font-semibold ${colors[status] || "bg-slate-100 text-slate-600"}`}
    >
      {status}
    </span>
  );
};

const DashboardPreview = () => {
  const [activeModule, setActiveModule] = useState("Overview");
  const [search, setSearch] = useState("");

  const records = moduleRecords[activeModule].filter((record) =>
    record.join(" ").toLowerCase().includes(search.toLowerCase())
  );

  const handleModuleChange = (module) => {
    setActiveModule(module);
    setSearch("");
  };

  return (
    <div className="min-w-0 overflow-hidden rounded-xl border border-slate-200 bg-[#F5F7FA] shadow-lg sm:rounded-2xl">

      {/* Top dashboard header */}
      <div className="flex items-center justify-between gap-3 bg-[#0D1422] px-3 py-4 text-white sm:px-5">

        <div className="flex min-w-0 items-center gap-2.5">

          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-[#0055FF]">

            <LayoutDashboard size={17} />

          </div>

          <span className="text-xs font-bold sm:text-sm">
            Business Workspace
          </span>

        </div>

        <span className="rounded bg-white/10 px-2 py-1 text-[8px] font-medium text-blue-200 sm:text-[10px]">
          Interactive Demo
        </span>

      </div>

      <div className="flex min-w-0">

        {/* Desktop sidebar */}
        <aside className="hidden w-[205px] shrink-0 border-r border-slate-200 bg-white p-3 lg:block xl:w-[235px]">

          <p className="mb-4 px-3 text-[10px] font-semibold uppercase tracking-wider text-slate-400">
            Workspace
          </p>

          <nav aria-label="Demo application navigation" className="space-y-1">

            {navigation.map((item) => {
              const Icon = item.icon;

              return (
                <button
                  key={item.label}
                  type="button"
                  aria-pressed={activeModule === item.label}
                  onClick={() => handleModuleChange(item.label)}
                  className={`flex w-full items-center gap-3 rounded-md px-3 py-3 text-left text-xs font-medium transition-colors ${
                    activeModule === item.label
                      ? "bg-blue-50 text-[#0055FF]"
                      : "text-slate-600 hover:bg-slate-50"
                  }`}
                >

                  <Icon size={17} strokeWidth={1.8} />

                  {item.label}

                </button>
              );
            })}

          </nav>

        </aside>

        {/* Dashboard content */}
        <div className="min-w-0 flex-1 p-3 sm:p-5 lg:p-6">

          {/* Mobile navigation */}
          <nav
            aria-label="Demo application navigation"
            data-lenis-prevent
            className="mb-5 flex gap-2 overflow-x-auto pb-2 lg:hidden"
          >

            {navigation.map((item) => {
              const Icon = item.icon;

              return (
                <button
                  key={item.label}
                  type="button"
                  aria-pressed={activeModule === item.label}
                  onClick={() => handleModuleChange(item.label)}
                  className={`flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-md px-3 py-2.5 text-[10px] font-semibold ${
                    activeModule === item.label
                      ? "bg-[#0055FF] text-white"
                      : "border border-slate-200 bg-white text-slate-600"
                  }`}
                >

                  <Icon size={14} />

                  {item.label}

                </button>
              );
            })}

          </nav>

          <div className="mb-4">

            <span className="text-[10px] text-slate-500">
              Administration / {activeModule}
            </span>

            <h3 className="mt-2 text-lg font-bold tracking-tight text-[#101828] sm:text-2xl">

              {activeModule === "Overview"
                ? "Business Overview"
                : activeModule}

            </h3>

          </div>

          {/* Overview modules */}
          {activeModule === "Overview" && (
            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4 sm:gap-3">

              {overviewCards.map((item) => {
                const Icon = item.icon;

                return (
                  <div
                    key={item.title}
                    className="min-w-0 rounded-lg border border-slate-100 bg-white p-3 sm:p-4"
                  >

                    <Icon
                      size={19}
                      className="text-[#0055FF]"
                    />

                    <h4 className="mt-3 text-xs font-bold text-[#101828] sm:text-sm">
                      {item.title}
                    </h4>

                    <p className="mt-1 text-[10px] text-slate-500">
                      {item.detail}
                    </p>

                    <div className="mt-3 h-1 rounded bg-blue-100" />

                  </div>
                );
              })}

            </div>
          )}

          {/* Application records */}
          <div className="mt-5 rounded-lg border border-slate-100 bg-white p-3 sm:p-4">

            <div className="mb-4 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">

              <h4 className="text-xs font-bold text-[#101828] sm:text-sm">
                {activeModule === "Overview"
                  ? "Activity Management"
                  : `${activeModule} Records`}
              </h4>

              {/* Working search */}
              <label className="flex items-center gap-2 rounded-md border border-slate-200 px-3 py-2">

                <Search
                  size={14}
                  className="shrink-0 text-slate-400"
                />

                <input
                  type="search"
                  aria-label="Search demo records"
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  placeholder="Search records..."
                  className="w-full min-w-0 bg-transparent text-xs text-[#101828] outline-none placeholder:text-slate-400 sm:max-w-[150px]"
                />

              </label>

            </div>

            {/* Desktop table */}
            <div className="hidden overflow-hidden rounded-md border border-slate-100 md:block">

              <table className="w-full table-fixed text-left">

                <thead className="bg-[#F5F7FA]">

                  <tr>
                    {[
                      "Activity",
                      "Assigned To",
                      "Priority",
                      "Status",
                    ].map((heading) => (
                      <th
                        key={heading}
                        scope="col"
                        className="p-3 text-[10px] font-semibold text-slate-500 lg:text-xs"
                      >
                        {heading}
                      </th>
                    ))}
                  </tr>

                </thead>

                <tbody>

                  {records.map((record) => (
                    <tr
                      key={record[0]}
                      className="border-t border-slate-100 hover:bg-slate-50"
                    >
                      {record.map((value, index) => (
                        <td
                          key={index}
                          className="break-words p-3 text-[11px] text-[#475467] lg:text-xs"
                        >
                          {index === 3 ? (
                            <Status status={value} />
                          ) : (
                            value
                          )}
                        </td>
                      ))}
                    </tr>
                  ))}

                </tbody>

              </table>

            </div>

            {/* Mobile record cards */}
            <div className="space-y-2.5 md:hidden">

              {records.map((record) => (
                <div
                  key={record[0]}
                  className="rounded-lg border border-slate-100 bg-[#F5F7FA] p-3"
                >

                  <div className="flex flex-wrap items-start justify-between gap-2">

                    <h5 className="text-xs font-semibold text-[#101828]">
                      {record[0]}
                    </h5>

                    <Status status={record[3]} />

                  </div>

                  <div className="mt-3 flex flex-wrap justify-between gap-2 text-[10px] text-slate-500">

                    <span>{record[1]}</span>

                    <span>Priority: {record[2]}</span>

                  </div>

                </div>
              ))}

            </div>

            {records.length === 0 && (
              <p
                role="status"
                className="py-8 text-center text-xs text-slate-500"
              >
                No matching demonstration records.
              </p>
            )}

          </div>

        </div>

      </div>

      {/* Demo disclosure */}
      <div className="flex items-center gap-2 border-t border-slate-200 bg-white px-4 py-3 text-[10px] text-slate-500 sm:text-xs">

        <CheckCircle2
          size={15}
          className="shrink-0 text-[#0055FF]"
        />

        Interactive software concept. All records are fictional.

      </div>

    </div>
  );
};

const ApplicationDashboard = () => {
  return (
    <section
      id="application-dashboard"
      className="bg-white py-10 sm:py-16 lg:py-24"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8">

        <Reveal className="mb-7 max-w-3xl sm:mb-10">

          <span className="mb-3 inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.18em] text-[#0055FF] sm:text-xs">

            <span className="h-1.5 w-1.5 rounded-full bg-[#0055FF]" />

            Application Experience

          </span>

          <h2 className="text-[29px] font-bold leading-[1.15] tracking-[-0.035em] text-[#101828] sm:text-[38px] lg:text-[46px]">

            Powerful functionality. Thoughtfully designed interfaces.

          </h2>

          <p className="mt-4 text-sm leading-[1.8] text-[#64748B] sm:text-base">

            Business software should be intuitive to use.
            We combine practical functionality with
            thoughtfully designed administration interfaces.

          </p>

        </Reveal>

        <Reveal>
          <DashboardPreview />
        </Reveal>

        {/* Interface capabilities */}
        <div className="mt-5 grid grid-cols-2 gap-3 lg:mt-7 lg:grid-cols-4 lg:gap-4">

          {interfaceFeatures.map((item, index) => {
            const Icon = item.icon;

            return (
              <Reveal
                key={item.title}
                delay={index * 0.07}
                className="h-full"
              >

                <article className="h-full rounded-lg border border-slate-100 bg-[#F5F7FA] p-3.5 sm:p-5">

                  <Icon
                    size={21}
                    className="text-[#0055FF]"
                  />

                  <h3 className="mt-3 text-xs font-bold leading-snug text-[#101828] sm:text-sm">
                    {item.title}
                  </h3>

                  <p className="mt-2 text-[11px] leading-[1.8] text-[#64748B] sm:text-xs">
                    {item.description}
                  </p>

                </article>

              </Reveal>
            );
          })}

        </div>

      </div>
    </section>
  );
};

export default ApplicationDashboard;