// __define-ocg__
import React from "react";
import CommissionHeader from "../partnerCommission/CommissionHeader";
import CommissionSetupForm from "../partnerCommission/CommissionSetupForm";
import CommissionTable from "../partnerCommission/CommissionTable";
import EligibilityConditions from "../partnerCommission/EligibilityConditions";
import Attachments from "../partnerCommission/Attachments";
import CommissionActions from "../partnerCommission/CommissionActions";
import RightSidebar from "../partnerCommission/RightSidebar";
import PartnerTabs from "../partnerUniversities/PartnerTabs";


const CommissionDetailsPage: React.FC = () => {
  return (
    <div className="p-6 bg-[#F6FBFB] min-h-screen dark:bg-gray-600">
      <PartnerTabs /> <span className="dark:text-gray-300">Commission Details is step 4</span> 

      <div
        className="mt-6 grid gap-6 grid-cols-1 lg:[grid-template-columns:72%_28%]"
      >
        {/* LEFT (main) */}
        <div className="space-y-4">
          <CommissionHeader />
          <CommissionSetupForm />
          <CommissionTable />
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
            <EligibilityConditions />
            <Attachments />
          </div>
          <CommissionActions />
        </div>

        {/* RIGHT SIDEBAR */}
        <div className="space-y-4">
          <RightSidebar />
        </div>
      </div>
    </div>
  );
};

export default CommissionDetailsPage;
