
import React from "react";
import { Link } from "react-router-dom";

import {
  ShieldCheck,
  Info,
  AlertCircle,
  Mail,
  Activity,
  Lock,
  KeyRound,
  ArrowRight,
  ArrowUp,
  Phone,
  Cookie,
  CheckCircle2,
} from "lucide-react";

import {
  privacySections,
  privacyMetadata,
} from "../privacyData";

import {
  businessContact,
} from "../../../Contact/contactData";

import {
  openPrivacyPreferences,
} from "../../../../utils/privacyConsent";

const icons = {
  mail: Mail,
  activity: Activity,
  lock: Lock,
  key: KeyRound,
  shield: ShieldCheck,
};

/* Information note */
const PolicyNote = ({ note }) => {
  const Icon = note.warning
    ? AlertCircle
    : icons[note.icon] || Info;

  return (
    <div className="mt-5 rounded-lg bg-[#F0F2F5] p-4 sm:p-5">

      <div className="flex items-start gap-3">

        <Icon
          size={19}
          className={`mt-0.5 shrink-0 ${
            note.warning
              ? "text-red-600"
              : "text-[#0055FF]"
          }`}
        />

        <div className="min-w-0">

          <h3 className="text-xs font-bold text-[#101828] sm:text-sm">

            {note.title}

          </h3>

          <p className="mt-2 text-xs leading-[1.85] text-[#475467] sm:text-sm">

            {note.text}

          </p>

        </div>

      </div>

    </div>
  );
};

/* Small information cards */
const InformationCards = ({ cards }) => (
  <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">

    {cards.map((item) => {
      const Icon = icons[item.icon] || Info;

      return (
        <article
          key={item.title}
          className="rounded-lg border border-slate-200/40 bg-[#F5F7FA] p-4"
        >

          <div className="flex items-center gap-2.5">

            <Icon
              size={19}
              className="shrink-0 text-[#0055FF]"
            />

            <h3 className="text-xs font-bold text-[#101828] sm:text-sm">

              {item.title}

            </h3>

          </div>

          <p className="mt-3 text-xs leading-[1.8] text-[#64748B]">

            {item.description}

          </p>

        </article>
      );
    })}

  </div>
);

/* Infrastructure table */
const InfrastructureTable = ({ table }) => (
  <div className="policy-table mt-5 overflow-hidden rounded-lg border border-slate-200/60">

    {/* Desktop table */}
    <div className="policy-desktop-table hidden xl:block">

      <table className="w-full table-fixed border-collapse">

        <caption className="sr-only">
          Infrastructure service providers
        </caption>

        <thead className="bg-[#F0F2F5]">

          <tr>

            {table.columns.map((column) => (
              <th
                key={column}
                scope="col"
                className="break-words px-4 py-4 text-left text-[10px] font-bold uppercase tracking-wide text-slate-500"
              >
                {column}
              </th>
            ))}

          </tr>

        </thead>

        <tbody>

          {table.rows.map((row, index) => (
            <tr
              key={index}
              className="border-t border-slate-100"
            >

              {row.map((value, columnIndex) =>
                columnIndex === 0 ? (
                  <th
                    scope="row"
                    key={columnIndex}
                    className="break-words px-4 py-4 text-left align-top text-xs font-semibold leading-relaxed text-[#101828]"
                  >
                    {value}
                  </th>
                ) : (
                  <td
                    key={columnIndex}
                    className={`break-words px-4 py-4 align-top text-xs leading-relaxed ${
                      columnIndex === 2
                        ? "text-[#0055FF]"
                        : "text-[#64748B]"
                    }`}
                  >
                    {value}
                  </td>
                )
              )}

            </tr>
          ))}

        </tbody>

      </table>

    </div>

    {/* Mobile and tablet cards */}
    <div className="policy-mobile-table divide-y divide-slate-200 xl:hidden">

      {table.rows.map((row, index) => (
        <div
          key={index}
          className="bg-[#F5F7FA] p-4"
        >

          <h3 className="text-sm font-bold text-[#101828]">

            {row[0]}

          </h3>

          <dl className="mt-4 space-y-3">

            {row.slice(1).map((value, index) => (
              <div key={index}>

                <dt className="text-[10px] font-semibold uppercase tracking-wider text-slate-500">

                  {table.columns[index + 1]}

                </dt>

                <dd className="mt-1.5 text-xs leading-relaxed text-[#475467]">

                  {value}

                </dd>

              </div>
            ))}

          </dl>

        </div>
      ))}

    </div>

  </div>
);

