
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Calculator,
  CheckCircle2,
  Circle,
  ArrowRight,
  RotateCcw,
  Info,
  ShieldCheck,
} from "lucide-react";

import Reveal from "../../../components/common/Reveal";

import {
  projectFoundations,
  addons,
  maintenanceOptions,
  includedAddonsByProject,
  getMaintenancePrice,
  ANNUAL_MAINTENANCE_DISCOUNT,
  formatPrice,
} from "../PricingData";

const DEFAULT_PROJECT = "professional-website";

const EstimatorStep = ({
  number,
  title,
  description,
  children,
}) => (
  <div className="rounded-xl border border-slate-200/60 bg-white p-4 sm:p-6">

    <div className="flex items-start gap-3">

      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#0055FF] text-[11px] font-bold text-white">
        {number}
      </span>

      <div className="min-w-0">

        <h3 className="text-sm font-bold text-[#101828] sm:text-lg">
          {title}
        </h3>

        {description && (
          <p className="mt-1.5 text-xs leading-relaxed text-[#64748B]">
            {description}
          </p>
        )}

      </div>

    </div>

    <div className="mt-5">
      {children}
    </div>

  </div>
);

const SummaryRow = ({ label, value, strong }) => (
  <div className="flex items-start justify-between gap-4">

    <span
      className={`min-w-0 text-xs leading-relaxed ${
        strong
          ? "font-semibold text-[#101828]"
          : "text-[#64748B]"
      }`}
    >
      {label}
    </span>

    <span className="shrink-0 text-right text-xs font-semibold tabular-nums text-[#101828]">
      {value}
    </span>

  </div>
);

