
import React from "react";
import {
  Monitor,
  Tablet,
  Smartphone,
  LayoutGrid,
  Fingerprint,
  Type,
  Layers,
  Globe,
} from "lucide-react";

import Reveal from "../../../../../components/common/Reveal";

const responsiveFeatures = [
  {
    icon: LayoutGrid,
    title: "Flexible Layouts",
    description: "Layouts adapt to different screen sizes.",
  },
  {
    icon: Fingerprint,
    title: "Touch-Friendly UI",
    description: "Intuitive mobile navigation and interactions.",
  },
  {
    icon: Type,
    title: "Readable Content",
    description: "Typography optimized for each device.",
  },
  {
    icon: Layers,
    title: "Consistent Experience",
    description: "Unified design across all screen sizes.",
  },
];

const DeviceScreen = ({ compact = false }) => (
  <div className="flex h-full flex-col overflow-hidden bg-[#F5F7FA]">

    <div className="flex items-center justify-between gap-1 border-b border-slate-200 bg-white px-[5%] py-[4%]">

      <div className="flex items-center gap-1">
        <div className="h-2 w-2 rounded-sm bg-[#0055FF]" />

        <span className={`${compact ? "text-[6px]" : "text-[10px]"} font-bold text-[#101828]`}>
          Your Business
        </span>
      </div>

      <div className="flex gap-1">
        <span className="h-[2px] w-3 rounded bg-slate-400" />
        <span className="h-[2px] w-3 rounded bg-slate-400" />
      </div>

    </div>

    <div
      className={`grid flex-1 items-center gap-2 bg-gradient-to-br from-[#0D1422] to-[#17345A] p-[6%] ${
        compact ? "grid-cols-1" : "grid-cols-2"
      }`}
    >

      <div>
        <span className="text-[6px] uppercase text-blue-300">
          Digital Experience
        </span>

        <h4
          className={`mt-2 font-bold leading-tight text-white ${
            compact ? "text-[10px]" : "text-xl lg:text-2xl"
          }`}
        >
          Build your digital future.
        </h4>

        <div className="mt-2 space-y-1">
          <div className="h-1 w-full rounded bg-white/20" />
          <div className="h-1 w-3/4 rounded bg-white/20" />
        </div>

        <div className="mt-3 w-fit rounded bg-[#0055FF] px-2 py-1 text-[7px] text-white">
          Get Started
        </div>
      </div>

      <div className="flex min-h-12 items-center justify-center rounded bg-blue-500/15 p-3">

        <Globe
          size={compact ? 28 : 70}
          strokeWidth={1}
          className="text-blue-300"
        />

      </div>

    </div>

    <div className="grid grid-cols-3 gap-1 p-[4%]">
      {[0, 1, 2].map((item) => (
        <div key={item} className="rounded bg-white p-2">
          <div className="h-2 w-2 rounded bg-blue-200" />
          <div className="mt-2 h-1 w-full rounded bg-slate-200" />
        </div>
      ))}
    </div>

  </div>
);

const ResponsiveDesign = () => {
  return (
    <section className="bg-white py-6 lg:bg-[#0D1422] lg:py-0">
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8">

        <div className="relative isolate overflow-hidden rounded-2xl bg-[#0D1422] px-4 py-8 text-white sm:px-8 sm:py-12 lg:rounded-none lg:px-0 lg:py-24">

          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-80 w-80 -translate-x-1/2 rounded-full bg-blue-600/10 blur-[100px]"
          />

          {/* Heading */}
          <Reveal className="mx-auto max-w-3xl text-left sm:text-center">

            <span className="mb-3 inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.18em] text-blue-300 sm:text-xs">
              <span className="h-1.5 w-1.5 rounded-full bg-blue-400" />
              Responsive By Design
            </span>

            <h2 className="text-[28px] font-bold leading-[1.15] tracking-[-0.035em] text-white sm:text-[38px] lg:text-[46px]">
              One website. A consistent experience everywhere.
            </h2>

            <p className="mx-auto mt-4 max-w-2xl text-xs leading-[1.85] text-slate-400 sm:text-base">
              Your customers use different devices.
              Your website should adapt naturally to
              every screen, delivering a consistent
              and intuitive digital experience.
            </p>

          </Reveal>

          {/* Responsive device mockups */}
          <Reveal className="mx-auto mt-8 max-w-[1040px] lg:mt-14">

            <div
              aria-hidden="true"
              className="flex items-end justify-center gap-2 sm:gap-5 lg:gap-8"
            >

              {/* Desktop */}
              <div className="min-w-0 flex-[3.8]">

                <div className="aspect-[16/10] overflow-hidden rounded-md border-[4px] border-slate-700 bg-slate-800 shadow-2xl sm:rounded-xl sm:border-[8px]">

                  <DeviceScreen />

                </div>

                <div className="mx-auto h-2 w-1/5 bg-slate-600 sm:h-4" />
                <div className="mx-auto h-1 w-2/5 rounded bg-slate-500 sm:h-2" />

              </div>

              {/* Tablet */}
              <div className="min-w-0 flex-[1.5] pb-1">

                <div className="aspect-[3/4] overflow-hidden rounded-md border-[3px] border-slate-600 bg-slate-800 sm:rounded-xl sm:border-[6px]">

                  <DeviceScreen compact />

                </div>
              </div>

              {/* Mobile */}
              <div className="min-w-0 flex-[0.9] pb-1">

                <div className="aspect-[9/18] overflow-hidden rounded-lg border-[3px] border-slate-600 bg-slate-800 sm:rounded-2xl sm:border-[5px]">

                  <DeviceScreen compact />

                </div>
              </div>

            </div>

            {/* Device labels */}
            <div className="mt-5 flex flex-wrap justify-center gap-5 text-[10px] text-slate-400 sm:gap-8 sm:text-xs">

              <span className="flex items-center gap-2">
                <Monitor size={15} /> Desktop
              </span>

              <span className="flex items-center gap-2">
                <Tablet size={15} /> Tablet
              </span>

              <span className="flex items-center gap-2">
                <Smartphone size={15} /> Mobile
              </span>

            </div>

          </Reveal>

          {/* Responsive feature cards */}
          <div className="mt-8 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:mt-12 lg:grid-cols-4 lg:gap-4">

            {responsiveFeatures.map((item, index) => {
              const Icon = item.icon;

              return (
                <Reveal
                  key={item.title}
                  delay={index * 0.08}
                  className="h-full"
                >

                  <article className="flex h-full items-start gap-3 rounded-lg border border-white/5 bg-white/[0.05] p-4 lg:flex-col">

                    <Icon
                      size={21}
                      className="shrink-0 text-blue-300"
                    />

                    <div>
                      <h3 className="text-xs font-semibold text-white sm:text-sm">
                        {item.title}
                      </h3>

                      <p className="mt-2 text-[11px] leading-relaxed text-slate-400 sm:text-xs">
                        {item.description}
                      </p>
                    </div>

                  </article>

                </Reveal>
              );
            })}

          </div>

        </div>
      </div>
    </section>
  );
};

export default ResponsiveDesign;