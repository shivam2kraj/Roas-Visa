import React from "react";
import ApplicationSummary from "./ApplicationSummary";
import MatchedPrograms from "./MatchedPrograms";
import ProgressCard from "./ProgressCard";

const RightSidebar: React.FC = () => {
  return (
    <div className="space-y-4">
      <ApplicationSummary />
      <MatchedPrograms />
      <ProgressCard />
    </div>
  );
};

export default RightSidebar;
