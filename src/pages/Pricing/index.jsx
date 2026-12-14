
import React from "react";

// Batch 1
import PricingHero from "./components/PricingHero";
import WebsitePackages from "./components/WebsitePackages";
import WebsiteComparison from "./components/WebsiteComparison";
import SpecializedSolutions from "./components/SpecializedSolutions";
import AdditionalFeatures from "./components/AdditionalFeatures";
import MaintenancePackages from "./components/MaintenancePackages";

// Batch 2
import SpecializedServices from "./components/SpecializedServices";
import ProjectEstimator from "./components/ProjectEstimator";
import PaymentStructure from "./components/PaymentStructure";
import PricingFAQ from "./components/PricingFAQ";
import PricingCTA from "./components/PricingCTA";
import Header from "../../components/header";
import Footer from "../../components/footer";

const Pricing = () => {
  return (
    <div className="w-full min-w-0 bg-white text-[#101828]">
        <Header />

      {/* Batch 1 */}
      <PricingHero />

      <WebsitePackages />

      <WebsiteComparison />

      <SpecializedSolutions />

      <AdditionalFeatures />

      <MaintenancePackages />

      {/* Batch 2 */}
      <SpecializedServices />

      <ProjectEstimator />

      <PaymentStructure />

      <PricingFAQ />

      <PricingCTA />

      <Footer />

    </div>
  );
};

export default Pricing;