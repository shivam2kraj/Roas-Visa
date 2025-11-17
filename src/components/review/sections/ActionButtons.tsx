import React from "react";

const ActionButtons: React.FC = () => {
  return (
    <div className="flex items-center justify-between mt-3">
      <button className="px-4 py-2 rounded-full bg-white border border-gray-200 text-sm">Back to Documents</button>
      <div className="flex gap-3">
        <button className="px-4 py-2 rounded-full bg-emerald-500 text-white text-sm">Save Draft</button>
        <button className="px-4 py-2 rounded-full bg-blue-600 text-white text-sm">Submit Application</button>
      </div>
    </div>
  );
};

export default ActionButtons;
