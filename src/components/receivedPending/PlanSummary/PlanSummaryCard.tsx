import React from "react";
import SummaryStats from "./SummaryStats";
import SummaryForm from "./SummaryForm";
import SummaryActions from "./SummaryActions";


const PlanSummaryCard: React.FC = () => {
  return (
    <div className="bg-white rounded-xl shadow p-5 space-y-4 dark:bg-gray-400">
      <SummaryStats />
      <SummaryForm />
      <SummaryActions />
    </div>
  );
};

export default PlanSummaryCard;
