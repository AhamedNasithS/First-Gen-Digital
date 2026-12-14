
import React from "react";
import { Link } from "react-router-dom";
import {
  ClipboardList,
  RefreshCw,
  Layers,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";

import Reveal from "../../../components/common/Reveal";

const models = [
  {
    icon: ClipboardList,
    label: "Defined Scope",
    title: "Project-Based Development",
    description:
      "Ideal for businesses with a specific website, application or digital platform requirement.",
    features: [
      "Clearly defined project scope",
      "Agreed timeline and deliverables",
      "Project-based quotation",
    ],
    cta: "Discuss Your Project",
  },
  {
    icon: RefreshCw,
    label: "Continuous Support",
    title: "Ongoing Support & Growth",
    description:
      "Suitable for businesses that need continuous maintenance, technical improvements and digital growth support.",
    features: [
      "Flexible support arrangements",
      "Regular platform improvements",
      "Long-term technical assistance",
    ],
    cta: "Explore Support Options",
  },
  {
    icon: Layers,
    label: "Custom Requirements",
    title: "Custom Enterprise Solutions",
    description:
      "Designed for specialized business operations, complex integrations and unique digital requirements.",
    features: [
      "Customized technical approach",
      "Flexible development scope",
      "Business-specific architecture",
    ],
    cta: "Discuss Custom Requirements",
  },
];

const EngagementModels = () => {
  return (
    <section
      id="engagement-models"
      className="bg-white py-10 sm:py-16 lg:py-24"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8">

        {/* Section heading */}
        <Reveal className="mb-6 max-w-2xl sm:mb-10 mx-auto">

          <span className="mb-3 flex items-center justify-center gap-2 text-[10px] font-bold uppercase tracking-[0.18em] text-[#0055FF] sm:text-xs">

            <span className="h-1.5 w-1.5 rounded-full bg-[#0055FF]" />

            Engagement Models

          </span>

          <h2 className="text-[29px] font-bold leading-[1.15] tracking-[-0.035em] text-[#101828] sm:text-[38px] lg:text-[46px] text-center">

            Different requirements. Flexible ways to work together.

          </h2>

          <p className="mt-4 text-[13px] leading-[1.8] text-[#64748B] sm:text-base text-center">

            Choose an engagement approach that aligns
            with your business goals, project scope and
            ongoing technology requirements.

          </p>

        </Reveal>

        {/* Engagement models */}
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2 md:gap-5 lg:grid-cols-3">

          {models.map((model, index) => {
            const Icon = model.icon;

            return (
              <Reveal
                key={model.title}
                delay={index * 0.1}
                className="h-full"
              >

                <article className="group flex h-full flex-col rounded-xl border border-slate-200/60 bg-[#F5F7FA] p-4 transition-all duration-300 hover:border-blue-200 hover:bg-white hover:shadow-lg sm:p-6 lg:p-7">

                  {/* Mobile icon and category */}
                  <div className="flex items-center gap-3 lg:hidden">

                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-[#0055FF]">

                      <Icon size={19} strokeWidth={1.8} />

                    </div>

                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#0055FF]">

                      {model.label}

                    </span>

                  </div>

                  {/* Desktop category */}
                  <span className="hidden text-[10px] font-bold uppercase tracking-wider text-[#0055FF] lg:block">

                    {model.label}

                  </span>

                  <h3 className="mt-4 text-lg font-bold leading-snug tracking-tight text-[#101828] sm:text-xl">

                    {model.title}

                  </h3>

                  <p className="mt-3 text-xs leading-[1.8] text-[#64748B] sm:text-sm">

                    {model.description}

                  </p>

                  {/* Features */}
                  <ul className="mt-4 space-y-2.5">

                    {model.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-2 text-xs leading-relaxed text-[#475467]"
                      >

                        <CheckCircle2
                          size={14}
                          strokeWidth={1.8}
                          className="mt-0.5 shrink-0 text-[#0055FF]"
                        />

                        {feature}

                      </li>
                    ))}

                  </ul>

                  {/* CTA */}
                  <div className="mt-auto pt-5">

                    <Link
                      to="/contact"
                      onClick={() => {
                        window.scrollTo({
                          top: 0,
                          behavior: "smooth",
                        });
                      }}
                      state={{ engagement: model.title }}
                      className="group/link inline-flex items-center gap-2 border-t border-slate-200 pt-4 text-xs font-semibold text-[#0055FF] sm:text-sm"
                    >

                      {model.cta}

                      <ArrowRight
                        size={16}
                        className="shrink-0 transition-transform group-hover/link:translate-x-1"
                      />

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

export default EngagementModels;