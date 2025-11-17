import React from "react";
import PartnerTabs from "../partnerUniversities/PartnerTabs";
import PartnerFilterHeader from "../partnerUniversities/PartnerFilterHeader";
import PartnerSelectionForm from "../partnerUniversities/PartnerSelectionForm";
import MatchedPartnersHeader from "../partnerUniversities/MatchedPartnersHeader";
import PartnerTable from "../partnerUniversities/PartnerTable";
import CommissionOverview from "../partnerUniversities/CommissionOverview";
import RightSidebar from "../documents/RightSidebar";


const PartnerUniversitiesPage: React.FC = () => {
  return (
    <div className="p-6">
      <PartnerTabs />

      <div
        className="
          grid gap-4
          grid-cols-1
          lg:[grid-template-columns:72%_28%]
        "
      >
        {/* LEFT */}
        <div className="space-y-4">
          <PartnerFilterHeader />
          <PartnerSelectionForm />
          <MatchedPartnersHeader />
          <PartnerTable />
          <CommissionOverview />
        </div>

        {/* RIGHT */}
        <RightSidebar />
      </div>
    </div>
  );
};

export default PartnerUniversitiesPage;
