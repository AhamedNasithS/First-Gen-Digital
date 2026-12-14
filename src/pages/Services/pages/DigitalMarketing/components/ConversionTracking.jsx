
import React, { useState, useRef } from "react";
import { Link } from "react-router-dom";
import {
  FileText,
  Phone,
  MessageCircle,
  CalendarDays,
  ShoppingCart,
  MousePointer2,
  BarChart3,
  Tag,
  Target,
  CheckCircle2,
  ArrowRight,
  Activity,
  Trash2,
  Info,
} from "lucide-react";

import Reveal from "../../../../../components/common/Reveal";

const conversionEvents = [
  {
    icon: FileText,
    title: "Form Submissions",
    description:
      "Measure completed enquiries and successful contact form submissions.",
    event: "generate_lead",
  },
  {
    icon: Phone,
    title: "Phone Call Clicks",
    description:
      "Understand customer interactions with website telephone links.",
    event: "phone_click",
  },
  {
    icon: MessageCircle,
    title: "WhatsApp Interactions",
    description:
      "Measure clicks on WhatsApp contact buttons and communication links.",
    event: "whatsapp_click",
  },
  {
    icon: CalendarDays,
    title: "Appointment Requests",
    description:
      "Track relevant booking requests and appointment-related actions.",
    event: "booking_request",
  },
  {
    icon: ShoppingCart,
    title: "E-Commerce Purchases",
    description:
      "Measure completed purchase events and relevant transaction information.",
    event: "purchase",
  },
  {
    icon: MousePointer2,
    title: "CTA & Button Interactions",
    description:
      "Understand how customers interact with important website actions.",
    event: "cta_click",
  },
];

const measurementTools = [
  {
    icon: BarChart3,
    title: "Google Analytics 4",
    description:
      "Configure relevant website events, analytics measurements and customer interaction reporting.",
    tags: ["GA4", "Custom Events"],
  },
  {
    icon: Tag,
    title: "Google Tag Manager",
    description:
      "Organize supported analytics and advertising tags using structured configuration.",
    tags: ["GTM", "Triggers", "Tags"],
  },
  {
    icon: Target,
    title: "Advertising Conversion Tracking",
    description:
      "Configure supported conversion measurements for advertising platforms and campaign objectives.",
    tags: ["Google Ads", "Meta Pixel"],
  },
];

