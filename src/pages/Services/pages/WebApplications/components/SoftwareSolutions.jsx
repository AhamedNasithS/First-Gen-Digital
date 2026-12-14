
import React from "react";
import { Link } from "react-router-dom";
import {
  Users,
  LayoutDashboard,
  CalendarDays,
  BarChart3,
  Boxes,
  Workflow,
  CheckCircle2,
  ArrowRight,
  Search,
  Clock,
  Package,
  ClipboardList,
  UserRound,
  Settings,
} from "lucide-react";

import Reveal from "../../../../../components/common/Reveal";

const solutions = [
  {
    number: "01",
    icon: Users,
    category: "Customer Management",
    title: "Customer Relationship Management (CRM)",
    description:
      "Organize customer information, enquiries, sales opportunities and follow-up activities through a centralized customer management application.",
    features: [
      "Customer and contact management",
      "Lead and enquiry tracking",
      "Sales pipeline management",
      "Follow-up and activity history",
    ],
    preview: "crm",
  },
  {
    number: "02",
    icon: LayoutDashboard,
    category: "Business Operations",
    title: "Internal Business Management Applications",
    description:
      "Simplify internal business operations with custom applications designed around your team's everyday responsibilities and processes.",
    features: [
      "Task and activity management",
      "Employee and team workflows",
      "Internal information management",
      "Approval and reporting systems",
    ],
    preview: "operations",
  },
  {
    number: "03",
    icon: CalendarDays,
    category: "Scheduling & Reservations",
    title: "Appointment & Resource Booking Systems",
    description:
      "Create convenient booking experiences with connected scheduling, availability management and customer communication workflows.",
    features: [
      "Online appointment scheduling",
      "Availability and slot management",
      "Booking confirmations",
      "Customer and resource management",
    ],
    preview: "booking",
  },
  {
    number: "04",
    icon: BarChart3,
    category: "Business Intelligence",
    title: "Custom Administration Dashboards",
    description:
      "Create structured administration environments that help authorized users access information, manage records and review business activities.",
    features: [
      "Role-based administration",
      "Operational dashboards",
      "Reports and analytics",
      "Custom data management tools",
    ],
    preview: "dashboard",
  },
  {
    number: "05",
    icon: Boxes,
    category: "Inventory & Operations",
    title: "Inventory & Order Management Applications",
    description:
      "Connect product records, inventory information and order processing through business-specific management interfaces.",
    features: [
      "Product and stock management",
      "Inventory activity tracking",
      "Order management workflows",
      "Stock alerts and reporting",
    ],
    preview: "inventory",
  },
  {
    number: "06",
    icon: Workflow,
    category: "Process Automation",
    title: "Custom Business Workflow Platforms",
    description:
      "Connect business activities, automate repetitive processes and build custom application workflows around your operational requirements.",
    features: [
      "Business process automation",
      "Approval and notification workflows",
      "Third-party API integrations",
      "Custom business rules",
    ],
    preview: "workflow",
  },
];

const previewData = {
  crm: {
    title: "Customer Management",
    headings: ["Customer", "Source", "Status"],
    rows: [
      ["Demo Customer A", "Website", "New"],
      ["Demo Customer B", "Referral", "Follow-up"],
      ["Demo Customer C", "Enquiry", "Qualified"],
    ],
  },
  inventory: {
    title: "Inventory Overview",
    headings: ["Product", "Stock", "Status"],
    rows: [
      ["Sample Product A", "24", "Available"],
      ["Sample Product B", "08", "Low Stock"],
      ["Sample Product C", "00", "Out of Stock"],
    ],
  },
};

