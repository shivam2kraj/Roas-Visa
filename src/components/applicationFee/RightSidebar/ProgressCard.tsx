import React from "react";

const ProgressCard: React.FC = () => {
  return (
    <div className="bg-white rounded-xl shadow p-4">
      <div className="text-sm font-semibold mb-2">Progress</div>
      <div className="text-xs text-gray-600 mb-2">Step 5 of 6 • Application Fees</div>

      <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
        <div className="h-3 bg-[#1376d6]" style={{ width: "80%" }} />
      </div>
    </div>
  );
};

export default ProgressCard;
