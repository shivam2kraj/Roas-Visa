import React from "react";

const ApplicationSummary: React.FC = () => {
  return (
    <div className="bg-white rounded-xl shadow p-4 dark:bg-gray-800">
      <div className="text-sm font-semibold mb-3 dark:text-gray-300">Application Summary</div>

      <div className="space-y-3">
        <div className="flex items-center justify-between bg-[#E9F7F5] rounded-full px-3 py-2">
          <div className="text-sm">Student</div>
          <div className="text-xs bg-white px-3 py-1 rounded-full text-[#1376d6]">Not selected</div>
        </div>

        <div className="flex items-center justify-between bg-[#E9F7F5] rounded-full px-3 py-2">
          <div className="text-sm">Intake</div>
          <div className="text-xs bg-white px-3 py-1 rounded-full text-[#1376d6]">Fall 2025</div>
        </div>

        <div className="flex items-center justify-between bg-[#E9F7F5] rounded-full px-3 py-2">
          <div className="text-sm">Universities</div>
          <div className="text-xs bg-white px-3 py-1 rounded-full text-[#1376d6]">3 selected</div>
        </div>

        <div className="flex gap-2 mt-2">
          <button className="flex-1 px-3 py-2 rounded-full bg-[#12b4a6] text-white text-sm">Create Application</button>
          <button className="px-3 py-2 rounded-full bg-white border border-gray-200 text-sm">Go to Documents</button>
        </div>
      </div>
    </div>
  );
};

export default ApplicationSummary;
