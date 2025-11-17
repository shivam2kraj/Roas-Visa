import React from "react";

const FeePageActions: React.FC = () => {
  return (
    <div className="flex items-center justify-between">
      <button className="px-4 py-2 rounded-full bg-white border border-gray-200 text-sm">
        Back to Commission
      </button>

      <button className="px-4 py-2 rounded-full bg-[#1376d6] text-white text-sm">
        Next Step
      </button>
    </div>
  );
};

export default FeePageActions;
