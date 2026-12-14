
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Headphones,
  ArrowRight,
  CheckCircle2,
  ShieldCheck,
  Clock,
  Info,
  AlertCircle,
} from "lucide-react";

import Reveal from "../../../../../components/common/Reveal";

const categories = [
  "Technical Issue",
  "Content Update",
  "Performance Issue",
  "Security Concern",
  "Backup & Recovery",
  "General Support",
];

const priorities = [
  {
    label: "Normal",
    description: "Routine request",
  },
  {
    label: "High",
    description: "Important issue",
  },
  {
    label: "Critical",
    description: "Major disruption",
  },
];

const guidelines = [
  "Provide the affected website address.",
  "Clearly describe the issue or requested changes.",
  "Mention when the issue was first noticed.",
  "Include relevant error messages if available.",
  "Do not include passwords, API keys or sensitive data.",
  "Select an appropriate priority for your request.",
];

const initialValues = {
  name: "",
  email: "",
  website: "",
  category: "",
  priority: "Normal",
  message: "",
};

const inputClass =
  "min-h-[44px] w-full rounded-lg border border-slate-200 bg-[#F5F7FA] px-3.5 py-3 text-sm text-[#101828] focus:outline-none transition placeholder:text-slate-400 focus:border-[#0055FF] focus:ring-2 focus:ring-blue-100";

const labelClass =
  "mb-2 block text-xs font-semibold text-[#475467]";

