
import React from "react";
import { Link } from "react-router-dom";
import {
  MapPin,
  Search,
  Store,
  Clock,
  Globe,
  Phone,
  CheckCircle2,
  ArrowRight,
  Building2,
} from "lucide-react";

import Reveal from "../../../../../components/common/Reveal";

const localFeatures = [
  "Google Business Profile setup assistance",
  "Business profile information optimization",
  "Local keyword and service research",
  "Location-focused website optimization",
  "Business category and service configuration",
  "Customer review management guidance",
  "Consistent business contact information",
  "Local search performance monitoring",
];

const BusinessProfilePreview = () => (
  <div className="rounded-xl bg-[#F5F7FA] p-3 sm:p-5 lg:p-6">

    <div className="rounded-xl border border-slate-200 bg-white p-3 shadow-sm sm:p-5">

      <div className="flex items-center gap-2 rounded-full border border-slate-200 px-4 py-3">

        <Search size={16} className="text-[#0055FF]" />

        <span className="text-xs text-slate-500">
          Professional services near me
        </span>

      </div>

      <div className="mt-4 overflow-hidden rounded-lg bg-[#E8EEE7]">

        <svg
          viewBox="0 0 400 155"
          className="w-full"
          role="img"
          aria-label="Illustrative local business location map"
        >

          <rect width="400" height="155" fill="#E8EEE7" />

          {[20, 100, 180, 260, 340].map((x) => (
            <line
              key={x}
              x1={x}
              y1="0"
              x2={x - 40}
              y2="155"
              stroke="#ffffff"
              strokeWidth="13"
            />
          ))}

          {[35, 90, 140].map((y) => (
            <line
              key={y}
              x1="0"
              y1={y}
              x2="400"
              y2={y}
              stroke="#ffffff"
              strokeWidth="10"
            />
          ))}

          <circle
            cx="205"
            cy="84"
            r="35"
            fill="#0055FF"
            opacity="0.10"
          />

          <path
            d="M205 33 C175 33 174 58 205 92 C236 58 235 33 205 33 Z"
            fill="#0055FF"
          />

          <circle cx="205" cy="53" r="8" fill="#ffffff" />

          <rect
            x="140"
            y="105"
            width="130"
            height="25"
            rx="6"
            fill="#ffffff"
          />

          <text
            x="205"
            y="121"
            textAnchor="middle"
            fontSize="10"
            fontWeight="600"
            fill="#101828"
          >
            Your Business Location
          </text>

        </svg>

      </div>

      <div className="mt-4 flex items-center gap-3">

        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-[#0055FF]">

          <Building2 size={24} strokeWidth={1.8} />

        </div>

        <div>

          <h3 className="text-base font-bold text-[#101828]">
            Your Local Business
          </h3>

          <p className="mt-1 text-[10px] text-slate-500">
            Business profile demonstration
          </p>

        </div>

      </div>

      {/* Profile actions */}
      <div className="mt-4 grid grid-cols-3 gap-2">

        {[
          { icon: Globe, title: "Website" },
          { icon: MapPin, title: "Directions" },
          { icon: Phone, title: "Contact" },
        ].map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className="flex flex-col items-center gap-2 rounded-lg border border-blue-100 bg-blue-50/50 p-3"
            >

              <Icon size={18} className="text-[#0055FF]" />

              <span className="text-[10px] font-medium text-[#0055FF]">
                {item.title}
              </span>

            </div>
          );
        })}

      </div>

      <div className="mt-5 space-y-3 border-t border-slate-100 pt-4">

        {[
          { icon: Store, label: "Business categories & services" },
          { icon: MapPin, label: "Business address or service area" },
          { icon: Clock, label: "Accurate opening hours" },
          { icon: Globe, label: "Website and contact information" },
        ].map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.label}
              className="flex items-center gap-3 text-xs text-[#475467]"
            >

              <Icon
                size={15}
                className="shrink-0 text-slate-500"
              />

              {item.label}

            </div>
          );
        })}

      </div>

      <p className="mt-5 text-[10px] leading-relaxed text-slate-500">
        Illustrative profile. Not a live Google Business listing.
      </p>

    </div>

  </div>
);

const LocalSEO = () => {
  return (
    <section
      id="local-seo"
      className="scroll-mt-24 bg-white py-10 sm:py-16 lg:py-24"
    >

      <div className="mx-auto max-w-[1360px] px-5 sm:px-8">

        <div className="grid items-center gap-7 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">

          {/* Profile preview */}
          <Reveal
            direction="left"
            className="order-2 lg:order-1"
          >
            <BusinessProfilePreview />
          </Reveal>

          {/* Main content */}
          <div className="order-1 min-w-0 lg:order-2">

            <Reveal>

              <span className="mb-3 inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.18em] text-[#0055FF] sm:text-xs">

                <span className="h-1.5 w-1.5 rounded-full bg-[#0055FF]" />

                Local SEO & Business Discovery

              </span>

              <h2 className="text-[29px] font-bold leading-[1.15] tracking-[-0.035em] text-[#101828] sm:text-[38px] lg:text-[46px]">
                Make your business easier to discover locally.
              </h2>

              <p className="mt-4 text-sm leading-[1.8] text-[#64748B] sm:text-base">
                Help customers searching for nearby services
                find relevant information about your business,
                service locations and contact details.
              </p>

            </Reveal>

            <Reveal delay={0.1}>

              <ul className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">

                {localFeatures.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-2 text-xs leading-relaxed text-[#475467] sm:text-sm"
                  >

                    <CheckCircle2
                      size={15}
                      className="mt-0.5 shrink-0 text-[#0055FF]"
                    />

                    {feature}

                  </li>
                ))}

              </ul>

            </Reveal>

            <Reveal className="mt-6 hidden lg:block">

              <Link
                to="/contact"
                state={{
                  service: "Digital Marketing & SEO",
                  requirement: "Local SEO",
                }}
                className="group inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-[#0055FF]"
              >

                Discuss Local SEO Requirements

                <ArrowRight
                  size={16}
                  className="transition-transform group-hover:translate-x-1"
                />

              </Link>

            </Reveal>

          </div>

          {/* Mobile CTA */}
          <div className="order-3 lg:hidden">

            <Link
              to="/contact"
              state={{
                service: "Digital Marketing & SEO",
                requirement: "Local SEO",
              }}
              className="flex min-h-[46px] w-full items-center justify-center gap-2 rounded-lg bg-[#0055FF] px-4 py-3 text-xs font-semibold text-white"
            >

              Discuss Local SEO Requirements

              <ArrowRight size={16} />

            </Link>

          </div>

        </div>

      </div>

    </section>
  );
};

export default LocalSEO;