
import React from "react";
import { Link } from "react-router-dom";
import {
  Monitor,
  ShoppingBag,
  LayoutDashboard,
  Workflow,
  TrendingUp,
  Share2,
  ShieldCheck,
  ArrowRight,
  ChevronRight,
} from "lucide-react";

import Reveal from "../../../components/common/Reveal";

const serviceGuide = [
  {
    icon: Monitor,
    requirement: "I need a professional business website",
    service: "Website Design & Development",
    path: "/services/website-development",
  },
  {
    icon: ShoppingBag,
    requirement: "I want to sell products online",
    service: "E-Commerce Development",
    path: "/services/ecommerce-development",
  },
  {
    icon: LayoutDashboard,
    requirement: "I need to digitize my business operations",
    service: "Custom Web Applications",
    path: "/services/web-applications",
  },
  {
    icon: Workflow,
    requirement: "I want to automate repetitive tasks",
    service: "Automation & Integrations",
    path: "/services/automation",
  },
  {
    icon: TrendingUp,
    requirement: "I want to reach more customers online",
    service: "Digital Marketing & SEO",
    path: "/services/digital-marketing",
  },
  {
    icon: Share2,
    requirement: "I want to grow my social media presence",
    service: "Social Media Management",
    path: "/services/social-media",
  },
  {
    icon: ShieldCheck,
    requirement: "I need support for my existing platform",
    service: "Maintenance & Support",
    path: "/services/maintenance",
  },
];

const ServiceGuide = () => {
  return (
    <section
      id="service-guide"
      className="bg-[#F5F7FA] py-10 sm:py-16 lg:py-24"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8">

        {/* Section heading */}
        <Reveal className="mb-6 max-w-2xl sm:mb-10 mx-auto">

          <span className="mb-3 flex items-center justify-center gap-2 text-[10px] font-bold uppercase tracking-[0.18em] text-[#0055FF] sm:text-xs">
            <span className="h-1.5 w-1.5 rounded-full bg-[#0055FF]" />
            Find the Right Service
          </span>

          <h2 className="text-[29px] font-bold leading-[1.15] tracking-[-0.035em] text-[#101828] sm:text-[38px] lg:text-[46px] text-center">
            Not sure which service you need?
          </h2>

          <p className="mt-4 text-[13px] leading-[1.8] text-[#64748B] sm:text-base text-center">
            Start with what you want to achieve. We'll help
            you identify the right digital service for your
            business requirements.
          </p>

        </Reveal>

        {/* Service selection rows */}
        <div className="space-y-2 lg:overflow-hidden lg:rounded-xl lg:border lg:border-slate-200/60 lg:bg-white">

          {serviceGuide.map((item, index) => {
            const Icon = item.icon;

            return (
              <Reveal
                key={item.path}
                delay={index * 0.04}
              >

                <Link
                  to={item.path}
                  onClick={() => {
                    window.scrollTo({
                      top: 0,
                      behavior: "smooth",
                    });
                  }}
                  className="group flex min-w-0 items-center gap-3 rounded-lg border border-slate-200/50 bg-white p-3.5 transition-colors hover:bg-blue-50/50 sm:p-4 lg:grid lg:grid-cols-[1.2fr_1fr_auto] lg:gap-6 lg:rounded-none lg:border-0 lg:border-b lg:border-slate-100 lg:px-6 lg:py-5"
                >

                  {/* Business requirement */}
                  <div className="flex min-w-0 flex-1 items-center gap-3">

                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-[#0055FF] transition-colors group-hover:bg-blue-100 sm:h-10 sm:w-10">

                      <Icon size={19} strokeWidth={1.8} />

                    </div>

                    <div className="min-w-0">

                      <h3 className="text-xs font-semibold leading-relaxed text-[#101828] sm:text-sm">

                        {item.requirement}

                      </h3>

                      {/* Mobile service label */}
                      <p className="mt-1 text-[11px] leading-relaxed text-[#64748B] lg:hidden">

                        {item.service}

                      </p>

                    </div>

                  </div>

                  {/* Desktop recommended service */}
                  <div className="hidden text-sm text-[#64748B] lg:block">

                    {item.service}

                  </div>

                  {/* Desktop link */}
                  <span className="hidden items-center gap-2 whitespace-nowrap text-xs font-semibold text-[#0055FF] lg:flex">

                    Explore Service

                    <ArrowRight
                      size={15}
                      className="transition-transform group-hover:translate-x-1"
                    />

                  </span>

                  {/* Mobile arrow */}
                  <ChevronRight
                    size={17}
                    className="shrink-0 text-slate-400 transition-colors group-hover:text-[#0055FF] lg:hidden"
                  />

                </Link>

              </Reveal>
            );
          })}

        </div>

        {/* Consultation CTA */}
        <Reveal className="mt-6 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">

          <p className="hidden text-sm text-[#64748B] lg:block">

            Have a unique requirement? We can help you
            find the right approach.

          </p>

          <Link
            to="/contact"
            onClick={() => {
              window.scrollTo({
                top: 0,
                behavior: "smooth",
              });
            }}
            className="group flex min-h-[46px] items-center justify-center gap-2 rounded-lg bg-[#0055FF] px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-700 lg:bg-[#0D1422] lg:hover:bg-slate-800"
          >

            Get Guidance

            <ArrowRight
              size={17}
              className="transition-transform group-hover:translate-x-1"
            />

          </Link>

        </Reveal>

      </div>
    </section>
  );
};

export default ServiceGuide;