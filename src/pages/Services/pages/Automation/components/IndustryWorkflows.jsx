
import React from "react";
import { Link } from "react-router-dom";
import {
  HeartPulse,
  ShoppingBag,
  Briefcase,
  GraduationCap,
  CheckCircle2,
  ArrowRight,
  Workflow,
} from "lucide-react";

import Reveal from "../../../../../components/common/Reveal";

const industries = [
  {
    icon: HeartPulse,
    number: "01",
    title: "Clinics & Healthcare",
    description:
      "Connect appointment scheduling and routine customer communication with clinic operations.",
    features: [
      "Online appointment requests",
      "Booking confirmation messages",
      "Scheduled appointment reminders",
      "Reception and staff notifications",
    ],
    workflow: [
      "Appointment",
      "Validation",
      "Confirmation",
    ],
  },
  {
    icon: ShoppingBag,
    number: "02",
    title: "Retail & E-Commerce",
    description:
      "Connect customer purchases, payment information and order management workflows.",
    features: [
      "Order confirmation notifications",
      "Verified payment updates",
      "Shipment status notifications",
      "Inventory synchronization",
    ],
    workflow: [
      "New Order",
      "Process",
      "Notify",
    ],
  },
  {
    icon: Briefcase,
    number: "03",
    title: "Professional Services",
    description:
      "Simplify customer enquiries, consultation requests and business follow-up activities.",
    features: [
      "Website enquiry collection",
      "Consultation scheduling",
      "CRM record creation",
      "Customer follow-up workflows",
    ],
    workflow: [
      "Enquiry",
      "CRM",
      "Follow-up",
    ],
  },
  {
    icon: GraduationCap,
    number: "04",
    title: "Education & Training",
    description:
      "Connect admission enquiries, student registrations and relevant communication workflows.",
    features: [
      "Admission enquiry collection",
      "Course registration updates",
      "Class and session reminders",
      "Administrative notifications",
    ],
    workflow: [
      "Registration",
      "Record",
      "Notify",
    ],
  },
];

const IndustryWorkflows = () => {
  return (
    <section
      id="industry-workflows"
      className="bg-white py-10 sm:py-16 lg:py-24"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8">

        <Reveal className="mb-7 max-w-3xl sm:mb-10">

          <span className="mb-3 inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.18em] text-[#0055FF] sm:text-xs">
            <span className="h-1.5 w-1.5 rounded-full bg-[#0055FF]" />
            Industry-Specific Automation
          </span>

          <h2 className="text-[29px] font-bold leading-[1.15] tracking-[-0.035em] text-[#101828] sm:text-[38px] lg:text-[46px]">
            Practical workflows for different businesses.
          </h2>

          <p className="mt-4 text-sm leading-[1.8] text-[#64748B] sm:text-base">
            Different businesses have different operational
            requirements. We design automation workflows
            around the activities that matter to your business.
          </p>

        </Reveal>

        <div className="grid gap-4 lg:grid-cols-2 lg:gap-5">

          {industries.map((industry, index) => {
            const Icon = industry.icon;

            return (
              <Reveal
                key={industry.title}
                delay={(index % 2) * 0.08}
                className="h-full"
              >
                <article className="group flex h-full min-w-0 flex-col rounded-xl border border-slate-200/50 bg-[#F5F7FA] p-4 transition-all duration-300 hover:border-blue-200 hover:shadow-md sm:p-6 lg:p-7">

                  <div className="flex items-center justify-between gap-3">

                    <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-blue-100/60 text-[#0055FF]">
                      <Icon size={23} strokeWidth={1.8} />
                    </div>

                    <span className="text-[10px] font-bold uppercase tracking-wide text-slate-400">
                      Use Case {industry.number}
                    </span>

                  </div>

                  <h3 className="mt-4 text-lg font-bold tracking-tight text-[#101828] sm:text-xl">
                    {industry.title}
                  </h3>

                  <p className="mt-3 text-xs leading-[1.8] text-[#64748B] sm:text-sm">
                    {industry.description}
                  </p>

                  <ul className="mt-5 grid gap-3 sm:grid-cols-2">

                    {industry.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-2 text-xs leading-relaxed text-[#475467]"
                      >
                        <CheckCircle2
                          size={15}
                          className="mt-0.5 shrink-0 text-[#0055FF]"
                        />

                        {feature}
                      </li>
                    ))}

                  </ul>

                  <div className="mt-auto pt-5">

                    {/* Workflow illustration */}
                    <div className="rounded-lg border border-slate-100 bg-white p-3 sm:p-4">

                      <div className="mb-3 flex items-center gap-2">
                        <Workflow
                          size={15}
                          className="text-[#0055FF]"
                        />

                        <span className="text-[10px] font-semibold uppercase tracking-wide text-slate-500">
                          Example Workflow
                        </span>
                      </div>

                      <div className="flex items-stretch gap-1.5 sm:gap-3">

                        {industry.workflow.map((step, stepIndex) => (
                          <React.Fragment key={step}>

                            <div className="flex min-w-0 flex-1 items-center justify-center rounded-md bg-blue-50 px-1.5 py-3 text-center">

                              <span className="break-words text-[10px] font-semibold text-[#0055FF] sm:text-xs">
                                {step}
                              </span>

                            </div>

                            {stepIndex !== industry.workflow.length - 1 && (
                              <div className="flex shrink-0 items-center">
                                <ArrowRight
                                  size={14}
                                  className="text-[#0055FF]"
                                />
                              </div>
                            )}

                          </React.Fragment>
                        ))}

                      </div>
                    </div>

                    <Link
                      to="/contact"
                      state={{
                        service: "Automation & Integrations",
                        requirement: industry.title,
                      }}
                      className="group mt-4 inline-flex min-h-[44px] items-center gap-2 text-xs font-semibold text-[#0055FF] sm:text-sm"
                    >
                      Discuss Your Workflow

                      <ArrowRight
                        size={15}
                        className="transition-transform group-hover:translate-x-1"
                      />
                    </Link>

                  </div>

                </article>
              </Reveal>
            );
          })}

        </div>

        <Reveal className="mt-6">
          <p className="text-xs leading-[1.8] text-slate-500">
            These workflows are illustrative use cases.
            Implementations are customized according to business
            requirements, privacy obligations and available
            integration capabilities.
          </p>
        </Reveal>

      </div>
    </section>
  );
};

export default IndustryWorkflows;