const ConversionTracking = () => {
  const [eventLogs, setEventLogs] = useState([]);
  const eventId = useRef(0);

  const simulateEvent = (event) => {
    eventId.current += 1;

    const entry = {
      id: eventId.current,
      name: event.event,
      title: event.title,
      time: new Date().toLocaleTimeString(),
    };

    setEventLogs((previous) =>
      [entry, ...previous].slice(0, 20)
    );
  };

  return (
    <section
      id="conversion-tracking"
      className="scroll-mt-24 bg-white py-10 sm:py-16 lg:py-24"
    >

      <div className="mx-auto max-w-[1360px] px-5 sm:px-8">

        <Reveal className="mb-7 max-w-3xl sm:mb-10">

          <span className="mb-3 inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.18em] text-[#0055FF] sm:text-xs">

            <span className="h-1.5 w-1.5 rounded-full bg-[#0055FF]" />

            Conversion & Event Tracking

          </span>

          <h2 className="text-[29px] font-bold leading-[1.15] tracking-[-0.035em] text-[#101828] sm:text-[38px] lg:text-[46px]">

            Connect your marketing activities with
            meaningful customer actions.

          </h2>

          <p className="mt-4 text-sm leading-[1.8] text-[#64748B] sm:text-base">

            Understand more than website visits.
            Measure relevant customer interactions,
            enquiries and business actions through
            appropriately configured event tracking.

          </p>

        </Reveal>

        {/* Conversion event cards */}
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 xl:grid-cols-3 xl:gap-5">

          {conversionEvents.map((item, index) => {
            const Icon = item.icon;

            return (
              <Reveal
                key={item.event}
                delay={(index % 3) * 0.07}
                className="h-full"
              >

                <article className="group flex h-full min-w-0 flex-col rounded-xl border border-slate-200/50 bg-[#F5F7FA] p-4 transition-all hover:border-blue-200 hover:shadow-md sm:p-5">

                  <div className="flex items-start gap-3">

                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-100/60 text-[#0055FF]">

                      <Icon size={21} strokeWidth={1.8} />

                    </div>

                    <div className="min-w-0">

                      <h3 className="text-sm font-bold leading-snug text-[#101828] sm:text-base">

                        {item.title}

                      </h3>

                      <p className="mt-2 text-xs leading-[1.8] text-[#64748B]">

                        {item.description}

                      </p>

                    </div>

                  </div>

                  <div className="mt-auto pt-4">

                    <div className="flex flex-wrap items-center justify-between gap-2 rounded-md border border-slate-100 bg-white px-3 py-2">

                      <code className="break-all text-[10px] font-medium text-[#0055FF]">

                        {item.event}

                      </code>

                      <button
                        type="button"
                        onClick={() => simulateEvent(item)}
                        className="min-h-[36px] text-[10px] font-semibold text-[#0055FF] hover:underline"
                      >

                        Simulate Event

                      </button>

                    </div>

                  </div>

                </article>

              </Reveal>
            );
          })}

        </div>

        {/* Interactive event debugger */}
        <Reveal className="mt-5 sm:mt-6">

          <div className="overflow-hidden rounded-xl border border-slate-200 bg-[#0D1422] p-4 text-white sm:p-6">

            <div className="flex items-center justify-between gap-3 border-b border-white/10 pb-4">

              <div className="flex items-center gap-2.5">

                <Activity
                  size={20}
                  className="shrink-0 text-blue-300"
                />

                <div>

                  <h3 className="text-sm font-bold text-white">

                    Event Tracking Debugger

                  </h3>

                  <p className="mt-1 text-[10px] text-slate-400">

                    Local demonstration

                  </p>

                </div>

              </div>

              <button
                type="button"
                onClick={() => setEventLogs([])}
                disabled={eventLogs.length === 0}
                className="flex min-h-[36px] shrink-0 items-center gap-1.5 rounded-md border border-white/10 bg-white/5 px-3 py-2 text-[10px] text-slate-300 transition hover:bg-white/10 disabled:opacity-40"
              >

                <Trash2 size={13} />

                Clear

              </button>

            </div>

            <div
              role="log"
              aria-live="polite"
              data-lenis-prevent
              className="mt-4 max-h-[220px] min-h-[100px] space-y-2 overflow-y-auto"
            >

              {eventLogs.length === 0 ? (

                <div className="flex min-h-[100px] items-center justify-center rounded-lg border border-dashed border-white/10 p-4 text-center">

                  <p className="text-xs leading-relaxed text-slate-400">

                    Select any conversion event above
                    to simulate a customer interaction.

                  </p>

                </div>

              ) : (

                eventLogs.map((event) => (

                  <div
                    key={event.id}
                    className="flex flex-wrap items-center gap-2 rounded-lg bg-white/[0.06] p-3 sm:gap-3"
                  >

                    <CheckCircle2
                      size={16}
                      className="shrink-0 text-emerald-400"
                    />

                    <div className="min-w-0 flex-1">

                      <code className="break-all text-[11px] font-medium text-blue-200 sm:text-xs">

                        {event.name}

                      </code>

                      <p className="mt-1 text-[10px] text-slate-400">

                        {event.title}

                      </p>

                    </div>

                    <span className="text-[10px] text-slate-400">

                      {event.time}

                    </span>

                    <span className="rounded bg-emerald-500/10 px-2 py-1 text-[9px] font-semibold text-emerald-400">

                      Simulated

                    </span>

                  </div>

                ))

              )}

            </div>

            <p className="mt-4 text-[10px] leading-relaxed text-slate-400">

              Demonstration only. These events are stored
              locally in React state and are not sent to
              Google Analytics or advertising platforms.

            </p>

          </div>

        </Reveal>

        {/* Measurement technologies */}
        <div className="mt-5 grid gap-3 sm:gap-4 lg:grid-cols-3 lg:gap-5">

          {measurementTools.map((tool, index) => {
            const Icon = tool.icon;

            return (
              <Reveal
                key={tool.title}
                delay={index * 0.08}
                className="h-full"
              >

                <article className="h-full rounded-xl border border-slate-200/50 bg-[#F5F7FA] p-4 sm:p-6">

                  <div className="flex items-center gap-3">

                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-[#0055FF]">

                      <Icon size={22} strokeWidth={1.8} />

                    </div>

                    <h3 className="text-sm font-bold text-[#101828]">

                      {tool.title}

                    </h3>

                  </div>

                  <p className="mt-3 text-xs leading-[1.8] text-[#64748B]">

                    {tool.description}

                  </p>

                  <div className="mt-4 flex flex-wrap gap-2">

                    {tool.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md border border-slate-100 bg-white px-2.5 py-1.5 text-[10px] font-semibold text-[#0055FF]"
                      >

                        {tag}

                      </span>
                    ))}

                  </div>

                </article>

              </Reveal>
            );
          })}

        </div>

        <Reveal className="mt-6">

          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">

            <div className="flex items-start gap-2.5">

              <Info
                size={16}
                className="mt-0.5 shrink-0 text-[#0055FF]"
              />

              <p className="max-w-3xl text-xs leading-[1.8] text-[#64748B]">

                Tracking implementations require appropriate
                consent configuration, privacy considerations
                and platform-specific event validation.
                A button click does not necessarily represent
                a completed conversion.

              </p>

            </div>

            <Link
              to="/contact"
              state={{
                service: "Digital Marketing & SEO",
                requirement: "Analytics & Conversion Tracking",
              }}
              className="group flex min-h-[46px] shrink-0 items-center justify-center gap-2 rounded-lg bg-[#0055FF] px-5 py-3 text-xs font-semibold text-white transition hover:bg-blue-700 sm:text-sm"
            >

              Discuss Tracking Requirements

              <ArrowRight
                size={16}
                className="transition-transform group-hover:translate-x-1"
              />

            </Link>

          </div>

        </Reveal>

      </div>

    </section>
  );
};

export default ConversionTracking;