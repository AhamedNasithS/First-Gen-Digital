
import React from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  MessageCircle,
  ClipboardList,
  CheckCircle2,
  Monitor,
  Smartphone,
  Workflow,
  Rocket,
  Layers,
} from "lucide-react";

import Reveal from "../../../../../components/common/Reveal";

const blueprintItems = [
  {
    icon: ClipboardList,
    title: "Business Requirements",
    description: "Understand your project goals",
    label: "Discovery",
  },
  {
    icon: Monitor,
    title: "Custom Website Design",
    description: "Plan your digital experience",
    label: "Design",
  },
  {
    icon: Smartphone,
    title: "Responsive Development",
    description: "Build for every screen",
    label: "Development",
  },
  {
    icon: Workflow,
    title: "Business Integrations",
    description: "Connect required functionality",
    label: "Integration",
  },
  {
    icon: Rocket,
    title: "Testing & Deployment",
    description: "Prepare your website for launch",
    label: "Delivery",
  },
];

const ProjectBlueprint = () => (
  <div className="rounded-xl border border-white/10 bg-white/[0.04] p-5 lg:p-6">

    {/* Dashboard heading */}
    <div className="flex items-center justify-between gap-3 border-b border-white/10 pb-4">

      <div className="flex items-center gap-2.5">
        <Layers size={18} className="text-blue-300" />

        <span className="text-xs font-bold uppercase tracking-wider text-slate-300">
          Website Project Blueprint
        </span>
      </div>

      <span className="rounded bg-blue-500/15 px-2 py-1 text-[9px] font-medium text-blue-300">
        Process Preview
      </span>

    </div>

    {/* Blueprint rows */}
    <div className="mt-4 space-y-2.5">

      {blueprintItems.map((item, index) => {
        const Icon = item.icon;

        return (
          <Reveal key={item.title} delay={index * 0.08}>
            <div className="flex min-w-0 items-center gap-3 rounded-lg border border-white/5 bg-[#0D1422] p-3 transition-colors hover:border-blue-500/30">

              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-blue-500/10 text-blue-300">
                <Icon size={18} strokeWidth={1.8} />
              </div>

              <div className="min-w-0 flex-1">
                <h4 className="text-xs font-semibold text-white">
                  {item.title}
                </h4>

                <p className="mt-1 text-[10px] text-slate-400">
                  {item.description}
                </p>
              </div>

              <span className="shrink-0 rounded bg-white/5 px-2 py-1 text-[9px] font-medium text-blue-300">
                {item.label}
              </span>

            </div>
          </Reveal>
        );
      })}

    </div>

    <div className="mt-4 flex items-center gap-2 border-t border-white/10 pt-4 text-[10px] text-slate-400">
      <CheckCircle2 size={15} className="text-blue-400" />
      Structured around your business requirements.
    </div>

  </div>
);

const WebsiteCTA = () => {
  return (
    <section
      id="website-cta"
      className="bg-white py-6 sm:py-10 lg:bg-[#0D1422] lg:py-0 lg:mb-10"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8">

        <div className="relative isolate overflow-hidden rounded-xl bg-[#0D1422] px-5 py-9 text-white sm:rounded-2xl sm:px-8 sm:py-12 lg:rounded-none lg:px-0 lg:py-20">
          {/* Main layout */}
          <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">

            {/* CTA content */}
            <div className="min-w-0">

              <Reveal>
                <span className="mb-4 inline-flex items-center gap-2 rounded-md border border-white/10 bg-white/5 px-3 py-1.5 text-[9px] font-bold uppercase tracking-[0.15em] text-blue-200 sm:text-xs">
                  <span className="h-1.5 w-1.5 rounded-full bg-blue-400" />
                  Start Your Digital Journey
                </span>

                <h2 className="text-[29px] font-bold leading-[1.15] tracking-[-0.035em] text-white sm:text-[38px] lg:text-[48px]">
                  Let's build a website that works for your business.
                </h2>

                <p className="mt-4 max-w-xl text-[13px] leading-[1.85] text-slate-400 sm:text-base">
                  Whether you're launching a new business,
                  improving an existing website or planning
                  a more advanced digital presence, we're
                  here to help you find the right solution.
                </p>
              </Reveal>

              {/* Contact buttons */}
              <Reveal delay={0.15}>
                <div className="mt-7 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:gap-3">

                  <Link
                    to="/contact"
                    state={{ service: "Website Development" }}
                    className="group flex min-h-[46px] items-center justify-center gap-2 rounded-lg bg-[#0055FF] px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-blue-700 active:scale-[0.98]"
                  >
                    Discuss Your Project

                    <ArrowRight
                      size={17}
                      className="transition-transform group-hover:translate-x-1"
                    />
                  </Link>

                  <a
                    href={`https://wa.me/919884322302?text=${encodeURIComponent(
                      "Hi First Gen Digital, I would like to discuss my website development requirements."
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex min-h-[46px] items-center justify-center gap-2 rounded-lg border border-white/10 bg-white/5 px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-white/10"
                  >
                    <MessageCircle size={17} />
                    Connect on WhatsApp
                  </a>

                </div>
              </Reveal>

              {/* Contact reassurance */}
              <Reveal delay={0.2}>
                <div className="mt-6 flex flex-wrap gap-x-4 gap-y-2 text-[11px] text-slate-400 sm:text-xs">

                  {[
                    "Clear project scope",
                    "Transparent pricing",
                    "Business-focused development",
                  ].map((item) => (
                    <span
                      key={item}
                      className="flex items-center gap-1.5"
                    >
                      <CheckCircle2
                        size={13}
                        className="shrink-0 text-blue-400"
                      />
                      {item}
                    </span>
                  ))}

                </div>
              </Reveal>

            </div>

            {/* Desktop-only dashboard */}
            <Reveal
              direction="right"
              className="hidden min-w-0 lg:block"
            >
              <ProjectBlueprint />
            </Reveal>

          </div>
        </div>
      </div>
    </section>
  );
};

export default WebsiteCTA;