import React from "react";

const ProgressCard: React.FC = () => {
  return (
    <div className="bg-white rounded-xl shadow p-4">
      <div className="text-sm font-semibold mb-3">Progress</div>
      <div className="text-xs text-gray-500 mb-2">Step 3 of 5 • Partner Universities</div>

      <div className="w-full bg-gray-100 rounded-full h-3 overflow-hidden">
        <div className="h-3 bg-[#1376d6]" style={{ width: "60%" }} />
      </div>
    </div>
  );
};

export default ProgressCard;
