
import React from "react";
import { Link } from "react-router-dom";
import {
  Monitor,
  ShoppingBag,
  Code2,
  Workflow,
  TrendingUp,
  Share2,
  ShieldCheck,
  ArrowRight,
  CheckCircle2,
  Globe,
  Database,
  Zap,
  LayoutDashboard,
  CreditCard,
} from "lucide-react";

import Reveal from "../../../components/common/Reveal";

const services = [
  {
    icon: Monitor,
    title: "Website Design & Development",
    description:
      "Modern, responsive and high-performing websites designed to establish your brand and convert visitors into customers.",
    path: "/services/website-development",
    preview: "website",
  },
  {
    icon: ShoppingBag,
    title: "E-Commerce Development",
    description:
      "Seamless online shopping experiences with secure payments, product management and scalable store architecture.",
    path: "/services/ecommerce-development",
    preview: "commerce",
  },
  {
    icon: Code2,
    title: "Custom Web Applications",
    description:
      "Powerful business applications built around your workflows, operational needs and long-term growth.",
    path: "/services/web-applications",
    preview: "application",
  },
  {
    icon: Workflow,
    title: "Automation & Integrations",
    description:
      "Connect your tools, simplify repetitive tasks and automate business processes with intelligent integrations.",
    path: "/services/automation",
    preview: "automation",
  },
  {
    icon: TrendingUp,
    title: "Digital Marketing & SEO",
    description:
      "Reach the right audience, improve search visibility and grow with measurable digital strategies.",
    path: "/services/digital-marketing",
  },
  {
    icon: Share2,
    title: "Social Media Management",
    description:
      "Build a consistent online presence and connect with your audience through meaningful content.",
    path: "/services/social-media",
  },
  {
    icon: ShieldCheck,
    title: "Maintenance & Support",
    description:
      "Keep your digital platforms secure, updated and reliable with ongoing technical support.",
    path: "/services/maintenance",
  },
];

const PreviewTag = ({ icon: Icon, children }) => (
  <div className="flex items-center gap-1.5 rounded border border-slate-200 bg-white px-2 py-1.5 text-[9px] font-medium text-slate-600 sm:text-[10px]">
    <Icon size={12} className="shrink-0 text-[#0055FF]" />
    {children}
  </div>
);

