
import React from "react";
import { Link } from "react-router-dom";
import {
  Monitor,
  ShoppingBag,
  Code2,
  Smartphone,
  CalendarDays,
  MessageCircle,
  LayoutDashboard,
  Workflow,
  Search,
  TrendingUp,
  Share2,
  ChartNoAxesCombined,
  ShieldCheck,
  Zap,
  Headphones,
  Layers,
  ArrowRight,
} from "lucide-react";

import Reveal from "../../../components/common/Reveal";

const expertiseGroups = [
  {
    number: "01",
    category: "Digital Engineering",
    title: "Design & Development",
    description:
      "Build modern digital experiences that combine thoughtful design with practical engineering.",
    items: [
      {
        icon: Monitor,
        title: "Website Design & Development",
        description: "Professional and responsive websites.",
      },
      {
        icon: ShoppingBag,
        title: "E-Commerce Development",
        description: "Connected online shopping experiences.",
      },
      {
        icon: Code2,
        title: "Custom Web Applications",
        description: "Applications built around your business.",
      },
      {
        icon: Smartphone,
        title: "Responsive UI Design",
        description: "Consistent experiences across devices.",
      },
    ],
  },
  {
    number: "02",
    category: "Business Operations",
    title: "Connected Business Solutions",
    description:
      "Simplify everyday operations with connected systems and intelligent business workflows.",
    items: [
      {
        icon: CalendarDays,
        title: "Appointment & Booking Systems",
        description: "Simplified scheduling and reservations.",
      },
      {
        icon: MessageCircle,
        title: "WhatsApp Automation",
        description: "Automated customer communication.",
      },
      {
        icon: LayoutDashboard,
        title: "Business Management Systems",
        description: "Tools for everyday business operations.",
      },
      {
        icon: Workflow,
        title: "API & System Integrations",
        description: "Connect applications and workflows.",
      },
    ],
  },
  {
    number: "03",
    category: "Online Visibility",
    title: "Digital Growth",
    description:
      "Improve online visibility, understand your audience and support meaningful business growth.",
    items: [
      {
        icon: Search,
        title: "Search Engine Optimization",
        description: "Improve organic search visibility.",
      },
      {
        icon: TrendingUp,
        title: "Digital Marketing",
        description: "Reach relevant audiences online.",
      },
      {
        icon: Share2,
        title: "Social Media Management",
        description: "Build a consistent digital presence.",
      },
      {
        icon: ChartNoAxesCombined,
        title: "Analytics & Tracking",
        description: "Understand performance and engagement.",
      },
    ],
  },
  {
    number: "04",
    category: "Continued Support",
    title: "Long-Term Reliability",
    description:
      "Build a strong digital foundation with ongoing improvements and dependable technical support.",
    items: [
      {
        icon: ShieldCheck,
        title: "Website Maintenance",
        description: "Keep digital platforms updated.",
      },
      {
        icon: Zap,
        title: "Performance Optimization",
        description: "Improve loading speed and efficiency.",
      },
      {
        icon: Headphones,
        title: "Technical Support",
        description: "Assistance when your business needs it.",
      },
      {
        icon: Layers,
        title: "Scalable Architecture",
        description: "Technology designed for future growth.",
      },
    ],
  },
];

const ExpertiseCard = ({ group }) => {
  return (
    <Reveal>
      <article className="grid items-center gap-4 rounded-xl bg-[#F5F7FA] p-4 sm:p-6 lg:grid-cols-[0.8fr_1.6fr] lg:gap-8 lg:rounded-2xl lg:p-8">

        {/* Category heading */}
        <div>
          <div className="flex items-center justify-between gap-2 lg:justify-start">

            <span className="text-xl font-bold tracking-tight text-[#0055FF] sm:text-2xl">
              {group.number}
            </span>

            <span className="text-[9px] font-medium uppercase tracking-wide text-slate-500 lg:hidden">
              {group.category}
            </span>
          </div>

          <h3 className="mt-2 text-lg font-bold leading-snug tracking-tight text-[#101828] sm:text-xl lg:text-2xl">
            {group.title}
          </h3>

          <p className="mt-3 hidden text-sm leading-[1.8] text-[#64748B] md:block">
            {group.description}
          </p>
        </div>

        {/* Desktop and tablet feature grid */}
        <div className="hidden grid-cols-2 gap-3 md:grid">
          {group.items.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="group flex items-start gap-2.5 rounded-lg border border-transparent bg-white p-4 transition hover:border-blue-200 hover:shadow-sm"
              >
                <Icon
                  size={17}
                  strokeWidth={1.8}
                  className="mt-0.5 shrink-0 text-[#0055FF]"
                />

                <div className="min-w-0">
                  <h4 className="text-xs font-semibold leading-snug text-[#101828] lg:text-sm">
                    {item.title}
                  </h4>

                  <p className="mt-1.5 text-[11px] leading-relaxed text-[#64748B] lg:text-xs">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Mobile feature list */}
        <ul className="space-y-3 md:hidden">
          {group.items.map((item) => (
            <li
              key={item.title}
              className="flex items-start gap-2.5"
            >
              <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-[#0055FF]" />

              <div className="min-w-0">
                <h4 className="text-xs font-semibold leading-relaxed text-[#101828]">
                  {item.title}
                </h4>

                <p className="mt-0.5 text-[11px] leading-relaxed text-[#64748B]">
                  {item.description}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </article>
    </Reveal>
  );
};

const Expertise = () => {
  return (
    <section
      id="expertise"
      className="bg-white py-10 sm:py-16 lg:py-24"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8">

        <Reveal className="mb-6 flex flex-col justify-between gap-4 sm:mb-10 lg:flex-row lg:items-end">
          <div>
            <span className="mb-3 inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.18em] text-[#0055FF] sm:text-xs">
              <span className="h-1.5 w-1.5 rounded-full bg-[#0055FF]" />
              Our Areas of Expertise
            </span>

            <h2 className="max-w-3xl text-[29px] font-bold leading-[1.15] tracking-[-0.035em] text-[#101828] sm:text-[38px] lg:text-[46px]">
              The right expertise for your digital journey.
            </h2>
          </div>

          <Link
            to="/services"
            className="hidden shrink-0 items-center gap-2 text-sm font-semibold text-[#0055FF] lg:inline-flex"
          >
            Explore All Services
            <ArrowRight size={16} />
          </Link>
        </Reveal>

        <div className="space-y-3 sm:space-y-5">
          {expertiseGroups.map((group) => (
            <ExpertiseCard
              key={group.number}
              group={group}
            />
          ))}
        </div>

        {/* Mobile CTA */}
        <div className="mt-5 lg:hidden">
          <Link
            to="/services"
            className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-blue-50 px-5 py-3 text-xs font-semibold text-[#0055FF] transition hover:bg-blue-100"
          >
            Explore All Capabilities
            <ArrowRight size={15} />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Expertise;