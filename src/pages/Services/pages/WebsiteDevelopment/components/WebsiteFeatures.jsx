
import React from "react";
import {
  PenTool,
  Smartphone,
  Search,
  FileText,
  Users,
  Zap,
  Workflow,
  BarChart3,
  ShieldCheck,
  Accessibility,
  Layers,
  Cloud,
  Info,
} from "lucide-react";

import Reveal from "../../../../../components/common/Reveal";

const features = [
  {
    icon: PenTool,
    title: "Custom UI/UX Design",
    description:
      "Thoughtful interfaces aligned with your business identity and customer expectations.",
  },
  {
    icon: Smartphone,
    title: "Mobile Responsive Design",
    description:
      "Flexible layouts optimized for mobile, tablet and desktop experiences.",
  },
  {
    icon: Search,
    title: "SEO-Friendly Architecture",
    description:
      "Semantic structure, metadata and technical foundations for search visibility.",
  },
  {
    icon: FileText,
    title: "Content Management",
    description:
      "Manage and update website content through suitable administration tools.",
  },
  {
    icon: Users,
    title: "Lead Generation Forms",
    description:
      "Customer enquiry forms, contact actions and conversion-focused interfaces.",
  },
  {
    icon: Zap,
    title: "Performance Optimization",
    description:
      "Optimized assets, efficient rendering and thoughtful loading strategies.",
  },
  {
    icon: Workflow,
    title: "Third-Party Integrations",
    description:
      "Connect supported business tools, platforms and external services.",
  },
  {
    icon: BarChart3,
    title: "Analytics & Tracking",
    description:
      "Google Analytics and event tracking based on your business requirements.",
  },
  {
    icon: ShieldCheck,
    title: "Security Best Practices",
    description:
      "Secure development practices, input validation and appropriate data handling.",
  },
  {
    icon: Accessibility,
    title: "Website Accessibility",
    description:
      "Accessible navigation, readable content and thoughtful interaction design.",
  },
  {
    icon: Layers,
    title: "Scalable Development",
    description:
      "Reusable components and maintainable architecture for future improvements.",
  },
  {
    icon: Cloud,
    title: "Deployment & Support",
    description:
      "Website deployment, launch assistance and optional ongoing maintenance.",
  },
];

const WebsiteFeatures = () => {
  return (
    <section
      id="website-features"
      className="bg-white py-10 sm:py-16 lg:py-24"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8">

        <Reveal className="mb-6 max-w-2xl sm:mb-10">

          <span className="mb-3 inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.18em] text-[#0055FF] sm:text-xs">
            <span className="h-1.5 w-1.5 rounded-full bg-[#0055FF]" />
            Website Features
          </span>

          <h2 className="text-[29px] font-bold leading-[1.15] tracking-[-0.035em] text-[#101828] sm:text-[38px] lg:text-[46px]">
            Everything that goes into a professional website.
          </h2>

          <p className="mt-4 text-sm leading-[1.8] text-[#64748B] sm:text-base">
            A strong digital foundation combines thoughtful
            design, practical functionality and reliable
            development.
          </p>

        </Reveal>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3 lg:gap-5">

          {features.map((feature, index) => {
            const Icon = feature.icon;

            return (
              <Reveal
                key={feature.title}
                delay={(index % 3) * 0.07}
                className="h-full"
              >

                <article className="group flex h-full items-start gap-3 rounded-xl border border-slate-200/40 bg-[#F5F7FA] p-4 transition-all duration-300 hover:border-blue-200 hover:bg-white hover:shadow-md sm:flex-col sm:gap-0 sm:p-5 lg:p-6">

                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-[#0055FF] transition-colors group-hover:bg-[#0055FF] group-hover:text-white sm:h-11 sm:w-11">

                    <Icon size={21} strokeWidth={1.8} />

                  </div>

                  <div className="min-w-0 sm:mt-4">

                    <h3 className="text-sm font-bold leading-snug text-[#101828] sm:text-base">
                      {feature.title}
                    </h3>

                    <p className="mt-2 text-xs leading-[1.8] text-[#64748B] sm:text-sm">
                      {feature.description}
                    </p>

                  </div>

                </article>
              </Reveal>
            );
          })}

        </div>

        <Reveal className="mt-6">
          <div className="flex items-start gap-2 rounded-lg bg-blue-50/60 p-3 text-xs leading-relaxed text-slate-600 sm:p-4">

            <Info size={16} className="shrink-0 text-[#0055FF]" />

            Features are selected based on your website
            package, project scope and specific business
            requirements.

          </div>
        </Reveal>

      </div>
    </section>
  );
};

export default WebsiteFeatures;