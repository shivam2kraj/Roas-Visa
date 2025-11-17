import React from "react";

const UploadedActions: React.FC = () => {
  return (
    <div className="flex items-center justify-between mt-3">
      <button className="px-4 py-2 rounded-full bg-white border border-gray-200 text-sm">
        Back
      </button>

      <button className="px-4 py-2 rounded-full bg-[#1376d6] text-white text-sm">
        Submit Application
      </button>
    </div>
  );
};

export default UploadedActions;
