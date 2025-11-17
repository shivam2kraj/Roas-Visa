import React from "react";

const SummaryActions: React.FC = () => {
  return (
    <div className="flex justify-end gap-3">
      <button className="px-4 py-2 rounded-full bg-white border border-gray-200 text-sm">Save Plan</button>
      <button className="px-4 py-2 rounded-full bg-[#1376d6] text-white text-sm">Generate Schedule</button>
    </div>
  );
};

export default SummaryActions;
