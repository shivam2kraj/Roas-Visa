import React from "react";
import ApplicationSummary from "./ApplicationSummary";
import DocumentStatus from "./DocumentStatus";
import ProgressCard from "./ProgressCard";


const RightSidebar: React.FC = () => {
  return (
    <div className="space-y-4">
      <ApplicationSummary />
      <DocumentStatus />
      <ProgressCard />
    </div>
  );
};

export default RightSidebar;
