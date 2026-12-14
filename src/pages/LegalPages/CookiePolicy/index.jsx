
import React, {
  useState,
  useEffect,
  useCallback,
} from "react";

import { useLocation } from "react-router-dom";

import CookieHero from "./components/CookieHero";
import CookieOverview from "./components/CookieOverview";
import CookieSidebar from "./components/CookieSidebar";
import CookieContent from "./components/CookieContent";
import CookiePreferences from "./components/CookiePreferences";

import { cookieSections } from "./cookieData";
import Header from "../../../components/header";
import Footer from "../../../components/footer";

const CookiePolicy = () => {
  const location = useLocation();

  const [activeSection, setActiveSection] =
    useState(cookieSections[0].id);

  // Navigate to an individual section.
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
          "#cookie-document [data-cookie-section]"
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

    const validSection =
      hash === "cookie-preferences" ||
      cookieSections.some(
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

      {/* Existing Header */}
      <Header />

      <div
        id="cookie-document"
        className="w-full min-w-0 bg-[#F0F2F5] text-[#101828]"
      >

        {/* Section 01 */}
        <CookieHero />

        {/* Section 02 */}
        <CookieOverview />

        {/* Main legal document */}
        <div className="cookie-layout mx-auto max-w-[1360px] px-5 pb-10 pt-3 sm:px-8 sm:pb-16 lg:pb-20">

          <div className="cookie-grid grid min-w-0 items-start gap-5 lg:grid-cols-[260px_minmax(0,1fr)] lg:gap-8 xl:grid-cols-[290px_minmax(0,1fr)] xl:gap-10">

            {/* Section 03 */}
            <CookieSidebar
              activeSection={activeSection}
              onNavigate={navigateToSection}
            />

            {/* Sections 04 & 05 */}
            <CookieContent
              onNavigate={navigateToSection}
            />

          </div>

        </div>

        {/* Section 06 — Functional preference manager */}
        <CookiePreferences />

      </div>

      {/* Existing Footer */}
      <Footer />

    </>
  );
};

export default CookiePolicy;