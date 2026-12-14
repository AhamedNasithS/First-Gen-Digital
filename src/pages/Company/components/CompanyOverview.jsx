
import React from "react";
import {
  Monitor,
  Server,
  Cloud,
  Layers,
  CheckCircle2,
} from "lucide-react";

import Reveal from "../../../components/common/Reveal";

const deliveryLayers = [
  {
    icon: Monitor,
    title: "UI/UX & Frontend Engineering",
    description:
      "Responsive interfaces designed around usability, performance and accessibility.",
    tags: ["React", "Responsive UI", "UI/UX"],
  },
  {
    icon: Server,
    title: "Backend & Integrations",
    description:
      "Business logic, connected applications and scalable API architecture.",
    tags: ["Node.js", "REST APIs", "Databases"],
  },
  {
    icon: Cloud,
    title: "Deployment & Support",
    description:
      "Structured deployment, ongoing improvements and technical maintenance.",
    tags: ["Cloud", "Git", "Maintenance"],
  },
];

const CompanyOverview = () => {
  return (
    <section
      id="company-overview"
      className="bg-white py-10 sm:py-16 lg:py-24"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8">

        <div className="grid items-center gap-7 lg:grid-cols-2 lg:gap-16">

          {/* Company information */}
          <div className="flex min-w-0 flex-col">

            <Reveal>
              <span className="mb-3 inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.18em] text-[#0055FF] sm:text-xs">
                <span className="h-1.5 w-1.5 rounded-full bg-[#0055FF]" />
                Who We Are
              </span>

              <h2 className="text-[29px] font-bold leading-[1.15] tracking-[-0.035em] text-[#101828] sm:text-[38px] lg:text-[46px]">
                A technology partner focused on what matters.
              </h2>
            </Reveal>

            {/* Philosophy card: first on mobile */}
            <Reveal
              delay={0.1}
              className="order-1 mt-5 lg:order-2 lg:mt-7"
            >
              <blockquote className="rounded-r-lg border-l-[3px] border-[#0055FF] bg-[#F5F7FA] p-4 sm:p-6">
                <p className="text-sm font-semibold leading-relaxed text-[#101828] sm:text-lg">
                  Your business goals come first.
                  Technology is how we help you achieve them.
                </p>

                <span className="mt-3 block text-[10px] font-medium uppercase tracking-wide text-slate-500">
                  The First Gen Digital Philosophy
                </span>
              </blockquote>
            </Reveal>

            {/* Company description */}
            <Reveal
              delay={0.15}
              className="order-2 mt-5 lg:order-1"
            >
              <div className="space-y-4 text-sm leading-[1.85] text-[#64748B] sm:text-base">
                <p>
                  First Gen Digital is a digital technology
                  company focused on helping businesses
                  establish, improve and grow their digital
                  presence.
                </p>

                <p>
                  We bring together website development,
                  custom applications, business automation
                  and digital marketing to create solutions
                  that address practical business challenges.
                </p>

                <p>
                  Our approach begins with understanding
                  your business, identifying opportunities
                  and selecting technologies that make
                  sense for your goals and requirements.
                </p>
              </div>
            </Reveal>
          </div>

          {/* Delivery architecture panel */}
          <Reveal direction="right">
            <div className="rounded-xl bg-[#F5F7FA] p-3 sm:rounded-2xl sm:p-6 lg:p-7">

              <div className="flex items-center gap-2.5">
                <Layers size={20} className="text-[#0055FF]" />

                <h3 className="text-sm font-bold tracking-tight text-[#101828] sm:text-lg">
                  Technical Delivery Architecture
                </h3>
              </div>

              <p className="mt-2 text-xs leading-relaxed text-[#64748B] sm:text-sm">
                An integrated approach to digital development.
              </p>

              <div className="mt-4 space-y-3 sm:mt-5">
                {deliveryLayers.map((layer, index) => {
                  const Icon = layer.icon;

                  return (
                    <Reveal
                      key={layer.title}
                      delay={index * 0.08}
                    >
                      <article className="group rounded-lg border border-slate-200/50 bg-white p-3 transition-all hover:border-blue-200 hover:shadow-md sm:rounded-xl sm:p-4">

                        <div className="flex items-start gap-3">
                          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-[#0055FF] sm:h-11 sm:w-11">
                            <Icon size={20} strokeWidth={1.7} />
                          </div>

                          <div className="min-w-0 flex-1">
                            <h4 className="text-xs font-bold leading-snug text-[#101828] sm:text-sm">
                              {layer.title}
                            </h4>

                            <p className="mt-1.5 text-[11px] leading-relaxed text-[#64748B] sm:text-xs">
                              {layer.description}
                            </p>

                            <div className="mt-3 flex flex-wrap gap-1.5">
                              {layer.tags.map((tag) => (
                                <span
                                  key={tag}
                                  className="rounded bg-[#F5F7FA] px-2 py-1 text-[9px] font-medium text-slate-600 sm:text-[10px]"
                                >
                                  {tag}
                                </span>
                              ))}
                            </div>
                          </div>

                          <CheckCircle2
                            size={14}
                            className="shrink-0 text-[#0055FF]"
                          />
                        </div>
                      </article>
                    </Reveal>
                  );
                })}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default CompanyOverview;