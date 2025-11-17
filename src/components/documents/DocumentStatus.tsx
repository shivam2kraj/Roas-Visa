import React from "react";

const DocumentStatus: React.FC = () => {
  return (
    <div className="bg-white rounded-xl shadow p-4 dark:bg-gray-800">
      <div className="text-sm font-semibold mb-3 dark:text-gray-300">Document Status</div>

      <div className="space-y-2">
        <div className="flex items-center justify-between bg-[#F8FAFB] rounded-md px-3 py-2 dark:bg-gray-500">
          <div className="text-sm dark:text-gray-300">Pending</div>
          <div className="text-xs text-gray-500 dark:text-gray-400">—</div>
        </div>
        <div className="flex items-center justify-between bg-[#F8FAFB] rounded-md px-3 py-2 dark:bg-gray-500">
          <div className="text-sm dark:text-gray-300">In Review</div>
          <div className="text-xs text-gray-500 dark:text-gray-400">2</div>
        </div>
        <div className="flex items-center justify-between bg-[#F8FAFB] rounded-md px-3 py-2 dark:bg-gray-500">
          <div className="text-sm dark:text-gray-300">Approved</div>
          <div className="text-xs text-gray-500 dark:text-gray-400">5</div>
        </div>
      </div>
    </div>
  );
};

export default DocumentStatus;
