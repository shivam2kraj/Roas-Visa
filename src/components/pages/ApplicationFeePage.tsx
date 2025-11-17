import React from "react";
import FeesTabs from "../applicationFee/FeesTabs";
import FeesSetupForm from "../applicationFee/FeesSetupForm";
import UniversityFeeTable from "../applicationFee/UniversityFeeTable";
import PaymentAllocation from "../applicationFee/PaymentAllocation";
import AttachmentsSection from "../applicationFee/AttachmentsSection";
import FeePageActions from "../applicationFee/FeePageActions";
import RightSidebar from "../documents/RightSidebar";


const ApplicationFeePage: React.FC = () => {
  return (
    <div className="">
      {/* <DocumentsHeader /> */}

      <div className="p-6">
      <FeesTabs />

      <div
        className="
          mt-6 grid gap-4
          grid-cols-1 
          lg:[grid-template-columns:72%_28%]
        "
      >
        {/* LEFT CONTENT */}
        <div className="space-y-4">
          <FeesSetupForm />
          <UniversityFeeTable />
          <PaymentAllocation />
          <AttachmentsSection />
          <FeePageActions />
        </div>

        {/* RIGHT SIDEBAR */}
        <RightSidebar />
      </div>
    </div>

    
    </div>
  );
};

export default ApplicationFeePage;
