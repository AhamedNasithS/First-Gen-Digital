import React from "react";

import ServicesHero from "./components/ServicesHero";
import DevelopmentServices from "./components/DevelopmentServices";
import AutomationServices from "./components/AutomationServices";
import GrowthServices from "./components/GrowthServices";
import MaintenanceServices from "./components/MaintenanceServices";
import Footer from "../../components/footer";
import Header from "../../components/header";
import ServiceGuide from "./components/ServiceGuide";
import EngagementModels from "./components/EngagementModels";
import ServiceBenefits from "./components/ServiceBenefits";
import ServicesFAQ from "./components/ServiceFAQ";
import ServicesCTA from "./components/ServiceCTA"

const Services = () => { 

  return (
    <div className="w-full overflow-hidden bg-white text-[#101828]">

        <Header />

      <ServicesHero />

      <DevelopmentServices />

      <AutomationServices />

      <GrowthServices />

      <MaintenanceServices />

      <ServiceGuide />

      <EngagementModels />  

      <ServiceBenefits />

      <ServicesFAQ /> 

      <ServicesCTA />

      <Footer />

    </div>
  );
};

export default Services;