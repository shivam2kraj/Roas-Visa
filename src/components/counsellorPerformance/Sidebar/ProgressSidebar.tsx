import React from "react";

const ProgressSidebar: React.FC = () => {
  return (
    <div className="bg-white rounded-xl shadow p-4 dark:bg-gray-300">
      <div className="text-sm font-semibold mb-3">Progress</div>
      <div className="text-xs text-gray-500 mb-2">Reports • Counsellor Performance</div>

      <div className="w-full bg-gray-200 rounded-full h-3">
        <div className="bg-[#1376d6] h-3 rounded-full" style={{ width: "62%" }} />
      </div>
    </div>
  );
};

export default ProgressSidebar;
