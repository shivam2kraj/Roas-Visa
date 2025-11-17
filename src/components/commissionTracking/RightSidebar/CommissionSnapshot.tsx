import React from "react";

const CommissionSnapshot: React.FC = () => {
  return (
    <div className="bg-white rounded-xl shadow p-4 dark:bg-gray-800">
      <div className="text-sm font-semibold mb-3 dark:text-gray-300">Payout Snapshot</div>
      <div className="space-y-3 text-sm">
        <div className="flex justify-between bg-[#FBFEFF] rounded-full px-3 py-2">
          <div>Avg Commission</div>
          <div className="bg-white px-3 py-1 rounded-full text-xs text-[#1376d6]">12%</div>
        </div>

        <div className="flex justify-between bg-[#FBFEFF] rounded-full px-3 py-2">
          <div>Expected Commission</div>
          <div className="bg-white px-3 py-1 rounded-full text-xs text-[#1376d6]">$5,400</div>
        </div>

        <div className="flex justify-between bg-[#FBFEFF] rounded-full px-3 py-2">
          <div>Next Payout</div>
          <div className="bg-white px-3 py-1 rounded-full text-xs text-[#1376d6]">30 days</div>
        </div>
      </div>
    </div>
  );
};

export default CommissionSnapshot;
