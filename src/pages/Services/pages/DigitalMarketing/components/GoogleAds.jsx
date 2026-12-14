
import React from "react";
import { Link } from "react-router-dom";
import {
  Search,
  ClipboardList,
  FileText,
  Target,
  MousePointer2,
  TrendingUp,
  Globe,
  ArrowRight,
  Info,
} from "lucide-react";

import Reveal from "../../../../../components/common/Reveal";

const campaignServices = [
  {
    icon: Search,
    title: "Keyword Research",
    description:
      "Identify relevant search terms aligned with your services and customer intent.",
  },
  {
    icon: ClipboardList,
    title: "Campaign Planning & Setup",
    description:
      "Structure campaigns and ad groups around your marketing objectives.",
  },
  {
    icon: FileText,
    title: "Advertisement Copy",
    description:
      "Develop relevant headlines, descriptions and advertisement assets.",
  },
  {
    icon: Target,
    title: "Audience & Location Targeting",
    description:
      "Configure suitable audience settings and relevant geographical locations.",
  },
  {
    icon: MousePointer2,
    title: "Conversion Tracking",
    description:
      "Connect supported customer actions with campaign measurement.",
  },
  {
    icon: TrendingUp,
    title: "Campaign Optimization",
    description:
      "Review campaign activity, search terms, budgets and available performance information.",
  },
];

