import React from "react";

const ApplicationSummary: React.FC = () => {
  return (
    <div className="bg-white shadow rounded-xl p-4">
      <div className="text-sm font-semibold mb-3">Application Summary</div>

      <div className="space-y-2 text-sm">
        <div className="flex justify-between bg-[#E9F7F5] rounded-full px-3 py-2">
          <span>Student</span>
          <span className="bg-white text-[#1376d6] px-3 py-1 rounded-full text-xs">Not selected</span>
        </div>

        <div className="flex justify-between bg-[#E9F7F5] rounded-full px-3 py-2">
          <span>Intake</span>
          <span className="bg-white text-[#1376d6] px-3 py-1 rounded-full text-xs">Fall 2025</span>
        </div>

        <div className="flex justify-between bg-[#E9F7F5] rounded-full px-3 py-2">
          <span>Universities</span>
          <span className="bg-white text-[#1376d6] px-3 py-1 rounded-full text-xs">3 selected</span>
        </div>

        <div className="flex gap-2 mt-2">
          <button className="flex-1 px-3 py-2 rounded-full bg-[#12b4a6] text-white text-sm">
            Create Application
          </button>
          <button className="px-3 py-2 rounded-full bg-white border border-gray-200 text-sm">
            Go to Documents
          </button>
        </div>
      </div>
    </div>
  );
};

export default ApplicationSummary;
