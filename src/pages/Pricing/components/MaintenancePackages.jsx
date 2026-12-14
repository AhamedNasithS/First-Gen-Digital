
import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

import Reveal from "../../../components/common/Reveal.jsx";
import MaintenancePricing from "../../Services/pages/Maintenance/components/MaintenancePricing.jsx";

const MaintenancePackages = () => {
  return (
    <div className="bg-white">

      <MaintenancePricing
        sectionId="maintenance-pricing"
        eyebrow="Ongoing Website Maintenance"
        title="Reliable support beyond your website launch."
        description="Keep your digital platform updated and aligned with your business requirements through flexible monthly and annual maintenance plans."
      />

      <div className="mx-auto max-w-[1360px] px-5 pb-8 sm:px-8 lg:pb-14">

        <Reveal>

          <div className="flex justify-center">

            <Link
              to="/services/maintenance"
              onClick={() => {
                window.scrollTo({
                  top: 0,
                  behavior: "smooth",
                });
              }}
              className="group inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-[#0055FF]"
            >

              Explore Complete Maintenance Coverage

              <ArrowRight
                size={16}
                className="transition-transform group-hover:translate-x-1"
              />

            </Link>

          </div>

        </Reveal>

      </div>

    </div>
  );
};

export default MaintenancePackages;