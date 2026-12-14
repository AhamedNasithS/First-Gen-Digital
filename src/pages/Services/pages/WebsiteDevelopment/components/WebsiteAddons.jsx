
import React from "react";
import { Link } from "react-router-dom";
import {
  FilePlus,
  MessageCircle,
  CalendarDays,
  CreditCard,
  LayoutDashboard,
  Languages,
  BarChart3,
  Search,
  Workflow,
  ShieldCheck,
  ArrowRight,
  Info,
} from "lucide-react";

import Reveal from "../../../../../components/common/Reveal";

const addons = [
  {
    icon: FilePlus,
    title: "Additional Website Pages",
    description:
      "Expand your website with additional service, product or informational pages.",
  },
  {
    icon: MessageCircle,
    title: "WhatsApp Integration",
    description:
      "Connect customer enquiries with WhatsApp and supported messaging workflows.",
  },
  {
    icon: CalendarDays,
    title: "Appointment & Booking System",
    description:
      "Enable customers to schedule appointments and manage reservations online.",
  },
  {
    icon: CreditCard,
    title: "Payment Gateway Integration",
    description:
      "Accept online payments using supported payment service providers.",
  },
  {
    icon: LayoutDashboard,
    title: "CMS & Admin Dashboard",
    description:
      "Manage website content and business information through a dedicated interface.",
  },
  {
    icon: Languages,
    title: "Multilingual Website",
    description:
      "Provide website content in multiple languages for different audiences.",
  },
  {
    icon: BarChart3,
    title: "Advanced Analytics & Tracking",
    description:
      "Track meaningful customer interactions, conversions and website events.",
  },
  {
    icon: Search,
    title: "Advanced SEO Setup",
    description:
      "Improve technical search foundations, structured data and content discoverability.",
  },
  {
    icon: Workflow,
    title: "Custom API Integrations",
    description:
      "Connect your website with supported external platforms and business tools.",
  },
  {
    icon: ShieldCheck,
    title: "Website Maintenance",
    description:
      "Keep your website updated through ongoing technical assistance and improvements.",
  },
];

const WebsiteAddons = () => {
  return (
    <section
      id="website-addons"
      className="bg-white py-10 sm:py-16 lg:py-24"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8">

        {/* Section heading */}
        <Reveal className="mb-6 max-w-2xl sm:mb-10">
          <span className="mb-3 inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.18em] text-[#0055FF] sm:text-xs">
            <span className="h-1.5 w-1.5 rounded-full bg-[#0055FF]" />
            Optional Add-ons
          </span>

          <h2 className="text-[29px] font-bold leading-[1.15] tracking-[-0.035em] text-[#101828] sm:text-[38px] lg:text-[46px]">
            Add functionality as your business grows.
          </h2>

          <p className="mt-4 text-sm leading-[1.8] text-[#64748B] sm:text-base">
            Extend your website with additional features
            and integrations based on your evolving
            business requirements.
          </p>
        </Reveal>

        {/* Responsive add-ons grid */}
        <div className="grid grid-cols-1 gap-2.5 md:grid-cols-2 md:gap-4">

          {addons.map((addon, index) => {
            const Icon = addon.icon;

            return (
              <Reveal
                key={addon.title}
                delay={(index % 2) * 0.07}
                className="h-full"
              >
                <Link
                  to="/contact"
                  state={{
                    service: "Website Development",
                    addon: addon.title,
                  }}
                  className="group flex h-full min-w-0 items-start gap-3 rounded-lg border border-slate-200/50 bg-[#F5F7FA] p-3.5 transition-all duration-300 hover:border-blue-200 hover:bg-white hover:shadow-md sm:rounded-xl sm:p-5"
                >

                  {/* Icon */}
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-100/60 text-[#0055FF] transition-colors group-hover:bg-[#0055FF] group-hover:text-white sm:h-11 sm:w-11">
                    <Icon size={20} strokeWidth={1.8} />
                  </div>

                  {/* Content */}
                  <div className="min-w-0 flex-1">
                    <h3 className="text-xs font-bold leading-snug text-[#101828] sm:text-sm">
                      {addon.title}
                    </h3>

                    <p className="mt-1.5 text-[11px] leading-[1.75] text-[#64748B] sm:text-xs">
                      {addon.description}
                    </p>

                    <span className="mt-2 inline-block text-[10px] font-semibold text-[#0055FF] md:hidden">
                      Request Quote
                    </span>
                  </div>

                  {/* Desktop action */}
                  <div className="hidden shrink-0 items-center gap-1 self-center lg:flex">
                    <span className="text-[10px] font-semibold text-[#0055FF]">
                      Get Quote
                    </span>

                    <ArrowRight
                      size={14}
                      className="text-[#0055FF] transition-transform group-hover:translate-x-1"
                    />
                  </div>

                  <ArrowRight
                    size={15}
                    className="mt-1 shrink-0 text-slate-400 lg:hidden"
                  />

                </Link>
              </Reveal>
            );
          })}

        </div>

        {/* Additional information */}
        <Reveal className="mt-6">
          <div className="flex flex-col gap-4 border-t border-slate-200 pt-5 lg:flex-row lg:items-center lg:justify-between">

            <div className="flex items-start gap-2">
              <Info
                size={16}
                className="mt-0.5 shrink-0 text-[#0055FF]"
              />

              <p className="text-xs leading-relaxed text-[#64748B]">
                Add-on pricing depends on functionality,
                implementation complexity and third-party
                service requirements.
              </p>
            </div>

            <Link
              to="/contact"
              state={{ service: "Custom Website Features" }}
              className="group inline-flex shrink-0 items-center gap-2 text-xs font-semibold text-[#0055FF] sm:text-sm"
            >
              Discuss Custom Requirements

              <ArrowRight
                size={15}
                className="transition-transform group-hover:translate-x-1"
              />
            </Link>
          </div>
        </Reveal>

      </div>
    </section>
  );
};

export default WebsiteAddons;