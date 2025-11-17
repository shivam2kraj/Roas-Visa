import React from "react";

const ApplicationSummary: React.FC = () => {
  return (
    <div className="bg-white rounded-xl shadow p-4 dark:bg-gray-800">
      <div className="text-sm font-semibold mb-4 dark:text-gray-300">Application Summary</div>

      <div className="space-y-3 text-sm">
        <SummaryRow label="Student" value="Not selected" />
        <SummaryRow label="Intake" value="Fall 2025" />
        <SummaryRow label="Universities" value="3 selected" />

        <div className="flex gap-2 mt-2">
          <button className="flex-1 px-3 py-2 rounded-full bg-[#12b4a6] text-white text-sm">
            Create Application
          </button>
          <button className="px-3 py-2 rounded-full bg-white border border-gray-200 text-sm">
            View All Docs
          </button>
        </div>
      </div>
    </div>
  );
};

const SummaryRow = ({ label, value }: any) => (
  <div className="flex items-center justify-between bg-[#E9F7F5] px-3 py-2 rounded-full">
    <span>{label}</span>
    <span className="text-xs bg-white px-3 py-1 rounded-full text-[#1376d6]">
      {value}
    </span>
  </div>
);

export default ApplicationSummary;
