import React from "react";
import PartnerOverviewStats from "./PartnerOverviewStats";
import PartnerTable from "./PartnerTable";


const PartnerOverviewCard: React.FC = () => {
  return (
    <div className="bg-white rounded-xl shadow p-4 dark:bg-gray-600">

      <div className="flex items-center justify-between mb-4">
        <div className="text-sm font-semibold dark:text-gray-300">Partner Overview</div>

        <button className="px-4 py-2 bg-[#1376d6] text-white rounded-full text-sm">
          New Commission
        </button>
      </div>

      <PartnerOverviewStats />

      <PartnerTable />
    </div>
  );
};

export default PartnerOverviewCard;