const ServicePreview = ({ type }) => {
  return (
    <div
      aria-hidden="true"
      className="mt-4 flex min-h-[80px] items-center overflow-hidden rounded-lg bg-[#F5F7FA] p-3 sm:min-h-[100px] sm:p-4"
    >

      {type === "website" && (
        <div className="flex w-full items-center gap-3">

          <div className="w-[45%] shrink-0 rounded-md border border-slate-200 bg-white p-2 shadow-sm">

            <div className="mb-2 flex gap-1">
              {[0, 1, 2].map((i) => (
                <span
                  key={i}
                  className="h-1 w-1 rounded-full bg-slate-300"
                />
              ))}
            </div>

            <div className="h-1.5 w-3/4 rounded bg-blue-200" />
            <div className="mt-1.5 h-1 w-full rounded bg-slate-200" />
            <div className="mt-1.5 h-1 w-2/3 rounded bg-slate-200" />

            <div className="mt-2 h-2 w-10 rounded-sm bg-[#0055FF]" />
          </div>

          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-1.5 text-[10px] font-semibold text-[#101828] sm:text-xs">
              <Globe size={14} className="shrink-0 text-[#0055FF]" />
              Responsive by design
            </div>

            <p className="mt-1 text-[9px] leading-relaxed text-slate-500 sm:text-[11px]">
              Built for every screen and device.
            </p>
          </div>
        </div>
      )}

      {type === "commerce" && (
        <div className="grid w-full grid-cols-1 gap-2 min-[360px]:grid-cols-2">

          <PreviewTag icon={ShoppingBag}>
            Product Management
          </PreviewTag>

          <PreviewTag icon={CreditCard}>
            Secure Payments
          </PreviewTag>

          <PreviewTag icon={LayoutDashboard}>
            Order Dashboard
          </PreviewTag>

          <PreviewTag icon={CheckCircle2}>
            Easy Checkout
          </PreviewTag>
        </div>
      )}

      {type === "application" && (
        <div className="flex w-full flex-wrap items-center justify-center gap-2">

          <PreviewTag icon={Monitor}>Frontend</PreviewTag>

          <ArrowRight size={13} className="text-slate-400" />

          <PreviewTag icon={Code2}>API</PreviewTag>

          <ArrowRight size={13} className="text-slate-400" />

          <PreviewTag icon={Database}>Database</PreviewTag>

        </div>
      )}

      {type === "automation" && (
        <div className="flex w-full flex-wrap items-center justify-center gap-2">

          <PreviewTag icon={Zap}>Trigger</PreviewTag>

          <ArrowRight size={13} className="text-slate-400" />

          <PreviewTag icon={Workflow}>Process</PreviewTag>

          <ArrowRight size={13} className="text-slate-400" />

          <PreviewTag icon={CheckCircle2}>Complete</PreviewTag>

        </div>
      )}
    </div>
  );
};

const ServiceCard = ({ item, index, compact = false }) => {
  const Icon = item.icon;

  return (
    <Reveal
      delay={(index % 3) * 0.08}
      className="h-full"
    >
      <article className="group flex h-full flex-col rounded-xl border border-slate-200/50 bg-white p-4 transition-all duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg sm:p-6 lg:p-7">

        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-50 text-[#0055FF] transition-colors group-hover:bg-[#0055FF] group-hover:text-white sm:h-12 sm:w-12">

          <Icon
            size={compact ? 20 : 23}
            strokeWidth={1.8}
          />
        </div>

        <h3 className="mt-4 text-base font-bold leading-snug tracking-tight text-[#101828] sm:text-lg lg:text-xl">
          {item.title}
        </h3>

        <p className="mt-2 text-xs leading-[1.8] text-[#64748B] sm:text-sm">
          {item.description}
        </p>

        {item.preview && (
          <ServicePreview type={item.preview} />
        )}

        <div className="mt-auto pt-5">
          <Link
            to={item.path}
            className="group/link inline-flex items-center gap-2 text-xs font-semibold text-[#0055FF] sm:text-sm"
          >
            Explore Service

            <ArrowRight
              size={15}
              className="transition-transform group-hover/link:translate-x-1"
            />
          </Link>
        </div>

      </article>
    </Reveal>
  );
};

const Services = () => {
  return (
    <section
      id="services"
      className="bg-[#F5F7FA] py-10 sm:py-16 lg:py-24"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8">

        <Reveal className="mb-6 sm:mb-10 w-full">

          <span className="mb-3 flex items-center justify-center gap-2 text-[10px] font-bold uppercase tracking-[0.18em] text-[#0055FF] sm:text-xs">
            <span className="h-1.5 w-1.5 rounded-full bg-[#0055FF]" />
            Our Services
          </span>

          <h2 className="max-w-[700px] text-[29px] font-bold leading-[1.15] tracking-[-0.035em] text-[#101828] sm:text-[38px] lg:text-[46px] text-center mx-auto">
            Digital capabilities. Real business impact.
          </h2>

        </Reveal>

        {/* Four main service cards */}
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-5">

          {services.slice(0, 4).map((item, index) => (
            <ServiceCard
              key={item.path}
              item={item}
              index={index}
            />
          ))}

        </div>

        {/* Three compact service cards */}
        <div className="mt-3 grid grid-cols-1 gap-3 sm:mt-5 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">

          {services.slice(4).map((item, index) => (
            <ServiceCard
              key={item.path}
              item={item}
              index={index}
              compact
            />
          ))}

        </div>

      </div>
    </section>
  );
};

export default Services;