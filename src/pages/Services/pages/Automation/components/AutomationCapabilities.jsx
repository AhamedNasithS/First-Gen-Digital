
import React from "react";
import { Link } from "react-router-dom";
import {
  MessageCircle,
  CalendarDays,
  Users,
  CreditCard,
  Mail,
  Database,
  Contact,
  Workflow,
  ArrowRight,
  CheckCircle2,
  Info,
} from "lucide-react";

import Reveal from "../../../../../components/common/Reveal";

const capabilities = [
  {
    icon: MessageCircle,
    title: "WhatsApp Automation",
    description:
      "Connect customer communication with configured messaging workflows.",
    features: [
      "Booking confirmations",
      "Customer notifications",
      "Enquiry responses",
    ],
    target: "whatsapp-automation",
  },
  {
    icon: CalendarDays,
    title: "Appointment Automation",
    description:
      "Simplify appointment requests, confirmations and scheduling operations.",
    features: [
      "Availability management",
      "Booking confirmations",
      "Appointment reminders",
    ],
    target: "booking-automation",
  },
  {
    icon: Users,
    title: "Customer Enquiry Automation",
    description:
      "Organize incoming customer enquiries and trigger relevant follow-up actions.",
    features: [
      "Form submission workflows",
      "Customer record creation",
      "Team notifications",
    ],
  },
  {
    icon: CreditCard,
    title: "Payment Automation",
    description:
      "Connect payment events with order records and business workflows.",
    features: [
      "Payment status updates",
      "Transaction confirmations",
      "Payment notifications",
    ],
    target: "payment-automation",
  },
  {
    icon: Mail,
    title: "Email & Notifications",
    description:
      "Send relevant information when specific business events occur.",
    features: [
      "Transactional emails",
      "Scheduled reminders",
      "Internal alerts",
    ],
    target: "notification-automation",
  },
  {
    icon: Database,
    title: "Data Synchronization",
    description:
      "Connect supported applications and synchronize relevant business records.",
    features: [
      "Structured data exchange",
      "Record synchronization",
      "Business information updates",
    ],
  },
  {
    icon: Contact,
    title: "CRM Integrations",
    description:
      "Connect customer management tools with your existing digital platforms.",
    features: [
      "Lead management",
      "Customer synchronization",
      "Follow-up workflows",
    ],
  },
  {
    icon: Workflow,
    title: "Custom API Integrations",
    description:
      "Develop custom integrations around your business and supported external services.",
    features: [
      "REST API integrations",
      "Webhook processing",
      "Custom business rules",
    ],
  },
];

const scrollToSection = (target) => {
  document.getElementById(target)?.scrollIntoView({
    behavior: window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches
      ? "instant"
      : "smooth",
    block: "start",
  });
};

const AutomationCapabilities = () => {
  const actionClass =
    "group inline-flex min-h-[44px] items-center gap-2 text-left text-xs font-semibold text-[#0055FF]";

  return (
    <section
      id="automation-capabilities"
      className="scroll-mt-24 bg-[#F5F7FA] py-10 sm:py-16 lg:py-24"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8">

        <Reveal className="mb-7 max-w-3xl sm:mb-10">

          <span className="mb-3 inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.18em] text-[#0055FF] sm:text-xs">

            <span className="h-1.5 w-1.5 rounded-full bg-[#0055FF]" />

            Automation Capabilities

          </span>

          <h2 className="text-[29px] font-bold leading-[1.15] tracking-[-0.035em] text-[#101828] sm:text-[38px] lg:text-[46px]">
            Practical automation for everyday business operations.
          </h2>

          <p className="mt-4 text-sm leading-[1.8] text-[#64748B] sm:text-base">

            Automate specific business activities and connect
            the digital tools you already use with workflows
            designed around your requirements.

          </p>

        </Reveal>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 xl:grid-cols-4 xl:gap-5">

          {capabilities.map((item, index) => {
            const Icon = item.icon;

            return (
              <Reveal
                key={item.title}
                delay={(index % 4) * 0.07}
                className="h-full"
              >

                <article className="group flex h-full min-w-0 flex-col rounded-xl border border-slate-200/50 bg-white p-4 transition-all duration-300 hover:border-blue-200 hover:shadow-lg sm:p-5 lg:p-6">

                  <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-blue-50 text-[#0055FF] transition-colors group-hover:bg-[#0055FF] group-hover:text-white">

                    <Icon size={23} strokeWidth={1.8} />

                  </div>

                  <h3 className="mt-4 text-base font-bold leading-snug text-[#101828]">

                    {item.title}

                  </h3>

                  <p className="mt-3 text-xs leading-[1.8] text-[#64748B] sm:text-sm">

                    {item.description}

                  </p>

                  <ul className="mt-4 space-y-2.5">

                    {item.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-2 text-xs leading-relaxed text-[#475467]"
                      >

                        <CheckCircle2
                          size={14}
                          className="mt-0.5 shrink-0 text-[#0055FF]"
                        />

                        {feature}

                      </li>
                    ))}

                  </ul>

                  <div className="mt-auto pt-5">

                    <div className="border-t border-slate-100 pt-2">

                      {item.target ? (
                        <button
                          type="button"
                          onClick={() => scrollToSection(item.target)}
                          className={actionClass}
                        >

                          Explore Solution

                          <ArrowRight size={15} />

                        </button>
                      ) : (
                        <Link
                          to="/contact"
                          state={{
                            service: "Automation & Integrations",
                            requirement: item.title,
                          }}
                          className={actionClass}
                        >

                          Discuss Requirements

                          <ArrowRight size={15} />

                        </Link>
                      )}

                    </div>

                  </div>

                </article>

              </Reveal>
            );
          })}

        </div>

        <Reveal className="mt-6">

          <div className="flex items-start gap-2.5 rounded-lg border border-slate-200 bg-white p-4">

            <Info
              size={17}
              className="mt-0.5 shrink-0 text-[#0055FF]"
            />

            <p className="text-xs leading-[1.8] text-[#64748B]">

              Automation capabilities depend on available
              APIs, platform permissions, business rules
              and the selected integration scope.

            </p>

          </div>

        </Reveal>

      </div>
    </section>
  );
};

export default AutomationCapabilities;