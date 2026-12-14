
import React from "react";

// Batch 1
import WebAppHero from "./components/WebAppHero.jsx";
import BusinessChallenges from "./components/BusinessChallenges.jsx";
import SoftwareSolutions from "./components/SoftwareSolutions.jsx";
import ApplicationDashboard from "./components/ApplicationDashboard.jsx";
import ApplicationFeatures from "./components/ApplicationFeatures.jsx";
import ApplicationIntegrations from "./components/ApplicationIntegrations.jsx";

// Batch 2
import SoftwareArchitecture from "./components/SoftwareArchitecture.jsx";
import ApplicationSecurity from "./components/ApplicationSecurity.jsx";
import ApplicationPricing from "./components/ApplicationPricing.jsx";
import ApplicationProcess from "./components/ApplicationProcess.jsx";
import ApplicationDeliverables from "./components/ApplicationDeliverables.jsx";
import ApplicationFAQ from "./components/ApplicationFAQ.jsx";
import ApplicationCTA from "./components/ApplicationCTA.jsx";
import Header from "../../../../components/header/index.jsx";
import Footer from "../../../../components/footer/index.jsx";

const WebApplications = () => {
  return (
    <div className="w-full overflow-hidden bg-white text-[#101828]">

        <Header />

      {/* Batch 1 */}
      <WebAppHero />

      <BusinessChallenges />

      <SoftwareSolutions />

      <ApplicationDashboard />

      <ApplicationFeatures />

      <ApplicationIntegrations />

      {/* Batch 2 */}
      <SoftwareArchitecture />

      <ApplicationSecurity />

      <ApplicationPricing />

      <ApplicationProcess />

      <ApplicationDeliverables />

      <ApplicationFAQ />

      <ApplicationCTA />

<Footer />
    </div>
  );
};

export default WebApplications;