
import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  MessageCircle,
  CheckCheck,
  CalendarDays,
  CreditCard,
  Bell,
  Workflow,
  ArrowRight,
  ArrowDown,
  CheckCircle2,
  Info,
} from "lucide-react";

import Reveal from "../../../../../components/common/Reveal";

const templates = [
  {
    icon: CalendarDays,
    title: "Booking Confirmation",
    trigger: "Appointment confirmed",
    message:
      "Hi Alex! Your appointment has been confirmed for Monday at 10:30 AM. Thank you for booking with us.",
  },
  {
    icon: CreditCard,
    title: "Payment Confirmation",
    trigger: "Payment verified",
    message:
      "Hi Alex! We have received your payment. Your order reference is DEMO-001. Thank you!",
  },
  {
    icon: Bell,
    title: "Appointment Reminder",
    trigger: "Scheduled reminder",
    message:
      "Hi Alex! This is a friendly reminder about your appointment tomorrow at 10:30 AM.",
  },
];

const messageFeatures = [
  "Approved message template workflows",
  "Booking and order confirmations",
  "Scheduled customer reminders",
  "Business event-based notifications",
  "Customer communication preferences",
  "Delivery status handling where supported",
];

const MessagePreview = ({ template }) => (
  <div className="overflow-hidden rounded-lg border border-white/10 bg-[#E7EDE7]">

    <div className="flex items-center gap-3 bg-[#075E54] p-3 text-white">

      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/15">

        <MessageCircle size={18} />

      </div>

      <div className="min-w-0">

        <h4 className="text-xs font-bold">
          Your Business
        </h4>

        <p className="mt-1 text-[9px] text-emerald-100">
          Message template preview
        </p>

      </div>

    </div>

    <div className="min-h-[165px] p-3 sm:p-4">

      <div className="mx-auto mb-4 w-fit rounded bg-white/80 px-2 py-1 text-[9px] text-slate-500">

        Sample Conversation

      </div>

      <div className="ml-auto max-w-[95%] rounded-lg rounded-tr-none bg-[#DCF8C6] p-3 shadow-sm">

        <p className="text-[11px] leading-[1.8] text-[#101828] sm:text-xs">

          {template.message}

        </p>

        <div className="mt-2 flex items-center justify-end gap-1 text-[9px] text-slate-500">

          10:30 AM

          <CheckCheck size={13} className="text-sky-600" />

        </div>

      </div>

    </div>

  </div>
);

