
import React from "react";
import { Link } from "react-router-dom";

import {
  FileText,
  RefreshCw,
  Truck,
  Cookie,
  ArrowRight,
} from "lucide-react";

import Reveal from "../../../../components/common/Reveal";

import { policyLinks } from "../privacyData";

const icons = [
  FileText,
  RefreshCw,
  Truck,
  Cookie,
];

const RelatedPolicies = () => {
  const related = policyLinks.filter(
    (item) => item.path !== "/privacy-policy"
  );

  return (
    <section className="no-print bg-[#F0F2F5] py-10 sm:py-16">

      <div className="mx-auto max-w-[1360px] px-5 sm:px-8">

        <div className="mb-6 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">

          <Reveal>

            <span className="text-[10px] font-bold uppercase tracking-wider text-[#0055FF]">

              Related Governance

            </span>

            <h2 className="mt-3 text-[26px] font-bold tracking-tight text-[#101828] sm:text-[34px]">

              Explore Companion Policy Documents

            </h2>

          </Reveal>

          <Link
            to="/contact"
            state={{
              service: "General Enquiry",
              requirement: "Data Processing Agreement",
              subject: "Request Data Processing Agreement",
            }}
            className="inline-flex items-center gap-2 text-xs font-semibold text-[#0055FF]"
          >

            Request Data Processing Agreement

            <ArrowRight size={15} />

          </Link>

        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">

          {related.map((item, index) => {
            const Icon = icons[index];

            return (
              <Reveal
                key={item.path}
                delay={index * 0.07}
                className="h-full"
              >

                <article className="group flex h-full min-w-0 flex-col rounded-xl border border-slate-200/40 bg-white p-5 transition-all hover:border-blue-200 hover:shadow-md">

                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-50 text-[#0055FF]">

                    <Icon size={21} />

                  </div>

                  <h3 className="mt-4 text-sm font-bold text-[#101828]">

                    {item.title}

                  </h3>

                  <p className="mt-2 text-xs leading-[1.8] text-[#64748B]">

                    {item.description}

                  </p>

                  <div className="mt-auto pt-4">

                    <Link
                      to={item.path}
                      className="inline-flex min-h-[40px] items-center gap-2 text-xs font-semibold text-[#0055FF]"
                    >

                      Read Policy

                      <ArrowRight
                        size={14}
                        className="transition-transform group-hover:translate-x-1"
                      />

                    </Link>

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

export default RelatedPolicies;