/* Data retention information */
const RetentionMetrics = ({ metrics }) => (
  <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-3">

    {metrics.map((item) => (
      <div
        key={item.label}
        className="rounded-lg bg-[#F0F2F5] p-4 text-center"
      >

        <p className="text-base font-bold leading-snug text-[#0055FF] sm:text-lg">

          {item.value}

        </p>

        <p className="mt-2 text-[10px] font-semibold uppercase tracking-wide text-slate-500">

          {item.label}

        </p>

      </div>
    ))}

  </div>
);

/* Privacy rights */
const PrivacyRights = ({ rights }) => (
  <div className="mt-5 space-y-2">

    {rights.map((item) => (
      <div
        key={item.title}
        className="flex flex-col gap-2 rounded-lg bg-[#F0F2F5] p-4 sm:flex-row sm:items-start sm:justify-between sm:gap-5"
      >

        <div className="flex shrink-0 items-center gap-2">

          <CheckCircle2
            size={15}
            className="text-[#0055FF]"
          />

          <h3 className="text-xs font-bold text-[#101828]">

            {item.title}

          </h3>

        </div>

        <p className="max-w-sm text-xs leading-relaxed text-[#64748B] sm:text-right">

          {item.description}

        </p>

      </div>
    ))}

  </div>
);

/* Privacy contact */
const PrivacyContactCard = () => (
  <div className="mt-5 rounded-xl bg-[#E9EDF3] p-5 sm:p-6">

    <div className="flex items-start gap-3">

      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#0055FF] text-white">

        <ShieldCheck size={22} />

      </div>

      <div>

        <h3 className="text-base font-bold text-[#101828]">

          Privacy & Data Protection Enquiries

        </h3>

        <p className="mt-1 text-xs text-slate-500">

          First Gen Digital

        </p>

      </div>

    </div>

    <div className="mt-5 grid grid-cols-1 gap-5 border-t border-slate-300/60 pt-5 sm:grid-cols-2">

      <div className="min-w-0">

        <h4 className="text-[10px] font-bold uppercase tracking-wide text-slate-500">

          Privacy Communication

        </h4>

        <a
          href={`mailto:${businessContact.email}?subject=Privacy%20Enquiry`}
          className="mt-3 flex items-start gap-2 text-xs font-semibold text-[#0055FF]"
        >

          <Mail size={15} className="shrink-0" />

          <span className="break-all">

            {businessContact.email}

          </span>

        </a>

      </div>

      <div className="min-w-0">

        <h4 className="text-[10px] font-bold uppercase tracking-wide text-slate-500">

          Business Contact

        </h4>

        <a
          href={`tel:${businessContact.phone.replace(/\s/g, "")}`}
          className="mt-3 flex items-center gap-2 text-xs font-semibold text-[#101828]"
        >

          <Phone
            size={15}
            className="text-[#0055FF]"
          />

          {businessContact.phone}

        </a>

        <a
          href={`tel:${businessContact.secondaryPhone.replace(/\s/g, "")}`}
          className="mt-2 flex items-center gap-2 text-xs font-semibold text-[#101828]"
        >

          <Phone
            size={15}
            className="text-[#0055FF]"
          />

          {businessContact.secondaryPhone}

        </a>

      </div>

    </div>

    <Link
      to="/contact"
      state={{
        service: "General Enquiry",
        subject: "Privacy & Data Protection Request",
        requirement: "Privacy Enquiry",
      }}
      className="no-print mt-5 inline-flex min-h-[42px] items-center gap-2 text-xs font-semibold text-[#0055FF]"
    >

      Submit a Privacy Enquiry

      <ArrowRight size={15} />

    </Link>

  </div>
);

