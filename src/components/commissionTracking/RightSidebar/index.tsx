import React from "react";
import ApplicationSummary from "./ApplicationSummary";
import CommissionSnapshot from "./CommissionSnapshot";
import ProgressCard from "./ProgressCard";


const RightSidebar: React.FC = () => {
  return (
    <div className="space-y-4 mx-2">
      <ApplicationSummary />
      <CommissionSnapshot />
      <ProgressCard />
    </div>
  );
};

export default RightSidebar;