const ProjectEstimator = () => {
  const navigate = useNavigate();

  const [projectId, setProjectId] =
    useState(DEFAULT_PROJECT);

  const [selectedAddonIds, setSelectedAddonIds] =
    useState([]);

  const [maintenanceId, setMaintenanceId] =
    useState("none");

  const [billingCycle, setBillingCycle] =
    useState("monthly");

  const [notes, setNotes] = useState("");

  // Selected project foundation
  const selectedProject = projectFoundations.find(
    (project) => project.id === projectId
  );

  // Features already included in the selected project
  const includedAddonIds =
    includedAddonsByProject[projectId] || [];

  // Derive valid chargeable add-ons
  const selectedAddons = addons.filter(
    (addon) =>
      selectedAddonIds.includes(addon.id) &&
      !includedAddonIds.includes(addon.id)
  );

  const selectedMaintenance =
    maintenanceOptions.find(
      (plan) => plan.id === maintenanceId
    );

  // Calculate costs
  const basePrice = selectedProject?.price || 0;

  const addonTotal = selectedAddons.reduce(
    (total, addon) => total + addon.price,
    0
  );

  const developmentTotal = basePrice + addonTotal;

  const recurringTotal = selectedMaintenance
    ? getMaintenancePrice(
        selectedMaintenance.price,
        billingCycle
      )
    : 0;

  const combinedEstimate =
    developmentTotal + recurringTotal;

  const billingLabel =
    billingCycle === "annual" ? "year" : "month";

  // Project selection
  const handleProjectChange = (id) => {
    setProjectId(id);

    const nextIncluded =
      includedAddonsByProject[id] || [];

    setSelectedAddonIds((previous) =>
      previous.filter(
        (addonId) => !nextIncluded.includes(addonId)
      )
    );
  };

  // Add-on selection
  const handleAddonToggle = (id) => {
    if (includedAddonIds.includes(id)) {
      return;
    }

    setSelectedAddonIds((previous) =>
      previous.includes(id)
        ? previous.filter((addonId) => addonId !== id)
        : [...previous, id]
    );
  };

  const handleReset = () => {
    setProjectId(DEFAULT_PROJECT);
    setSelectedAddonIds([]);
    setMaintenanceId("none");
    setBillingCycle("monthly");
    setNotes("");
  };

  // Forward estimate to our existing Contact page
  const handleContinue = () => {
    if (!selectedProject) return;

    const estimate = {
      projectId: selectedProject.id,
      projectName: selectedProject.name,
      basePrice,
      addons: selectedAddons.map((addon) => ({
        id: addon.id,
        name: addon.name,
        price: addon.price,
      })),
      addonTotal,
      developmentTotal,
      maintenance: selectedMaintenance
        ? {
            id: selectedMaintenance.id,
            name: selectedMaintenance.name,
            monthlyPrice: selectedMaintenance.price,
            billingCycle,
            amount: recurringTotal,
          }
        : null,
      combinedEstimate,
      notes: notes.trim(),
    };

    const enquiryMessage = [
      "Project Estimate Request",
      `Project: ${selectedProject.name}`,
      `Base Price: ₹${formatPrice(basePrice)}`,

      selectedAddons.length > 0
        ? `Additional Features: ${selectedAddons
            .map(
              (addon) =>
                `${addon.name} (₹${formatPrice(
                  addon.price
                )})`
            )
            .join(", ")}`
        : "Additional Features: None",

      `Estimated Development: ₹${formatPrice(
        developmentTotal
      )}`,

      selectedMaintenance
        ? `Maintenance: ${
            selectedMaintenance.name
          } — ₹${formatPrice(
            recurringTotal
          )}/${billingLabel}`
        : "Maintenance: Not selected",

      notes.trim()
        ? `Additional Requirements: ${notes.trim()}`
        : "",

      "Subject to final project scope and proposal.",
    ]
      .filter(Boolean)
      .join("\n");

    navigate("/contact", {
      state: {
        service: selectedProject.name,
        package: selectedProject.name,
        estimatedPrice: formatPrice(developmentTotal),
        billingCycle: "one-time",
        requirement: "Customized Project Estimate",
        requestType: "Project Estimate",
        message: enquiryMessage,
        estimate,
      },
    });
  };

  return (
    <section
      id="project-estimator"
      className="scroll-mt-24 bg-[#F5F7FA] py-10 sm:py-16 lg:py-24"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8">

        {/* Section heading */}
        <Reveal className="mb-7 max-w-3xl sm:mb-10 mx-auto">

          <span className="mb-3 flex justify-center items-center gap-2 text-[10px] font-bold uppercase tracking-[0.18em] text-[#0055FF] sm:text-xs">
            <span className="h-1.5 w-1.5 rounded-full bg-[#0055FF]" />
            Interactive Project Estimator
          </span>

          <h2 className="text-[29px] font-bold leading-[1.15] tracking-[-0.035em] text-[#101828] sm:text-[38px] lg:text-[46px] text-center">
            Build an initial estimate for your project.
          </h2>

          <p className="mt-4 text-sm leading-[1.8] text-[#64748B] sm:text-base text-center">
            Choose your project foundation, additional
            functionality and ongoing support requirements
            to understand your estimated investment.
          </p>

        </Reveal>

        <div className="grid min-w-0 items-start gap-5 lg:grid-cols-[1.3fr_0.7fr] lg:gap-8">

          {/* Left: Estimator configuration */}
          <div className="min-w-0 space-y-4">

            {/* Step 1 */}
            <Reveal>

              <EstimatorStep
                number="01"
                title="Select Project Foundation"
                description="Choose the type of digital platform you need."
              >

                <fieldset className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">

                  <legend className="sr-only">
                    Project foundation
                  </legend>

                  {projectFoundations.map((project) => {
                    const active = projectId === project.id;

                    return (
                      <label
                        key={project.id}
                        className={`relative block cursor-pointer rounded-lg border p-3.5 transition-all focus-within:ring-2 focus-within:ring-blue-300 sm:p-4 ${
                          active
                            ? "border-[#0055FF] bg-blue-50/60"
                            : "border-slate-200 bg-[#F5F7FA] hover:border-blue-300"
                        }`}
                      >

                        <input
                          type="radio"
                          name="project-foundation"
                          value={project.id}
                          checked={active}
                          onChange={() =>
                            handleProjectChange(project.id)
                          }
                          className="sr-only"
                        />

                        <div className="flex items-start justify-between gap-3">

                          <h4 className="text-xs font-bold leading-snug text-[#101828] sm:text-sm">
                            {project.name}
                          </h4>

                          {active ? (
                            <CheckCircle2
                              size={17}
                              className="shrink-0 text-[#0055FF]"
                            />
                          ) : (
                            <Circle
                              size={17}
                              className="shrink-0 text-slate-300"
                            />
                          )}

                        </div>

                        <p className="mt-2 text-sm font-bold text-[#0055FF]">
                          ₹{formatPrice(project.price)}
                        </p>

                        <p className="mt-2 text-[10px] leading-relaxed text-slate-500">
                          Starting development cost
                        </p>

                      </label>
                    );
                  })}

                </fieldset>

              </EstimatorStep>

            </Reveal>

            {/* Step 2 */}
            <Reveal>

              <EstimatorStep
                number="02"
                title="Add Additional Functionality"
                description="Select optional capabilities for your project."
              >

                <div className="divide-y divide-slate-100">

                  {addons.map((addon) => {
                    const isIncluded =
                      includedAddonIds.includes(addon.id);

                    const isSelected =
                      selectedAddonIds.includes(addon.id);

                    return (
                      <label
                        key={addon.id}
                        className={`flex min-w-0 items-start gap-3 py-3.5 ${
                          isIncluded
                            ? "cursor-default"
                            : "cursor-pointer"
                        }`}
                      >

                        <input
                          type="checkbox"
                          checked={isIncluded || isSelected}
                          disabled={isIncluded}
                          onChange={() =>
                            handleAddonToggle(addon.id)
                          }
                          className="mt-0.5 h-4 w-4 shrink-0 cursor-pointer rounded accent-[#0055FF] disabled:cursor-default"
                        />

                        <div className="min-w-0 flex-1">

                          <h4 className="text-xs font-semibold leading-relaxed text-[#101828] sm:text-sm">
                            {addon.name}
                          </h4>

                          <p className="mt-1.5 text-[11px] leading-relaxed text-slate-500">
                            {addon.description}
                          </p>

                        </div>

                        <div className="shrink-0 text-right">

                          {isIncluded ? (
                            <span className="rounded bg-emerald-50 px-2 py-1 text-[9px] font-semibold text-emerald-700">
                              Included
                            </span>
                          ) : (
                            <span className="text-xs font-bold tabular-nums text-[#101828]">
                              + ₹{formatPrice(addon.price)}
                            </span>
                          )}

                        </div>

                      </label>
                    );
                  })}

                </div>

                <div className="mt-3 flex items-center justify-between gap-3 rounded-lg bg-[#F5F7FA] p-3">

                  <span className="text-xs font-medium text-slate-600">
                    {selectedAddons.length} add-ons selected
                  </span>

                  <span className="text-sm font-bold text-[#0055FF]">
                    ₹{formatPrice(addonTotal)}
                  </span>

                </div>

              </EstimatorStep>

            </Reveal>

            {/* Step 3 */}
            <Reveal>

              <EstimatorStep
                number="03"
                title="Select Ongoing Maintenance"
                description="Optional recurring support for your digital platform."
              >

                {/* Billing selector */}
                <div className="mb-4 flex w-fit max-w-full gap-1 rounded-lg bg-[#F5F7FA] p-1.5">

                  {["monthly", "annual"].map((cycle) => (
                    <button
                      key={cycle}
                      type="button"
                      aria-pressed={billingCycle === cycle}
                      onClick={() => setBillingCycle(cycle)}
                      className={`min-h-[40px] rounded-md px-3 py-2 text-xs font-semibold capitalize transition-colors ${
                        billingCycle === cycle
                          ? "bg-[#0055FF] text-white"
                          : "text-slate-600"
                      }`}
                    >

                      {cycle}

                      {cycle === "annual" && (
                        <span className="ml-1 text-[9px]">
                          (Save{" "}
                          {Math.round(
                            ANNUAL_MAINTENANCE_DISCOUNT * 100
                          )}
                          %)
                        </span>
                      )}

                    </button>
                  ))}

                </div>

                <fieldset className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">

                  <legend className="sr-only">
                    Maintenance plan
                  </legend>

                  {[
                    {
                      id: "none",
                      name: "No Maintenance",
                      price: 0,
                    },
                    ...maintenanceOptions,
                  ].map((plan) => {
                    const active =
                      maintenanceId === plan.id;

                    const price = getMaintenancePrice(
                      plan.price,
                      billingCycle
                    );

                    return (
                      <label
                        key={plan.id}
                        className={`cursor-pointer rounded-lg border p-3.5 focus-within:ring-2 focus-within:ring-blue-300 ${
                          active
                            ? "border-[#0055FF] bg-blue-50/60"
                            : "border-slate-200 bg-[#F5F7FA]"
                        }`}
                      >

                        <input
                          type="radio"
                          name="estimator-maintenance"
                          value={plan.id}
                          checked={active}
                          onChange={() =>
                            setMaintenanceId(plan.id)
                          }
                          className="sr-only"
                        />

                        <div className="flex items-center justify-between gap-2">

                          <h4 className="text-xs font-bold text-[#101828]">
                            {plan.name}
                          </h4>

                          {active ? (
                            <CheckCircle2
                              size={16}
                              className="shrink-0 text-[#0055FF]"
                            />
                          ) : (
                            <Circle
                              size={16}
                              className="shrink-0 text-slate-300"
                            />
                          )}

                        </div>

                        <p className="mt-3 text-xs font-semibold text-[#0055FF]">

                          {price
                            ? `₹${formatPrice(price)} / ${billingLabel}`
                            : "No recurring fee"}

                        </p>

                      </label>
                    );
                  })}

                </fieldset>

              </EstimatorStep>

            </Reveal>

            {/* Step 4 */}
            <Reveal>

              <EstimatorStep
                number="04"
                title="Additional Project Notes"
                description="Tell us about any specific requirements."
              >

                <label
                  htmlFor="estimator-notes"
                  className="sr-only"
                >
                  Additional project requirements
                </label>

                <textarea
                  id="estimator-notes"
                  value={notes}
                  onChange={(event) =>
                    setNotes(event.target.value)
                  }
                  placeholder="Describe your business, preferred functionality or specific project requirements..."
                  maxLength={2000}
                  rows={4}
                  className="w-full resize-y rounded-lg border border-slate-200 bg-[#F5F7FA] p-3.5 text-sm leading-relaxed text-[#101828] outline-none placeholder:text-slate-400 focus:border-[#0055FF] focus:ring-2 focus:ring-blue-100"
                />

                <p className="mt-2 text-right text-[10px] text-slate-500">
                  {notes.length}/2000
                </p>

              </EstimatorStep>

            </Reveal>

          </div>

          {/* Right: Live estimate summary */}
          <div className="min-w-0 lg:sticky lg:top-28">

            <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6">

              <div className="flex items-center justify-between gap-3 border-b border-slate-100 pb-4">

                <div className="flex min-w-0 items-center gap-2.5">

                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-[#0055FF]">
                    <Calculator size={22} />
                  </div>

                  <div className="min-w-0">

                    <h3 className="text-sm font-bold text-[#101828] sm:text-base">
                      Your Estimated Investment
                    </h3>

                    <p className="mt-1 text-[10px] text-slate-500">
                      Live project estimate
                    </p>

                  </div>

                </div>

                <button
                  type="button"
                  onClick={handleReset}
                  aria-label="Reset project estimator"
                  className="flex min-h-[40px] shrink-0 items-center gap-1 rounded-md px-2 text-[10px] font-semibold text-slate-500 transition hover:bg-blue-50 hover:text-[#0055FF]"
                >
                  <RotateCcw size={13} />
                  Reset
                </button>

              </div>

              {/* Selected foundation */}
              <div className="mt-5 space-y-4">

                <div>

                  <p className="mb-3 text-[10px] font-bold uppercase tracking-wide text-slate-500">
                    Project Foundation
                  </p>

                  <SummaryRow
                    label={selectedProject?.name}
                    value={`₹${formatPrice(basePrice)}`}
                    strong
                  />

                </div>

                <div className="border-t border-slate-100 pt-4">

                  <p className="mb-3 text-[10px] font-bold uppercase tracking-wide text-slate-500">
                    Additional Features
                  </p>

                  {selectedAddons.length === 0 ? (
                    <p className="text-xs text-slate-500">
                      No additional features selected.
                    </p>
                  ) : (
                    <div className="space-y-3">

                      {selectedAddons.map((addon) => (
                        <SummaryRow
                          key={addon.id}
                          label={addon.name}
                          value={`₹${formatPrice(addon.price)}`}
                        />
                      ))}

                    </div>
                  )}

                  <div className="mt-4 rounded-md bg-[#F5F7FA] p-3">

                    <SummaryRow
                      label="Add-ons Total"
                      value={`₹${formatPrice(addonTotal)}`}
                      strong
                    />

                  </div>

                </div>

              </div>

              {/* Live development total */}
              <div
                aria-live="polite"
                aria-atomic="true"
                className="mt-5 rounded-xl border border-blue-100 bg-blue-50/60 p-4 sm:p-5"
              >

                <span className="text-[10px] font-semibold uppercase tracking-wide text-[#0055FF]">
                  Estimated Development Cost
                </span>

                <div className="mt-2 break-words text-[34px] font-bold tracking-tight tabular-nums text-[#0055FF] sm:text-[40px]">
                  ₹{formatPrice(developmentTotal)}
                </div>

                <p className="mt-1 text-xs text-slate-500">
                  One-time project investment
                </p>

                {selectedMaintenance && (
                  <div className="mt-4 border-t border-blue-100 pt-4">

                    <SummaryRow
                      label="Recurring maintenance"
                      value={`₹${formatPrice(recurringTotal)}/${billingLabel}`}
                      strong
                    />

                  </div>
                )}

              </div>

              {/* Recurring service details */}
              <div className="mt-4 rounded-lg border border-slate-100 bg-[#F5F7FA] p-4">

                <div className="flex items-center gap-2">

                  <ShieldCheck
                    size={17}
                    className="text-[#0055FF]"
                  />

                  <h4 className="text-xs font-bold text-[#101828]">
                    Maintenance & Support
                  </h4>

                </div>

                <p className="mt-2 text-xs leading-relaxed text-slate-500">

                  {selectedMaintenance
                    ? `${selectedMaintenance.name} — ${billingCycle} billing`
                    : "No maintenance plan selected."}

                </p>

                {selectedMaintenance && (
                  <div className="mt-3 border-t border-slate-200 pt-3">

                    <SummaryRow
                      label="Development + first maintenance billing period"
                      value={`₹${formatPrice(combinedEstimate)}`}
                      strong
                    />

                  </div>
                )}

              </div>

              {/* Submit estimate */}
              <button
                type="button"
                onClick={handleContinue}
                className="group mt-5 flex min-h-[48px] w-full items-center justify-center gap-2 rounded-lg bg-[#0055FF] px-4 py-3 text-xs font-semibold text-white transition hover:bg-blue-700 sm:text-sm"
              >

                Request Detailed Proposal

                <ArrowRight
                  size={16}
                  className="shrink-0 transition-transform group-hover:translate-x-1"
                />

              </button>

              <p className="mt-3 text-center text-[10px] leading-relaxed text-slate-500">
                No payment is required to request a proposal.
              </p>

              {/* Important information */}
              <div className="mt-5 flex items-start gap-2 border-t border-slate-100 pt-4">

                <Info
                  size={15}
                  className="mt-0.5 shrink-0 text-[#0055FF]"
                />

                <p className="text-[10px] leading-[1.8] text-slate-500">
                  This is an indicative estimate, not a final
                  quotation. Taxes, hosting, domain charges,
                  subscriptions and usage-based fees are
                  excluded unless specifically included.
                </p>

              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
};

export default ProjectEstimator;