
import React from "react";

// Batch 1
import WebsiteHero from "./components/WebsiteHero";
import WebsiteBenefits from "./components/WebsiteBenefits";
import WebsiteTypes from "./components/WebsiteTypes";
import WebsiteFeatures from "./components/WebsiteFeatures";
import ResponsiveDesign from "./components/ResponsiveDesign";
import DevelopmentTechnology from "./components/DevelopmentTechnology";

// Batch 2
import WebsitePricing from "./components/WebsitePricing";
import WebsiteAddons from "./components/WebsiteAddons";
import WebsiteProcess from "./components/WebsiteProcess";
import WebsiteFAQ from "./components/WebsiteFAQ";
import WebsiteCTA from "./components/WebsiteCTA";
import Header from "../../../../components/header/index";
import Footer from "../../../../components/footer/index";

const WebsiteDevelopment = () => {
  return (
    <div className="w-full overflow-hidden bg-white text-[#101828]">

<Header />

      <WebsiteHero />

      <WebsiteBenefits />

      <WebsiteTypes />

      <WebsiteFeatures />

      <ResponsiveDesign />

      <DevelopmentTechnology />

      {/* Batch 2 */}
      <WebsitePricing />

      <WebsiteAddons />

      <WebsiteProcess />

      <WebsiteFAQ />

      <WebsiteCTA />

      <Footer />

    </div>
  );
};

export default WebsiteDevelopment;
