
import React from "react";
import {
  Mail,
  Phone,
  MessageSquare,
  Globe,
  ShieldCheck,
} from "lucide-react";

import Reveal from "../../../components/common/Reveal";

import {
  businessContact,
  getWhatsAppUrl,
} from "../contactData";

const contactItems = [
  {
    icon: Mail,
    label: "Business Email",
    value: businessContact.email,
    href: `mailto:${businessContact.email}`,
  },
  {
    icon: Phone,
    label: "Business Phone",
    value: businessContact.phone,
    href: `tel:${businessContact.phone.replace(/\s/g, "")}`,
  },
  {
    icon: Phone,
    label: "Alternate Phone",
    value: businessContact.secondaryPhone,
    href: `tel:${businessContact.secondaryPhone.replace(/\s/g, "")}`,
  },
  {
    icon: MessageSquare,
    label: "Official WhatsApp",
    value: businessContact.phone,
    href: getWhatsAppUrl(),
    external: true,
  },
  {
    icon: Globe,
    label: "Website",
    value: businessContact.domain,
    href: businessContact.website,
    external: true,
  },
];

const ContactDetails = () => {
  return (
    <div className="min-w-0">

      <Reveal>

        <span className="inline-flex rounded-full bg-slate-200/70 px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-slate-600">
          Let's Talk
        </span>

        <h2 className="mt-4 max-w-xl text-[29px] font-bold leading-[1.13] tracking-[-0.04em] text-[#101828] sm:text-[38px] lg:text-[46px]">

          We're here to understand your requirements.

        </h2>

        <p className="mt-3 text-sm leading-[1.85] text-[#64748B]">

          Reach out directly through our official
          business channels. We will discuss your
          requirements and identify the appropriate
          next step for your digital project.

        </p>

      </Reveal>

      {/* Contact information */}
      <Reveal delay={0.1} className="mt-6">

        <div className="space-y-5 rounded-xl border border-slate-200/40 bg-white p-4 sm:p-6">

          {contactItems.map((item) => {
            const Icon = item.icon;

            return (
              <a
                key={item.label}
                href={item.href}
                target={item.external ? "_blank" : undefined}
                rel={
                  item.external
                    ? "noopener noreferrer"
                    : undefined
                }
                className="group flex min-w-0 items-start gap-3"
              >

                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#F5F7FA] text-[#0055FF] transition-colors group-hover:bg-blue-50">

                  <Icon size={19} strokeWidth={1.8} />

                </div>

                <div className="min-w-0 flex-1">

                  <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-500">

                    {item.label}

                  </p>

                  <p className="mt-1.5 break-all text-xs font-semibold text-[#101828] transition-colors group-hover:text-[#0055FF] sm:text-sm">

                    {item.value}

                  </p>

                </div>

              </a>
            );
          })}

        </div>

      </Reveal>

      {/* Communication information */}
      <Reveal delay={0.15} className="mt-4">

        <div className="flex items-start gap-3 rounded-xl border border-slate-200/40 bg-white p-4 sm:p-5">

          <ShieldCheck
            size={24}
            strokeWidth={1.8}
            className="shrink-0 text-[#0055FF]"
          />

          <div>

            <h3 className="text-sm font-bold text-[#101828]">

              Professional Communication

            </h3>

            <p className="mt-2 text-xs leading-[1.8] text-[#64748B]">

              Please share relevant project information
              through our official business channels.
              Avoid including passwords, API keys
              or sensitive customer information.

            </p>

          </div>

        </div>

      </Reveal>

    </div>
  );
};

export default ContactDetails;