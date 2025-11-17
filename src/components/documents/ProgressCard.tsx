import React from "react";

const ProgressCard: React.FC = () => {
  return (
    <div className="bg-white rounded-xl shadow p-4 dark:bg-gray-800">
      <div className="text-sm font-semibold dark:text-gray-300 mb-3">Progress</div>

      <div className="text-xs text-gray-500 mb-2 dark:text-gray-400">Step 6 of 6 - Documents</div>
      <div className="w-full bg-gray-100 rounded-full h-3 overflow-hidden">
        <div className="h-3 bg-blue-600" style={{ width: "92%" }} />
      </div>
    </div>
  );
};

export default ProgressCard;
