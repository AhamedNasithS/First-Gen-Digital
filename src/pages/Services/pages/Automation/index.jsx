
import React from "react";

// Batch 1
import AutomationHero from "./components/AutomationHero";
import ConnectedBusiness from "./components/ConnectedBusiness";
import AutomationCapabilities from "./components/AutomationCapabilities";
import WhatsAppAutomation from "./components/WhatsAppAutomation";
import BookingAutomation from "./components/BookingAutomation";
import PaymentAutomation from "./components/PaymentAutomation";
import NotificationAutomation from "./components/NotificationAutomation";

// Batch 2
import DataSynchronization from "./components/DataSynchronization";
import APIIntegrations from "./components/APIIntegrations";
import IndustryWorkflows from "./components/IndustryWorkflows";
import AutomationPricing from "./components/AutomationPrice";
import AutomationProcess from "./components/AutomationProcess";
import AutomationMaintenance from "./components/AutomationMaintenance";
import AutomationFAQ from "./components/AutomationFAQ";
import AutomationCTA from "./components/AutomationCTA";
import Header from "../../../../components/header";
import Footer from "../../../../components/footer";

const Automation = () => {
  return (
    <div className="w-full overflow-hidden bg-white text-[#101828]">

        <Header />


      {/* Batch 1 */}
      <AutomationHero />

      <ConnectedBusiness />

      <AutomationCapabilities />

      <WhatsAppAutomation />

      <BookingAutomation />

      <PaymentAutomation />

      <NotificationAutomation />

      {/* Batch 2 */}
      <DataSynchronization />

      <APIIntegrations />

      <IndustryWorkflows />

      <AutomationPricing />

      <AutomationProcess />

      <AutomationMaintenance />

      <AutomationFAQ />

      <AutomationCTA />

      <Footer />

    </div>
  );
};

export default Automation;