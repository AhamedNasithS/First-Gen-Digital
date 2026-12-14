
import React, { useState, useId } from "react";
import { Link } from "react-router-dom";
import {
  Search,
  Layers,
  PenTool,
  Code2,
  ShieldCheck,
  Rocket,
  RefreshCw,
  Plus,
  Minus,
  ArrowRight,
  CheckCircle2,
  MessageSquare,
} from "lucide-react";

import {
  motion,
  AnimatePresence,
  useReducedMotion,
} from "framer-motion";

import Reveal from "../../../../../components/common/Reveal";

const processSteps = [
  {
    icon: Search,
    title: "Discovery & Requirement Analysis",
    summary: "Understand your business requirements.",
    description:
      "We discuss your business operations, existing challenges, users and functional requirements to establish a clear project direction.",
    deliverables: [
      "Business requirement analysis",
      "User and workflow identification",
      "Initial project scope",
    ],
  },
  {
    icon: Layers,
    title: "Technical Planning & Architecture",
    summary: "Define the application foundation.",
    description:
      "We plan the application modules, database structure, API architecture and technical approach based on the approved requirements.",
    deliverables: [
      "Application architecture",
      "Module and data planning",
      "Technical development roadmap",
    ],
  },
  {
    icon: PenTool,
    title: "UI/UX Design & Prototyping",
    summary: "Design intuitive application interfaces.",
    description:
      "We create responsive interface designs, navigation structures and interaction flows for review before development.",
    deliverables: [
      "Application interface designs",
      "Responsive layouts",
      "Workflow and interaction prototypes",
    ],
  },
  {
    icon: Code2,
    title: "Frontend & Backend Development",
    summary: "Build the application functionality.",
    description:
      "Approved designs and requirements are transformed into functional application modules, APIs, database operations and connected services.",
    deliverables: [
      "Frontend application development",
      "Backend APIs and business logic",
      "Required integrations",
    ],
  },
  {
    icon: ShieldCheck,
    title: "Testing & Quality Assurance",
    summary: "Review functionality and reliability.",
    description:
      "We test agreed application workflows, user permissions, validation, responsive interfaces and integration behaviour.",
    deliverables: [
      "Functional application testing",
      "Issue resolution and review",
      "Customer acceptance review",
    ],
  },
  {
    icon: Rocket,
    title: "Deployment & Handover",
    summary: "Prepare the application for launch.",
    description:
      "We configure the agreed production environment, deploy the application and complete the documented project handover.",
    deliverables: [
      "Production deployment",
      "Configuration documentation",
      "Application handover",
    ],
  },
  {
    icon: RefreshCw,
    title: "Maintenance & Continuous Improvement",
    summary: "Support ongoing application requirements.",
    description:
      "Based on the selected support arrangement, we can provide software updates, technical assistance and future functionality improvements.",
    deliverables: [
      "Agreed technical support",
      "Maintenance arrangements",
      "Future enhancement planning",
    ],
  },
];

