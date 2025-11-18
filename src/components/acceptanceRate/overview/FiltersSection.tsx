import React from "react";

const FiltersSection: React.FC = () => {
  return (
    <div className="bg-white rounded-xl shadow p-4 space-y-4 dark:bg-gray-300">

      {/* Title Row */}
      <div className="flex justify-between text-sm font-semibold">
        <span>Reports — Overview</span>
        <div className="flex gap-4">
          <button className="text-gray-600">Configure</button>
          <button className="text-gray-600">Export</button>
        </div>
      </div>

      {/* FILTER GRID */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

        {/* LEFT BLOCK */}
        <div className="space-y-3">
          <div>
            <label className="text-xs text-gray-500 ">Date Range</label>
            <input
              type="text"
              defaultValue="Jan 1, 2025 — Dec 31, 2025"
              className="w-full rounded-full border px-4 py-2 text-sm"
            />
          </div>

          <div>
            <label className="text-xs text-gray-500">Country</label>
            <input
              type="text"
              defaultValue="All"
              className="w-full rounded-full border px-4 py-2 text-sm"
            />
          </div>
        </div>

        {/* RIGHT BLOCK */}
        <div className="space-y-3">
          <div>
            <label className="text-xs text-gray-500">Group By</label>
            <input
              type="text"
              defaultValue="Month"
              className="w-full rounded-full border px-4 py-2 text-sm"
            />
          </div>

          <div>
            <label className="text-xs text-gray-500">Counsellor</label>
            <input
              type="text"
              defaultValue="All"
              className="w-full rounded-full border px-4 py-2 text-sm"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default FiltersSection;
