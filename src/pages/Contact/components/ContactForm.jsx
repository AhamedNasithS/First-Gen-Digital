
import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";

import {
  Send,
  Loader2,
  CheckCircle2,
  AlertCircle,
  Info,
} from "lucide-react";

import { PhoneInput } from "react-international-phone";
import "react-international-phone/style.css";

import { parsePhoneNumberFromString } from "libphonenumber-js";

import Reveal from "../../../components/common/Reveal";

import ProjectEstimateSummary from "../../../components/common/ProjectEstimateSummary.jsx";

import { supabase } from "../../../utils/supabase";

import {
  enquiryTypes,
} from "../contactData";
import BookingFormSuccess from "../../SuccessPages/BookingFormSuccess.jsx";

const inputClass =
  "min-h-[46px] w-full min-w-0 rounded-lg border border-slate-200/70 bg-[#F5F7FA] px-3.5 py-3 text-sm text-[#101828] focus:outline-none transition-colors placeholder:text-slate-400 focus:border-[#0055FF] focus:ring-2 focus:ring-blue-100";

const labelClass =
  "mb-2 block text-xs font-semibold text-[#101828] sm:text-sm";

const normalizeEnquiryType = (incoming) => {
  if (!incoming) return "";

  if (enquiryTypes.includes(incoming)) {
    return incoming;
  }

  const value = incoming.toLowerCase();

  if (value.includes("maintenance") || value.includes("support")) {
    return "Maintenance & Support";
  }

  if (value.includes("commerce")) {
    return "E-Commerce Development";
  }

  if (
    value.includes("application") ||
    value.includes("booking") ||
    value.includes("software")
  ) {
    return "Custom Web Applications";
  }

  if (
    value.includes("automation") ||
    value.includes("integration")
  ) {
    return "Automation & Integrations";
  }

  if (value.includes("analytics")) {
    return "Google Analytics";
  }

  if (
    value.includes("marketing") ||
    value.includes("seo")
  ) {
    return "Digital Marketing & SEO";
  }

  if (value.includes("website") || value.includes("landing")) {
    return "Website Design & Development";
  }

  if (value.includes("pricing")) {
    return "Pricing Enquiry";
  }

  return "General Enquiry";
};

const getInitialValues = (state = {}) => {
  const enquiryType = normalizeEnquiryType(
    state.service || state.requestType
  );

  const hasIncomingRequest = Boolean(
    state.service ||
    state.package ||
    state.requirement ||
    state.requestType ||
    state.estimate
  );

  const billingSuffix =
    state.billingCycle === "monthly"
      ? "/month"
      : state.billingCycle === "annual"
        ? "/year"
        : "";

  // The estimator already provides a detailed message.
  // Avoid duplicating its contents.
  const message = state.estimate
    ? state.message || ""
    : [
      state.service &&
      `Service: ${state.service}`,

      state.package &&
      `Selected Package: ${state.package}`,

      state.estimatedPrice &&
      `Estimated Cost: ₹${state.estimatedPrice}${billingSuffix}`,

      state.requirement &&
      `Requirement: ${state.requirement}`,

      state.commerceType &&
      `Commerce Type: ${state.commerceType}`,

      state.addon &&
      `Additional Feature: ${state.addon}`,

      state.engagement &&
      `Engagement: ${state.engagement}`,

      state.website &&
      `Website: ${state.website}`,

      state.requestType === "Website Support Request" &&
      `Priority: ${state.priority || "Normal"}`,

      state.message || "",
    ]
      .filter(Boolean)
      .join("\n");

  return {
    name: state.name || "",
    company: state.company || "",
    email: state.email || "",
    phone: state.phone || "",
    website: state.website || "",
    enquiryType,
    subject:
      state.subject ||
      (
        hasIncomingRequest
          ? state.package ||
          state.requirement ||
          state.service ||
          state.requestType
          : ""
      ),
    message,
    consent: false,
  };
};

