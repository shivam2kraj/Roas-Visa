import React from "react";

const ReportFooterActions: React.FC = () => {
  return (
    <div className="flex items-center justify-between mt-3">
      <button className="px-4 py-2 rounded-full bg-white border text-sm">
        Back to Overview
      </button>

      <button className="px-4 py-2 rounded-full bg-[#1376d6] text-white text-sm">
        Next: Acceptance Rate
      </button>
    </div>
  );
};

export default ReportFooterActions;
