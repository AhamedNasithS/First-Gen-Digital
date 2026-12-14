
import React from "react";

import {
  ShieldCheck,
  BarChart3,
  Megaphone,
  Lock,
  Settings2,
} from "lucide-react";

import Reveal from "../../../../components/common/Reveal";
import { cookieCategories } from "../cookieData";

const icons = {
  shield: ShieldCheck,
  analytics: BarChart3,
  marketing: Megaphone,
};

const CookieOverview = () => {
  return (
    <section className="no-print bg-[#F0F2F5] py-6 sm:py-8">
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8">

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">

          {cookieCategories.map((item, index) => {
            const Icon = icons[item.icon];

            return (
              <Reveal
                key={item.id}
                delay={index * 0.08}
                className="h-full"
              >
                <article className="flex h-full min-w-0 flex-col rounded-xl border border-slate-200/50 bg-white p-4 sm:p-6">

                  <div className="flex items-start gap-3">

                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-[#0055FF]">
                      <Icon size={23} strokeWidth={1.8} />
                    </div>

                    <div className="min-w-0">
                      <h2 className="text-sm font-bold leading-snug text-[#101828] sm:text-base">
                        {item.title}
                      </h2>

                      <p className="mt-2 text-xs leading-[1.85] text-[#64748B]">
                        {item.description}
                      </p>
                    </div>

                  </div>

                  <div className="mt-auto pt-5">
                    <div className="flex items-center gap-2 border-t border-slate-100 pt-3 text-xs font-semibold text-[#0055FF]">

                      {item.required ? (
                        <Lock size={14} />
                      ) : (
                        <Settings2 size={14} />
                      )}

                      {item.required
                        ? "Always enabled"
                        : "Optional preference"}

                    </div>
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

export default CookieOverview;