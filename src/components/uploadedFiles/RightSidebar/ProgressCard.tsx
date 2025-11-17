import React from "react";

const ProgressCard: React.FC = () => {
  return (
    <div className="bg-white rounded-xl shadow p-4 dark:bg-gray-800">
      <div className="text-sm font-semibold mb-2 dark:text-gray-300">Progress</div>
      <div className="text-xs text-gray-500 mb-2">
        Step 6 of 6 • Uploaded Files
      </div>

      <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
        <div className="h-3 bg-blue-600" style={{ width: "100%" }} />
      </div>
    </div>
  );
};

export default ProgressCard;
