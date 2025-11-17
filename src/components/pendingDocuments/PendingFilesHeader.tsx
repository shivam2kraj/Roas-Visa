import React from "react";

const PendingFilesHeader: React.FC = () => {
  return (
    <div className="bg-white shadow rounded-xl p-4 dark:bg-gray-600 flex flex-col md:flex-row items-start md:items-center justify-between gap-3">
      <div className="text-sm font-semibold dark:text-gray-300">Uploaded Files</div>

      <div className="flex gap-2">
        <button className="px-4 py-2 bg-[#E9F7F5] rounded-full text-sm">
          Filters
        </button>
        <button className="px-4 py-2 bg-[#1376d6] text-white rounded-full text-sm">
          Send Remainder
        </button>
      </div>
    </div>
  );
};

export default PendingFilesHeader;
