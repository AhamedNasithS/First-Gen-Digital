import React from "react";

import CompanyHero from "./components/CompanyHero";
import CompanyOverview from "./components/CompanyOverview";
import MissionVision from "./components/MissionVision";
import Expertise from "./components/Expertise";
import CorePrinciples from "./components/CorePrinciples";
import Header from "../../components/header";
import Footer from "../../components/footer";
import Approach from "./components/Approach";
import TechnologyExpertise from "./components/TechnologyExpertise";
import CustomerCommitment from "./components/CustomerCommitment";
import CompanyCTA from "./components/CompanyCTA";

const Company = () => {
    return (
        <div className="w-full overflow-hidden bg-white text-[#101828]">
            <Header />
            <CompanyHero />

            <CompanyOverview />

            <MissionVision />

            <Expertise />

            <CorePrinciples />

            <Approach />

            <TechnologyExpertise />

            <CustomerCommitment />

            <CompanyCTA />
            <Footer />
        </div>
    );
};

export default Company;