const SearchAdPreview = () => (
  <div className="rounded-xl border border-white/10 bg-white p-3 text-[#101828] shadow-xl sm:p-5 lg:p-6">

    <div className="flex items-center justify-between gap-2">

      <span className="text-[10px] font-bold uppercase tracking-wide text-slate-500">
        Search Advertisement Preview
      </span>

      <span className="rounded bg-blue-50 px-2 py-1 text-[9px] font-semibold text-[#0055FF]">
        Concept
      </span>

    </div>

    <div className="mt-4 flex items-center gap-2 rounded-full border border-slate-200 px-4 py-3">

      <Search
        size={16}
        className="shrink-0 text-[#0055FF]"
      />

      <span className="text-[11px] text-slate-600 sm:text-sm">
        Website development services
      </span>

    </div>

    {/* Search advertisement */}
    <div className="mt-5 rounded-lg border border-slate-100 p-3 sm:p-4">

      <p className="text-[10px] font-bold text-[#101828]">
        Sponsored
      </p>

      <div className="mt-3 flex items-center gap-2.5">

        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-blue-50 text-[#0055FF]">
          <Globe size={17} />
        </div>

        <div>

          <h4 className="text-xs font-medium text-[#101828]">
            Your Business
          </h4>

          <p className="mt-1 text-[10px] text-slate-500">
            example.com / services
          </p>

        </div>

      </div>

      <h3 className="mt-4 text-base font-semibold leading-snug text-[#0055FF] sm:text-xl">
        Professional Website Development |
        Build Your Digital Presence
      </h3>

      <p className="mt-3 text-xs leading-[1.8] text-[#475467] sm:text-sm">
        Create a modern website designed around your
        business requirements. Explore professional
        development services and discuss your project.
      </p>

      <div className="mt-4 grid grid-cols-2 gap-3">

        {[
          "Website Development",
          "Explore Services",
          "Request a Quote",
          "Contact Our Team",
        ].map((item) => (
          <div
            key={item}
            className="rounded-md bg-[#F5F7FA] p-3"
          >

            <p className="text-[11px] font-semibold text-[#0055FF]">
              {item}
            </p>

            <div className="mt-2 h-1 w-3/4 rounded bg-slate-200" />

          </div>
        ))}

      </div>

    </div>

    {/* Campaign configuration preview */}
    <div className="mt-4 grid grid-cols-2 gap-3">

      {[
        ["Campaign Type", "Search"],
        ["Campaign Goal", "Customer enquiries"],
        ["Target Location", "Selected regions"],
        ["Daily Budget", "Configurable"],
      ].map(([label, value]) => (
        <div
          key={label}
          className="rounded-lg bg-[#F5F7FA] p-3"
        >

          <p className="text-[9px] text-slate-500">
            {label}
          </p>

          <h4 className="mt-1.5 text-[11px] font-semibold text-[#101828]">
            {value}
          </h4>

        </div>
      ))}

    </div>

    <p className="mt-4 text-[10px] leading-relaxed text-slate-500">
      Advertisement concept only. No live campaign is running.
    </p>

  </div>
);

const GoogleAds = () => {
  return (
    <section
      id="google-ads"
      className="scroll-mt-24 bg-white lg:bg-[#0D1422]"
    >

      <div className="mx-auto max-w-[1360px] px-5 py-6 sm:px-8 lg:py-24">

        <div className="relative isolate overflow-hidden rounded-2xl bg-[#0D1422] p-4 text-white sm:p-7 lg:rounded-none lg:p-0">

          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-32 -top-32 -z-10 h-96 w-96 rounded-full bg-blue-700/15 blur-[100px]"
          />

          <Reveal className="mb-7 max-w-3xl lg:mb-10">

            <span className="mb-3 inline-flex rounded-md bg-white/5 px-3 py-1.5 text-[9px] font-bold uppercase tracking-wider text-blue-200 sm:text-xs">

              Google Ads & Search Advertising

            </span>

            <h2 className="text-[28px] font-bold leading-[1.15] tracking-[-0.035em] text-white sm:text-[38px] lg:text-[46px]">

              Reach customers actively searching for your services.

            </h2>

            <p className="mt-4 text-[13px] leading-[1.85] text-slate-400 sm:text-base">

              Connect your business with relevant search
              audiences through thoughtfully planned
              paid advertising campaigns.

            </p>

          </Reveal>

          <div className="grid items-start gap-5 lg:grid-cols-[1.05fr_0.95fr] lg:gap-8">

            {/* Advertisement illustration */}
            <Reveal direction="left">
              <SearchAdPreview />
            </Reveal>

            {/* Campaign management features */}
            <div className="min-w-0">

              <div className="space-y-2.5">

                {campaignServices.map((item, index) => {
                  const Icon = item.icon;

                  return (
                    <Reveal
                      key={item.title}
                      delay={index * 0.06}
                    >

                      <article className="flex items-start gap-3 rounded-lg border border-white/5 bg-white/[0.06] p-3.5 transition-colors hover:border-blue-500/30 sm:p-4">

                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-blue-500/15 text-blue-300">

                          <Icon size={18} strokeWidth={1.8} />

                        </div>

                        <div className="min-w-0">

                          <h3 className="text-xs font-semibold text-white sm:text-sm">
                            {item.title}
                          </h3>

                          <p className="mt-1.5 text-[11px] leading-[1.75] text-slate-400 sm:text-xs">
                            {item.description}
                          </p>

                        </div>

                      </article>

                    </Reveal>
                  );
                })}

              </div>

              <Reveal className="mt-5">

                <Link
                  to="/contact"
                  state={{
                    service: "Digital Marketing & SEO",
                    requirement: "Google Ads Management",
                  }}
                  className="group flex min-h-[46px] w-full items-center justify-center gap-2 rounded-lg bg-[#0055FF] px-5 py-3 text-xs font-semibold text-white transition hover:bg-blue-700 sm:w-auto sm:text-sm"
                >

                  Discuss Google Ads

                  <ArrowRight
                    size={16}
                    className="transition-transform group-hover:translate-x-1"
                  />

                </Link>

              </Reveal>

            </div>

          </div>

          <Reveal className="mt-6">

            <div className="flex items-start gap-2.5 rounded-lg border border-white/10 bg-white/5 p-4">

              <Info
                size={16}
                className="mt-0.5 shrink-0 text-blue-400"
              />

              <p className="text-[11px] leading-[1.8] text-slate-400 sm:text-xs">

                Advertising budgets are separate from
                campaign setup and management charges.
                Campaign performance depends on competition,
                targeting, budget, landing pages and other
                market conditions.

              </p>

            </div>

          </Reveal>

        </div>

      </div>

    </section>
  );
};

export default GoogleAds;