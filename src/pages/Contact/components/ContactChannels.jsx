
import React from "react";
import {
  Rocket,
  HelpCircle,
  MessageSquare,
  Wrench,
  ArrowRight,
  ArrowUpRight,
  ArrowDown,
} from "lucide-react";

import Reveal from "../../../components/common/Reveal";

import { getWhatsAppUrl } from "../contactData";

const channels = [
  {
    icon: Rocket,
    title: "Start a Project",
    description:
      "For businesses looking to develop a new website, online store, custom application or connected digital solution.",
    action: "Start a Project",
    enquiry: "New Project",
    actionIcon: ArrowRight,
  },
  {
    icon: HelpCircle,
    title: "General Enquiries",
    description:
      "For questions about our services, pricing, capabilities and business engagement options.",
    action: "Send an Enquiry",
    enquiry: "General Enquiry",
    actionIcon: ArrowDown,
  },
  {
    icon: MessageSquare,
    title: "WhatsApp Chat",
    description:
      "For convenient initial conversations covering scope, feasibility and technical requirements.",
    action: "Connect on WhatsApp",
    external: true,
    actionIcon: ArrowUpRight,
  },
  {
    icon: Wrench,
    title: "Client Support",
    description:
      "For customers requiring assistance with their website, application or maintenance requirements.",
    action: "Request Support",
    enquiry: "Maintenance & Support",
    actionIcon: ArrowRight,
  },
];

const actionClass =
  "group/action flex min-h-[44px] w-full items-center justify-between gap-2 text-left text-xs font-semibold text-[#0055FF] sm:text-sm";

const ContactChannels = ({ onSelectEnquiry }) => {
  return (
    <section className="bg-[#F5F7FA] pb-10 sm:pb-16">

      <div className="mx-auto max-w-[1360px] px-5 sm:px-8">

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-4 lg:gap-5">

          {channels.map((item, index) => {
            const Icon = item.icon;
            const ActionIcon = item.actionIcon;

            return (
              <Reveal
                key={item.title}
                delay={index * 0.07}
                className="h-full"
              >

                <article className="group flex h-full min-w-0 flex-col rounded-xl border border-slate-200/40 bg-white p-4 transition-all duration-300 hover:border-blue-200 hover:shadow-lg sm:p-6">

                  <div className="flex items-start gap-3 sm:flex-col">

                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#E8EFFF] text-[#0055FF] transition-colors group-hover:bg-[#0055FF] group-hover:text-white sm:h-12 sm:w-12">

                      <Icon size={23} strokeWidth={1.8} />

                    </div>

                    <div className="min-w-0">

                      <h3 className="text-base font-bold tracking-tight text-[#101828] sm:text-lg">

                        {item.title}

                      </h3>

                      <p className="mt-2 text-xs leading-[1.8] text-[#64748B] sm:text-sm">

                        {item.description}

                      </p>

                    </div>

                  </div>

                  <div className="mt-auto pt-4">

                    {item.external ? (
                      <a
                        href={getWhatsAppUrl()}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={actionClass}
                      >

                        {item.action}

                        <ActionIcon
                          size={16}
                          className="shrink-0 transition-transform group-hover/action:translate-x-1"
                        />

                      </a>
                    ) : (
                      <button
                        type="button"
                        onClick={() =>
                          onSelectEnquiry(item.enquiry)
                        }
                        className={actionClass}
                      >

                        {item.action}

                        <ActionIcon
                          size={16}
                          className="shrink-0 transition-transform group-hover/action:translate-x-1"
                        />

                      </button>
                    )}

                  </div>

                </article>

              </Reveal>
            );
          })}

        </div>

      </div>

    </section>
  );
};

export default ContactChannels;