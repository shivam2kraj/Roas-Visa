import React from "react";

const ProgressCard: React.FC = () => {
  return (
    <div className="bg-white rounded-xl shadow p-4 dark:text-gray-300 dark:bg-gray-800">
      <div className="text-sm font-semibold mb-2">Progress</div>
      <div className="text-xs text-gray-500 mb-2">Step 4 of 5 • Commission Details</div>
      <div className="w-full bg-gray-100 rounded-full h-3 overflow-hidden">
        <div className="h-3 bg-blue-600" style={{ width: "66%" }} />
      </div>
    </div>
  );
};

export default ProgressCard;
