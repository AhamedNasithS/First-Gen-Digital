
import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  CheckCircle2,
  Monitor,
  Building2,
  LayoutTemplate,
  RefreshCw,
} from "lucide-react";

import Reveal from "../../../../../components/common/Reveal";

const websiteTypes = [
  {
    number: "01",
    icon: LayoutTemplate,
    category: "Focused Digital Presence",
    title: "Landing Page Development",
    description:
      "Purpose-driven landing pages designed to communicate a specific offer, introduce a service or encourage customer enquiries.",
    features: [
      "Single-page responsive layout",
      "Clear call-to-action sections",
      "Enquiry and contact forms",
      "Analytics integration",
    ],
    image: "landing-page.webp",
    suitableFor: "Campaigns, startups and product launches",
  },
  {
    number: "02",
    icon: Monitor,
    category: "Professional Online Presence",
    title: "Professional Business Websites",
    description:
      "Modern multi-page websites that showcase your business, explain your services and help potential customers connect with you.",
    features: [
      "Custom multi-page design",
      "Service and company pages",
      "Mobile-friendly development",
      "Search-friendly architecture",
    ],
    image: "professional-website.webp",
    suitableFor: "Small businesses and service providers",
  },
  {
    number: "03",
    icon: Building2,
    category: "Advanced Digital Presence",
    title: "Corporate & Enterprise Websites",
    description:
      "Structured digital platforms designed for organizations requiring detailed content, advanced functionality and scalable architecture.",
    features: [
      "Flexible content architecture",
      "Advanced business integrations",
      "Custom administration options",
      "Scalable website development",
    ],
    image: "corporate-website.webp",
    suitableFor: "Organizations and growing enterprises",
  },
  {
    number: "04",
    icon: RefreshCw,
    category: "Digital Modernization",
    title: "Website Redesign",
    description:
      "Transform an existing website into a modern digital experience with improved usability, responsive design and maintainable development.",
    features: [
      "Existing website assessment",
      "UI/UX modernization",
      "Responsive layout improvements",
      "Performance optimization",
    ],
    image: "website-redesign.webp",
    suitableFor: "Businesses with outdated websites",
  },
];

const WebsiteTypeVisual = ({ item }) => {
  const [imageFailed, setImageFailed] = useState(false);
  const Icon = item.icon;

  return (
    <div className="group min-w-0 overflow-hidden rounded-xl border border-slate-200 bg-[#F5F7FA]">

      {!imageFailed ? (
        <img
          src={`${process.env.PUBLIC_URL}/images/website-development/${item.image}`}
          alt={`${item.title} illustrative concept`}
          loading="lazy"
          decoding="async"
          onError={() => setImageFailed(true)}
          className="aspect-[16/10] w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
        />
      ) : (
        <div className="flex aspect-[16/10] items-center justify-center bg-gradient-to-br from-slate-100 to-blue-50 p-5 sm:p-8">

          <div className="w-full max-w-md overflow-hidden rounded-xl border border-slate-200 bg-white shadow-lg">

            <div className="flex items-center gap-1.5 border-b border-slate-100 bg-[#F5F7FA] p-3">
              {[0, 1, 2].map((dot) => (
                <span
                  key={dot}
                  className="h-1.5 w-1.5 rounded-full bg-slate-300"
                />
              ))}

              <span className="ml-auto text-[9px] text-slate-500">
                Website Concept
              </span>
            </div>

            <div className="grid grid-cols-2 items-center gap-3 p-4 sm:p-6">

              <div>
                <h4 className="text-sm font-bold leading-snug text-[#101828] sm:text-lg">
                  {item.title}
                </h4>

                <div className="mt-3 space-y-2">
                  <div className="h-1.5 w-full rounded bg-slate-200" />
                  <div className="h-1.5 w-4/5 rounded bg-slate-200" />
                  <div className="h-1.5 w-2/3 rounded bg-slate-200" />
                </div>

                <div className="mt-4 h-6 w-16 rounded bg-[#0055FF]" />
              </div>

              <div className="flex aspect-square items-center justify-center rounded-lg bg-blue-50 text-[#0055FF]">
                <Icon size={48} strokeWidth={1.2} />
              </div>

            </div>
          </div>
        </div>
      )}

      <div className="border-t border-slate-100 bg-white px-4 py-2.5 text-[10px] text-slate-500">
        Illustrative website design concept
      </div>

    </div>
  );
};

const WebsiteTypeCard = ({ item, index }) => {
  const reversed = index % 2 !== 0;

  return (
    <article className="grid items-center gap-5 lg:grid-cols-2 lg:gap-16">

      {/* Content */}
      <div
        className={`order-1 min-w-0 ${
          reversed ? "lg:order-2" : "lg:order-1"
        }`}
      >

        <Reveal>

          <span className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-wider text-[#0055FF] sm:text-xs">
            {item.number} — {item.category}
          </span>

          <h3 className="mt-3 text-[23px] font-bold leading-tight tracking-tight text-[#101828] sm:text-[30px]">
            {item.title}
          </h3>

          <p className="mt-2 text-xs font-semibold text-[#0055FF] sm:text-sm">
            {item.suitableFor}
          </p>

          <p className="mt-4 text-sm leading-[1.8] text-[#64748B] sm:text-base">
            {item.description}
          </p>

        </Reveal>

        <Reveal delay={0.1}>
          <ul className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">

            {item.features.map((feature) => (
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

        <Link
          to="/contact"
          state={{ service: item.title }}
          className="group mt-6 hidden items-center gap-2 text-sm font-semibold text-[#0055FF] lg:inline-flex"
        >
          Discuss Your Requirements

          <ArrowRight
            size={16}
            className="transition-transform group-hover:translate-x-1"
          />
        </Link>

      </div>

      {/* Desktop alternating visual */}
      <Reveal
        direction={reversed ? "left" : "right"}
        className={`order-2 min-w-0 ${
          reversed ? "lg:order-1" : "lg:order-2"
        }`}
      >
        <WebsiteTypeVisual item={item} />
      </Reveal>

      {/* Mobile action */}
      <Link
        to="/contact"
        state={{ service: item.title }}
        className="order-3 flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#0055FF] px-4 py-3 text-xs font-semibold text-white lg:hidden"
      >
        Discuss Your Requirements
        <ArrowRight size={15} />
      </Link>

    </article>
  );
};

const WebsiteTypes = () => {
  return (
    <section className="bg-[#F5F7FA] py-10 sm:py-16 lg:py-24">
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8">

        <Reveal className="mb-8 max-w-2xl sm:mb-14">

          <span className="mb-3 inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.18em] text-[#0055FF] sm:text-xs">
            <span className="h-1.5 w-1.5 rounded-full bg-[#0055FF]" />
            Website Solutions
          </span>

          <h2 className="text-[29px] font-bold leading-[1.15] tracking-[-0.035em] text-[#101828] sm:text-[38px] lg:text-[46px]">
            Different businesses. Different website requirements.
          </h2>

          <p className="mt-4 text-sm leading-[1.8] text-[#64748B] sm:text-base">
            Choose a website development approach that
            aligns with your business objectives,
            audience and digital requirements.
          </p>

        </Reveal>

        <div className="space-y-10 sm:space-y-16 lg:space-y-24">

          {websiteTypes.map((item, index) => (
            <WebsiteTypeCard
              key={item.number}
              item={item}
              index={index}
            />
          ))}

        </div>
      </div>
    </section>
  );
};

export default WebsiteTypes;