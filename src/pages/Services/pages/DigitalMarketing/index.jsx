
import React from "react";

// Batch 1
import MarketingHero from "./components/MarketingHero";
import MarketingBenefits from "./components/MarketingBenefits";
import SearchEngineOptimization from "./components/SearchEngineOptimization";
import LocalSEO from "./components/LocalSEO";
import GoogleAds from "./components/GoogleAds";
import MetaAds from "./components/MetaAds";
import ConversionTracking from "./components/ConversionTracking";

// Batch 2
import MarketingAnalytics from "./components/MarketingAnalytics";
import MarketingStrategy from "./components/MarketingStrategy";
import MarketingPricing from "./components/MarketingPricing";
import MarketingProcess from "./components/MarketingProcess";
import MarketingFAQ from "./components/MarketingFAQ";
import MarketingCTA from "./components/MarketingCTA";
import Header from "../../../../components/header";
import Footer from "../../../../components/footer";

const DigitalMarketing = () => {
  return (
    <div className="w-full overflow-hidden bg-white text-[#101828]">
        <Header />

      {/* Batch 1 */}
      <MarketingHero />

      <MarketingBenefits />

      <SearchEngineOptimization />

      <LocalSEO />

      <GoogleAds />

      <MetaAds />

      <ConversionTracking />

      {/* Batch 2 */}
      <MarketingAnalytics />

      <MarketingStrategy />

      <MarketingPricing />

      <MarketingProcess />

      <MarketingFAQ />

      <MarketingCTA />

      <Footer />

    </div>
  );
};

export default DigitalMarketing;