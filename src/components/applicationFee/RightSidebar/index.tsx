import React from "react";
import ApplicationSummary from "./ApplicationSummary";
import FeesSnapshot from "./FeesSnapshot";
import ProgressCard from "./ProgressCard";

const RightSidebar: React.FC = () => {
  return (
    <div className="space-y-4">
      <ApplicationSummary />
      <FeesSnapshot />
      <ProgressCard />
    </div>
  );
};

export default RightSidebar;
