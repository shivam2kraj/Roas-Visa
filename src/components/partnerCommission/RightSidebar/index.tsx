import React from "react";
import ApplicationSummary from "./ApplicationSummary";
import PayoutSnapshot from "./PayoutSnapshot";
import ProgressCard from "./ProgressCard";

const RightSidebar: React.FC = () => {
  return (
    <div className="space-y-4 mx-2">
      <ApplicationSummary />
      <PayoutSnapshot />
      <ProgressCard />
    </div>
  );
};

export default RightSidebar;
