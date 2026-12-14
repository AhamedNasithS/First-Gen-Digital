
import React from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  ArrowUpRight,
} from "lucide-react";

import Reveal from "../../../components/common/Reveal";
import furnitureImage from "../../../assets/home/project-furniture.webp";
import collabImage from "../../../assets/home/project-collab.webp";

const projects = [
  // {
  //   id: "workfast",
  //   category: "Web Application",
  //   title: "Workfast AI — Business Workspace",
  //   description:
  //     "A connected business workspace featuring real-time communication, team collaboration and digital workflows.",
  //   tags: ["Next.js", "Real-time", "Web App"],
  //   image: workfastImage,
  //   url: "https://workfast.ai/",
  // },
  {
    id: "furniture",
    category: "E-Commerce",
    title: "Furniture E-Commerce Platform",
    description:
      "A modern shopping platform with product discovery, customer accounts and a dedicated administration experience.",
    tags: ["E-Commerce", "React", "Dashboard"],
    image: furnitureImage,
    url: "https://furniture-frontend-xi.vercel.app/",
  },
  {
    id: "collab",
    category: "Digital Platform",
    title: "Collab Space",
    description:
      "A digital collaboration experience designed around modern interfaces and intuitive user interactions.",
    tags: ["Web App", "Responsive", "UI"],
    image: collabImage,
    url: "https://collab-space-hazel.vercel.app/",
  },
];

const ProjectCard = ({ project, index }) => {
  return (
    <Reveal delay={index * 0.1} className="h-full">

      <article className="group flex h-full flex-col overflow-hidden rounded-xl border border-slate-200/50 bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">

        {/* Project preview */}
        <a
          href={project.url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Visit ${project.title}`}
          className="relative block overflow-hidden bg-slate-100"
        >

          <img
            src={project.image}
            alt={`${project.title} interface preview`}
            loading="lazy"
            decoding="async"
            className="aspect-[16/10] w-full object-cover transition-transform duration-700 group-hover:scale-105"
          />

          <div className="absolute inset-0 bg-black/0 transition-colors duration-300 group-hover:bg-black/10" />

          <div className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-lg bg-white text-[#101828] shadow-sm transition-colors group-hover:bg-[#0055FF] group-hover:text-white">
            <ArrowUpRight size={17} />
          </div>

        </a>

        {/* Project information */}
        <div className="flex flex-1 flex-col p-4 sm:p-5 lg:p-6">

          <span className="text-[9px] font-bold uppercase tracking-[0.15em] text-[#0055FF] sm:text-[10px]">
            {project.category}
          </span>

          <h3 className="mt-2 text-lg font-bold leading-snug tracking-tight text-[#101828] lg:text-xl">
            {project.title}
          </h3>

          <p className="mt-2 text-xs leading-[1.8] text-[#64748B] sm:text-sm">
            {project.description}
          </p>

          {/* Technology tags */}
          <div className="mt-4 flex flex-wrap gap-1.5">

            {project.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-md bg-[#F5F7FA] px-2 py-1 text-[9px] font-medium text-slate-600 sm:text-[10px]"
              >
                {tag}
              </span>
            ))}

          </div>

          <div className="mt-auto pt-5">

            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group/link inline-flex items-center gap-2 text-xs font-semibold text-[#0055FF] sm:text-sm"
            >
              View Project

              <ArrowUpRight
                size={15}
                className="transition-transform group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5"
              />
            </a>

          </div>
        </div>
      </article>

    </Reveal>
  );
};

const FeaturedWork = () => {
  return (
    <section
      id="our-work"
      className="bg-[#F5F7FA] py-10 sm:py-16 lg:py-24"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8">

        <Reveal className="mb-6 flex flex-col items-start justify-between gap-4 sm:mb-10 lg:flex-row lg:items-end">

          <div>

            <span className="mb-3 inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.18em] text-[#0055FF] sm:text-xs">
              <span className="h-1.5 w-1.5 rounded-full bg-[#0055FF]" />
              Featured Work
            </span>

            <h2 className="max-w-[800px] text-[29px] font-bold leading-[1.15] tracking-[-0.035em] text-[#101828] sm:text-[38px] lg:text-[46px]">
              Ideas transformed into digital experiences.
            </h2>

            <p className="mt-3 max-w-[650px] text-xs leading-relaxed text-[#64748B] sm:text-sm">
              Explore selected projects showcasing modern
              digital experiences, practical solutions and
              thoughtful engineering.
            </p>

          </div>

          <Link
            to="/our-work"
            className="hidden shrink-0 items-center gap-2 rounded-lg border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-[#101828] transition hover:border-blue-200 hover:text-[#0055FF] lg:inline-flex"
          >
            View All Work
            <ArrowRight size={16} />
          </Link>

        </Reveal>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">

          {projects.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={index}
            />
          ))}

        </div>

        {/* Mobile view all button */}
        <div className="mt-6 lg:hidden">

          <Link
            to="/our-work"
            className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-[#101828] transition hover:text-[#0055FF] sm:mx-auto sm:w-fit"
          >
            View All Work
            <ArrowRight size={16} />
          </Link>

        </div>

      </div>
    </section>
  );
};

export default FeaturedWork;