import React from "react";
import ApplicationSummary from "./ApplicationSummary";
import DocumentStatusCard from "./DocumentStatusCard";
import ProgressCard from "./ProgressCard";

const RightSidebar: React.FC = () => {
  return (
    <div className="space-y-4 mx-3">
      <ApplicationSummary />
      <DocumentStatusCard />
      <ProgressCard />
    </div>
  );
};

export default RightSidebar;
