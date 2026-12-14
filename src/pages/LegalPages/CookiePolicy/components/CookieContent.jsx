
import React from "react";

import {
  ShieldCheck,
  Info,
  CheckCircle2,
  Settings2,
  ArrowUp,
  Mail,
  Phone,
} from "lucide-react";

import CookieInventory from "./CookieInventory.jsx";

import {
  cookieSections,
  cookieCategories,
  cookieMetadata,
} from "../cookieData";

import {
  businessContact,
} from "../../../Contact/contactData";

const CookieContent = ({ onNavigate }) => {
  return (
    <article className="min-w-0 rounded-xl border border-slate-200/50 bg-white p-4 shadow-sm sm:p-7 lg:p-10">

      {/* Document introduction */}
      <div className="mb-8 rounded-lg bg-[#E0E7FF] p-4 sm:mb-10 sm:p-6">

        <div className="flex items-start gap-3">

          <ShieldCheck
            size={25}
            className="shrink-0 text-[#0055FF]"
          />

          <div>
            <h2 className="text-sm font-bold text-[#101828]">
              Your Privacy. Your Preferences.
            </h2>

            <p className="mt-2 text-xs leading-[1.85] text-[#475467] sm:text-sm">
              Understand the technologies associated
              with our website and manage your optional
              privacy preferences through our dedicated
              preference controls.
            </p>
          </div>

        </div>

      </div>

      {/* Policy sections */}
      <div className="space-y-9 sm:space-y-12">

        {cookieSections.map((section, index) => (
          <section
            key={section.id}
            id={section.id}
            data-cookie-section
            aria-labelledby={`${section.id}-heading`}
            className="policy-section scroll-mt-28 border-b border-slate-100 pb-8 last:border-0 sm:pb-10"
          >

            <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-[#0055FF]">
              Section {String(index + 1).padStart(2, "0")}
              {" / "}
              {section.category}
            </p>

            <h2
              id={`${section.id}-heading`}
              className="mt-3 text-[23px] font-bold leading-[1.25] tracking-[-0.025em] text-[#101828] sm:text-[28px] lg:text-[31px]"
            >
              {String(index + 1).padStart(2, "0")}.
              {" "}
              {section.title}
            </h2>

            <div className="mt-4 space-y-4">

              {section.paragraphs.map((paragraph, i) => (
                <p
                  key={i}
                  className="break-words text-sm leading-[1.9] text-[#475467]"
                >
                  {paragraph}
                </p>
              ))}

            </div>

            {/* Structured points */}
            {section.points && (
              <ul className="mt-5 list-disc space-y-2.5 pl-5">

                {section.points.map((point) => (
                  <li
                    key={point}
                    className="text-sm leading-[1.85] text-[#475467]"
                  >
                    {point}
                  </li>
                ))}

              </ul>
            )}

            {/* Cookie categories */}
            {section.categories && (
              <div className="mt-5 space-y-3">

                {cookieCategories.map((category) => (
                  <div
                    key={category.id}
                    className="rounded-lg border border-slate-200/50 bg-[#F5F7FA] p-4 sm:p-5"
                  >

                    <div className="flex flex-wrap items-center justify-between gap-2">

                      <h3 className="text-sm font-bold text-[#101828]">
                        {category.title}
                      </h3>

                      <span className="rounded-md bg-white px-2.5 py-1.5 text-[10px] font-semibold text-[#0055FF]">
                        {category.required
                          ? "Required"
                          : "Optional"}
                      </span>

                    </div>

                    <p className="mt-3 text-xs leading-[1.85] text-[#64748B] sm:text-sm">
                      {category.description}
                    </p>

                    <ul className="mt-4 space-y-2.5">

                      {category.purposes.map((purpose) => (
                        <li
                          key={purpose}
                          className="flex items-start gap-2 text-xs leading-relaxed text-[#475467]"
                        >

                          <CheckCircle2
                            size={15}
                            className="mt-0.5 shrink-0 text-[#0055FF]"
                          />

                          {purpose}

                        </li>
                      ))}

                    </ul>

                  </div>
                ))}

              </div>
            )}

            {/* Cookie storage inventory */}
            {section.inventory && (
              <CookieInventory />
            )}

            {/* Information note */}
            {section.note && (
              <div className="mt-5 rounded-lg bg-[#F0F2F5] p-4 sm:p-5">

                <div className="flex items-start gap-3">

                  <Info
                    size={19}
                    className="mt-0.5 shrink-0 text-[#0055FF]"
                  />

                  <div className="min-w-0">

                    <h3 className="text-sm font-bold text-[#101828]">
                      {section.note.title}
                    </h3>

                    <p className="mt-2 text-xs leading-[1.85] text-[#475467] sm:text-sm">
                      {section.note.text}
                    </p>

                  </div>

                </div>

              </div>
            )}

            {/* Preference shortcut */}
            {section.preferenceAction && (
              <button
                type="button"
                onClick={() =>
                  onNavigate("cookie-preferences")
                }
                className="no-print mt-5 flex min-h-[44px] items-center gap-2 rounded-lg border border-blue-100 bg-blue-50 px-4 py-3 text-xs font-semibold text-[#0055FF]"
              >
                <Settings2 size={16} />
                Manage Cookie Preferences
              </button>
            )}

            {/* Contact details */}
            {section.contact && (
              <div className="mt-5 rounded-xl bg-[#E9EDF3] p-4 sm:p-6">

                <h3 className="text-sm font-bold text-[#101828]">
                  First Gen Digital — Privacy Enquiries
                </h3>

                <div className="mt-5 space-y-4">

                  <a
                    href={`mailto:${businessContact.email}?subject=Cookie%20Policy%20Enquiry`}
                    className="flex min-w-0 items-start gap-2.5 text-xs font-semibold text-[#0055FF]"
                  >
                    <Mail
                      size={16}
                      className="shrink-0"
                    />
                    <span className="break-all">
                      {businessContact.email}
                    </span>
                  </a>

                  <a
                    href={`tel:${businessContact.phone.replace(/\s/g, "")}`}
                    className="flex items-center gap-2.5 text-xs font-semibold text-[#101828]"
                  >
                    <Phone
                      size={16}
                      className="text-[#0055FF]"
                    />
                    {businessContact.phone}
                  </a>

                </div>

              </div>
            )}

          </section>
        ))}

      </div>

      {/* Document footer */}
      <div className="mt-6 flex flex-col gap-3 border-t border-slate-100 pt-5 sm:flex-row sm:items-center sm:justify-between">

        <p className="text-[10px] text-slate-500">
          Document Reference: FGD-COOKIE-V
          {cookieMetadata.version}
        </p>

        <button
          type="button"
          onClick={() => {
            const reduced = window.matchMedia(
              "(prefers-reduced-motion: reduce)"
            ).matches;

            window.scrollTo({
              top: 0,
              behavior: reduced ? "auto" : "smooth",
            });
          }}
          className="no-print flex min-h-[40px] items-center justify-center gap-2 rounded-lg bg-[#F0F2F5] px-4 py-2.5 text-xs font-semibold text-[#475467] hover:text-[#0055FF]"
        >
          <ArrowUp size={15} />
          Back to Top
        </button>

      </div>

    </article>
  );
};

export default CookieContent;