const PreviewWindow = ({ title, children }) => (
  <div className="min-w-0 rounded-xl bg-[#F5F7FA] p-3 sm:p-5">

    <div className="overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm">

      {/* Preview header */}
      <div className="flex items-center justify-between gap-2 border-b border-slate-100 bg-white px-3 py-3">

        <div className="flex gap-1">
          {[0, 1, 2].map((item) => (
            <span
              key={item}
              className="h-1.5 w-1.5 rounded-full bg-slate-300"
            />
          ))}
        </div>

        <span className="text-[10px] font-bold text-[#101828] sm:text-xs">
          {title}
        </span>

        <span className="rounded bg-blue-50 px-2 py-1 text-[8px] font-semibold text-[#0055FF]">
          Demo
        </span>

      </div>

      <div className="p-3 sm:p-5">
        {children}
      </div>

      <div className="border-t border-slate-100 px-3 py-2.5 text-[9px] text-slate-500">
        Illustrative application interface — sample data
      </div>

    </div>
  </div>
);

const Status = ({ value }) => {
  const warning = [
    "Low Stock",
    "Follow-up",
  ].includes(value);

  const danger = value === "Out of Stock";

  return (
    <span
      className={`inline-flex rounded px-1.5 py-1 text-[8px] font-semibold sm:text-[10px] ${
        danger
          ? "bg-red-50 text-red-600"
          : warning
          ? "bg-amber-50 text-amber-700"
          : "bg-blue-50 text-[#0055FF]"
      }`}
    >
      {value}
    </span>
  );
};

