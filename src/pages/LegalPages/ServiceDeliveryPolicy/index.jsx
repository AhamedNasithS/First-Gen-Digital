
import React, {
  useState,
  useEffect,
  useCallback,
} from "react";

import { useLocation } from "react-router-dom";

import DeliveryHero from "./components/DeliveryHero.jsx";
import DeliveryOverview from "./components/DeliveryOverview.jsx";
import DeliverySidebar from "./components/DeliverySidebar.jsx";
import DeliveryContent from "./components/DeliveryContent.jsx";
import DeliveryLifecycle from "./components/DeliveryLifecycle.jsx";

import { deliverySections } from "./deliveryData";
import Footer from "../../../components/footer/index.jsx";
import Header from "../../../components/header/index.jsx";

const ServiceDeliveryPolicy = () => {
  const location = useLocation();

  const [activeSection, setActiveSection] =
    useState(deliverySections[0].id);

  // Navigate to a selected policy section.
  const navigateToSection = useCallback((id) => {
    const element = document.getElementById(id);

    if (!element) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    setActiveSection(id);

    element.scrollIntoView({
      behavior: reducedMotion ? "auto" : "smooth",
      block: "start",
    });
  }, []);

  // Automatically update the active section.
  useEffect(() => {
    let frame = null;

    const updateActiveSection = () => {
      const sections = Array.from(
        document.querySelectorAll(
          "#delivery-document [data-delivery-section]"
        )
      );

      if (!sections.length) return;

      const offset =
        window.innerWidth >= 1024 ? 150 : 110;

      let current = sections[0].id;

      for (const section of sections) {
        if (
          section.getBoundingClientRect().top <= offset
        ) {
          current = section.id;
        } else {
          break;
        }
      }

      setActiveSection((previous) =>
        previous === current ? previous : current
      );
    };

    const handleScroll = () => {
      if (frame !== null) return;

      frame = window.requestAnimationFrame(() => {
        updateActiveSection();
        frame = null;
      });
    };

    updateActiveSection();

    window.addEventListener(
      "scroll",
      handleScroll,
      { passive: true }
    );

    window.addEventListener(
      "resize",
      handleScroll
    );

    return () => {
      window.removeEventListener(
        "scroll",
        handleScroll
      );

      window.removeEventListener(
        "resize",
        handleScroll
      );

      if (frame !== null) {
        window.cancelAnimationFrame(frame);
      }
    };
  }, []);

  // Support direct section URLs.
  useEffect(() => {
    const hash = location.hash.slice(1);

    if (!hash) return;

    const validSection = deliverySections.some(
      (section) => section.id === hash
    );

    if (!validSection) return;

    const frame = window.requestAnimationFrame(() => {
      navigateToSection(hash);
    });

    return () =>
      window.cancelAnimationFrame(frame);
  }, [location.hash, navigateToSection]);

  return (
    <>

      {/* Existing common Header */}
      <Header />

      <div
        id="delivery-document"
        className="w-full min-w-0 bg-[#F0F2F5] text-[#101828]"
      >

        {/* Section 01 */}
        <DeliveryHero />

        {/* Section 02 */}
        <DeliveryOverview />

        {/* Policy document layout */}
        <div className="delivery-layout mx-auto max-w-[1360px] px-5 pb-10 pt-3 sm:px-8 sm:pb-16 lg:pb-20">

          <div className="delivery-grid grid min-w-0 items-start gap-5 lg:grid-cols-[260px_minmax(0,1fr)] lg:gap-8 xl:grid-cols-[290px_minmax(0,1fr)] xl:gap-10">

            {/* Section 03 */}
            <DeliverySidebar
              activeSection={activeSection}
              onNavigate={navigateToSection}
            />

            {/* Sections 04 & 05 */}
            <DeliveryContent />

          </div>

        </div>

        {/* Section 06 */}
        <DeliveryLifecycle />

      </div>

      {/* Existing common Footer */}
      <Footer />

    </>
  );
};

export default ServiceDeliveryPolicy;