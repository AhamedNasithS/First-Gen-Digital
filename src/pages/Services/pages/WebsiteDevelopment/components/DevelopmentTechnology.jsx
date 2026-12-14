
import React from "react";
import { Link } from "react-router-dom";
import {
  Code2,
  LayoutTemplate,
  CheckCircle2,
  ArrowRight,
} from "lucide-react";

import Reveal from "../../../../../components/common/Reveal";

const developmentOptions = [
  {
    icon: Code2,
    label: "Custom Engineering",
    title: "Custom Website Development",
    description:
      "Build a website from the ground up with greater flexibility, custom functionality and control over the digital experience.",
    technologies: ["React.js", "Next.js", "JavaScript", "Tailwind CSS"],
    features: [
      "Custom UI and component architecture",
      "Flexible design and functionality",
      "Business-specific API integrations",
      "Performance-focused development",
      "Scalable and maintainable codebase",
    ],
    suitableFor:
      "Businesses requiring unique designs, advanced functionality or custom digital experiences.",
  },
  {
    icon: LayoutTemplate,
    label: "Content-Focused Development",
    title: "CMS-Based Website Development",
    description:
      "Build a content-driven website with structured management tools that make regular publishing and website updates more convenient.",
    technologies: ["Headless CMS", "Content APIs", "Custom CMS"],
    features: [
      "Structured content management",
      "Convenient content editing",
      "Reusable page components",
      "Flexible publishing workflows",
      "Content-focused website architecture",
    ],
    suitableFor:
      "Businesses that need frequent content updates, blogs, articles or service information management.",
  },
];

const comparisons = [
  {
    feature: "Design Flexibility",
    custom: "Highly customizable",
    cms: "Depends on CMS architecture",
  },
  {
    feature: "Content Management",
    custom: "Custom or integrated CMS",
    cms: "Built around content editing",
  },
  {
    feature: "Functionality",
    custom: "Business-specific development",
    cms: "Extensions and custom integrations",
  },
  {
    feature: "Development Timeline",
    custom: "Depends on project complexity",
    cms: "Depends on content and customization",
  },
  {
    feature: "Scalability",
    custom: "Custom architecture",
    cms: "Depends on platform selection",
  },
  {
    feature: "Best Suited For",
    custom: "Unique digital requirements",
    cms: "Content-driven websites",
  },
];