const validateForm = (values) => {
  if (values.name.trim().length < 2) {
    return "Please enter your full name.";
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    return "Please enter a valid email address.";
  }

  const phone = values.phone.trim();

  // +91 alone is the default country prefix.
  if (phone && phone !== "+91") {
    const parsedPhone = parsePhoneNumberFromString(phone);

    if (!parsedPhone || !parsedPhone.isValid()) {
      return "Please enter a valid phone number.";
    }
  }

  if (!enquiryTypes.includes(values.enquiryType)) {
    return "Please select an enquiry type.";
  }

  if (values.subject.trim().length < 3) {
    return "Please enter a subject for your enquiry.";
  }

  if (values.message.trim().length < 10) {
    return "Please describe your requirement in at least 10 characters.";
  }

  if (values.website.trim()) {
    try {
      const url = new URL(values.website.trim());

      if (
        !["http:", "https:"].includes(url.protocol) ||
        url.username ||
        url.password
      ) {
        throw new Error("Invalid URL");
      }
    } catch {
      return "Please enter a valid website URL.";
    }
  }

  if (!values.consent) {
    return "Please provide consent to contact you regarding this enquiry.";
  }

  return "";
};

const ContactForm = ({
  incomingState,
  selectedEnquiry,
  submitEnquiry,
}) => {
  const [formData, setFormData] = useState(() =>
    getInitialValues(incomingState)
  );

  const [status, setStatus] = useState("idle");
  const [feedback, setFeedback] = useState("");
  const [showSuccess, setShowSuccess] = useState(false);

  const submittingRef = useRef(false);

  const estimate = incomingState?.estimate;

  const isSubmitting = status === "loading";

  const emptyFormData = {
    name: "",
    company: "",
    email: "",
    phone: "+91",
    website: "",
    enquiryType: "",
    subject: "",
    message: "",
    consent: false,
  };

  // Respond to the contact channel buttons.
  // Preserve any information the customer has entered.
  useEffect(() => {
    if (!selectedEnquiry?.type) return;

    setFormData((previous) => ({
      ...previous,
      enquiryType: selectedEnquiry.type,
    }));

    setFeedback("");
    setStatus("idle");
  }, [selectedEnquiry]);

  const handleChange = (event) => {
    const { name, value, checked, type } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: type === "checkbox" ? checked : value,
    }));

    setFeedback("");
    setStatus("idle");
  };

  const handlePhoneChange = (phone) => {
    setFormData((previous) => ({
      ...previous,
      phone,
    }));

    setFeedback("");
    setStatus("idle");
  };


  const handleSubmit = async (event) => {
    event.preventDefault();

    if (submittingRef.current) return;

    const validationError = validateForm(formData);

    if (validationError) {
      setStatus("error");
      setFeedback(validationError);
      return;
    }

    const payload = {
      name: formData.name.trim(),
      company: formData.company.trim(),
      email: formData.email.trim(),
      phone:
        formData.phone === "+91"
          ? ""
          : formData.phone.trim(),
      website: formData.website.trim(),
      enquiryType: formData.enquiryType,
      subject: formData.subject.trim(),
      message: formData.message.trim(),
      consent: formData.consent,

      service: incomingState?.service || "",
      package: incomingState?.package || "",
      requirement: incomingState?.requirement || "",
      requestType: incomingState?.requestType || "",
      priority: incomingState?.priority || "",
      billingCycle: incomingState?.billingCycle || "",
      estimatedPrice: incomingState?.estimatedPrice || "",
      estimate: estimate || null,

      source: "contact-page",
    };

    submittingRef.current = true;
    setStatus("loading");
    setFeedback("");

    try {
      // Build complete enquiry details
      const enquiryDetails = [
        "NEW WEBSITE ENQUIRY",
        "-------------------------",
        `Name: ${payload.name}`,
        `Company: ${payload.company || "Not provided"}`,
        `Email: ${payload.email}`,
        `Phone: ${payload.phone || "Not provided"}`,
        `Website: ${payload.website || "Not provided"}`,
        `Enquiry Type: ${payload.enquiryType}`,
        `Subject: ${payload.subject}`,
        "",
        "PROJECT DETAILS",
        `Service: ${payload.service || "Not specified"}`,
        `Package: ${payload.package || "Not specified"}`,
        `Requirement: ${payload.requirement || "Not specified"}`,
        `Request Type: ${payload.requestType || "Not specified"}`,
        `Priority: ${payload.priority || "Not specified"}`,
        `Billing Cycle: ${payload.billingCycle || "Not specified"}`,
        `Estimated Price: ${payload.estimatedPrice || "Not specified"}`,
        "",
        "MESSAGE",
        payload.message,
        "",
        `Consent: ${payload.consent ? "Yes" : "No"}`,
        `Source: ${payload.source}`,
      ].join("\n");

      // 1. Send email using Web3Forms
      const emailResponse = await fetch(
        "https://api.web3forms.com/submit",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            access_key: process.env.REACT_APP_WEB3FORMS_ACCESS_KEY,
            name: payload.name,
            email: payload.email,
            phone: payload.phone,
            subject: `New Enquiry: ${payload.subject}`,
            message: enquiryDetails,
            from_name: "First Gen Digital Website",
            replyto: payload.email,
          }),
        }
      );

      const emailResult = await emailResponse.json();

      if (!emailResponse.ok || !emailResult.success) {
        throw new Error(
          emailResult.message || "Email notification failed."
        );
      }

      // 2. Save enquiry to Supabase
      const { error: supabaseError } = await supabase
        .from("website_bookings")
        .insert([
          {
            name: payload.name,
            email: payload.email,
            phone: payload.phone,
            website_type: payload.enquiryType,
            budget: payload.estimatedPrice || "Not specified",
            details: enquiryDetails,
          },
        ]);

      if (supabaseError) {
        console.error("Supabase error:", supabaseError);

        throw new Error(
          "Your email notification was sent, but we couldn't save your enquiry. Please contact us directly."
        );
      }

      // Both services succeeded
      setStatus("success");
      setFeedback(
        "Thank you! Your enquiry has been submitted successfully. We will get back to you soon."
      );
      setShowSuccess(true);
      setFormData(emptyFormData);

    } catch (error) {
      console.error("Contact enquiry failed:", error);

      setStatus("error");

      setFeedback(
        error.message ||
        "We couldn't submit your enquiry. Please try again or contact us through WhatsApp."
      );

    } finally {
      submittingRef.current = false;
    }
  };

  return (
    <Reveal>

      <div
        id="contact-form"
        className="scroll-mt-28 rounded-xl border border-slate-200/60 bg-white p-4 shadow-sm sm:p-7 lg:p-9"
      >

        <h2
          tabIndex={-1}
          id="contact-form-heading"
          className="text-2xl font-bold tracking-tight text-[#101828] sm:text-[30px]"
        >

          Send us a message

        </h2>

        <p className="mt-2 text-xs leading-[1.8] text-[#64748B] sm:text-sm">

          Please provide accurate contact details and
          describe your requirements so we can understand
          how to assist you.

        </p>

        {/* Selected project estimate */}
        {estimate && (
          <div className="mt-6">
            <ProjectEstimateSummary estimate={estimate} />
          </div>
        )}

        {/* Selected package from a service page */}
        {!estimate && incomingState?.package && (
          <div className="mt-6 rounded-lg border border-blue-100 bg-blue-50/60 p-4">

            <p className="text-[10px] font-bold uppercase tracking-wide text-[#0055FF]">
              Your Selected Package
            </p>

            <h3 className="mt-2 text-sm font-semibold text-[#101828]">
              {incomingState.package}
            </h3>

            {incomingState.estimatedPrice && (
              <p className="mt-2 text-xl font-bold text-[#0055FF]">

                ₹{incomingState.estimatedPrice}

                <span className="ml-1 text-xs font-medium text-slate-500">

                  {incomingState.billingCycle === "monthly"
                    ? "/ month"
                    : incomingState.billingCycle === "annual"
                      ? "/ year"
                      : ""}

                </span>

              </p>
            )}

            <p className="mt-2 text-[10px] text-slate-500">
              Indicative estimate, subject to final proposal.
            </p>

          </div>
        )}

        {/* Support priority */}
        {incomingState?.requestType ===
          "Website Support Request" && (
            <div className="mt-4 rounded-lg border border-blue-100 bg-[#F5F7FA] p-4">

              <p className="text-xs font-bold text-[#101828]">
                Website Support Request
              </p>

              <p className="mt-2 text-xs text-slate-600">
                Priority: {incomingState.priority || "Normal"}
              </p>

            </div>
          )}

        <form
          onSubmit={handleSubmit}
          className="mt-6"
        >

          <fieldset
            disabled={isSubmitting}
            className="min-w-0"
          >

            <legend className="sr-only">
              Contact enquiry details
            </legend>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5">

              {/* Full name */}
              <div className="min-w-0">

                <label
                  htmlFor="contact-name"
                  className={labelClass}
                >
                  Full Name
                  <span className="ml-1 text-[#0055FF]">*</span>
                </label>

                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="e.g. Alex Morgan"
                  required
                  maxLength={100}
                  className={inputClass}
                />

              </div>

              {/* Company */}
              <div className="min-w-0">

                <label
                  htmlFor="contact-company"
                  className={labelClass}
                >
                  Business / Company Name
                  <span className="ml-1 font-normal text-slate-500">
                    (Optional)
                  </span>
                </label>

                <input
                  id="contact-company"
                  name="company"
                  type="text"
                  autoComplete="organization"
                  value={formData.company}
                  onChange={handleChange}
                  placeholder="e.g. Acme Systems"
                  maxLength={150}
                  className={inputClass}
                />

              </div>

              {/* Email */}
              <div className="min-w-0">

                <label
                  htmlFor="contact-email"
                  className={labelClass}
                >
                  Email Address
                  <span className="ml-1 text-[#0055FF]">*</span>
                </label>

                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="alex@company.com"
                  required
                  maxLength={150}
                  className={inputClass}
                />

              </div>

              {/* International phone */}
              <div className="min-w-0">

                <label
                  htmlFor="contact-phone"
                  className={labelClass}
                >
                  Phone Number
                  <span className="ml-1 font-normal text-slate-500">
                    (Optional)
                  </span>
                </label>

                <div className="contact-phone-field">

                  <PhoneInput
                    defaultCountry="in"
                    value={formData.phone}
                    onChange={handlePhoneChange}
                    disabled={isSubmitting}
                    inputProps={{
                      id: "contact-phone",
                      name: "phone",
                      autoComplete: "tel",
                      placeholder: "98765 43210",
                    }}
                  />

                </div>

              </div>

              {/* Enquiry category */}
              <div className="sm:col-span-2">

                <label
                  htmlFor="contact-enquiry-type"
                  className={labelClass}
                >
                  Enquiry Type
                  <span className="ml-1 text-[#0055FF]">*</span>
                </label>

                <select
                  id="contact-enquiry-type"
                  name="enquiryType"
                  value={formData.enquiryType}
                  onChange={handleChange}
                  required
                  className={inputClass}
                >

                  <option value="">
                    Select an option
                  </option>

                  {enquiryTypes.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}

                </select>

              </div>

              {/* Existing website for support requests */}
              {(
                formData.enquiryType === "Maintenance & Support" ||
                incomingState?.website
              ) && (
                  <div className="sm:col-span-2">

                    <label
                      htmlFor="contact-website"
                      className={labelClass}
                    >
                      Website URL (Optional)
                    </label>

                    <input
                      id="contact-website"
                      name="website"
                      type="url"
                      autoComplete="url"
                      value={formData.website}
                      onChange={handleChange}
                      placeholder="https://yourwebsite.com"
                      maxLength={300}
                      className={inputClass}
                    />

                  </div>
                )}

              {/* Subject */}
              <div className="sm:col-span-2">

                <label
                  htmlFor="contact-subject"
                  className={labelClass}
                >
                  Subject
                  <span className="ml-1 text-[#0055FF]">*</span>
                </label>

                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="Summary of your requirement"
                  required
                  maxLength={200}
                  className={inputClass}
                />

              </div>

              {/* Message */}
              <div className="sm:col-span-2">

                <label
                  htmlFor="contact-message"
                  className={labelClass}
                >
                  Message
                  <span className="ml-1 text-[#0055FF]">*</span>
                </label>

                <textarea
                  id="contact-message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Please describe your project scope, timeline, current tech stack or questions..."
                  required
                  minLength={10}
                  maxLength={6000}
                  rows={7}
                  className={`${inputClass} min-h-[150px] resize-y sm:min-h-[180px]`}
                />

                <p className="mt-1.5 text-right text-[10px] text-slate-500">
                  {formData.message.length}/6000
                </p>

              </div>

              {/* Privacy consent */}
              <div className="sm:col-span-2">

                <div className="flex items-start gap-2.5">

                  <input
                    id="contact-consent"
                    name="consent"
                    type="checkbox"
                    checked={formData.consent}
                    onChange={handleChange}
                    required
                    className="mt-0.5 h-4 w-4 shrink-0 accent-[#0055FF]"
                  />

                  <label
                    htmlFor="contact-consent"
                    className="text-xs leading-[1.8] text-[#64748B]"
                  >
                    I have read the{" "}

                    <Link
                      to="/privacy-policy"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-medium text-[#0055FF] underline"
                    >
                      Privacy Policy
                    </Link>

                    {" "}and consent to First Gen Digital contacting
                    me regarding this enquiry.
                  </label>

                </div>

              </div>

            </div>

          </fieldset>

          {/* Submission feedback */}
          {feedback && (
            <div
              role={status === "error" ? "alert" : "status"}
              className={`mt-5 flex items-start gap-2.5 rounded-lg p-4 text-xs leading-relaxed ${status === "error"
                ? "bg-red-50 text-red-700"
                : status === "success"
                  ? "bg-emerald-50 text-emerald-700"
                  : "bg-blue-50 text-[#0055FF]"
                }`}
            >

              {status === "error" ? (
                <AlertCircle size={18} className="shrink-0" />
              ) : status === "success" ? (
                <CheckCircle2 size={18} className="shrink-0" />
              ) : (
                <Info size={18} className="shrink-0" />
              )}

              {feedback}

            </div>
          )}

          {/* Submit actions */}
          <div className="mt-6 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">

            <button
              type="submit"
              disabled={
                isSubmitting || status === "success"
              }
              className="group flex min-h-[48px] w-full shrink-0 items-center justify-center gap-2 rounded-lg bg-[#0055FF] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60 lg:w-auto"
            >

              {isSubmitting ? (
                <>
                  <Loader2
                    size={17}
                    className="animate-spin"
                  />
                  Sending...
                </>
              ) : status === "success" ? (
                <>
                  <CheckCircle2 size={17} />
                  Enquiry Submitted
                </>
              ) : (
                <>
                  Send Enquiry
                  <Send size={16} />
                </>
              )}

            </button>

            <p className="flex items-start gap-2 text-[10px] leading-relaxed text-slate-500">

              <Info
                size={14}
                className="mt-0.5 shrink-0 text-[#0055FF]"
              />

              Please do not include passwords or
              confidential credentials.

            </p>

          </div>

        </form>

      </div>

      {showSuccess && (
        <BookingFormSuccess onClose={() => setShowSuccess(false)} />
      )}

    </Reveal>
  );
};

export default ContactForm;