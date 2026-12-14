
import React, {
  useState,
  useEffect,
  useCallback,
} from "react";

import { useLocation } from "react-router-dom";

import RefundHero from "./components/RefundHero";
import RefundOverview from "./components/RefundOverview";
import RefundSidebar from "./components/RefundSidebar";
import RefundContent from "./components/RefundContent";
import RefundProcess from "./components/RefundProcess";

import { refundSections } from "./refundData";
import Header from "../../../components/header";
import Footer from "../../../components/footer";

const RefundPolicy = () => {
  const location = useLocation();

  const [activeSection, setActiveSection] =
    useState(refundSections[0].id);

  /* Navigate to selected section */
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

  /* Track currently visible section */
  useEffect(() => {
    let frame = null;

    const updateActiveSection = () => {
      const sections = Array.from(
        document.querySelectorAll(
          "#refund-document [data-refund-section]"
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
        previous === current
          ? previous
          : current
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

  /* Support direct section URLs */
  useEffect(() => {
    const hash = location.hash.slice(1);

    if (!hash) return;

    const isValid = refundSections.some(
      (item) => item.id === hash
    );

    if (!isValid) return;

    const frame = window.requestAnimationFrame(() => {
      navigateToSection(hash);
    });

    return () =>
      window.cancelAnimationFrame(frame);
  }, [location.hash, navigateToSection]);

  return (
    <div
      id="refund-document"
      className="w-full min-w-0 bg-[#F0F2F5] text-[#101828]"
    >

        <Header />

      {/* Section 01 */}
      <RefundHero />

      {/* Section 02 */}
      <RefundOverview />

      {/* Main policy document */}
      <div className="refund-layout mx-auto max-w-[1360px] px-5 pb-10 pt-3 sm:px-8 sm:pb-16 lg:pb-20">

        <div className="refund-grid grid min-w-0 items-start gap-5 lg:grid-cols-[260px_minmax(0,1fr)] lg:gap-8 xl:grid-cols-[290px_minmax(0,1fr)] xl:gap-10">

          {/* Section 03 */}
          <RefundSidebar
            activeSection={activeSection}
            onNavigate={navigateToSection}
          />

          {/* Section 04 */}
          <RefundContent />

        </div>

      </div>

      {/* Section 05 */}
      <RefundProcess />

      <Footer />

    </div>
  );
};

export default RefundPolicy;