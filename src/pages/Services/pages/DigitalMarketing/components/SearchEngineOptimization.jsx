
import React from "react";
import { Link } from "react-router-dom";
import {
  FileText,
  Code2,
  Search,
  CheckCircle2,
  ArrowRight,
  Info,
  AlertCircle,
} from "lucide-react";

import Reveal from "../../../../../components/common/Reveal";

const seoServices = [
  {
    icon: FileText,
    title: "On-Page SEO",
    description:
      "Optimize individual website pages to communicate their purpose and relevance more clearly.",
    features: [
      "Page titles and meta descriptions",
      "Heading structure optimization",
      "Relevant keyword placement",
      "Internal linking improvements",
      "Image alternative text",
      "Search-friendly URL structure",
    ],
  },
  {
    icon: Code2,
    title: "Technical SEO",
    description:
      "Review technical website foundations that influence search engine accessibility and usability.",
    features: [
      "Website performance review",
      "Mobile responsiveness",
      "XML sitemap configuration",
      "Indexing and crawlability review",
      "Structured data implementation",
      "Canonical URL configuration",
    ],
  },
  {
    icon: Search,
    title: "Content Optimization",
    description:
      "Structure website content around relevant customer needs, search intent and business offerings.",
    features: [
      "Keyword and search intent research",
      "Service page optimization",
      "Content structure improvements",
      "Relevant topic identification",
      "Content gap assessment",
      "Search-focused content guidance",
    ],
  },
];

const auditMetrics = [
  { title: "On-Page SEO", score: 85 },
  { title: "Technical SEO", score: 78 },
  { title: "Mobile Experience", score: 92 },
  { title: "Content Structure", score: 74 },
];

const auditChecks = [
  { title: "Page metadata", status: "Configured" },
  { title: "Mobile responsiveness", status: "Reviewed" },
  { title: "XML sitemap", status: "Configured" },
  { title: "Image optimization", status: "Review needed" },
  { title: "Internal linking", status: "Review needed" },
];

const SEOAuditPreview = () => (
  <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6">

    <div className="flex items-center justify-between gap-3">

      <div>

        <h3 className="text-sm font-bold text-[#101828] sm:text-lg">
          SEO Audit Overview
        </h3>

        <p className="mt-1 text-[10px] text-slate-500">
          Sample website assessment
        </p>

      </div>

      <span className="rounded bg-blue-50 px-2 py-1 text-[9px] font-semibold text-[#0055FF]">
        Demo
      </span>

    </div>

    <div className="mt-5 space-y-5">

      {auditMetrics.map((metric) => (
        <div key={metric.title}>

          <div className="mb-2 flex items-center justify-between gap-2">

            <span className="text-xs font-medium text-[#475467]">
              {metric.title}
            </span>

            <span className="text-xs font-bold text-[#0055FF]">
              {metric.score}%
            </span>

          </div>

          <div className="h-2 overflow-hidden rounded-full bg-blue-50">

            <div
              style={{ width: `${metric.score}%` }}
              className="h-full rounded-full bg-[#0055FF]"
            />

          </div>

        </div>
      ))}

    </div>

    <div className="mt-6 space-y-2.5 border-t border-slate-100 pt-5">

      {auditChecks.map((item) => {
        const needsReview = item.status === "Review needed";
        const Icon = needsReview ? AlertCircle : CheckCircle2;

        return (
          <div
            key={item.title}
            className="flex items-center gap-2 rounded-md bg-[#F5F7FA] p-3"
          >

            <Icon
              size={15}
              className={`shrink-0 ${
                needsReview
                  ? "text-amber-500"
                  : "text-emerald-500"
              }`}
            />

            <span className="min-w-0 flex-1 text-[11px] font-medium text-[#475467]">
              {item.title}
            </span>

            <span className="text-[9px] text-slate-500">
              {item.status}
            </span>

          </div>
        );
      })}

    </div>

    <Link
      to="/contact"
      state={{
        service: "Digital Marketing & SEO",
        requirement: "SEO Audit",
      }}
      className="group mt-6 flex min-h-[46px] w-full items-center justify-center gap-2 rounded-lg bg-[#0055FF] px-4 py-3 text-xs font-semibold text-white transition hover:bg-blue-700 sm:text-sm"
    >

      Request an SEO Audit

      <ArrowRight
        size={16}
        className="transition-transform group-hover:translate-x-1"
      />

    </Link>

    <p className="mt-3 text-[10px] leading-relaxed text-slate-500">
      Sample audit scores are illustrative, not a live
      assessment or official Google ranking metric.
    </p>

  </div>
);

const SearchEngineOptimization = () => {
  return (
    <section
      id="search-engine-optimization"
      className="scroll-mt-24 bg-[#F5F7FA] py-10 sm:py-16 lg:py-24"
    >

      <div className="mx-auto max-w-[1360px] px-5 sm:px-8">

        <Reveal className="mb-7 max-w-3xl sm:mb-10">

          <span className="mb-3 inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.18em] text-[#0055FF] sm:text-xs">

            <span className="h-1.5 w-1.5 rounded-full bg-[#0055FF]" />

            Search Engine Optimization

          </span>

          <h2 className="text-[29px] font-bold leading-[1.15] tracking-[-0.035em] text-[#101828] sm:text-[38px] lg:text-[46px]">
            Help search engines understand your business.
          </h2>

          <p className="mt-4 text-sm leading-[1.8] text-[#64748B] sm:text-base">
            Build a search-friendly website with structured
            content, thoughtful optimization and appropriate
            technical foundations.
          </p>

        </Reveal>

        <div className="grid items-start gap-5 lg:grid-cols-[1.25fr_0.75fr] lg:gap-8">

          {/* SEO service cards */}
          <div className="space-y-3 sm:space-y-4">

            {seoServices.map((item, index) => {
              const Icon = item.icon;

              return (
                <Reveal
                  key={item.title}
                  delay={index * 0.08}
                >

                  <article className="rounded-xl border border-slate-200/50 bg-white p-4 sm:p-6">

                    <div className="flex items-center gap-3">

                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-[#0055FF]">

                        <Icon size={22} strokeWidth={1.8} />

                      </div>

                      <h3 className="text-base font-bold text-[#101828] sm:text-xl">
                        {item.title}
                      </h3>

                    </div>

                    <p className="mt-3 text-xs leading-[1.8] text-[#64748B] sm:text-sm">
                      {item.description}
                    </p>

                    <ul className="mt-4 grid gap-3 sm:grid-cols-2">

                      {item.features.map((feature) => (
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

                  </article>

                </Reveal>
              );
            })}

          </div>

          <Reveal direction="right">
            <SEOAuditPreview />
          </Reveal>

        </div>

        <Reveal className="mt-5">

          <div className="flex items-start gap-2.5 rounded-lg border border-slate-200 bg-white p-4">

            <Info
              size={16}
              className="mt-0.5 shrink-0 text-[#0055FF]"
            />

            <p className="text-xs leading-[1.8] text-[#64748B]">
              SEO is an ongoing process. Search visibility
              depends on competition, content quality,
              website condition and search engine systems.
              Specific rankings cannot be guaranteed.
            </p>

          </div>

        </Reveal>

      </div>

    </section>
  );
};

export default SearchEngineOptimization;