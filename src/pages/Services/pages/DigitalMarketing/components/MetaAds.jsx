
import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  Target,
  Users,
  MousePointer2,
  BarChart3,
  CheckCircle2,
  ArrowRight,
  Monitor,
  Smartphone,
  Globe,
} from "lucide-react";

import Reveal from "../../../../../components/common/Reveal";

const campaignObjectives = [
  {
    icon: Users,
    title: "Brand Awareness",
    description: "Reach relevant potential audiences.",
  },
  {
    icon: MousePointer2,
    title: "Website Traffic",
    description: "Connect audiences with your website.",
  },
  {
    icon: Target,
    title: "Lead Generation",
    description: "Encourage relevant customer enquiries.",
  },
  {
    icon: BarChart3,
    title: "Sales & Conversions",
    description: "Support measurable customer actions.",
  },
];

const features = [
  "Facebook and Instagram campaign setup",
  "Audience research and targeting",
  "Campaign objective selection",
  "Advertisement copy and creative coordination",
  "Lead generation campaign configuration",
  "Budget allocation and monitoring",
  "Conversion tracking configuration",
  "Campaign performance reporting",
];

const CreativeFallback = () => (
  <div className="relative isolate overflow-hidden bg-[#0D1422] p-5 text-white sm:p-7">

    <div
      aria-hidden="true"
      className="absolute -right-16 -top-16 -z-10 h-48 w-48 rounded-full bg-blue-600/30 blur-[65px]"
    />

    <span className="text-[9px] font-bold uppercase tracking-[0.16em] text-blue-300">
      Build. Connect. Grow.
    </span>

    <h4 className="mt-3 max-w-[280px] text-xl font-bold leading-tight tracking-tight text-white sm:text-2xl">
      Your business deserves a better digital presence.
    </h4>

    <div className="mt-6 flex items-end justify-center gap-4">

      <div className="flex h-28 w-3/4 items-center justify-center rounded-lg border border-slate-500 bg-slate-800 sm:h-36">

        <Monitor
          size={65}
          strokeWidth={1.1}
          className="text-blue-300"
        />

      </div>

      <div className="flex h-24 w-1/4 items-center justify-center rounded-lg border border-slate-500 bg-slate-800 sm:h-28">

        <Smartphone
          size={36}
          strokeWidth={1.2}
          className="text-blue-300"
        />

      </div>

    </div>

  </div>
);

const SocialAdPreview = () => {
  const [platform, setPlatform] = useState("Facebook");
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-3 shadow-lg sm:p-5">

      {/* Platform selection */}
      <div className="grid grid-cols-2 gap-2 rounded-lg bg-[#F5F7FA] p-1.5">

        {["Facebook", "Instagram"].map((item) => (
          <button
            key={item}
            type="button"
            aria-pressed={platform === item}
            onClick={() => setPlatform(item)}
            className={`rounded-md px-3 py-2.5 text-xs font-semibold transition-colors ${
              platform === item
                ? "bg-white text-[#0055FF] shadow-sm"
                : "text-slate-500 hover:text-[#0055FF]"
            }`}
          >
            {item}
          </button>
        ))}

      </div>

      <div className="mt-4 overflow-hidden rounded-lg border border-slate-200">

        {/* Advertisement header */}
        <div className="flex items-center gap-3 p-3 sm:p-4">

          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#0055FF] text-xs font-bold text-white">
            FG
          </div>

          <div className="min-w-0 flex-1">

            <h3 className="text-xs font-bold text-[#101828] sm:text-sm">
              Your Business
            </h3>

            <div className="mt-1 flex items-center gap-1 text-[10px] text-slate-500">

              Sponsored

              <Globe size={11} />

              · {platform}

            </div>

          </div>

          <span className="rounded bg-blue-50 px-2 py-1 text-[9px] font-medium text-[#0055FF]">
            Preview
          </span>

        </div>

        {platform === "Facebook" && (
          <p className="px-4 pb-4 text-xs leading-[1.8] text-[#475467]">

            Build a stronger digital presence with solutions
            designed around your business requirements.

          </p>
        )}

        {/* Optional image with JSX fallback */}
        {!imageFailed ? (
          <img
            src={`${process.env.PUBLIC_URL}/images/digital-marketing/meta-ad-preview.webp`}
            alt="Illustrative digital business advertisement"
            loading="lazy"
            onError={() => setImageFailed(true)}
            className={`w-full object-cover ${
              platform === "Instagram"
                ? "aspect-square"
                : "aspect-[16/10]"
            }`}
          />
        ) : (
          <CreativeFallback />
        )}

        <div className="flex items-center justify-between gap-3 bg-[#F5F7FA] p-3 sm:p-4">

          <div className="min-w-0">

            <p className="text-[9px] uppercase text-slate-500">
              Your business website
            </p>

            <h4 className="mt-1 text-[11px] font-bold leading-snug text-[#101828] sm:text-xs">
              Digital solutions for businesses
            </h4>

          </div>

          <span className="shrink-0 rounded-md bg-[#0055FF] px-3 py-2 text-[10px] font-semibold text-white">
            Learn More
          </span>

        </div>

        {platform === "Instagram" && (
          <p className="p-4 text-xs leading-[1.8] text-[#475467]">

            <strong className="text-[#101828]">
              Your Business
            </strong>

            {" — "}Build a stronger digital presence with
            solutions designed around your business.

          </p>
        )}

      </div>

      {/* Campaign information */}
      <div className="mt-4 grid grid-cols-2 gap-2.5">

        {[
          ["Campaign Objective", "Configurable"],
          ["Audience", "Selected segments"],
          ["Placement", platform],
          ["Advertising Budget", "Business-defined"],
        ].map(([title, value]) => (
          <div
            key={title}
            className="rounded-lg bg-[#F5F7FA] p-3"
          >

            <p className="text-[9px] text-slate-500">
              {title}
            </p>

            <h4 className="mt-1.5 text-[11px] font-semibold text-[#101828]">
              {value}
            </h4>

          </div>
        ))}

      </div>

      <p className="mt-4 text-[10px] leading-relaxed text-slate-500">
        Interactive advertisement concept. No actual
        advertising campaign is running.
      </p>

    </div>
  );
};