const ApplicationProcess = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const processId = useId();
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="application-process"
      className="bg-white py-10 sm:py-16 lg:py-24"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8">

        <Reveal className="mb-7 max-w-3xl sm:mb-10">

          <span className="mb-3 inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.18em] text-[#0055FF] sm:text-xs">
            <span className="h-1.5 w-1.5 rounded-full bg-[#0055FF]" />
            Our Development Process
          </span>

          <h2 className="text-[29px] font-bold leading-[1.15] tracking-[-0.035em] text-[#101828] sm:text-[38px] lg:text-[46px]">
            A structured approach to custom software development.
          </h2>

          <p className="mt-4 text-sm leading-[1.8] text-[#64748B] sm:text-base">
            From requirement discovery to deployment,
            our development approach focuses on clear
            milestones, collaboration and practical deliverables.
          </p>

        </Reveal>

        {/* Process accordion */}
        <div className="space-y-2.5 sm:space-y-3">

          {processSteps.map((step, index) => {
            const Icon = step.icon;
            const isOpen = activeIndex === index;

            const buttonId = `${processId}-button-${index}`;
            const panelId = `${processId}-panel-${index}`;

            return (
              <Reveal key={step.title}>

                <article
                  className={`overflow-hidden rounded-lg border transition-colors sm:rounded-xl ${
                    isOpen
                      ? "border-blue-200 bg-blue-50/30"
                      : "border-slate-200/60 bg-[#F5F7FA]"
                  }`}
                >

                  <h3>

                    <button
                      id={buttonId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() =>
                        setActiveIndex((previous) =>
                          previous === index ? null : index
                        )
                      }
                      className="flex min-h-[64px] w-full items-center gap-3 p-3.5 text-left sm:gap-5 sm:p-5"
                    >

                      <div
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-xs font-bold sm:h-11 sm:w-11 sm:text-sm ${
                          isOpen
                            ? "bg-[#0055FF] text-white"
                            : "bg-blue-100/60 text-[#0055FF]"
                        }`}
                      >
                        {String(index + 1).padStart(2, "0")}
                      </div>

                      <div className="min-w-0 flex-1">

                        <span className="block text-xs font-bold leading-snug text-[#101828] sm:text-base">

                          {step.title}

                        </span>

                        <span className="mt-1 block text-[11px] leading-relaxed text-[#64748B] lg:hidden">

                          {step.summary}

                        </span>

                      </div>

                      <span className="hidden w-[32%] text-xs leading-relaxed text-slate-500 lg:block">

                        {step.summary}

                      </span>

                      <Icon
                        size={18}
                        className="hidden shrink-0 text-[#0055FF] sm:block"
                      />

                      <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-white text-[#0055FF]">

                        {isOpen ? (
                          <Minus size={16} />
                        ) : (
                          <Plus size={16} />
                        )}

                      </div>

                    </button>

                  </h3>

                  <div
                    id={panelId}
                    aria-labelledby={buttonId}
                    aria-hidden={!isOpen}
                  >

                    <AnimatePresence initial={false}>

                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{
                            duration: reduceMotion ? 0 : 0.3,
                          }}
                          className="overflow-hidden"
                        >

                          <div className="grid gap-4 border-t border-blue-100 px-4 py-5 sm:px-6 lg:grid-cols-2 lg:gap-10 lg:pl-20">

                            <p className="text-xs leading-[1.85] text-[#64748B] sm:text-sm">

                              {step.description}

                            </p>

                            <div>

                              <h4 className="text-[10px] font-bold uppercase tracking-wider text-[#0055FF]">

                                Key Deliverables

                              </h4>

                              <ul className="mt-3 space-y-2">

                                {step.deliverables.map((item) => (
                                  <li
                                    key={item}
                                    className="flex items-start gap-2 text-xs leading-relaxed text-[#475467]"
                                  >

                                    <CheckCircle2
                                      size={14}
                                      className="mt-0.5 shrink-0 text-[#0055FF]"
                                    />

                                    {item}

                                  </li>
                                ))}

                              </ul>

                            </div>

                          </div>

                        </motion.div>
                      )}

                    </AnimatePresence>

                  </div>

                </article>

              </Reveal>
            );
          })}

        </div>

        {/* Communication commitments */}
        <Reveal className="mt-7">

          <div className="grid gap-3 sm:grid-cols-2 sm:gap-4">

            <div className="rounded-xl border border-slate-100 bg-[#F5F7FA] p-4 sm:p-6">

              <MessageSquare
                size={22}
                className="text-[#0055FF]"
              />

              <h3 className="mt-3 text-sm font-bold text-[#101828]">
                Clear Project Communication
              </h3>

              <p className="mt-2 text-xs leading-[1.8] text-[#64748B]">
                Regular discussions and meaningful updates
                throughout the agreed development stages.
              </p>

            </div>

            <div className="rounded-xl border border-slate-100 bg-[#F5F7FA] p-4 sm:p-6">

              <Layers
                size={22}
                className="text-[#0055FF]"
              />

              <h3 className="mt-3 text-sm font-bold text-[#101828]">
                Flexible Development Planning
              </h3>

              <p className="mt-2 text-xs leading-[1.8] text-[#64748B]">
                Development milestones and timelines based
                on application complexity and requirements.
              </p>

            </div>

          </div>

        </Reveal>

        <Reveal className="mt-6 text-center">

          <Link
            to="/contact"
            state={{
              service: "Custom Web Applications",
              requirement: "Project Planning",
            }}
            className="group inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-[#0055FF]"
          >

            Plan Your Application

            <ArrowRight
              size={16}
              className="transition-transform group-hover:translate-x-1"
            />

          </Link>

        </Reveal>

      </div>
    </section>
  );
};

export default ApplicationProcess;