/* Individual privacy section */
const PrivacySection = ({ section, index }) => {
  const sectionNumber =
    String(index + 1).padStart(2, "0");

  return (
    <section
      id={section.id}
      data-privacy-section
      aria-labelledby={`${section.id}-heading`}
      className="policy-section scroll-mt-28 border-b border-slate-100 pb-8 last:border-0 sm:pb-10"
    >

      <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-[#0055FF]">

        Section {sectionNumber} / {section.category}

      </p>

      <h2
        id={`${section.id}-heading`}
        className="mt-3 text-[23px] font-bold leading-[1.2] tracking-[-0.025em] text-[#101828] sm:text-[27px] lg:text-[30px]"
      >

        {sectionNumber}. {section.title}

      </h2>

      <div className="mt-4 space-y-3.5">

        {section.paragraphs?.map((paragraph, index) => (
          <p
            key={index}
            className="break-words text-sm leading-[1.9] text-[#475467]"
          >

            {paragraph}

          </p>
        ))}

      </div>

      {/* Structured information points */}
      {section.points && (
        <div className="mt-5 space-y-4">

          {section.points.map((point) => (
            <div
              key={point.title}
              className="flex items-start gap-3"
            >

              <CheckCircle2
                size={16}
                className="mt-1 shrink-0 text-[#0055FF]"
              />

              <div>

                <p className="text-sm leading-[1.85] text-[#475467]">

                  <strong className="font-semibold text-[#101828]">

                    {point.title}:{" "}

                  </strong>

                  {point.text}

                </p>

              </div>

            </div>
          ))}

        </div>
      )}

      {/* Bullet points */}
      {section.bullets && (
        <ul className="mt-5 list-disc space-y-2.5 pl-5">

          {section.bullets.map((item) => (
            <li
              key={item}
              className="text-sm leading-[1.85] text-[#475467]"
            >

              {item}

            </li>
          ))}

        </ul>
      )}

      {section.note && (
        <PolicyNote note={section.note} />
      )}

      {section.cards && (
        <InformationCards cards={section.cards} />
      )}

      {section.table && (
        <InfrastructureTable table={section.table} />
      )}

      {section.metrics && (
        <RetentionMetrics metrics={section.metrics} />
      )}

      {section.rights && (
        <PrivacyRights rights={section.rights} />
      )}

      {section.tags && (
        <div className="mt-4 flex flex-wrap gap-2">

          {section.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-md bg-[#F0F2F5] px-3 py-1.5 text-[10px] font-medium text-[#475467]"
            >

              {tag}

            </span>
          ))}

        </div>
      )}

      {section.link && (
        <Link
          to={section.link.path}
          onClick={() => {
            window.scrollTo({ top: 0, behavior: "instant" });
          }}
          className="no-print mt-5 inline-flex items-center gap-2 text-xs font-semibold text-[#0055FF]"
        >

          {section.link.label}

          <ArrowRight size={15} />

        </Link>
      )}

      {section.cookiePreferences && (
        <button
          type="button"
          onClick={openPrivacyPreferences}
          className="no-print mt-4 flex min-h-[44px] items-center gap-2 rounded-lg border border-blue-100 bg-blue-50 px-4 py-3 text-xs font-semibold text-[#0055FF]"
        >

          <Cookie size={16} />

          Manage Cookie Preferences

        </button>
      )}

      {section.contact && <PrivacyContactCard />}

    </section>
  );
};

const PrivacyContent = () => {
  const scrollToTop = () => {
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    window.scrollTo({
      top: 0,
      behavior: reducedMotion ? "auto" : "smooth",
    });
  };

  return (
    <article className="min-w-0 rounded-xl border border-slate-200/50 bg-white p-4 shadow-sm sm:p-7 lg:p-10">

      {/* Privacy notice */}
      <div className="mb-8 rounded-lg bg-[#E0E7FF] p-4 sm:mb-10 sm:p-6">

        <div className="flex items-start gap-3">

          <ShieldCheck
            size={24}
            className="shrink-0 text-[#0055FF]"
          />

          <div>

            <h2 className="text-sm font-bold text-[#101828]">

              Privacy & Data Protection Framework

            </h2>

            <p className="mt-2 text-xs leading-[1.85] text-[#475467] sm:text-sm">

              This policy describes our approach to
              personal information, business communication
              and responsible data handling in accordance
              with applicable requirements.

            </p>

          </div>

        </div>

      </div>

      {/* Fourteen privacy sections */}
      <div className="space-y-8 sm:space-y-10">

        {privacySections.map((section, index) => (
          <PrivacySection
            key={section.id}
            section={section}
            index={index}
          />
        ))}

      </div>

      {/* Document footer */}
      <div className="mt-8 flex flex-col gap-3 border-t border-slate-200 pt-5 sm:flex-row sm:items-center sm:justify-between">

        <p className="text-[10px] text-slate-500">

          Document Reference: FGD-Privacy-V
          {privacyMetadata.version}

        </p>

        <button
          type="button"
          onClick={scrollToTop}
          className="no-print inline-flex min-h-[40px] items-center justify-center gap-2 rounded-md bg-[#F0F2F5] px-4 py-2.5 text-xs font-semibold text-[#475467] hover:text-[#0055FF]"
        >

          <ArrowUp size={14} />

          Back to Top

        </button>

      </div>

    </article>
  );
};

export default PrivacyContent;