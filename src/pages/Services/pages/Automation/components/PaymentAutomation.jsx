
import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  CreditCard,
  CheckCircle2,
  Clock,
  ShieldCheck,
  Database,
  MessageCircle,
  Bell,
  ArrowRight,
  Info,
} from "lucide-react";

import Reveal from "../../../../../components/common/Reveal";

const paymentSteps = [
  {
    icon: CreditCard,
    title: "Payment Event Received",
    description:
      "Receive supported payment provider events.",
  },
  {
    icon: ShieldCheck,
    title: "Transaction Verification",
    description:
      "Validate payment information on the backend.",
  },
  {
    icon: Database,
    title: "Update Business Records",
    description:
      "Synchronize verified transaction status.",
  },
  {
    icon: MessageCircle,
    title: "Customer Confirmation",
    description:
      "Trigger an appropriate confirmation message.",
  },
  {
    icon: Bell,
    title: "Internal Team Notification",
    description:
      "Notify relevant business users when required.",
  },
];

const PaymentAutomation = () => {
  const [isVerified, setIsVerified] = useState(false);

  return (
    <section
      id="payment-automation"
      className="scroll-mt-24 bg-[#F5F7FA] py-10 sm:py-16 lg:py-24"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8">

        <Reveal className="mb-7 max-w-3xl sm:mb-10">

          <span className="mb-3 inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.18em] text-[#0055FF] sm:text-xs">

            <span className="h-1.5 w-1.5 rounded-full bg-[#0055FF]" />

            Payment Workflow Automation

          </span>

          <h2 className="text-[29px] font-bold leading-[1.15] tracking-[-0.035em] text-[#101828] sm:text-[38px] lg:text-[46px]">

            Connect payments with your business workflows.

          </h2>

          <p className="mt-4 text-sm leading-[1.8] text-[#64748B] sm:text-base">

            Connect supported payment providers with your
            application, business records and customer
            communication workflows.

          </p>

        </Reveal>

        <div className="grid items-start gap-4 lg:grid-cols-[0.85fr_1.15fr] lg:gap-8">

          {/* Interactive payment preview */}
          <Reveal>

            <article className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6 lg:rounded-2xl lg:p-8">

              <div className="flex items-center justify-between gap-3">

                <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-blue-50 text-[#0055FF]">

                  <CreditCard size={24} strokeWidth={1.8} />

                </div>

                <span className="rounded bg-blue-50 px-2 py-1 text-[9px] font-semibold text-[#0055FF]">

                  Interactive Demo

                </span>

              </div>

              <h3 className="mt-4 text-lg font-bold text-[#101828] sm:text-xl">

                Payment Summary

              </h3>

              <div className="mt-5 rounded-lg bg-[#F5F7FA] p-4 sm:p-5">

                <p className="text-xs text-slate-500">
                  Sample transaction amount
                </p>

                <h4 className="mt-2 text-[34px] font-bold tracking-tight text-[#101828]">

                  ₹2,500

                </h4>

                <p className="mt-2 text-[10px] text-slate-500">

                  Illustrative amount only

                </p>

              </div>

              <div className="mt-5 space-y-4">

                <div className="flex items-center justify-between gap-3 text-xs">

                  <span className="text-slate-500">
                    Transaction Reference
                  </span>

                  <span className="font-semibold text-[#101828]">
                    DEMO-001
                  </span>

                </div>

                <div className="flex items-center justify-between gap-3 text-xs">

                  <span className="text-slate-500">
                    Payment Method
                  </span>

                  <span className="font-semibold text-[#101828]">
                    Online Payment
                  </span>

                </div>

                <div className="flex items-center justify-between gap-3 text-xs">

                  <span className="text-slate-500">
                    Payment Status
                  </span>

                  <span
                    role="status"
                    className={`rounded px-2.5 py-1 text-[10px] font-semibold ${
                      isVerified
                        ? "bg-emerald-50 text-emerald-700"
                        : "bg-amber-50 text-amber-700"
                    }`}
                  >

                    {isVerified
                      ? "Verified (Demo)"
                      : "Pending"}

                  </span>

                </div>

              </div>

              <button
                type="button"
                onClick={() => setIsVerified((previous) => !previous)}
                className="mt-6 flex min-h-[46px] w-full items-center justify-center gap-2 rounded-lg bg-[#0055FF] px-4 py-3 text-xs font-semibold text-white transition hover:bg-blue-700 sm:text-sm"
              >

                {isVerified
                  ? "Reset Demonstration"
                  : "Simulate Payment Success"}

                {isVerified ? (
                  <CheckCircle2 size={16} />
                ) : (
                  <ArrowRight size={16} />
                )}

              </button>

              <p className="mt-3 text-center text-[10px] text-slate-500">

                Demo only. No actual payment is processed.

              </p>

            </article>

          </Reveal>

          {/* Connected workflow */}
          <Reveal direction="right">

            <article className="rounded-xl border border-slate-200/50 bg-white p-4 sm:p-6 lg:p-8">

              <h3 className="text-lg font-bold tracking-tight text-[#101828] sm:text-xl">

                Build a connected payment workflow.

              </h3>

              <p className="mt-3 text-xs leading-[1.8] text-[#64748B] sm:text-sm">

                A verified payment can trigger relevant
                actions across connected business applications.

              </p>

              <div className="mt-5 space-y-2.5">

                {paymentSteps.map((step) => {
                  const Icon = step.icon;

                  return (
                    <div
                      key={step.title}
                      className="flex min-w-0 items-center gap-3 rounded-lg bg-[#F5F7FA] p-3 sm:p-4"
                    >

                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-white text-[#0055FF] sm:h-10 sm:w-10">

                        <Icon size={19} strokeWidth={1.8} />

                      </div>

                      <div className="min-w-0 flex-1">

                        <h4 className="text-xs font-bold leading-snug text-[#101828] sm:text-sm">

                          {step.title}

                        </h4>

                        <p className="mt-1 text-[10px] leading-relaxed text-slate-500 sm:text-xs">

                          {step.description}

                        </p>

                      </div>

                      {isVerified ? (
                        <CheckCircle2
                          size={18}
                          className="shrink-0 text-emerald-600"
                        />
                      ) : (
                        <Clock
                          size={17}
                          className="shrink-0 text-slate-400"
                        />
                      )}

                    </div>
                  );
                })}

              </div>

            </article>

          </Reveal>

        </div>

        <Reveal className="mt-6">

          <div className="flex flex-col gap-4 rounded-lg border border-slate-200 bg-white p-4 lg:flex-row lg:items-center lg:justify-between">

            <div className="flex items-start gap-2.5">

              <Info
                size={17}
                className="mt-0.5 shrink-0 text-[#0055FF]"
              />

              <p className="max-w-3xl text-xs leading-[1.8] text-[#64748B]">

                Production payment integrations require
                server-side transaction verification, secure
                webhook handling and duplicate-event protection.
                Provider approval and transaction charges
                depend on the selected payment service.

              </p>

            </div>

            <Link
              to="/contact"
              state={{
                service: "Automation & Integrations",
                requirement: "Payment Workflow Automation",
              }}
              className="inline-flex shrink-0 items-center gap-2 text-xs font-semibold text-[#0055FF] sm:text-sm"
            >

              Discuss Payment Integration

              <ArrowRight size={15} />

            </Link>

          </div>

        </Reveal>

      </div>
    </section>
  );
};

export default PaymentAutomation;