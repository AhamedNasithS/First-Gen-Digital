
import React from "react";

import {
  BriefcaseBusiness,
  Mail,
  Phone,
  Globe,
} from "lucide-react";

import {
  businessContact,
} from "../../../Contact/contactData";

const CommercialContact = () => {
  return (
    <div className="mt-8 rounded-xl border border-slate-200/50 bg-[#E9EDF3] p-5 sm:p-7">

      <div className="flex items-center gap-3">

        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#0055FF] text-white">

          <BriefcaseBusiness
            size={23}
            strokeWidth={1.8}
          />

        </div>

        <div>

          <h3 className="text-base font-bold tracking-tight text-[#101828] sm:text-lg">

            Commercial Execution & Enquiries

          </h3>

          <p className="mt-1 text-xs text-slate-500">

            First Gen Digital — Commercial Coordination

          </p>

        </div>

      </div>

      <div className="mt-6 grid grid-cols-1 gap-6 border-t border-slate-300/50 pt-5 sm:grid-cols-2">

        {/* Business information */}
        <div className="min-w-0">

          <h4 className="text-xs font-bold text-[#101828]">

            Business Information

          </h4>

          <p className="mt-3 text-xs font-semibold text-[#475467]">

            {businessContact.name}

          </p>

          <p className="mt-2 text-xs leading-[1.8] text-[#64748B]">

            Website development, web applications,
            automation and digital technology services.

          </p>

          <a
            href={businessContact.website}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 inline-flex items-center gap-2 text-xs font-semibold text-[#0055FF] hover:underline"
          >

            <Globe size={15} />

            {businessContact.domain}

          </a>

        </div>

        {/* Direct commercial contact */}
        <div className="min-w-0">

          <h4 className="text-xs font-bold text-[#101828]">

            Direct Commercial Desk

          </h4>

          <div className="mt-3 space-y-3">

            <a
              href={`tel:${businessContact.phone.replace(/\s/g, "")}`}
              className="flex items-center gap-2 text-xs text-[#475467] hover:text-[#0055FF]"
            >

              <Phone
                size={15}
                className="shrink-0 text-[#0055FF]"
              />

              {businessContact.phone}

            </a>

            <a
              href={`tel:${businessContact.secondaryPhone.replace(/\s/g, "")}`}
              className="flex items-center gap-2 text-xs text-[#475467] hover:text-[#0055FF]"
            >

              <Phone
                size={15}
                className="shrink-0 text-[#0055FF]"
              />

              {businessContact.secondaryPhone}

            </a>

            <a
              href={`mailto:${businessContact.email}`}
              className="flex min-w-0 items-start gap-2 text-xs text-[#0055FF]"
            >

              <Mail
                size={15}
                className="mt-0.5 shrink-0"
              />

              <span className="break-all">

                {businessContact.email}

              </span>

            </a>

          </div>

        </div>

      </div>

    </div>
  );
};

export default CommercialContact;