const TablePreview = ({ data }) => (
  <PreviewWindow title={data.title}>

    <div className="mb-3 flex items-center gap-2 rounded-md border border-slate-200 p-2.5 text-[10px] text-slate-400">

      <Search size={14} />

      Search records...

    </div>

    <div className="overflow-hidden rounded-md border border-slate-100">

      <table className="w-full table-fixed text-left">

        <thead className="bg-[#F5F7FA]">

          <tr>
            {data.headings.map((heading) => (
              <th
                key={heading}
                scope="col"
                className="p-2 text-[9px] font-semibold text-slate-500 sm:p-3 sm:text-xs"
              >
                {heading}
              </th>
            ))}
          </tr>

        </thead>

        <tbody>

          {data.rows.map((row) => (
            <tr
              key={row[0]}
              className="border-t border-slate-100"
            >
              {row.map((value, index) => (
                <td
                  key={index}
                  className="break-words p-2 text-[9px] text-[#475467] sm:p-3 sm:text-xs"
                >
                  {index === 2 ? (
                    <Status value={value} />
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
  </PreviewWindow>
);

const OperationsPreview = () => (
  <PreviewWindow title="Internal Operations">

    <div className="space-y-2">

      {[
        {
          icon: ClipboardList,
          title: "Daily Operations",
          status: "Task workflow",
        },
        {
          icon: Users,
          title: "Team Management",
          status: "Team access",
        },
        {
          icon: Settings,
          title: "Approval Requests",
          status: "Review workflow",
        },
      ].map((item) => {
        const Icon = item.icon;

        return (
          <div
            key={item.title}
            className="flex items-center gap-3 rounded-lg bg-[#F5F7FA] p-3"
          >

            <Icon size={18} className="shrink-0 text-[#0055FF]" />

            <div className="min-w-0 flex-1">

              <h4 className="text-[11px] font-semibold text-[#101828] sm:text-sm">
                {item.title}
              </h4>

              <p className="mt-1 text-[10px] text-slate-500">
                {item.status}
              </p>

            </div>

            <CheckCircle2
              size={15}
              className="shrink-0 text-[#0055FF]"
            />

          </div>
        );
      })}

    </div>
  </PreviewWindow>
);

const BookingPreview = () => (
  <PreviewWindow title="Appointment Scheduler">

    <div className="flex items-center justify-between gap-2">

      <div className="flex items-center gap-2 text-xs font-semibold text-[#101828]">

        <CalendarDays size={17} className="text-[#0055FF]" />

        Sample Schedule

      </div>

      <span className="text-[10px] text-slate-500">
        Week View
      </span>

    </div>

    <div className="mt-4 grid grid-cols-5 gap-1.5">

      {["Mon", "Tue", "Wed", "Thu", "Fri"].map((day, index) => (
        <div key={day} className="text-center">

          <p className="text-[9px] text-slate-500">{day}</p>

          <div
            className={`mt-2 rounded-md py-2.5 text-xs font-semibold ${
              index === 2
                ? "bg-[#0055FF] text-white"
                : "bg-[#F5F7FA] text-[#101828]"
            }`}
          >
            {14 + index}
          </div>

        </div>
      ))}

    </div>

    <div className="mt-4 grid grid-cols-3 gap-2">

      {["09:00 AM", "11:30 AM", "02:00 PM"].map((time, index) => (
        <div
          key={time}
          className={`rounded border px-1 py-2.5 text-center text-[9px] font-medium sm:text-xs ${
            index === 1
              ? "border-[#0055FF] bg-blue-50 text-[#0055FF]"
              : "border-slate-200 bg-white text-slate-600"
          }`}
        >
          {time}
        </div>
      ))}

    </div>

    <div className="mt-4 flex items-center gap-2 rounded-md bg-[#F5F7FA] p-3 text-[10px] text-slate-600">

      <Clock size={14} className="text-[#0055FF]" />

      Availability management preview

    </div>

  </PreviewWindow>
);

const DashboardPreview = () => (
  <PreviewWindow title="Administration Overview">

    <div className="grid grid-cols-3 gap-2">

      {[
        { icon: Users, title: "Users" },
        { icon: Package, title: "Records" },
        { icon: BarChart3, title: "Reports" },
      ].map((item) => {
        const Icon = item.icon;

        return (
          <div
            key={item.title}
            className="min-w-0 rounded-md bg-[#F5F7FA] p-3"
          >

            <Icon size={17} className="text-[#0055FF]" />

            <p className="mt-2 text-[10px] font-semibold text-[#101828] sm:text-xs">
              {item.title}
            </p>

            <div className="mt-2 h-1.5 w-3/4 rounded bg-slate-200" />

          </div>
        );
      })}

    </div>

    <div className="mt-4 rounded-lg border border-slate-100 bg-[#F5F7FA] p-3">

      <p className="text-[10px] font-semibold text-[#101828]">
        Reporting Interface Preview
      </p>

      <svg
        viewBox="0 0 400 100"
        className="mt-4 w-full"
        aria-hidden="true"
      >
        {[20, 40, 60, 80].map((y) => (
          <line
            key={y}
            x1="0"
            y1={y}
            x2="400"
            y2={y}
            stroke="#e2e8f0"
            strokeDasharray="4 4"
          />
        ))}

        <path
          d="M0 82 L40 65 L80 70 L120 42 L160 55 L200 35 L240 49 L280 22 L320 37 L360 18 L400 8"
          stroke="#0055FF"
          strokeWidth="2.5"
          strokeLinejoin="round"
          fill="none"
        />

      </svg>

      <p className="mt-2 text-[9px] text-slate-500">
        Illustrative chart, not actual business results.
      </p>

    </div>

  </PreviewWindow>
);

const WorkflowPreview = () => (
  <PreviewWindow title="Business Workflow">

    <div className="space-y-2">

      {[
        { icon: UserRound, title: "Request Received" },
        { icon: Workflow, title: "Process Business Rules" },
        { icon: ClipboardList, title: "Review & Approval" },
        { icon: CheckCircle2, title: "Update Records" },
      ].map((item, index) => {
        const Icon = item.icon;

        return (
          <React.Fragment key={item.title}>

            <div className="flex items-center gap-3 rounded-lg bg-[#F5F7FA] p-2.5 sm:p-3">

              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded bg-white text-[#0055FF]">

                <Icon size={17} />

              </div>

              <span className="flex-1 text-[11px] font-semibold text-[#101828] sm:text-xs">
                {item.title}
              </span>

              <span className="text-[10px] font-bold text-[#0055FF]">
                0{index + 1}
              </span>

            </div>

            {index !== 3 && (
              <div className="ml-6 h-3 w-px bg-blue-200" />
            )}

          </React.Fragment>
        );
      })}

    </div>

  </PreviewWindow>
);

const SoftwarePreview = ({ type }) => {
  if (previewData[type]) {
    return <TablePreview data={previewData[type]} />;
  }

  switch (type) {
    case "operations":
      return <OperationsPreview />;
    case "booking":
      return <BookingPreview />;
    case "dashboard":
      return <DashboardPreview />;
    case "workflow":
      return <WorkflowPreview />;
    default:
      return null;
  }
};

const SoftwareSolutionCard = ({ item, index }) => {
  const reversed = index % 2 !== 0;

  return (
    <article className="grid items-center gap-5 rounded-xl border border-slate-100 bg-white p-4 sm:p-6 lg:grid-cols-2 lg:gap-12 lg:rounded-2xl lg:p-8">

      {/* Content */}
      <div
        className={`order-1 min-w-0 ${
          reversed ? "lg:order-2" : "lg:order-1"
        }`}
      >

        <Reveal>

          <span className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-wider text-[#0055FF] sm:text-xs">
            {item.number} — {item.category}
          </span>

          <h3 className="mt-3 text-xl font-bold leading-tight tracking-tight text-[#101828] sm:text-[28px]">
            {item.title}
          </h3>

          <p className="mt-4 text-[13px] leading-[1.8] text-[#64748B] sm:text-sm">
            {item.description}
          </p>

        </Reveal>

        <Reveal delay={0.1}>

          <ul className="mt-5 space-y-2.5">

            {item.features.map((feature) => (
              <li
                key={feature}
                className="flex items-start gap-2 text-xs leading-relaxed text-[#475467] sm:text-sm"
              >

                <CheckCircle2
                  size={15}
                  className="mt-0.5 shrink-0 text-[#0055FF]"
                />

                {feature}

              </li>
            ))}

          </ul>

        </Reveal>

        <Link
          to="/contact"
          state={{
            service: "Custom Web Applications",
            requirement: item.title,
          }}
          className="group mt-6 hidden min-h-[44px] items-center gap-2 text-sm font-semibold text-[#0055FF] lg:inline-flex"
        >

          Discuss Your Requirements

          <ArrowRight
            size={16}
            className="transition-transform group-hover:translate-x-1"
          />

        </Link>

      </div>

      {/* Alternating desktop preview */}
      <Reveal
        direction={reversed ? "left" : "right"}
        className={`order-2 min-w-0 ${
          reversed ? "lg:order-1" : "lg:order-2"
        }`}
      >

        <SoftwarePreview type={item.preview} />

      </Reveal>

      {/* Mobile CTA */}
      <Link
        to="/contact"
        state={{
          service: "Custom Web Applications",
          requirement: item.title,
        }}
        className="order-3 flex min-h-[44px] items-center justify-between gap-2 rounded-lg bg-blue-50 px-4 py-3 text-xs font-semibold text-[#0055FF] lg:hidden"
      >

        Discuss Your Requirements

        <ArrowRight size={15} />

      </Link>

    </article>
  );
};

const SoftwareSolutions = () => {
  return (
    <section
      id="software-solutions"
      className="scroll-mt-24 bg-[#F5F7FA] py-10 sm:py-16 lg:py-24"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8">

        <Reveal className="mb-7 max-w-3xl sm:mb-12">

          <span className="mb-3 inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.18em] text-[#0055FF] sm:text-xs">

            <span className="h-1.5 w-1.5 rounded-full bg-[#0055FF]" />

            Custom Software Solutions

          </span>

          <h2 className="text-[29px] font-bold leading-[1.15] tracking-[-0.035em] text-[#101828] sm:text-[38px] lg:text-[46px]">

            Purpose-built software for your business requirements.

          </h2>

          <p className="mt-4 text-sm leading-[1.8] text-[#64748B] sm:text-base">

            From customer management to internal operations,
            we develop applications around your workflows
            and specific business requirements.

          </p>

        </Reveal>

        <div className="space-y-4 sm:space-y-6 lg:space-y-8">

          {solutions.map((item, index) => (
            <SoftwareSolutionCard
              key={item.number}
              item={item}
              index={index}
            />
          ))}

        </div>

      </div>
    </section>
  );
};

export default SoftwareSolutions;