import React from "react";

const PartnerFilterHeader: React.FC = () => {
  return (
    <div className="flex flex-wrap items-center justify-between bg-white rounded-xl shadow p-4 mb-4 dark:bg-gray-600">
      <div className="text-md font-semibold dark:text-gray-300">Select Partner Universities</div>

      <div className="flex gap-2">
        <button className="px-4 py-2 rounded-full bg-[#E9F7F5] text-[#0f2740] text-sm">
          Filters
        </button>
        <button className="px-4 py-2 rounded-full bg-[#1376d6] text-white text-sm">
          Add to Application
        </button>
      </div>
    </div>
  );
};

export default PartnerFilterHeader;
