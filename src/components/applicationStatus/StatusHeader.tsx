import React from "react";

const StatusHeader: React.FC = () => {
  return (
    <div className="flex items-center justify-between w-full">
      <div className="text-sm text-gray-700 dark:text-white">Application Status</div>
      <div className="flex items-center gap-3">
        <button className="px-3 py-1 rounded-full bg-white border border-gray-200 text-sm ">Back to Students</button>
        <button className="px-3 py-1 rounded-full bg-[#12b4a6] text-white text-sm">Export</button>
      </div>
    </div>
  );
};

export default StatusHeader;
