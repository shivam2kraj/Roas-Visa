import React from "react";

const ProgressSidebar: React.FC = () => {
  return (
    <div className="bg-white rounded-xl shadow p-4 dark:bg-gray-500">
      <div className="text-sm font-semibold mb-3 dark:text-gray-200">Progress</div>
      <div className="text-xs text-gray-500 mb-2 dark:text-gray-200">Reports • Country-wise Data</div>

      <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
        <div className="h-3 bg-blue-600" style={{ width: "45%" }} />
      </div>
    </div>
  );
};

export default ProgressSidebar;
