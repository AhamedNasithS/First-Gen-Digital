
import React from "react";
import { Link } from "react-router-dom";
import {
  TrendingUp,
  Workflow,
  CheckCircle2,
  ArrowRight,
} from "lucide-react";

import Reveal from "../../../components/common/Reveal";

const services = [
  {
    icon: TrendingUp,
    label: "DIGITAL GROWTH",
    title: "Digital Marketing & SEO",
    description:
      "Improve your digital presence through search optimization and relevant marketing activities.",
    pricing: "Monthly or project-based",
    features: [
      "Search engine optimization",
      "Local SEO and business profiles",
      "Google Ads and Meta Ads",
      "Google Analytics configuration",
      "Conversion tracking and reporting",
    ],
    factors: [
      "Marketing objectives",
      "Website condition",
      "Campaign requirements",
      "Advertising budget",
    ],
    route: "/services/digital-marketing",
  },
  // {
  //   icon: Share2,
  //   label: "SOCIAL PRESENCE",
  //   title: "Social Media Management",
  //   description:
  //     "Maintain a consistent digital presence across relevant social media channels.",
  //   pricing: "Customized monthly engagement",
  //   features: [
  //     "Social media content planning",
  //     "Platform management",
  //     "Publishing coordination",
  //     "Audience engagement strategy",
  //     "Performance review",
  //   ],
  //   factors: [
  //     "Number of platforms",
  //     "Publishing frequency",
  //     "Content requirements",
  //     "Management scope",
  //   ],
  //   route: "/services",
  // },
  {
    icon: Workflow,
    label: "CONNECTED OPERATIONS",
    title: "Automation & Integrations",
    description:
      "Connect your digital tools and reduce repetitive manual business activities.",
    pricing: "Scope-based project quotation",
    features: [
      "WhatsApp automation",
      "Appointment workflows",
      "Payment integrations",
      "Third-party API connections",
      "Custom business automation",
    ],
    factors: [
      "Workflow complexity",
      "External platforms",
      "API requirements",
      "Ongoing usage charges",
    ],
    route: "/services/automation",
  },
];

const SpecializedServices = () => {
  return (
    <section
      id="specialized-services"
      className="scroll-mt-24 bg-[#F5F7FA] py-10 sm:py-16 lg:py-24"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8">

        <Reveal className="mb-7 max-w-3xl sm:mb-10 mx-auto">

          <span className="mb-3 flex justify-center items-center gap-2 text-[10px] font-bold uppercase tracking-[0.18em] text-[#0055FF] sm:text-xs">
            <span className="h-1.5 w-1.5 rounded-full bg-[#0055FF]" />
            Specialized Services
          </span>

          <h2 className="text-[29px] font-bold leading-[1.15] tracking-[-0.035em] text-[#101828] sm:text-[38px] lg:text-[46px] text-center">
            Specialized services with tailored commercial proposals.
          </h2>

          <p className="mt-4 text-sm leading-[1.8] text-[#64748B] sm:text-base text-center">
            Some business requirements need a customized
            commercial approach rather than a fixed
            development package.
          </p>

        </Reveal>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:gap-5">

          {services.map((item, index) => {
            const Icon = item.icon;

            return (
              <Reveal
                key={item.title}
                delay={index * 0.08}
                className="h-full"
              >

                <article className="group flex h-full min-w-0 flex-col rounded-xl border border-slate-200/50 bg-white p-5 transition-all hover:border-blue-200 hover:shadow-lg sm:p-6">

                  <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-blue-50 text-[#0055FF]">
                    <Icon size={24} strokeWidth={1.8} />
                  </div>

                  <span className="mt-5 text-[10px] font-bold tracking-wider text-[#0055FF]">
                    {item.label}
                  </span>

                  <h3 className="mt-2 text-xl font-bold leading-snug tracking-tight text-[#101828]">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-xs leading-[1.8] text-[#64748B] sm:text-sm">
                    {item.description}
                  </p>

                  {/* Pricing model */}
                  <div className="mt-5 rounded-lg bg-[#F5F7FA] p-4">

                    <p className="text-[10px] font-semibold uppercase tracking-wide text-slate-500">
                      Pricing Model
                    </p>

                    <h4 className="mt-2 text-sm font-bold text-[#101828]">
                      {item.pricing}
                    </h4>

                  </div>

                  {/* Service coverage */}
                  <h4 className="mt-5 text-[10px] font-bold uppercase tracking-wide text-slate-500">
                    Service Coverage
                  </h4>

                  <ul className="mt-4 space-y-3">

                    {item.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-2 text-xs leading-relaxed text-[#475467]"
                      >
                        <CheckCircle2
                          size={15}
                          className="mt-0.5 shrink-0 text-[#0055FF]"
                        />

                        {feature}
                      </li>
                    ))}

                  </ul>

                  {/* Pricing factors */}
                  <div className="mt-5 border-t border-slate-100 pt-4">

                    <h4 className="text-[10px] font-bold uppercase tracking-wide text-slate-500">
                      Pricing Depends On
                    </h4>

                    <div className="mt-3 flex flex-wrap gap-2">

                      {item.factors.map((factor) => (
                        <span
                          key={factor}
                          className="rounded-md bg-[#F5F7FA] px-2.5 py-1.5 text-[10px] font-medium text-slate-600"
                        >
                          {factor}
                        </span>
                      ))}

                    </div>

                  </div>

                  <div className="mt-auto pt-6">

                    <Link
                      to="/contact"
                      state={{
                        service: item.title,
                        requirement: "Customized Commercial Proposal",
                      }}
                      className="flex min-h-[46px] w-full items-center justify-center gap-2 rounded-lg bg-[#F5F7FA] px-4 py-3 text-xs font-semibold text-[#101828] transition hover:bg-[#0055FF] hover:text-white sm:text-sm"
                    >
                      Request Customized Proposal
                      <ArrowRight size={16} />
                    </Link>

                    <Link
                      to={item.route}
                      onClick={() => {
                        window.scrollTo({
                          top: 0,
                          behavior: "smooth",
                        });
                      }}
                      className="mt-3 block text-center text-xs font-semibold text-[#0055FF] hover:underline"
                    >
                      Explore Service
                    </Link>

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

export default SpecializedServices;