const TechnologyCard = ({ option, index }) => {
  const Icon = option.icon;

  return (
    <Reveal delay={index * 0.1} className="h-full">

      <article className="flex h-full flex-col rounded-xl border border-slate-200/60 bg-[#F5F7FA] p-4 sm:p-6 lg:p-8">

        <div className="flex items-center gap-3">

          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-[#0055FF] sm:h-12 sm:w-12">
            <Icon size={23} strokeWidth={1.8} />
          </div>

          <span className="text-[10px] font-bold uppercase tracking-wider text-[#0055FF] sm:text-xs">
            {option.label}
          </span>

        </div>

        <h3 className="mt-4 text-xl font-bold tracking-tight text-[#101828] sm:text-2xl">
          {option.title}
        </h3>

        <p className="mt-3 text-sm leading-[1.8] text-[#64748B]">
          {option.description}
        </p>

        {/* Technology tags */}
        <div className="mt-4 flex flex-wrap gap-2">

          {option.technologies.map((technology) => (
            <span
              key={technology}
              className="rounded-md border border-slate-200 bg-white px-2.5 py-1.5 text-[10px] font-medium text-[#0055FF] sm:text-xs"
            >
              {technology}
            </span>
          ))}

        </div>

        {/* Feature list */}
        <ul className="mt-5 space-y-3">

          {option.features.map((feature) => (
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

        <div className="mt-auto pt-6">

          <div className="rounded-lg border border-slate-200/60 bg-white p-4">

            <h4 className="text-xs font-bold uppercase tracking-wide text-[#101828]">
              Best Suited For
            </h4>

            <p className="mt-2 text-xs leading-relaxed text-[#64748B] sm:text-sm">
              {option.suitableFor}
            </p>

          </div>

        </div>

      </article>

    </Reveal>
  );
};

const DevelopmentTechnology = () => {
  return (
    <section className="bg-white py-10 sm:py-16 lg:py-24">
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8">

        <Reveal className="mb-6 max-w-2xl sm:mb-10">

          <span className="mb-3 inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.18em] text-[#0055FF] sm:text-xs">
            <span className="h-1.5 w-1.5 rounded-full bg-[#0055FF]" />
            Our Development Approach
          </span>

          <h2 className="text-[29px] font-bold leading-[1.15] tracking-[-0.035em] text-[#101828] sm:text-[38px] lg:text-[46px]">
            Flexible development. Practical technology choices.
          </h2>

          <p className="mt-4 text-sm leading-[1.8] text-[#64748B] sm:text-base">
            Different website requirements need different
            development approaches. We recommend technology
            based on your goals, functionality and budget.
          </p>

        </Reveal>

        {/* Development cards */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:gap-6">

          {developmentOptions.map((option, index) => (
            <TechnologyCard
              key={option.title}
              option={option}
              index={index}
            />
          ))}

        </div>

        {/* Desktop comparison table */}
        <Reveal className="mt-8 hidden md:block">

          <div className="overflow-hidden rounded-xl border border-slate-200">

            <table className="w-full table-fixed text-left">

              <thead className="bg-[#F5F7FA]">
                <tr>
                  {[
                    "Comparison",
                    "Custom Development",
                    "CMS-Based Development",
                  ].map((heading) => (
                    <th
                      key={heading}
                      scope="col"
                      className="p-4 text-xs font-bold text-[#101828] lg:p-5 lg:text-sm"
                    >
                      {heading}
                    </th>
                  ))}
                </tr>
              </thead>

              <tbody>

                {comparisons.map((item) => (
                  <tr
                    key={item.feature}
                    className="border-t border-slate-100 transition hover:bg-blue-50/30"
                  >

                    <th
                      scope="row"
                      className="p-4 text-xs font-semibold text-[#101828] lg:p-5 lg:text-sm"
                    >
                      {item.feature}
                    </th>

                    <td className="p-4 text-xs leading-relaxed text-[#64748B] lg:p-5 lg:text-sm">
                      {item.custom}
                    </td>

                    <td className="p-4 text-xs leading-relaxed text-[#64748B] lg:p-5 lg:text-sm">
                      {item.cms}
                    </td>

                  </tr>
                ))}

              </tbody>
            </table>

          </div>
        </Reveal>

        {/* Mobile comparison */}
        <div className="mt-6 space-y-2.5 md:hidden">

          <h3 className="mb-3 text-base font-bold text-[#101828]">
            Compare Development Approaches
          </h3>

          {comparisons.map((item) => (
            <Reveal key={item.feature}>

              <div className="rounded-lg border border-slate-200 bg-[#F5F7FA] p-3.5">

                <h4 className="text-xs font-bold text-[#101828]">
                  {item.feature}
                </h4>

                <div className="mt-3 grid grid-cols-2 gap-3">

                  <div>
                    <span className="text-[9px] font-semibold uppercase text-[#0055FF]">
                      Custom
                    </span>

                    <p className="mt-1 text-[11px] leading-relaxed text-slate-600">
                      {item.custom}
                    </p>
                  </div>

                  <div>
                    <span className="text-[9px] font-semibold uppercase text-[#0055FF]">
                      CMS-Based
                    </span>

                    <p className="mt-1 text-[11px] leading-relaxed text-slate-600">
                      {item.cms}
                    </p>
                  </div>

                </div>
              </div>

            </Reveal>
          ))}

        </div>

        {/* Consultation CTA */}
        <Reveal className="mt-7 text-center">

          <Link
            to="/contact"
            state={{ service: "Website Development" }}
            className="group inline-flex min-h-[44px] items-center justify-center gap-2 text-sm font-semibold text-[#0055FF]"
          >
            Let Us Help You Choose

            <ArrowRight
              size={16}
              className="transition-transform group-hover:translate-x-1"
            />
          </Link>

        </Reveal>

      </div>
    </section>
  );
};

export default DevelopmentTechnology;