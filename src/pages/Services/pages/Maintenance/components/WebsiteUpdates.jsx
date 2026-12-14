
import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  FileText,
  Building2,
  RefreshCw,
  Megaphone,
  CheckCircle2,
  ArrowRight,
  ClipboardList,
  Info,
} from "lucide-react";

import Reveal from "../../../../../components/common/Reveal";

const updateServices = [
  {
    icon: Building2,
    title: "Business Information Updates",
    description:
      "Update contact information, business hours, service locations and relevant company details.",
  },
  {
    icon: FileText,
    title: "Website Content Updates",
    description:
      "Replace existing website text, images, banners and supported page content using approved materials.",
  },
  {
    icon: RefreshCw,
    title: "Minor Website Improvements",
    description:
      "Implement agreed interface adjustments, layout corrections and small usability improvements.",
  },
  {
    icon: Megaphone,
    title: "Seasonal & Campaign Updates",
    description:
      "Keep relevant offers, business announcements and existing promotional content up to date.",
  },
];

const updateExamples = [
  {
    title: "Content Update",
    before: "Professional services for your business.",
    after: "Explore our updated range of professional business services.",
  },
  {
    title: "Contact Details",
    before: "Business hours: Monday to Friday",
    after: "Business hours: Monday to Saturday",
  },
  {
    title: "Service Information",
    before: "Website Development",
    after: "Website Development & Maintenance",
  },
  {
    title: "Business Announcement",
    before: "Welcome to our business.",
    after: "Discover our newly introduced service offerings.",
  },
];

const updateWorkflow = [
  "Receive requested changes",
  "Review content and requirements",
  "Implement and validate updates",
  "Publish approved changes",
];

const ContentUpdatePreview = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const selectedUpdate = updateExamples[activeIndex];

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6">

      {/* Preview header */}
      <div className="flex items-center gap-3 border-b border-slate-100 pb-4">

        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-[#0055FF]">

          <ClipboardList size={22} />

        </div>

        <div>

          <h3 className="text-sm font-bold text-[#101828] sm:text-lg">

            Website Update Preview

          </h3>

          <p className="mt-1 text-[10px] text-slate-500">

            Interactive content demonstration

          </p>

        </div>

      </div>

      {/* Update selection */}
      <div className="mt-5">

        <label
          htmlFor="maintenance-update-example"
          className="mb-2 block text-xs font-semibold text-[#475467]"
        >

          Select an update example

        </label>

        <select
          id="maintenance-update-example"
          value={activeIndex}
          onChange={(event) =>
            setActiveIndex(Number(event.target.value))
          }
          className="min-h-[44px] w-full rounded-lg border border-slate-200 bg-[#F5F7FA] px-3 py-3 text-xs font-medium text-[#101828] outline-none focus:border-[#0055FF]"
        >

          {updateExamples.map((item, index) => (
            <option
              key={item.title}
              value={index}
            >

              {item.title}

            </option>
          ))}

        </select>

      </div>

      {/* Before and after example */}
      <div
        aria-live="polite"
        className="mt-4 space-y-3"
      >

        <article className="rounded-lg border border-slate-200/50 bg-[#F5F7FA] p-4">

          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500">

            Existing Content

          </span>

          <p className="mt-3 text-sm font-medium leading-relaxed text-[#475467]">

            {selectedUpdate.before}

          </p>

        </article>

        <div className="flex justify-center">

          <RefreshCw
            size={18}
            className="text-[#0055FF]"
          />

        </div>

        <article className="rounded-lg border border-blue-100 bg-blue-50/60 p-4">

          <div className="flex items-center justify-between gap-2">

            <span className="text-[10px] font-bold uppercase tracking-wider text-[#0055FF]">

              Proposed Update

            </span>

            <CheckCircle2
              size={16}
              className="text-[#0055FF]"
            />

          </div>

          <p className="mt-3 text-sm font-semibold leading-relaxed text-[#101828]">

            {selectedUpdate.after}

          </p>

        </article>

      </div>

      {/* Update workflow */}
      <div className="mt-5 rounded-lg bg-[#F5F7FA] p-4">

        <h4 className="text-xs font-bold text-[#101828]">

          Content Update Workflow

        </h4>

        <div className="mt-4 space-y-3">

          {updateWorkflow.map((item, index) => (
            <div
              key={item}
              className="flex items-center gap-3"
            >

              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-blue-100 text-[10px] font-bold text-[#0055FF]">

                {index + 1}

              </span>

              <span className="text-xs leading-relaxed text-[#475467]">

                {item}

              </span>

            </div>
          ))}

        </div>

      </div>

      <p className="mt-4 text-[10px] leading-relaxed text-slate-500">

        All examples are illustrative.
        No actual website content is modified.

      </p>

    </div>
  );
};

