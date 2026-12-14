
import React from "react";
import { Link } from "react-router-dom";
import {
  Mail,
  CalendarCheck,
  CreditCard,
  Clock,
  Bell,
  RefreshCw,
  ArrowRight,
  ArrowDown,
  MessageCircle,
  Info,
} from "lucide-react";

import Reveal from "../../../../../components/common/Reveal";

const notifications = [
  {
    icon: Mail,
    title: "Customer Enquiry Notifications",
    description:
      "Notify customers and relevant team members when a new enquiry is received.",
    trigger: "Website form submitted",
    action: "Send enquiry confirmation",
    channel: "Email / WhatsApp",
  },
  {
    icon: CalendarCheck,
    title: "Booking Confirmations",
    description:
      "Send relevant appointment details after a booking is successfully confirmed.",
    trigger: "Booking confirmed",
    action: "Send booking information",
    channel: "Email / WhatsApp",
  },
  {
    icon: CreditCard,
    title: "Payment & Transaction Updates",
    description:
      "Communicate verified payment status and relevant transaction information.",
    trigger: "Payment verified",
    action: "Send payment confirmation",
    channel: "Email / WhatsApp",
  },
  {
    icon: Clock,
    title: "Scheduled Reminders",
    description:
      "Send configured appointment or business reminders at appropriate times.",
    trigger: "Scheduled business event",
    action: "Send reminder notification",
    channel: "Email / Messaging",
  },
  {
    icon: Bell,
    title: "Internal Business Alerts",
    description:
      "Notify responsible team members when important operational events occur.",
    trigger: "Internal business event",
    action: "Notify responsible team",
    channel: "Email / In-App",
  },
  {
    icon: RefreshCw,
    title: "Status & Workflow Updates",
    description:
      "Keep relevant users informed about changes to connected business records.",
    trigger: "Business record updated",
    action: "Send status notification",
    channel: "Email / In-App",
  },
];

const NotificationAutomation = () => {
  return (
    <section
      id="notification-automation"
      className="scroll-mt-24 bg-white py-10 sm:py-16 lg:py-24"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8">

        <Reveal className="mb-7 max-w-3xl sm:mb-10">

          <span className="mb-3 inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.18em] text-[#0055FF] sm:text-xs">

            <span className="h-1.5 w-1.5 rounded-full bg-[#0055FF]" />

            Email & Notification Automation

          </span>

          <h2 className="text-[29px] font-bold leading-[1.15] tracking-[-0.035em] text-[#101828] sm:text-[38px] lg:text-[46px]">

            Send the right information at the right stage.

          </h2>

          <p className="mt-4 text-sm leading-[1.8] text-[#64748B] sm:text-base">

            Connect communication with relevant business
            events so customers and teams receive useful
            information when it is needed.

          </p>

        </Reveal>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3 lg:gap-5">

          {notifications.map((item, index) => {
            const Icon = item.icon;

            return (
              <Reveal
                key={item.title}
                delay={(index % 3) * 0.08}
                className="h-full"
              >

                <article className="group flex h-full min-w-0 flex-col rounded-xl border border-slate-200/50 bg-[#F5F7FA] p-4 transition-all hover:border-blue-200 hover:shadow-md sm:p-6">

                  <div className="flex items-center gap-3">

                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-[#0055FF]">

                      <Icon size={22} strokeWidth={1.8} />

                    </div>

                    <h3 className="text-sm font-bold leading-snug text-[#101828] sm:text-base">

                      {item.title}

                    </h3>

                  </div>

                  <p className="mt-3 text-xs leading-[1.8] text-[#64748B] sm:text-sm">

                    {item.description}

                  </p>

                  <div className="mt-auto pt-5">

                    {/* Trigger */}
                    <div className="rounded-lg border border-slate-100 bg-white p-3">

                      <span className="text-[9px] font-bold uppercase tracking-wider text-slate-400">

                        Trigger Event

                      </span>

                      <p className="mt-1.5 text-xs font-semibold text-[#101828]">

                        {item.trigger}

                      </p>

                    </div>

                    <div
                      aria-hidden="true"
                      className="flex justify-center py-2 text-[#0055FF]"
                    >

                      <ArrowDown size={16} />

                    </div>

                    {/* Action */}
                    <div className="rounded-lg border border-blue-100 bg-blue-50/60 p-3">

                      <span className="text-[9px] font-bold uppercase tracking-wider text-[#0055FF]">

                        Automated Action

                      </span>

                      <p className="mt-1.5 text-xs font-semibold text-[#101828]">

                        {item.action}

                      </p>

                    </div>

                    {/* Channel information */}
                    <div className="mt-4 flex items-center justify-between gap-2">

                      <span className="text-[10px] text-slate-500">

                        Supported channels

                      </span>

                      <span className="rounded bg-white px-2 py-1.5 text-[9px] font-semibold text-[#0055FF]">

                        {item.channel}

                      </span>

                    </div>

                  </div>

                </article>

              </Reveal>
            );
          })}

        </div>

        <Reveal className="mt-7">

          <div className="flex flex-col gap-5 rounded-xl border border-slate-200/50 bg-[#F5F7FA] p-4 sm:p-6 lg:flex-row lg:items-center lg:justify-between">

            <div className="flex items-start gap-3">

              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-[#0055FF]">

                <MessageCircle size={21} />

              </div>

              <div>

                <h3 className="text-sm font-bold text-[#101828] sm:text-base">

                  Build communication around your workflow.

                </h3>

                <p className="mt-2 text-xs leading-[1.8] text-[#64748B]">

                  Configure notification triggers, recipients,
                  message templates and delivery channels
                  around your business requirements.

                </p>

              </div>

            </div>

            <Link
              to="/contact"
              state={{
                service: "Automation & Integrations",
                requirement: "Email & Notification Automation",
              }}
              className="group flex min-h-[44px] shrink-0 items-center justify-center gap-2 rounded-lg bg-[#0055FF] px-5 py-3 text-xs font-semibold text-white transition hover:bg-blue-700 sm:text-sm"
            >

              Discuss Notification Automation

              <ArrowRight
                size={16}
                className="transition-transform group-hover:translate-x-1"
              />

            </Link>

          </div>

        </Reveal>

        <Reveal className="mt-4">

          <div className="flex items-start gap-2">

            <Info
              size={15}
              className="mt-0.5 shrink-0 text-[#0055FF]"
            />

            <p className="text-[11px] leading-[1.8] text-slate-500">

              Notification workflows must respect customer
              communication preferences, required consent
              and applicable messaging platform policies.

            </p>

          </div>

        </Reveal>

      </div>
    </section>
  );
};

export default NotificationAutomation;