const WhatsAppAutomation = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const selectedTemplate = templates[activeIndex];

  return (
    <section
      id="whatsapp-automation"
      className="scroll-mt-24 bg-white lg:bg-[#0D1422]"
    >
      <div className="mx-auto max-w-[1360px] px-5 py-6 sm:px-8 lg:py-24">

        <div className="relative isolate overflow-hidden rounded-2xl bg-[#0D1422] p-4 text-white sm:p-7 lg:rounded-none lg:p-0">

          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-32 -top-32 -z-10 h-96 w-96 rounded-full bg-blue-700/15 blur-[100px]"
          />

          <Reveal className="mb-7 max-w-3xl lg:mb-10">

            <span className="mb-3 inline-flex items-center gap-2 rounded-md bg-white/5 px-3 py-1.5 text-[9px] font-bold uppercase tracking-wider text-blue-200 sm:text-xs">

              WhatsApp Business Automation

            </span>

            <h2 className="text-[28px] font-bold leading-[1.15] tracking-[-0.035em] text-white sm:text-[38px] lg:text-[46px]">

              Keep customers informed through automated
              WhatsApp notifications.

            </h2>

            <p className="mt-4 text-[13px] leading-[1.85] text-slate-400 sm:text-base">

              Connect customer communication with relevant
              business events, from booking confirmations
              to payment notifications and scheduled reminders.

            </p>

          </Reveal>

          {/* Desktop message previews */}
          <div className="hidden gap-4 md:grid md:grid-cols-3">

            {templates.map((template, index) => {
              const Icon = template.icon;

              return (
                <Reveal
                  key={template.title}
                  delay={index * 0.08}
                  className="h-full"
                >

                  <article className="h-full rounded-xl border border-white/10 bg-white/[0.06] p-4">

                    <div className="mb-4 flex items-center gap-2.5">

                      <Icon size={19} className="text-blue-300" />

                      <h3 className="text-xs font-semibold text-white sm:text-sm">

                        {template.title}

                      </h3>

                    </div>

                    <MessagePreview template={template} />

                    <p className="mt-3 text-[10px] leading-relaxed text-slate-400">

                      Trigger: {template.trigger}

                    </p>

                  </article>

                </Reveal>
              );
            })}

          </div>

          {/* Interactive mobile message preview */}
          <div className="md:hidden">

            <div
              data-lenis-prevent
              className="mb-4 flex gap-2 overflow-x-auto pb-2"
            >

              {templates.map((template, index) => (
                <button
                  key={template.title}
                  type="button"
                  aria-pressed={activeIndex === index}
                  onClick={() => setActiveIndex(index)}
                  className={`shrink-0 rounded-md px-3 py-2.5 text-[10px] font-semibold transition ${
                    activeIndex === index
                      ? "bg-[#0055FF] text-white"
                      : "border border-white/10 bg-white/5 text-slate-300"
                  }`}
                >

                  {template.title}

                </button>
              ))}

            </div>

            <MessagePreview template={selectedTemplate} />

            <p className="mt-3 text-[10px] text-slate-400">

              Trigger: {selectedTemplate.trigger}

            </p>

          </div>

          {/* Workflow and capabilities */}
          <div className="mt-5 grid gap-4 lg:mt-8 lg:grid-cols-2 lg:gap-5">

            <Reveal className="h-full">

              <article className="h-full rounded-xl border border-white/10 bg-white/[0.05] p-4 sm:p-6">

                <h3 className="text-sm font-bold text-white sm:text-lg">

                  How WhatsApp Automation Works

                </h3>

                <div className="mt-5 flex flex-col gap-2 sm:flex-row sm:items-stretch">

                  {[
                    {
                      icon: CalendarDays,
                      title: "Business Event",
                    },
                    {
                      icon: Workflow,
                      title: "Automation Logic",
                    },
                    {
                      icon: MessageCircle,
                      title: "WhatsApp Message",
                    },
                  ].map((item, index) => {
                    const Icon = item.icon;

                    return (
                      <React.Fragment key={item.title}>

                        <div className="flex flex-1 items-center gap-3 rounded-lg bg-[#0D1422] p-3 sm:flex-col sm:text-center">

                          <Icon
                            size={22}
                            className={
                              index === 2
                                ? "text-emerald-400"
                                : "text-blue-300"
                            }
                          />

                          <span className="text-[11px] font-semibold text-slate-200">

                            {item.title}

                          </span>

                        </div>

                        {index !== 2 && (
                          <div className="flex items-center justify-center text-blue-400">

                            <ArrowDown
                              size={16}
                              className="sm:hidden"
                            />

                            <ArrowRight
                              size={16}
                              className="hidden sm:block"
                            />

                          </div>
                        )}

                      </React.Fragment>
                    );
                  })}

                </div>

              </article>

            </Reveal>

            <Reveal delay={0.1} className="h-full">

              <article className="h-full rounded-xl border border-white/10 bg-white/[0.05] p-4 sm:p-6">

                <h3 className="text-sm font-bold text-white sm:text-lg">

                  WhatsApp Automation Capabilities

                </h3>

                <ul className="mt-4 grid gap-3 sm:grid-cols-2">

                  {messageFeatures.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-2 text-xs leading-relaxed text-slate-300"
                    >

                      <CheckCircle2
                        size={15}
                        className="mt-0.5 shrink-0 text-blue-400"
                      />

                      {feature}

                    </li>
                  ))}

                </ul>

              </article>

            </Reveal>

          </div>

          {/* CTA */}
          <Reveal className="mt-6">

            <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">

              <Link
                to="/contact"
                state={{
                  service: "Automation & Integrations",
                  requirement: "WhatsApp Automation",
                }}
                className="flex min-h-[46px] items-center justify-center gap-2 rounded-lg bg-[#0055FF] px-5 py-3 text-xs font-semibold text-white transition hover:bg-blue-700 sm:text-sm"
              >

                Discuss WhatsApp Automation

                <ArrowRight size={16} />

              </Link>

              <Link
                to="/contact"
                state={{
                  service: "Automation & Integrations",
                  requirement: "WhatsApp API Integration",
                }}
                className="flex min-h-[46px] items-center justify-center rounded-lg border border-white/10 bg-white/5 px-5 py-3 text-xs font-semibold text-white transition hover:bg-white/10 sm:text-sm"
              >

                Explore Integration Options

              </Link>

            </div>

          </Reveal>

          <Reveal className="mt-6">

            <div className="flex items-start gap-2.5 border-t border-white/10 pt-5">

              <Info
                size={16}
                className="mt-0.5 shrink-0 text-blue-400"
              />

              <p className="text-[10px] leading-[1.8] text-slate-400 sm:text-xs">

                WhatsApp automation requires appropriate business
                account setup, supported messaging APIs, customer
                permissions and approved templates where required.
                Provider and messaging charges are separate.
                All displayed messages are illustrative.

              </p>

            </div>

          </Reveal>

        </div>

      </div>
    </section>
  );
};

export default WhatsAppAutomation;