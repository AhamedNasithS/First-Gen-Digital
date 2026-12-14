
import React, {
  useCallback,
  useEffect,
  useState,
} from "react";

import { useLocation } from "react-router-dom";

import PrivacyHero from "./components/PrivacyHero.jsx";
import PrivacyMetadata from "./components/PrivacyMetaData.jsx";
import PrivacySidebar from "./components/PrivacySidebar.jsx";
import PrivacyContent from "./components/PrivacyContent.jsx";
import RelatedPolicies from "./components/RelatedPolicies.jsx";
import Header from "../../../components/header";
import Footer from "../../../components/footer";

import { privacySections } from "./privacyData";

const PrivacyPolicy = () => {
  const location = useLocation();

  const [activeSection, setActiveSection] =
    useState(privacySections[0].id);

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

  /* Active section tracking */
  useEffect(() => {
    let frame = null;

    const updateActiveSection = () => {
      const elements = Array.from(
        document.querySelectorAll(
          "#privacy-document [data-privacy-section]"
        )
      );

      if (!elements.length) return;

      const offset =
        window.innerWidth >= 1024 ? 150 : 110;

      let current = elements[0].id;

      for (const element of elements) {
        if (
          element.getBoundingClientRect().top <= offset
        ) {
          current = element.id;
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

  /* Direct section links */
  useEffect(() => {
    const hash = location.hash.slice(1);

    if (!hash) return;

    const validSection = privacySections.some(
      (item) => item.id === hash
    );

    if (!validSection) return;

    const frame = window.requestAnimationFrame(() => {
      navigateToSection(hash);
    });

    return () =>
      window.cancelAnimationFrame(frame);
  }, [location.hash, navigateToSection]);

  return (
    <div
      id="privacy-document"
      className="w-full min-w-0 bg-[#F0F2F5] text-[#101828]"
    >

      <Header />

      {/* Section 01 */}
      <PrivacyHero />

      {/* Section 02 */}
      <PrivacyMetadata />

      {/* Main policy document */}
      <div className="privacy-layout mx-auto max-w-[1360px] px-5 py-6 sm:px-8 sm:py-10 lg:py-14">

        <div className="privacy-grid grid min-w-0 items-start gap-5 lg:grid-cols-[260px_minmax(0,1fr)] lg:gap-7 xl:grid-cols-[290px_minmax(0,1fr)] xl:gap-10">

          {/* Section 03 */}
          <PrivacySidebar
            activeSection={activeSection}
            onNavigate={navigateToSection}
          />

          {/* Section 04 — All 14 policy sections */}
          <PrivacyContent />

        </div>

      </div>

      {/* Section 05 */}
      <RelatedPolicies />

      <Footer />

    </div>
  );
};

export default PrivacyPolicy;