const SupportRequest = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState(initialValues);
  const [error, setError] = useState("");

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    setError("");
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (
      !formData.name.trim() ||
      !formData.email.trim() ||
      !formData.website.trim() ||
      !formData.category ||
      formData.message.trim().length < 10
    ) {
      setError(
        "Please complete all required fields and provide a clear description of your request."
      );
      return;
    }

    let websiteUrl;

    try {
      websiteUrl = new URL(formData.website.trim());

      if (
        !["http:", "https:"].includes(websiteUrl.protocol) ||
        websiteUrl.username ||
        websiteUrl.password
      ) {
        throw new Error("Invalid website");
      }
    } catch {
      setError(
        "Please enter a valid website URL beginning with https:// or http://."
      );
      return;
    }

    // Prefill the existing Contact page.
    // This does not create or submit an actual support ticket.

    navigate("/contact", {
      state: {
        service: "Maintenance & Support",
        requirement: formData.category,
        name: formData.name.trim(),
        email: formData.email.trim(),
        website: websiteUrl.href,
        priority: formData.priority,
        message: formData.message.trim(),
        requestType: "Website Support Request",
      },
    });
  };

  return (
    <section
      id="support-request"
      className="scroll-mt-24 bg-[#F5F7FA] py-10 sm:py-16 lg:py-24"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8">

        <Reveal className="mb-7 max-w-3xl sm:mb-10">

          <span className="mb-3 inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.18em] text-[#0055FF] sm:text-xs">
            <span className="h-1.5 w-1.5 rounded-full bg-[#0055FF]" />
            Website Support Requests
          </span>

          <h2 className="text-[29px] font-bold leading-[1.15] tracking-[-0.035em] text-[#101828] sm:text-[38px] lg:text-[46px]">
            A clear way to request website support.
          </h2>

          <p className="mt-4 text-sm leading-[1.8] text-[#64748B] sm:text-base">
            Tell us about your website issue, maintenance
            requirement or requested changes so we can
            understand the appropriate support needed.
          </p>

        </Reveal>

        <div className="grid items-start gap-5 lg:grid-cols-[1.15fr_0.85fr] lg:gap-8">

          {/* Support request form */}
          <Reveal>

            <form
              onSubmit={handleSubmit}
              className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6 lg:p-8"
            >

              <div className="flex items-center gap-3 border-b border-slate-100 pb-5">

                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-[#0055FF]">
                  <Headphones size={24} />
                </div>

                <div>

                  <h3 className="text-base font-bold text-[#101828] sm:text-xl">
                    Request Website Support
                  </h3>

                  <p className="mt-1 text-[10px] text-slate-500 sm:text-xs">
                    Tell us how we can help.
                  </p>

                </div>

              </div>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">

                {/* Name */}
                <div>

                  <label
                    htmlFor="support-name"
                    className={labelClass}
                  >
                    Full Name *
                  </label>

                  <input
                    id="support-name"
                    type="text"
                    name="name"
                    autoComplete="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Your full name"
                    maxLength={100}
                    required
                    className={inputClass}
                  />

                </div>

                {/* Email */}
                <div>

                  <label
                    htmlFor="support-email"
                    className={labelClass}
                  >
                    Email Address *
                  </label>

                  <input
                    id="support-email"
                    type="email"
                    name="email"
                    autoComplete="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    maxLength={150}
                    required
                    className={inputClass}
                  />

                </div>

                {/* Website */}
                <div className="sm:col-span-2">

                  <label
                    htmlFor="support-website"
                    className={labelClass}
                  >
                    Website URL *
                  </label>

                  <input
                    id="support-website"
                    type="url"
                    name="website"
                    autoComplete="url"
                    value={formData.website}
                    onChange={handleChange}
                    placeholder="https://yourwebsite.com"
                    maxLength={300}
                    required
                    className={inputClass}
                  />

                </div>

                {/* Support category */}
                <div className="sm:col-span-2">

                  <label
                    htmlFor="support-category"
                    className={labelClass}
                  >
                    Request Category *
                  </label>

                  <select
                    id="support-category"
                    name="category"
                    value={formData.category}
                    onChange={handleChange}
                    required
                    className={inputClass}
                  >

                    <option value="">
                      Select a support category
                    </option>

                    {categories.map((category) => (
                      <option
                        key={category}
                        value={category}
                      >
                        {category}
                      </option>
                    ))}

                  </select>

                </div>

                {/* Priority */}
                <fieldset className="sm:col-span-2">

                  <legend className={labelClass}>
                    Request Priority
                  </legend>

                  <div className="grid grid-cols-3 gap-2">

                    {priorities.map((item) => {
                      const selected =
                        formData.priority === item.label;

                      return (
                        <label
                          key={item.label}
                          className={`relative flex min-w-0 cursor-pointer flex-col items-center rounded-lg border px-2 py-3 text-center transition-all focus-within:ring-2 focus-within:ring-blue-300 ${
                            selected
                              ? "border-[#0055FF] bg-blue-50"
                              : "border-slate-200 bg-[#F5F7FA]"
                          }`}
                        >

                          <input
                            type="radio"
                            name="priority"
                            value={item.label}
                            checked={selected}
                            onChange={handleChange}
                            className="sr-only"
                          />

                          <span
                            className={`text-xs font-semibold ${
                              selected
                                ? "text-[#0055FF]"
                                : "text-[#475467]"
                            }`}
                          >
                            {item.label}
                          </span>

                          <span className="mt-1 text-[9px] leading-relaxed text-slate-500">
                            {item.description}
                          </span>

                        </label>
                      );
                    })}

                  </div>

                </fieldset>

                {/* Description */}
                <div className="sm:col-span-2">

                  <label
                    htmlFor="support-message"
                    className={labelClass}
                  >
                    Describe Your Requirement *
                  </label>

                  <textarea
                    id="support-message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Explain the issue or requested changes..."
                    rows={5}
                    minLength={10}
                    maxLength={1500}
                    required
                    className={`${inputClass} resize-y`}
                  />

                  <p className="mt-1.5 text-right text-[10px] text-slate-500">
                    {formData.message.length}/1500
                  </p>

                </div>

              </div>

              {error && (
                <div
                  role="alert"
                  className="mt-4 flex items-start gap-2 rounded-lg bg-red-50 p-3 text-xs leading-relaxed text-red-700"
                >
                  <AlertCircle
                    size={16}
                    className="shrink-0"
                  />

                  {error}
                </div>
              )}

              <button
                type="submit"
                className="group mt-6 flex min-h-[48px] w-full items-center justify-center gap-2 rounded-lg bg-[#0055FF] px-4 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
              >
                Continue to Support Enquiry

                <ArrowRight
                  size={17}
                  className="transition-transform group-hover:translate-x-1"
                />
              </button>

              <p className="mt-3 text-center text-[10px] leading-relaxed text-slate-500">
                Review and submit your enquiry on the next page.
                No support ticket is created at this stage.
              </p>

            </form>

          </Reveal>

          {/* Support guidelines */}
          <div className="space-y-4">

            <Reveal direction="right">

              <article className="rounded-xl border border-slate-200/50 bg-white p-4 sm:p-6">

                <h3 className="text-base font-bold text-[#101828] sm:text-lg">
                  Support Request Guidelines
                </h3>

                <p className="mt-3 text-xs leading-[1.8] text-[#64748B]">
                  Clear information helps us understand
                  your support requirements more effectively.
                </p>

                <ul className="mt-5 space-y-4">

                  {guidelines.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-xs leading-relaxed text-[#475467] sm:text-sm"
                    >

                      <CheckCircle2
                        size={15}
                        className="mt-0.5 shrink-0 text-[#0055FF]"
                      />

                      {item}

                    </li>
                  ))}

                </ul>

              </article>

            </Reveal>

            <Reveal delay={0.1}>

              <article className="rounded-xl border border-blue-100 bg-blue-50/60 p-4 sm:p-6">

                <div className="flex items-center gap-2.5">

                  <Clock
                    size={21}
                    className="text-[#0055FF]"
                  />

                  <h3 className="text-sm font-bold text-[#101828]">
                    Support Availability
                  </h3>

                </div>

                <p className="mt-3 text-xs leading-[1.8] text-[#64748B]">
                  Response arrangements depend on your
                  maintenance agreement, business hours
                  and the nature of the reported issue.
                  Selecting a priority does not guarantee
                  immediate resolution.
                </p>

              </article>

            </Reveal>

            <Reveal delay={0.15}>

              <article className="flex items-start gap-3 rounded-xl border border-slate-200/50 bg-white p-4 sm:p-5">

                <ShieldCheck
                  size={22}
                  className="shrink-0 text-[#0055FF]"
                />

                <div>

                  <h3 className="text-xs font-bold text-[#101828] sm:text-sm">
                    Keep your information secure.
                  </h3>

                  <p className="mt-2 text-xs leading-[1.8] text-[#64748B]">
                    Never share website credentials,
                    customer records or API secrets
                    through this enquiry form.
                  </p>

                </div>

              </article>

            </Reveal>

          </div>

        </div>

        <Reveal className="mt-5">

          <div className="flex items-start gap-2">

            <Info
              size={15}
              className="mt-0.5 shrink-0 text-[#0055FF]"
            />

            <p className="text-[11px] leading-[1.8] text-slate-500">
              This interface prepares a support enquiry.
              Actual ticket submission and tracking require
              the existing Contact page or a dedicated
              backend support system.
            </p>

          </div>

        </Reveal>

      </div>
    </section>
  );
};

export default SupportRequest;