import React from "react";

const ApplicationSummary: React.FC = () => {
  return (
    <div className="bg-white rounded-xl shadow p-4 dark:bg-gray-800">
      <div className="text-sm font-semibold mb-3 dark:text-gray-300">Application Summary</div>

      <div className="space-y-3">
        <div className="flex items-center justify-between bg-[#E9F7F5] rounded-full px-3 py-2">
          <div className="text-sm">Student</div>
          <div className="text-xs bg-white px-3 py-1 rounded-full">Riya Sharma</div>
        </div>

        <div className="flex items-center justify-between bg-[#E9F7F5] rounded-full px-3 py-2">
          <div className="text-sm">Intake</div>
          <div className="text-xs bg-white px-3 py-1 rounded-full">Fall 2025</div>
        </div>

        <div className="flex items-center justify-between bg-[#E9F7F5] rounded-full px-3 py-2">
          <div className="text-sm">Universities</div>
          <div className="text-xs bg-white px-3 py-1 rounded-full">3 selected</div>
        </div>

        <div className="flex gap-3 mt-3">
          <button className="flex-1 px-3 py-2 bg-[#12b4a6] text-white rounded-full text-sm">Create Application</button>
          <button className="px-3 py-2 bg-white border border-gray-200 rounded-full text-sm">View All Documents</button>
        </div>
      </div>
    </div>
  );
};

export default ApplicationSummary;
