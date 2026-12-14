
import React from "react";
import {
  Monitor,
  Database,
  Cloud,
  Workflow,
} from "lucide-react";

import Reveal from "../../../components/common/Reveal";

const technologyGroups = [
  {
    icon: Monitor,
    title: "Frontend Development",
    shortTitle: "Frontend",
    technologies: [
      "React.js",
      "Next.js",
      "JavaScript",
      "TypeScript",
      "Tailwind CSS",
    ],
    description:
      "Modern, responsive and intuitive interfaces built with reusable components and performance-focused frontend architecture.",
  },
  {
    icon: Database,
    title: "Backend & Databases",
    shortTitle: "Backend & Databases",
    technologies: [
      "Node.js",
      "Express.js",
      "PostgreSQL",
      "Supabase",
    ],
    description:
      "Structured APIs, reliable data management and backend architecture designed around business requirements.",
  },
  {
    icon: Cloud,
    title: "Cloud & Deployment",
    shortTitle: "Cloud & Deployment",
    technologies: [
      "Vercel",
      "Git",
      "GitHub",
      "Cloud Hosting",
    ],
    description:
      "Modern deployment workflows, version control and hosting solutions selected for your project's needs.",
  },
  {
    icon: Workflow,
    title: "Integrations & Automation",
    shortTitle: "Integrations",
    technologies: [
      "REST APIs",
      "WhatsApp API",
      "Razorpay",
      "Google Analytics",
    ],
    description:
      "Connected digital experiences through payment gateways, analytics, messaging platforms and business integrations.",
  },
];

const TechnologyExpertise = () => {
  return (
    <section
      id="technology-expertise"
      className="bg-[#F5F7FA] py-10 sm:py-16 lg:py-24"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8">

        {/* Responsive heading */}
        <Reveal className="mb-6 max-w-3xl sm:mb-10 mx-auto">

          <span className="mb-3 flex items-center justify-center gap-2 text-[10px] font-bold uppercase tracking-[0.18em] text-[#0055FF] sm:text-xs">

            <span className="h-1.5 w-1.5 rounded-full bg-[#0055FF]" />

            Our Technology Expertise

          </span>

          {/* Desktop heading */}
          <h2 className="hidden text-[38px] font-bold leading-[1.15] tracking-[-0.035em] text-[#101828] md:block lg:text-[46px] text-center">
            Modern tools. Practical solutions.
          </h2>

          {/* Mobile heading */}
          <h2 className="text-[29px] font-bold leading-[1.15] tracking-[-0.035em] text-[#101828] md:hidden text-center">
            Technology Expertise
          </h2>

          <p className="mt-4 max-w-xl text-[13px] leading-[1.8] text-[#64748B] sm:text-base text-center mx-auto">
            We select technologies based on your project
            requirements, usability, performance and
            long-term maintainability.
          </p>

        </Reveal>

        {/* Technology groups */}
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2 md:gap-5 xl:grid-cols-4">

          {technologyGroups.map((group, index) => {
            const Icon = group.icon;

            return (
              <Reveal
                key={group.title}
                delay={index * 0.08}
                className="h-full"
              >

                <article className="group flex h-full flex-col rounded-xl border border-slate-200/40 bg-white p-4 transition-all duration-300 hover:border-blue-200 hover:shadow-lg md:p-6 lg:p-7">

                  {/* Category header */}
                  <div className="flex items-center gap-3 md:flex-col md:items-start md:gap-0">

                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-[#0055FF] transition-colors group-hover:bg-[#0055FF] group-hover:text-white md:h-12 md:w-12">

                      <Icon
                        size={21}
                        strokeWidth={1.8}
                      />

                    </div>

                    <h3 className="text-xs font-bold uppercase tracking-wide text-[#101828] md:mt-5 md:text-base md:normal-case md:tracking-normal">

                      <span className="md:hidden">
                        {group.title}
                      </span>

                      <span className="hidden md:inline">
                        {group.shortTitle}
                      </span>

                    </h3>

                  </div>

                  {/* Technology tags */}
                  <div className="mt-4 flex flex-wrap gap-2 md:min-h-[100px] md:content-start">

                    {group.technologies.map((technology) => (
                      <span
                        key={technology}
                        className="rounded-md border border-slate-100 bg-[#F5F7FA] px-2.5 py-1.5 text-[10px] font-medium text-[#475467] transition-colors hover:border-blue-100 hover:bg-blue-50 hover:text-[#0055FF] md:bg-blue-50 md:text-[#0055FF]"
                      >
                        {technology}
                      </span>
                    ))}

                  </div>

                  {/* Desktop description */}
                  <div className="mt-auto hidden border-t border-slate-100 pt-5 md:block">

                    <p className="text-xs leading-[1.8] text-[#64748B] lg:text-sm">
                      {group.description}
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

export default TechnologyExpertise;