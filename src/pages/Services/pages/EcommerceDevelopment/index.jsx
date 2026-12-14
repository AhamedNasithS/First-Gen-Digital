
import React from "react";

// Batch 1
import EcommerceHero from "./components/EcommerceHero";
import EcommerceBenefits from "./components/EcommerceBenefits";
import EcommerceTypes from "./components/EcommerceTypes";
import ShoppingExperience from "./components/ShoppingExperience";
import StoreManagement from "./components/StoreManagement";
import CommerceIntegrations from "./components/CommerceIntegrations";

// Batch 2
import EcommercePricing from "./components/EcommercePricing";
import EcommerceAddons from "./components/EcommerceAddons";
import EcommerceSupport from "./components/EcommerceSupport";
import EcommerceProcess from "./components/EcommerceProcess";
import EcommerceFAQ from "./components/EcommerceFAQ";
import EcommerceCTA from "./components/EcommerceCTA";
import Header from "../../../../components/header";
import Footer from "../../../../components/footer";

const EcommerceDevelopment = () => {
  return (
    <div className="w-full overflow-hidden bg-white text-[#101828]">

        <Header />

      {/* Batch 1 */}
      <EcommerceHero />

      <EcommerceBenefits />

      <EcommerceTypes />

      <ShoppingExperience />

      <StoreManagement />

      <CommerceIntegrations />

      {/* Batch 2 */}

      <EcommercePricing />

      <EcommerceAddons />

      <EcommerceSupport />

      <EcommerceProcess />

      <EcommerceFAQ />

      <EcommerceCTA />

      <Footer />

    </div>
  );
};

export default EcommerceDevelopment;