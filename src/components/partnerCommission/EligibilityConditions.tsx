import React from "react";

const EligibilityConditions: React.FC = () => {
  return (
    <div className="bg-white rounded-xl shadow p-4 dark:bg-gray-600 dark:border">
      <div className="text-sm font-semibold mb-3 dark:text-gray-300">Eligibility & Conditions</div>

      <div className="grid grid-cols-1 gap-3">
        <div className="flex items-center justify-between bg-[#FBFEFF] rounded-lg p-3 dark:bg-gray-400">
          <div className="text-xs text-gray-600">Minimum Tuition Threshold</div>
          <div className="text-sm font-medium">$10,000</div>
        </div>

        <div className="flex items-center justify-between bg-[#FBFEFF] rounded-lg p-3 dark:bg-gray-400">
          <div className="text-xs text-gray-600">Deferral Policy</div>
          <div className="text-sm">Allowed once</div>
        </div>

        <div className="flex items-center justify-between bg-[#FBFEFF] rounded-lg p-3 dark:bg-gray-400">
          <div className="text-xs text-gray-600">Refund Clause</div>
          <div className="text-sm">Pro-rated</div>
        </div>
      </div>
    </div>
  );
};

export default EligibilityConditions;
