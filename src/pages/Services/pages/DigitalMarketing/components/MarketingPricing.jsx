
import React from "react";
import { Link } from "react-router-dom";
import {
  Search,
  TrendingUp,
  Layers,
  CheckCircle2,
  ArrowRight,
  Info,
  Target,
  Wallet,
  CalendarDays,
} from "lucide-react";

import Reveal from "../../../../../components/common/Reveal";

const packages = [
  {
    icon: Search,
    label: "Search Foundation",
    title: "SEO Essentials",
    price: 7999,
    description:
      "For businesses looking to establish and improve their organic search presence.",
    features: [
      "Initial website SEO assessment",
      "Keyword and search intent research",
      "On-page SEO optimization",
      "Technical SEO recommendations",
      "Google Search Console configuration",
      "Basic Google Analytics setup",
      "Monthly SEO performance report",
    ],
    featured: false,
  },
  {
    icon: TrendingUp,
    label: "Business Growth",
    title: "Business Growth Marketing",
    price: 14999,
    description:
      "For businesses looking to combine search optimization with targeted customer acquisition.",
    features: [
      "SEO Essentials service scope",
      "Local SEO optimization",
      "Google Business Profile assistance",
      "One advertising platform management",
      "Campaign and audience planning",
      "Conversion event configuration",
      "Monthly performance review",
    ],
    featured: true,
  },
  {
    icon: Layers,
    label: "Connected Marketing",
    title: "Integrated Marketing",
    price: 24999,
    description:
      "For businesses requiring a coordinated approach across multiple digital marketing channels.",
    features: [
      "Agreed advanced SEO activities",
      "Google Ads campaign management",
      "Meta Ads campaign management",
      "Google Analytics 4 configuration",
      "Custom conversion tracking",
      "Campaign performance optimization",
      "Monthly strategy and reporting review",
    ],
    featured: false,
  },
];

const pricingNotes = [
  {
    icon: Wallet,
    title: "Advertising Budgets",
    description:
      "Google Ads and Meta Ads advertising spend is paid separately by the customer.",
  },
  {
    icon: Target,
    title: "Customized Service Scope",
    description:
      "The number of pages, campaigns, keywords and tracking events is defined in the proposal.",
  },
  {
    icon: CalendarDays,
    title: "Monthly Engagement",
    description:
      "Marketing activities, reporting schedules and engagement terms are agreed before starting.",
  },
];

const additionalServices = [
  {
    title: "Website SEO Audit",
    description:
      "One-time assessment of website search optimization requirements.",
  },
  {
    title: "Google Analytics Setup",
    description:
      "Configure a suitable GA4 measurement foundation.",
  },
  {
    title: "Custom Event Tracking",
    description:
      "Track agreed website interactions and conversion events.",
  },
  {
    title: "Advertising Campaign Setup",
    description:
      "One-time configuration of supported advertising campaigns.",
  },
  {
    title: "Local SEO Configuration",
    description:
      "Business profile and local search optimization assistance.",
  },
  {
    title: "Custom Marketing Consultation",
    description:
      "Discuss specialized marketing and measurement requirements.",
  },
];

const formatPrice = (value) =>
  new Intl.NumberFormat("en-IN").format(value);

