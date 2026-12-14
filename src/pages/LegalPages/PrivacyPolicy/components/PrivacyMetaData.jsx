
import React from "react";

import {
  CalendarDays,
  RefreshCw,
  FileText,
  Scale,
} from "lucide-react";

import { privacyMetadata } from "../privacyData";

const metadata = [
  {
    icon: CalendarDays,
    title: "Effective Date",
    value: privacyMetadata.effectiveDate,
  },
  {
    icon: RefreshCw,
    title: "Last Updated",
    value: privacyMetadata.lastUpdated,
  },
  {
    icon: FileText,
    title: "Document Version",
    value: `Version ${privacyMetadata.version} · ${privacyMetadata.status}`,
  },
  {
    icon: Scale,
    title: "Jurisdiction",
    value: privacyMetadata.jurisdiction,
  },
];

const PrivacyMetadata = () => {
  return (
    <section className="bg-[#F0F2F5] pb-6 pt-3 sm:pb-8">

      <div className="mx-auto max-w-[1360px] px-5 sm:px-8">

        <div className="grid grid-cols-2 gap-4 rounded-xl border border-slate-200/50 bg-white p-4 sm:gap-6 sm:p-5 lg:grid-cols-4">

          {metadata.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="flex min-w-0 flex-col gap-2.5 sm:flex-row sm:items-center"
              >

                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-[#0055FF]">

                  <Icon size={18} strokeWidth={1.8} />

                </div>

                <div className="min-w-0">

                  <p className="text-[9px] font-bold uppercase tracking-wider text-slate-500 sm:text-[10px]">

                    {item.title}

                  </p>

                  <p className="mt-1.5 break-words text-xs font-semibold leading-relaxed text-[#101828]">

                    {item.value}

                  </p>

                </div>

              </div>
            );
          })}

        </div>

      </div>

    </section>
  );
};

export default PrivacyMetadata;