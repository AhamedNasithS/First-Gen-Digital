
import React from "react";
import {
  CheckCircle2,
  ClipboardList,
  Check,
  Minus,
  Info,
} from "lucide-react";

import Reveal from "../../../../../components/common/Reveal";

const included = [
  "Routine website health and functionality reviews",
  "Minor text and image changes within plan limits",
  "Supported software and dependency maintenance",
  "Agreed minor technical corrections",
  "Performance and security reviews according to plan",
  "Backup configuration reviews where included",
  "Technical assistance during agreed support hours",
  "Maintenance activity reporting where included",
];

const excluded = [
  "Complete website redesign or redevelopment",
  "New website pages and major functionality",
  "Hosting charges and domain registration or renewal",
  "Premium plugins and third-party subscriptions",
  "New payment gateway or API integrations",
  "Extensive security incident recovery",
  "SEO campaigns and paid advertising management",
  "Work beyond agreed maintenance limits",
];

const ScopeCard = ({ isIncluded, items }) => {
  const HeaderIcon = isIncluded
    ? CheckCircle2
    : ClipboardList;

  const ItemIcon = isIncluded ? Check : Minus;

  return (
    <article className="h-full rounded-xl border border-slate-200/50 bg-white p-4 sm:p-6 lg:p-8">

      <div className="flex items-center gap-3">

        <div
          className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-lg ${
            isIncluded
              ? "bg-emerald-50 text-emerald-600"
              : "bg-slate-100 text-slate-500"
          }`}
        >
          <HeaderIcon size={23} strokeWidth={1.8} />
        </div>

        <h3 className="text-base font-bold leading-snug text-[#101828] sm:text-lg">

          {isIncluded
            ? "What's Included"
            : "What's Not Included"}

        </h3>

      </div>

      <p className="mt-4 text-xs leading-[1.8] text-[#64748B] sm:text-sm">

        {isIncluded
          ? "Services provided according to your selected maintenance plan and agreed coverage."
          : "Additional services that may require a separate assessment, scope and quotation."}

      </p>

      <ul className="mt-5 space-y-4">

        {items.map((item) => (
          <li
            key={item}
            className="flex items-start gap-3 text-xs leading-relaxed text-[#475467] sm:text-sm"
          >

            <ItemIcon
              size={16}
              className={`mt-0.5 shrink-0 ${
                isIncluded
                  ? "text-emerald-600"
                  : "text-slate-400"
              }`}
            />

            {item}

          </li>
        ))}

      </ul>

    </article>
  );
};

const MaintenanceScope = () => {
  return (
    <section
      id="maintenance-scope"
      className="bg-[#F5F7FA] py-10 sm:py-16 lg:py-24"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8">

        <Reveal className="mb-7 max-w-3xl sm:mb-10">

          <span className="mb-3 inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.18em] text-[#0055FF] sm:text-xs">
            <span className="h-1.5 w-1.5 rounded-full bg-[#0055FF]" />
            Transparent Maintenance Coverage
          </span>

          <h2 className="text-[29px] font-bold leading-[1.15] tracking-[-0.035em] text-[#101828] sm:text-[38px] lg:text-[46px]">
            Know exactly what your maintenance plan covers.
          </h2>

          <p className="mt-4 text-sm leading-[1.8] text-[#64748B] sm:text-base">
            Clear service boundaries help you understand
            your maintenance coverage and plan for additional
            website development requirements.
          </p>

        </Reveal>

        <div className="grid gap-4 lg:grid-cols-2 lg:gap-6">

          <Reveal className="h-full">

            <ScopeCard
              isIncluded
              items={included}
            />

          </Reveal>

          <Reveal delay={0.1} className="h-full">

            <ScopeCard
              isIncluded={false}
              items={excluded}
            />

          </Reveal>

        </div>

        <Reveal className="mt-6">

          <div className="flex items-start gap-2.5 rounded-lg border border-slate-200/50 bg-white p-4">

            <Info
              size={17}
              className="mt-0.5 shrink-0 text-[#0055FF]"
            />

            <p className="text-xs leading-[1.8] text-[#64748B]">
              A minor update refers to a limited change to
              existing content or functionality. The exact
              request limits, technical coverage, support hours
              and additional charges are defined in the
              maintenance agreement.
            </p>

          </div>

        </Reveal>

      </div>
    </section>
  );
};

export default MaintenanceScope;