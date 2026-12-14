
import React, { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";

import ContactHero from "./components/ContactHero.jsx";
import ContactChannels from "./components/ContactChannels.jsx";
import ContactDetails from "./components/ContactDetails.jsx";
import ContactForm from "./components/ContactForm.jsx";
import ProjectInvitation from "./components/ProjectInvitation.jsx";
import ContactFAQ from "./components/ContactFAQ.jsx";
import Header from "../../components/header/index.jsx";
import Footer from "../../components/footer/index.jsx";

const Contact = ({ submitEnquiry }) => {
  const location = useLocation();

  const [selectedEnquiry, setSelectedEnquiry] =
    useState(null);

  const incomingState = location.state || {};

  const hasIncomingEnquiry = Boolean(
    incomingState.service ||
    incomingState.package ||
    incomingState.requirement ||
    incomingState.requestType ||
    incomingState.estimate
  );

  const scrollToForm = (focus = false) => {
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const form = document.getElementById("contact-form");

    form?.scrollIntoView({
      behavior: reducedMotion ? "auto" : "smooth",
      block: "start",
    });

    if (focus) {
      document
        .getElementById("contact-form-heading")
        ?.focus({ preventScroll: true });
    }
  };

  const handleSelectEnquiry = (type) => {
    setSelectedEnquiry((previous) => ({
      type,
      revision: (previous?.revision || 0) + 1,
    }));

    scrollToForm(true);
  };

  // Clear previous channel selections when a new enquiry arrives.
  useEffect(() => {
    setSelectedEnquiry(null);
  }, [location.key]);

  // Automatically show the form when coming from
  // pricing, a service package or a support request.
  useEffect(() => {
    if (!hasIncomingEnquiry) return;

    const frame = window.requestAnimationFrame(() => {
      scrollToForm();
    });

    return () => window.cancelAnimationFrame(frame);
  }, [location.key, hasIncomingEnquiry]);

  return (
    <div className="w-full min-w-0 bg-[#F5F7FA] text-[#101828]">

      <Header />

      {/* Section 01 */}
      <ContactHero
        onSelectEnquiry={handleSelectEnquiry}
      />

      {/* Section 02 */}
      <ContactChannels
        onSelectEnquiry={handleSelectEnquiry}
      />

      {/* Sections 03 & 04 */}
      <section
        id="contact-enquiry"
        className="bg-[#F5F7FA] pb-10 pt-4 sm:pb-16 lg:pb-20 lg:pt-10"
      >

        <div className="mx-auto max-w-[1360px] px-5 sm:px-8">

          <div className="grid min-w-0 items-start gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-10 xl:gap-16">

            {/* Desktop: Left side
                Mobile: Below the form */}
            <div className="order-2 min-w-0 lg:order-1">

              <ContactDetails />

            </div>

            {/* Desktop: Right side
                Mobile: Form first */}
            <div className="order-1 min-w-0 lg:order-2">

              <ContactForm
                key={location.key}
                incomingState={incomingState}
                selectedEnquiry={selectedEnquiry}
                submitEnquiry={submitEnquiry}
              />

            </div>

          </div>

        </div>

      </section>

      {/* Section 05 */}
      <ProjectInvitation
        onSelectEnquiry={handleSelectEnquiry}
      />

      {/* Section 06 */}
      <ContactFAQ />

      <Footer />

    </div>
  );
};

export default Contact;