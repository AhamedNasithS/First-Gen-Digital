
import React from "react";
import {
  AlertCircle,
  CheckCircle2,
} from "lucide-react";

import Reveal from "../../../../../components/common/Reveal";

const challenges = [
  {
    challenge: "Disconnected business tools",
    description:
      "Information is scattered across spreadsheets, applications and separate systems.",
    solution: "Connected business applications",
    outcome:
      "Bring relevant business processes and information into a centralized application.",
  },
  {
    challenge: "Manual and repetitive processes",
    description:
      "Teams spend valuable time repeating routine administrative and operational tasks.",
    solution: "Automated business workflows",
    outcome:
      "Simplify repetitive activities through configured automation and connected workflows.",
  },
  {
    challenge: "Limited operational visibility",
    description:
      "Important business information is difficult to access, organize and understand.",
    solution: "Centralized business dashboards",
    outcome:
      "Provide structured access to relevant operational information, reports and activity.",
  },
  {
    challenge: "Rigid software functionality",
    description:
      "Existing software requires your team to adapt to features that do not fit your operations.",
    solution: "Business-specific functionality",
    outcome:
      "Develop application modules and features around your actual business requirements.",
  },
  {
    challenge: "Fragmented customer information",
    description:
      "Customer enquiries, records and communication are managed across disconnected channels.",
    solution: "Organized customer management",
    outcome:
      "Create structured customer records and connected communication workflows.",
  },
  {
    challenge: "Difficulty scaling operations",
    description:
      "Existing tools become harder to manage as business processes and requirements expand.",
    solution: "Flexible software architecture",
    outcome:
      "Build maintainable application foundations that support future functionality and improvements.",
  },
];

const BusinessChallenges = () => {
  return (
    <section
      id="business-challenges"
      className="bg-white py-10 sm:py-16 lg:py-24"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8">

        <Reveal className="mb-7 max-w-3xl sm:mb-10">

          <span className="mb-3 inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.18em] text-[#0055FF] sm:text-xs">

            <span className="h-1.5 w-1.5 rounded-full bg-[#0055FF]" />

            Why Custom Software?

          </span>

          <h2 className="text-[29px] font-bold leading-[1.15] tracking-[-0.035em] text-[#101828] sm:text-[38px] lg:text-[46px]">

            Your business shouldn't have to adapt to the
            limitations of your software.

          </h2>

          <p className="mt-4 text-sm leading-[1.8] text-[#64748B] sm:text-base">

            Every business operates differently.
            Custom applications help address specific
            challenges instead of forcing your operations
            into predefined software limitations.

          </p>

        </Reveal>

        {/* Challenge and solution cards */}
        <div className="grid grid-cols-1 gap-3 lg:grid-cols-2 lg:gap-5">

          {challenges.map((item, index) => (
            <Reveal
              key={item.challenge}
              delay={(index % 2) * 0.08}
              className="h-full"
            >

              <article className="group h-full rounded-xl border border-slate-200/50 bg-[#F5F7FA] p-4 transition-all hover:border-blue-200 hover:shadow-md sm:p-6">

                {/* Challenge */}
                <div>

                  <span className="inline-flex items-center gap-1.5 text-[9px] font-bold uppercase tracking-wider text-red-600 sm:text-[10px]">

                    <AlertCircle size={13} />

                    The Challenge

                  </span>

                  <h3 className="mt-2 text-sm font-bold leading-snug text-[#101828] sm:text-lg">
                    {item.challenge}
                  </h3>

                  <p className="mt-2 text-xs leading-[1.8] text-[#64748B] sm:text-sm">
                    {item.description}
                  </p>

                </div>

                {/* Solution */}
                <div className="mt-5 border-t border-slate-200 pt-4">

                  <span className="inline-flex items-center gap-1.5 text-[9px] font-bold uppercase tracking-wider text-[#0055FF] sm:text-[10px]">

                    <CheckCircle2 size={14} />

                    The Solution

                  </span>

                  <h4 className="mt-2 text-sm font-semibold text-[#101828] sm:text-base">
                    {item.solution}
                  </h4>

                  <p className="mt-2 text-xs leading-[1.8] text-[#64748B] sm:text-sm">
                    {item.outcome}
                  </p>

                </div>

              </article>

            </Reveal>
          ))}

        </div>

      </div>
    </section>
  );
};

export default BusinessChallenges;