const WebsiteUpdates = () => {
  return (
    <section
      id="website-updates"
      className="scroll-mt-24 bg-[#F5F7FA] py-10 sm:py-16 lg:py-24"
    >

      <div className="mx-auto max-w-[1360px] px-5 sm:px-8">

        <div className="grid items-start gap-7 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14">

          {/* Content and update capabilities */}
          <div className="min-w-0">

            <Reveal>

              <span className="mb-3 inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.18em] text-[#0055FF] sm:text-xs">

                <span className="h-1.5 w-1.5 rounded-full bg-[#0055FF]" />

                Website Content & Feature Updates

              </span>

              <h2 className="text-[29px] font-bold leading-[1.15] tracking-[-0.035em] text-[#101828] sm:text-[38px] lg:text-[46px]">

                Your business changes.
                Your website should keep up.

              </h2>

              <p className="mt-4 text-sm leading-[1.8] text-[#64748B] sm:text-base">

                Keep your website aligned with your
                latest business information, customer
                requirements and ongoing operational
                changes.

              </p>

            </Reveal>

            <div className="mt-5 space-y-3 sm:mt-6">

              {updateServices.map((item, index) => {
                const Icon = item.icon;

                return (
                  <Reveal
                    key={item.title}
                    delay={index * 0.07}
                  >

                    <article className="group flex items-start gap-3 rounded-lg border border-slate-100 bg-white p-4 transition-all hover:border-blue-200 hover:shadow-md sm:p-5">

                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-[#0055FF]">

                        <Icon size={21} strokeWidth={1.8} />

                      </div>

                      <div className="min-w-0">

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

            {/* Desktop action */}
            <Reveal className="mt-6 hidden lg:block">

              <Link
                to="/contact"
                state={{
                  service: "Maintenance & Support",
                  requirement: "Website Content & Updates",
                }}
                className="group inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-[#0055FF]"
              >

                Discuss Website Updates

                <ArrowRight
                  size={16}
                  className="transition-transform group-hover:translate-x-1"
                />

              </Link>

            </Reveal>

          </div>

          {/* Interactive update preview */}
          <Reveal direction="right">

            <ContentUpdatePreview />

          </Reveal>

          {/* Mobile action */}
          <div className="lg:hidden">

            <Link
              to="/contact"
              state={{
                service: "Maintenance & Support",
                requirement: "Website Content & Updates",
              }}
              className="flex min-h-[46px] w-full items-center justify-center gap-2 rounded-lg bg-[#0055FF] px-4 py-3 text-xs font-semibold text-white"
            >

              Discuss Website Updates

              <ArrowRight size={16} />

            </Link>

          </div>

        </div>

        <Reveal className="mt-6">

          <div className="flex items-start gap-2.5 rounded-lg border border-slate-200 bg-white p-4">

            <Info
              size={16}
              className="mt-0.5 shrink-0 text-[#0055FF]"
            />

            <p className="text-xs leading-[1.8] text-[#64748B]">

              Content updates and minor improvements are
              provided according to the selected maintenance
              plan. New pages, major redesigns and advanced
              functionality require separate development scope.

            </p>

          </div>

        </Reveal>

      </div>

    </section>
  );
};

export default WebsiteUpdates;