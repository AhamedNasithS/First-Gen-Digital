
import React, {
  useCallback,
  useEffect,
  useState,
} from "react";

import TermsHero from "./components/TermsHero.jsx";
import PolicyNavigation from "./components/PolicyNavigation.jsx";
import GovernanceIndex from "./components/GovernanceIndex.jsx";
import TermsContent from "./components/TermsContent.jsx";
import CommercialContact from "./components/CommercialContact.jsx";
import TermsCTA from "./components/TermsCTA.jsx";

import {
  termsSections,
  termsMetadata,
} from "./termsData";
import Header from "../../../components/header/index.jsx";
import Footer from "../../../components/footer/index.jsx";

const TermsConditions = () => {
  const [activeSection, setActiveSection] =
    useState(termsSections[0].id);

  // Scroll to selected legal section.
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

  // Automatically highlight the current section.
  useEffect(() => {
    let frame = null;

    const updateActiveSection = () => {
      const sections = Array.from(
        document.querySelectorAll(
          "#terms-document [data-policy-section]"
        )
      );

      if (!sections.length) return;

      const offset = 150;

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

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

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

  // Support direct links such as:
  // /terms-and-conditions#payment-framework
  useEffect(() => {
    const hash = window.location.hash.slice(1);

    if (!hash) return;

    const validSection = termsSections.some(
      (item) => item.id === hash
    );

    if (!validSection) return;

    const frame = window.requestAnimationFrame(() => {
      navigateToSection(hash);
    });

    return () =>
      window.cancelAnimationFrame(frame);
  }, [navigateToSection]);

  return (
    <div
      id="terms-document"
      className="w-full min-w-0 bg-[#F5F7FA] text-[#101828]"
    >

<Header />

      {/* Page heading */}
      <TermsHero />

      {/* Related policy navigation */}
      <PolicyNavigation
        onNavigate={navigateToSection}
      />

      {/* Document metadata for printed copies */}
      <div className="print-only hidden px-5 py-4 text-xs text-slate-600">

        First Gen Digital
        {" | "}
        Version {termsMetadata.version}
        {" | "}
        Effective: {termsMetadata.effectiveDate}
        {" | "}
        Status: {termsMetadata.status}

      </div>

      {/* Legal document */}
      <div className="terms-layout mx-auto max-w-[1360px] px-5 py-7 sm:px-8 sm:py-10 lg:py-14">

        <div className="terms-grid grid min-w-0 items-start gap-7 lg:grid-cols-[280px_minmax(0,1fr)] lg:gap-10 xl:grid-cols-[310px_minmax(0,1fr)] xl:gap-14">

          {/* Sticky desktop / collapsible mobile index */}
          <GovernanceIndex
            activeSection={activeSection}
            onNavigate={navigateToSection}
          />

          {/* Main legal content */}
          <div className="min-w-0">

            <TermsContent />

            <CommercialContact />

          </div>

        </div>

      </div>

      {/* Bottom CTA */}
      <TermsCTA />

      <Footer />

    </div>
  );
};

export default TermsConditions;