import React from "react";

const DateRangeFilter: React.FC = () => {
  return (
    <div className="bg-white rounded-xl shadow p-4 dark:bg-gray-400">

      {/* Title */}
      <div className="text-sm font-semibold mb-4 dark:text-gray-50">
        Reports — Country-wise Data
      </div>

      {/* TOP GRID — LEFT + RIGHT */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

        {/* LEFT BLOCK */}
        <div className="space-y-3">
          {/* Date Range */}
          <div>
            <label className="text-xs text-gray-500 block mb-1 dark:text-gray-200">Date Range</label>
            <input
              type="text"
              defaultValue="Jan 1, 2025 — Dec 31, 2025"
              className="border border-gray-200 rounded-full px-4 py-2 text-sm w-full"
            />
          </div>

          {/* Top N Countries */}
          <div>
            <label className="text-xs text-gray-500 block mb-1 dark:text-gray-200">
              Top N Countries
            </label>
            <input
              type="text"
              defaultValue="10"
              className="border border-gray-200 rounded-full px-4 py-2 text-sm w-full"
            />
          </div>
        </div>

        {/* RIGHT BLOCK */}
        <div className="space-y-3">
          {/* Region */}
          <div>
            <label className="text-xs dark:text-gray-200 text-gray-500 block mb-1">Region</label>
            <input
              type="text"
              defaultValue="All"
              className="border border-gray-200 rounded-full px-4 py-2 text-sm w-full"
            />
          </div>

          {/* Program Level */}
          <div>
            <label className="text-xs text-gray-500 block mb-1 dark:text-gray-200">
              Program Level
            </label>
            <input
              type="text"
              defaultValue="Undergrad + Masters"
              className="border border-gray-200 rounded-full px-4 py-2 text-sm w-full"
            />
          </div>
        </div>
      </div>

      {/* FILTER PILLS */}
      <div className="flex flex-wrap gap-2 mt-4">
        <button className="px-4 py-2 rounded-full bg-[#E9F7F5] text-sm">
          All Countries
        </button>
        <button className="px-4 py-2 rounded-full bg-[#E9F7F5] text-sm">
          STEM
        </button>
        <button className="px-4 py-2 rounded-full bg-[#E9F7F5] text-sm">
          Business
        </button>
        <button className="px-4 py-2 rounded-full bg-[#E9F7F5] text-sm">
          Health
        </button>

        {/* RIGHT SIDE BUTTONS */}
        <div className="flex-1" />

        <button className="px-4 py-2 border rounded-full text-sm">
          Configure
        </button>

        <button className="px-4 py-2 rounded-full bg-[#1376d6] text-white text-sm">
          Export
        </button>
      </div>
    </div>
  );
};

export default DateRangeFilter;
