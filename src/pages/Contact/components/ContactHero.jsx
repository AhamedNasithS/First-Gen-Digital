
import React from "react";
import { Link } from "react-router-dom";
import {
  ChevronRight,
  Mail,
  MessageSquare,
  Headphones,
  ArrowUpRight,
} from "lucide-react";

import Reveal from "../../../components/common/Reveal";

import {
  businessContact,
  getWhatsAppUrl,
} from "../contactData";

const ContactHero = ({ onSelectEnquiry }) => {
  return (
    <section className="relative isolate overflow-hidden bg-[#F5F7FA]">

      {/* Background glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-32 -z-10 h-96 w-96 rounded-full bg-blue-100/70 blur-[110px]"
      />

      <div className="mx-auto max-w-[1360px] px-5 sm:px-8">

        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-2 py-5 text-xs text-slate-500 sm:py-8"
        >
          <Link to="/" className="hover:text-[#0055FF]">
            Home
          </Link>

          <ChevronRight size={13} />

          <span
            aria-current="page"
            className="font-semibold text-[#0055FF]"
          >
            Contact
          </span>
        </nav>

        <div className="grid items-center gap-7 pb-8 pt-2 lg:grid-cols-[1.45fr_0.75fr] lg:gap-16 lg:pb-12 lg:pt-5">

          {/* Main heading */}
          <Reveal>

            <span className="inline-flex items-center gap-2 rounded-full bg-blue-100/60 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.15em] text-[#0055FF]">

              <span className="h-1.5 w-1.5 rounded-full bg-[#0055FF]" />

              Get In Touch

            </span>

            <h1 className="mt-5 max-w-4xl text-[36px] font-bold leading-[1.08] tracking-[-0.045em] text-[#101828] min-[390px]:text-[40px] sm:text-[54px] lg:text-[64px] xl:text-[72px]">

              Great digital projects begin with a
              conversation.

            </h1>

            <p className="mt-5 max-w-3xl text-sm leading-[1.85] text-[#64748B] sm:text-lg">

              Have a question about our services,
              an existing website or a new business idea?
              Tell us what you have in mind,
              and we will help identify the next step.

            </p>

          </Reveal>

          {/* Communication channels */}
          <Reveal direction="right">

            <div className="rounded-xl border border-slate-200/60 bg-white p-4 sm:p-6">

              <div className="flex items-center justify-between gap-2 rounded-lg bg-blue-50 p-3">

                <div className="flex items-center gap-2">

                  <span className="h-2 w-2 rounded-full bg-[#0055FF]" />

                  <h2 className="text-[10px] font-bold uppercase tracking-wider text-[#101828]">

                    Communication Channels

                  </h2>

                </div>

                <span className="text-[10px] font-semibold text-[#0055FF]">

                  Contact Us

                </span>

              </div>

              <div className="mt-4 space-y-4">

                <a
                  href={`mailto:${businessContact.email}`}
                  className="group flex min-w-0 items-center gap-3"
                >

                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#F5F7FA] text-[#0055FF]">
                    <Mail size={19} />
                  </div>

                  <div className="min-w-0 flex-1">

                    <h3 className="text-xs font-semibold text-[#101828] group-hover:text-[#0055FF]">
                      Business Email
                    </h3>

                    <p className="mt-1 text-[11px] text-slate-500">
                      Project and general enquiries
                    </p>

                  </div>

                  <ArrowUpRight
                    size={14}
                    className="shrink-0 text-slate-400"
                  />

                </a>

                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex min-w-0 items-center gap-3"
                >

                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#F5F7FA] text-[#0055FF]">
                    <MessageSquare size={19} />
                  </div>

                  <div className="min-w-0 flex-1">

                    <h3 className="text-xs font-semibold text-[#101828] group-hover:text-[#0055FF]">
                      Direct WhatsApp
                    </h3>

                    <p className="mt-1 text-[11px] text-slate-500">
                      Business conversations
                    </p>

                  </div>

                  <ArrowUpRight
                    size={14}
                    className="shrink-0 text-slate-400"
                  />

                </a>

                <button
                  type="button"
                  onClick={() =>
                    onSelectEnquiry("Maintenance & Support")
                  }
                  className="group flex w-full min-w-0 items-center gap-3 text-left"
                >

                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#F5F7FA] text-[#0055FF]">
                    <Headphones size={19} />
                  </div>

                  <div className="min-w-0 flex-1">

                    <h3 className="text-xs font-semibold text-[#101828] group-hover:text-[#0055FF]">
                      Technical Support
                    </h3>

                    <p className="mt-1 text-[11px] text-slate-500">
                      Website and application assistance
                    </p>

                  </div>

                  <ArrowUpRight
                    size={14}
                    className="shrink-0 text-slate-400"
                  />

                </button>

              </div>

            </div>

          </Reveal>

        </div>

      </div>

    </section>
  );
};

export default ContactHero;