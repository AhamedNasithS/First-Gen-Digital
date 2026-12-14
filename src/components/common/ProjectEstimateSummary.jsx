
import React from "react";
import {
  Calculator,
  CheckCircle2,
  ShieldCheck,
} from "lucide-react";

const formatPrice = (value) =>
  new Intl.NumberFormat("en-IN").format(value);

const ProjectEstimateSummary = ({ estimate }) => {
  if (!estimate) return null;

  return (
    <div className="rounded-xl border border-blue-100 bg-blue-50/40 p-4 sm:p-6">

      <div className="flex items-center gap-3">

        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-100 text-[#0055FF]">
          <Calculator size={22} />
        </div>

        <div>

          <h3 className="text-sm font-bold text-[#101828] sm:text-base">
            Your Selected Project
          </h3>

          <p className="mt-1 text-xs text-slate-500">
            Project estimate summary
          </p>

        </div>

      </div>

      <div className="mt-5 flex items-start justify-between gap-3">

        <h4 className="text-sm font-semibold text-[#101828]">
          {estimate.projectName}
        </h4>

        <span className="shrink-0 text-sm font-semibold text-[#101828]">
          ₹{formatPrice(estimate.basePrice)}
        </span>

      </div>

      {estimate.addons?.length > 0 && (
        <div className="mt-4 border-t border-blue-100 pt-4">

          <p className="mb-3 text-[10px] font-bold uppercase tracking-wider text-slate-500">
            Selected Additional Features
          </p>

          <div className="space-y-3">

            {estimate.addons.map((addon) => (
              <div
                key={addon.id}
                className="flex items-start gap-2"
              >

                <CheckCircle2
                  size={15}
                  className="mt-0.5 shrink-0 text-[#0055FF]"
                />

                <span className="min-w-0 flex-1 text-xs leading-relaxed text-[#475467]">
                  {addon.name}
                </span>

                <span className="shrink-0 text-xs font-semibold text-[#101828]">
                  ₹{formatPrice(addon.price)}
                </span>

              </div>
            ))}

          </div>

        </div>
      )}

      <div className="mt-5 border-t border-blue-100 pt-4">

        <p className="text-xs text-slate-500">
          Estimated Development Cost
        </p>

        <h4 className="mt-2 text-3xl font-bold tracking-tight text-[#0055FF]">
          ₹{formatPrice(estimate.developmentTotal)}
        </h4>

        <p className="mt-1 text-[10px] text-slate-500">
          One-time development investment
        </p>

      </div>

      {estimate.maintenance && (
        <div className="mt-4 rounded-lg bg-white p-3.5">

          <div className="flex items-center gap-2">

            <ShieldCheck
              size={17}
              className="text-[#0055FF]"
            />

            <h4 className="text-xs font-bold text-[#101828]">
              {estimate.maintenance.name}
            </h4>

          </div>

          <p className="mt-2 text-sm font-semibold text-[#101828]">

            ₹{formatPrice(estimate.maintenance.amount)}

            <span className="ml-1 text-xs font-medium text-slate-500">

              /{" "}
              {estimate.maintenance.billingCycle === "annual"
                ? "year"
                : "month"}

            </span>

          </p>

        </div>
      )}

      {estimate.notes && (
        <div className="mt-4 border-t border-blue-100 pt-4">

          <h4 className="text-xs font-semibold text-[#101828]">
            Additional Requirements
          </h4>

          <p className="mt-2 whitespace-pre-wrap break-words text-xs leading-relaxed text-[#475467]">
            {estimate.notes}
          </p>

        </div>
      )}

      <p className="mt-4 text-[10px] leading-relaxed text-slate-500">
        Indicative estimate only. Final pricing will be
        confirmed through the commercial proposal.
      </p>

    </div>
  );
};

export default ProjectEstimateSummary;