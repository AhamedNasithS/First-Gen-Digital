
import React from "react";
import { Link } from "react-router-dom";
import {
  CalendarDays,
  Clock,
  CalendarCheck,
  MessageCircle,
  Database,
  ArrowRight,
  CheckCircle2,
  Info,
} from "lucide-react";

import Reveal from "../../../../../components/common/Reveal";

const bookingSteps = [
  {
    icon: CalendarDays,
    title: "Booking Request",
    description:
      "Customers submit appointment details using a connected booking interface.",
    output: "Appointment request",
  },
  {
    icon: Clock,
    title: "Availability Check",
    description:
      "Validate available time slots and configured scheduling rules.",
    output: "Available time slot",
  },
  {
    icon: CalendarCheck,
    title: "Confirm Booking",
    description:
      "Create the appointment after required availability and booking checks.",
    output: "Booking confirmation",
  },
  {
    icon: MessageCircle,
    title: "Send Notification",
    description:
      "Trigger customer and business notifications through supported channels.",
    output: "Confirmation message",
  },
  {
    icon: Database,
    title: "Update Business Records",
    description:
      "Store appointment information and synchronize connected business tools.",
    output: "Updated booking record",
  },
];

const BookingAutomation = () => {
  return (
    <section
      id="booking-automation"
      className="scroll-mt-24 bg-white py-10 sm:py-16 lg:py-24"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8">

        <Reveal className="mb-7 max-w-3xl sm:mb-10">

          <span className="mb-3 inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.18em] text-[#0055FF] sm:text-xs">

            <span className="h-1.5 w-1.5 rounded-full bg-[#0055FF]" />

            Appointment & Booking Automation

          </span>

          <h2 className="text-[29px] font-bold leading-[1.15] tracking-[-0.035em] text-[#101828] sm:text-[38px] lg:text-[46px]">

            From booking request to confirmation, connected.

          </h2>

          <p className="mt-4 text-sm leading-[1.8] text-[#64748B] sm:text-base">

            Connect appointment requests, scheduling,
            customer confirmations and internal records
            through a structured booking workflow.

          </p>

        </Reveal>

        {/* Responsive booking workflow */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-5 xl:gap-3">

          {bookingSteps.map((step, index) => {
            const Icon = step.icon;

            return (
              <div
                key={step.title}
                className="relative flex min-w-0 items-start gap-3 md:block"
              >

                {/* Mobile timeline connector */}
                {index !== bookingSteps.length - 1 && (
                  <div
                    aria-hidden="true"
                    className="absolute -bottom-5 left-[17px] top-8 w-px bg-blue-200 md:hidden"
                  />
                )}

                <div className="relative z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-4 border-white bg-[#0055FF] text-[10px] font-bold text-white md:hidden">

                  0{index + 1}

                </div>

                <Reveal
                  delay={index * 0.07}
                  className="min-w-0 flex-1 md:h-full"
                >

                  <article className="group flex h-full min-w-0 flex-col rounded-xl border border-slate-200/60 bg-[#F5F7FA] p-4 transition-all hover:border-blue-200 hover:shadow-md sm:p-5">

                    <div className="flex items-center justify-between gap-2">

                      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-50 text-[#0055FF]">

                        <Icon size={21} strokeWidth={1.8} />

                      </div>

                      <span className="hidden text-xs font-bold text-[#0055FF] md:inline">

                        0{index + 1}

                      </span>

                    </div>

                    <h3 className="mt-4 text-sm font-bold leading-snug text-[#101828]">

                      {step.title}

                    </h3>

                    <p className="mt-2 text-xs leading-[1.8] text-[#64748B]">

                      {step.description}

                    </p>

                    <div className="mt-auto pt-4">

                      <div className="flex items-start gap-2 rounded-md bg-white p-2.5">

                        <CheckCircle2
                          size={13}
                          className="mt-0.5 shrink-0 text-[#0055FF]"
                        />

                        <span className="text-[10px] leading-relaxed text-slate-600">

                          {step.output}

                        </span>

                      </div>

                    </div>

                  </article>

                </Reveal>

              </div>
            );
          })}

        </div>

        <Reveal className="mt-7">

          <div className="rounded-xl border border-slate-200/50 bg-[#F5F7FA] p-4 sm:p-5">

            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">

              <div className="flex items-start gap-3">

                <Info
                  size={19}
                  className="mt-0.5 shrink-0 text-[#0055FF]"
                />

                <div>

                  <h4 className="text-sm font-bold text-[#101828]">

                    Designed for appointment-based businesses.

                  </h4>

                  <p className="mt-2 text-xs leading-[1.75] text-[#64748B]">

                    Clinics, consultants, salons, training centers
                    and businesses requiring structured scheduling.

                  </p>

                </div>

              </div>

              <Link
                to="/contact"
                state={{
                  service: "Automation & Integrations",
                  requirement: "Appointment & Booking Automation",
                }}
                className="inline-flex min-h-[44px] shrink-0 items-center gap-2 text-xs font-semibold text-[#0055FF] sm:text-sm"
              >

                Discuss Booking Automation

                <ArrowRight size={16} />

              </Link>

            </div>

          </div>

        </Reveal>

      </div>
    </section>
  );
};

export default BookingAutomation;