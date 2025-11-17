import React from "react";

const PaymentsSnapshot: React.FC = () => {
  return (
    <div className="bg-white rounded-xl shadow p-4 dark:bg-gray-400">
      <div className="text-sm font-semibold mb-3">Payments Snapshot</div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
        <div className="bg-[#FBFEFF] rounded-lg p-3 dark:bg-gray-300">
          <div className="text-xs text-gray-500">Application Fees</div>
          <div className="text-lg font-semibold">₹12,000</div>
        </div>
        <div className="bg-[#FBFEFF] rounded-lg p-3 dark:bg-gray-300">
          <div className="text-xs text-gray-500">Commission (Est.)</div>
          <div className="text-lg font-semibold">₹80,000</div>
        </div>
      </div>
    </div>
  );
};

export default PaymentsSnapshot;