const MetaAds = () => {
  return (
    <section
      id="meta-ads"
      className="scroll-mt-24 bg-[#F5F7FA] py-10 sm:py-16 lg:py-24"
    >

      <div className="mx-auto max-w-[1360px] px-5 sm:px-8">

        <div className="grid items-center gap-7 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">

          {/* Main content */}
          <div className="min-w-0">

            <Reveal>

              <span className="mb-3 inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.18em] text-[#0055FF] sm:text-xs">

                <span className="h-1.5 w-1.5 rounded-full bg-[#0055FF]" />

                Meta Ads & Social Advertising

              </span>

              <h2 className="text-[29px] font-bold leading-[1.15] tracking-[-0.035em] text-[#101828] sm:text-[38px] lg:text-[46px]">
                Connect your business with relevant audiences.
              </h2>

              <p className="mt-4 text-sm leading-[1.8] text-[#64748B] sm:text-base">
                Reach potential customers through Facebook
                and Instagram advertising campaigns
                planned around your business objectives.
              </p>

            </Reveal>

            {/* Campaign objectives */}
            <div className="mt-5 grid grid-cols-2 gap-2.5 sm:gap-3">

              {campaignObjectives.map((item, index) => {
                const Icon = item.icon;

                return (
                  <Reveal
                    key={item.title}
                    delay={index * 0.07}
                    className="h-full"
                  >

                    <article className="h-full rounded-lg border border-slate-100 bg-white p-3 sm:p-4">

                      <Icon size={20} className="text-[#0055FF]" />

                      <h3 className="mt-2.5 text-xs font-bold text-[#101828] sm:text-sm">
                        {item.title}
                      </h3>

                      <p className="mt-1.5 text-[10px] leading-[1.75] text-slate-500 sm:text-xs">
                        {item.description}
                      </p>

                    </article>

                  </Reveal>
                );
              })}

            </div>

            <Reveal delay={0.1}>

              <ul className="mt-5 grid gap-3 sm:grid-cols-2">

                {features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-2 text-xs leading-relaxed text-[#475467]"
                  >

                    <CheckCircle2
                      size={14}
                      className="mt-0.5 shrink-0 text-[#0055FF]"
                    />

                    {feature}

                  </li>
                ))}

              </ul>

            </Reveal>

            {/* Desktop CTA */}
            <Reveal className="mt-6 hidden lg:block">

              <Link
                to="/contact"
                state={{
                  service: "Digital Marketing & SEO",
                  requirement: "Meta Ads Management",
                }}
                className="group inline-flex min-h-[46px] items-center gap-2 rounded-lg bg-[#0055FF] px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
              >

                Discuss Meta Advertising

                <ArrowRight
                  size={16}
                  className="transition-transform group-hover:translate-x-1"
                />

              </Link>

            </Reveal>

          </div>

          {/* Interactive ad preview */}
          <Reveal direction="right">
            <SocialAdPreview />
          </Reveal>

          {/* Mobile CTA */}
          <div className="lg:hidden">

            <Link
              to="/contact"
              state={{
                service: "Digital Marketing & SEO",
                requirement: "Meta Ads Management",
              }}
              className="flex min-h-[46px] w-full items-center justify-center gap-2 rounded-lg bg-[#0055FF] px-4 py-3 text-xs font-semibold text-white"
            >

              Discuss Meta Advertising

              <ArrowRight size={16} />

            </Link>

          </div>

        </div>

        <Reveal className="mt-5">

          <p className="text-xs leading-[1.8] text-slate-500">

            Advertising accounts, campaign budgets,
            platform permissions and creative requirements
            are confirmed before campaign implementation.
            Advertising spend is separate from management fees.

          </p>

        </Reveal>

      </div>

    </section>
  );
};

export default MetaAds;