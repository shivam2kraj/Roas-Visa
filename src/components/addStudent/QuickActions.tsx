import React from "react";

const QuickActions: React.FC = () => {
  return (
    <div>
      <h4 className="text-md font-semibold mb-4 dark:text-white">Quick Actions</h4>
      <div className="space-y-3">
        <div className="flex items-center justify-between bg-[#12b4a6] text-white rounded-lg px-4 py-2">
          <div className="text-sm">Upload Resume</div>
          <div className="text-xs bg-white text-[#0f2740] px-3 py-1 rounded-full">Optional</div>
        </div>

        <div className="flex items-center justify-between bg-[#12b4a6] text-white rounded-lg px-4 py-2">
          <div className="text-sm">Schedule Call</div>
          <div className="text-xs bg-white text-[#0f2740] px-3 py-1 rounded-full">Today</div>
        </div>
      </div>
    </div>
  );
};

export default QuickActions;
