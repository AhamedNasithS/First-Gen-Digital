
import React from "react";
import {
  ShieldCheck,
  Smartphone,
  Users,
  Search,
  TrendingUp,
  Layers,
} from "lucide-react";

import Reveal from "../../../../../components/common/Reveal";

const benefits = [
  {
    icon: ShieldCheck,
    title: "Professional Credibility",
    description:
      "Present your business professionally and help customers understand and trust your brand.",
  },
  {
    icon: Smartphone,
    title: "Better User Experience",
    description:
      "Create intuitive, responsive experiences that make information easy to discover across devices.",
  },
  {
    icon: Users,
    title: "Customer Engagement",
    description:
      "Help visitors explore your services, connect with your team and make informed decisions.",
  },
  {
    icon: Search,
    title: "Online Visibility",
    description:
      "Build a search-friendly digital foundation that supports discoverability and organic growth.",
  },
  {
    icon: TrendingUp,
    title: "Business Opportunities",
    description:
      "Turn your website into a useful business channel with clear enquiries and conversion pathways.",
  },
  {
    icon: Layers,
    title: "Future Scalability",
    description:
      "Build a flexible website that can evolve alongside your services and business requirements.",
  },
];

const WebsiteBenefits = () => {
  return (
    <section className="bg-white py-10 sm:py-16 lg:py-24">
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8">

        <Reveal className="mb-6 max-w-3xl sm:mb-10">

          <span className="mb-3 inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.18em] text-[#0055FF] sm:text-xs">
            <span className="h-1.5 w-1.5 rounded-full bg-[#0055FF]" />
            Why Your Website Matters
          </span>

          <h2 className="text-[29px] font-bold leading-[1.15] tracking-[-0.035em] text-[#101828] sm:text-[38px] lg:text-[46px]">
            A better website. A better customer experience.
          </h2>

          <p className="mt-4 text-sm leading-[1.8] text-[#64748B] sm:text-base">
            A website is more than an online presence.
            It connects your business with customers
            and creates opportunities for meaningful growth.
          </p>

        </Reveal>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3 lg:gap-5">

          {benefits.map((item, index) => {
            const Icon = item.icon;

            return (
              <Reveal
                key={item.title}
                delay={(index % 3) * 0.08}
                className="h-full"
              >

                <article className="group flex h-full items-start gap-3 rounded-xl border border-slate-100 bg-[#F5F7FA] p-4 transition-all duration-300 hover:border-blue-200 hover:bg-white hover:shadow-lg sm:flex-col sm:gap-0 sm:p-6 lg:p-7">

                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-100/70 text-[#0055FF] transition-colors group-hover:bg-[#0055FF] group-hover:text-white sm:h-12 sm:w-12">

                    <Icon size={23} strokeWidth={1.8} />

                  </div>

                  <div className="min-w-0 sm:mt-5">

                    <h3 className="text-sm font-bold text-[#101828] sm:text-lg">
                      {item.title}
                    </h3>

                    <p className="mt-2 text-xs leading-[1.8] text-[#64748B] sm:text-sm">
                      {item.description}
                    </p>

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

export default WebsiteBenefits;