const PricingCard = ({ plan, index }) => {
  const Icon = plan.icon;

  return (
    <Reveal delay={index * 0.08} className="h-full">

      <article
        className={`relative flex h-full min-w-0 flex-col rounded-xl bg-white p-5 transition-all duration-300 sm:p-6 lg:p-7 ${
          plan.featured
            ? "border-2 border-[#0055FF] shadow-lg shadow-blue-100/50"
            : "border border-slate-200 hover:border-blue-200 hover:shadow-lg"
        }`}
      >

        {plan.featured && (
          <span className="absolute right-4 top-4 rounded-md bg-[#0055FF] px-2.5 py-1 text-[9px] font-semibold text-white">
            Recommended Package
          </span>
        )}

        <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-blue-50 text-[#0055FF]">

          <Icon size={23} strokeWidth={1.8} />

        </div>

        <span className="mt-5 text-[10px] font-bold uppercase tracking-wider text-[#0055FF]">
          {plan.label}
        </span>

        <h3 className="mt-2 text-lg font-bold leading-snug tracking-tight text-[#101828] sm:text-xl">
          {plan.title}
        </h3>

        <p className="mt-3 text-xs leading-[1.8] text-[#64748B] sm:text-sm">
          {plan.description}
        </p>

        {/* Monthly price */}
        <div className="mt-6 border-y border-slate-100 py-5">

          <p className="text-[11px] text-slate-500">
            Starting from
          </p>

          <div className="mt-1 flex flex-wrap items-baseline gap-1.5">

            <span className="text-[33px] font-bold tracking-tight text-[#101828] lg:text-[38px]">
              ₹{formatPrice(plan.price)}
            </span>

            <span className="text-xs text-slate-500">
              / month
            </span>

          </div>

          <p className="mt-2 text-[10px] text-slate-500">
            Monthly service management fee
          </p>

        </div>

        <h4 className="mt-5 text-[10px] font-bold uppercase tracking-wide text-[#101828]">
          Service Scope May Include
        </h4>

        <ul className="mt-4 space-y-3.5">

          {plan.features.map((feature) => (
            <li
              key={feature}
              className="flex items-start gap-2.5 text-xs leading-relaxed text-[#475467]"
            >

              <CheckCircle2
                size={15}
                className="mt-0.5 shrink-0 text-[#0055FF]"
              />

              {feature}

            </li>
          ))}

        </ul>

        <div className="mt-auto pt-7">

          <Link
            to="/contact"
            state={{
              service: "Digital Marketing & SEO",
              package: plan.title,
              estimatedPrice: formatPrice(plan.price),
              billingCycle: "monthly",
            }}
            className={`group flex min-h-[46px] w-full items-center justify-center gap-2 rounded-lg px-4 py-3 text-xs font-semibold transition-colors sm:text-sm ${
              plan.featured
                ? "bg-[#0055FF] text-white hover:bg-blue-700"
                : "bg-blue-50 text-[#0055FF] hover:bg-[#0055FF] hover:text-white"
            }`}
          >

            Discuss This Package

            <ArrowRight
              size={16}
              className="shrink-0 transition-transform group-hover:translate-x-1"
            />

          </Link>

          <p className="mt-3 text-center text-[10px] text-slate-500">
            Final scope confirmed in the proposal.
          </p>

        </div>

      </article>

    </Reveal>
  );
};

const MarketingPricing = () => {
  return (
    <section
      id="marketing-pricing"
      className="scroll-mt-24 bg-[#F5F7FA] py-10 sm:py-16 lg:py-24"
    >

      <div className="mx-auto max-w-[1360px] px-5 sm:px-8">

        <Reveal className="mb-8 max-w-3xl sm:mb-12">

          <span className="mb-3 inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.18em] text-[#0055FF] sm:text-xs">

            <span className="h-1.5 w-1.5 rounded-full bg-[#0055FF]" />

            Digital Marketing Packages

          </span>

          <h2 className="text-[29px] font-bold leading-[1.15] tracking-[-0.035em] text-[#101828] sm:text-[38px] lg:text-[46px]">
            Marketing services tailored to your business.
          </h2>

          <p className="mt-4 text-sm leading-[1.8] text-[#64748B] sm:text-base">
            Choose a suitable marketing engagement based
            on your business objectives, current digital
            presence and ongoing requirements.
          </p>

        </Reveal>

        {/* Three pricing packages */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 lg:gap-5">

          {packages.map((plan, index) => (
            <PricingCard
              key={plan.title}
              plan={plan}
              index={index}
            />
          ))}

        </div>

        {/* Pricing considerations */}
        <Reveal className="mt-6">

          <div className="rounded-xl border border-slate-200/60 bg-white p-4 sm:p-6">

            <h3 className="text-sm font-bold text-[#101828] sm:text-base">
              Important pricing considerations
            </h3>

            <div className="mt-5 grid gap-4 sm:grid-cols-3">

              {pricingNotes.map((item) => {
                const Icon = item.icon;

                return (
                  <article
                    key={item.title}
                    className="flex items-start gap-3 border-l-2 border-blue-200 pl-3"
                  >

                    <Icon
                      size={19}
                      className="shrink-0 text-[#0055FF]"
                    />

                    <div>

                      <h4 className="text-xs font-bold text-[#101828]">
                        {item.title}
                      </h4>

                      <p className="mt-2 text-[11px] leading-[1.8] text-[#64748B]">
                        {item.description}
                      </p>

                    </div>

                  </article>
                );
              })}

            </div>

          </div>

        </Reveal>

        {/* Additional marketing services */}
        <Reveal className="mt-5">

          <div className="rounded-xl border border-slate-200/60 bg-white p-4 sm:p-6 lg:p-7">

            <h3 className="text-lg font-bold tracking-tight text-[#101828] sm:text-xl">
              Need a specific marketing service?
            </h3>

            <p className="mt-3 text-xs leading-[1.8] text-[#64748B] sm:text-sm">
              Individual marketing and analytics services
              can be quoted separately without requiring
              a monthly package.
            </p>

            <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">

              {additionalServices.map((item) => (
                <Link
                  key={item.title}
                  to="/contact"
                  state={{
                    service: "Digital Marketing & SEO",
                    requirement: item.title,
                  }}
                  className="group rounded-lg bg-[#F5F7FA] p-4 transition-colors hover:bg-blue-50"
                >

                  <h4 className="text-xs font-bold text-[#101828] sm:text-sm">
                    {item.title}
                  </h4>

                  <p className="mt-2 text-[11px] leading-[1.75] text-[#64748B]">
                    {item.description}
                  </p>

                  <span className="mt-3 inline-flex items-center gap-1.5 text-[10px] font-semibold text-[#0055FF]">

                    Request Quote

                    <ArrowRight
                      size={13}
                      className="transition-transform group-hover:translate-x-1"
                    />

                  </span>

                </Link>
              ))}

            </div>

          </div>

        </Reveal>

        {/* Pricing disclaimer */}
        <Reveal className="mt-5">

          <div className="flex items-start gap-2.5">

            <Info
              size={16}
              className="mt-0.5 shrink-0 text-[#0055FF]"
            />

            <p className="text-[11px] leading-[1.8] text-slate-500">
              Prices are indicative starting fees.
              Advertising spend, paid tools, third-party
              subscriptions, additional creative production,
              website development and applicable taxes
              are separate unless explicitly included.
              Marketing outcomes and search rankings
              cannot be guaranteed.
            </p>

          </div>

        </Reveal>

      </div>

    </section>
  );
};

export default MarketingPricing;