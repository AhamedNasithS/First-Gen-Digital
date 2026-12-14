
import React from "react";
import {
  Atom,
  Code2,
  Server,
  FileCode2,
  Palette,
  Database,
  Layers,
  Workflow,
  GitBranch,
  Cloud,
} from "lucide-react";

import Marquee from "react-fast-marquee";
import Reveal from "../../../components/common/Reveal";

const technologies = [
  { name: "React.js", category: "Frontend", icon: Atom },
  { name: "Next.js", category: "Web Framework", icon: Code2 },
  { name: "Node.js", category: "Backend", icon: Server },
  { name: "TypeScript", category: "Language", icon: FileCode2 },
  { name: "Tailwind CSS", category: "Styling", icon: Palette },
  { name: "PostgreSQL", category: "Database", icon: Database },
  { name: "MongoDB", category: "Database", icon: Layers },
  { name: "REST APIs", category: "Integrations", icon: Workflow },
  { name: "Git", category: "Version Control", icon: GitBranch },
  { name: "Cloud Deployment", category: "Infrastructure", icon: Cloud },
];

const TechCard = ({ tech }) => {
  const Icon = tech.icon;

  return (
    <div className="mx-2 flex min-w-[165px] items-center gap-3 rounded-xl border border-slate-200/60 bg-white p-3 sm:min-w-[185px] sm:p-4">

      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-[#0055FF]">
        <Icon size={20} strokeWidth={1.8} />
      </div>

      <div>
        <h3 className="whitespace-nowrap text-xs font-bold text-[#101828] sm:text-sm">
          {tech.name}
        </h3>

        <p className="mt-1 whitespace-nowrap text-[10px] text-[#64748B]">
          {tech.category}
        </p>
      </div>

    </div>
  );
};

const TechStack = () => {
  const rows = [
    technologies.slice(0, 4),
    technologies.slice(3, 7),
    technologies.slice(6, 10),
  ];

  return (
    <section
      id="technology"
      className="overflow-hidden bg-[#F5F7FA] py-10 sm:py-14 lg:py-16"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8">

        <Reveal className="mb-8 text-left md:mb-10 md:text-center">

          <span className="mb-3 inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.18em] text-[#0055FF] sm:text-xs">
            <span className="h-1.5 w-1.5 rounded-full bg-[#0055FF]" />
            Technology Stack
          </span>

          <h2 className="text-[27px] font-bold leading-tight tracking-[-0.035em] text-[#101828] sm:text-3xl lg:text-[28px]">
            Engineered on industry standards.
          </h2>

          <p className="mt-3 text-xs leading-relaxed text-[#64748B] sm:text-sm">
            Modern technologies for reliable, scalable digital experiences.
          </p>

        </Reveal>

        <div className="flex flex-col gap-3">

          {rows.map((row, index) => (
            <Reveal key={index} delay={index * 0.08}>

              <Marquee
                direction={index === 1 ? "right" : "left"}
                speed={index === 0 ? 25 : index === 1 ? 35 : 30}
                autoFill={true}
                pauseOnHover={true}
                loop={0}
                gradient={true}
                gradientColor="#F5F7FA"
                gradientWidth={40}
              >
                {row.map((tech) => (
                  <TechCard key={tech.name} tech={tech} />
                ))}
              </Marquee>

            </Reveal>
          ))}

        </div>

        <Reveal delay={0.2} className="mt-8 text-center">

          <p className="text-xs leading-relaxed text-[#64748B]">
            The right technology for the right business challenge.
          </p>

          <p className="mt-1 text-xs leading-relaxed text-[#64748B]">
            Selected around your project requirements, performance and future growth.
          </p>

        </Reveal>

      </div>
    </section>
  );
};

export default TechStack;