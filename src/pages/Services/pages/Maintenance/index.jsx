
import React from "react";

// Batch 1
import MaintenanceHero from "./components/MaintenanceHero";
import MaintenanceImportance from "./components/MaintenanceImportance";
import MaintenanceCapabilities from "./components/MaintenanceCapabilities";
import PlatformMonitoring from "./components/PlatformMonitoring";
import SecurityPerformance from "./components/SecurityPerformance";
import WebsiteUpdates from "./components/WebsiteUpdates";

// Batch 2
import MaintenancePricing from "./components/MaintenancePricing";
import MaintenanceComparison from "./components/MaintenanceComparison";
import ExistingWebsiteSupport from "./components/ExistingWebsiteSupport";
import MaintenanceScope from "./components/MaintenanceScope";
import MaintenanceProcess from "./components/MaintenanceProcess";
import SupportRequest from "./components/SupportRequest";
import MaintenanceFAQ from "./components/MaintenanceFAQ";
import MaintenanceCTA from "./components/MaintenanceCTA";
import Header from "../../../../components/header";
import Footer from "../../../../components/footer";

const Maintenance = () => {
  return (
    <div className="w-full overflow-hidden bg-white text-[#101828]">

        <Header />

      {/* Batch 1 */}
      <MaintenanceHero />

      <MaintenanceImportance />

      <MaintenanceCapabilities />

      <PlatformMonitoring />

      <SecurityPerformance />

      <WebsiteUpdates />

      {/* Batch 2 */}
      <MaintenancePricing />

      <MaintenanceComparison />

      <ExistingWebsiteSupport />

      <MaintenanceScope />

      <MaintenanceProcess />

      <SupportRequest />

      <MaintenanceFAQ />

      <MaintenanceCTA />

      <Footer />

    </div>
  );
};

export default Maintenance;