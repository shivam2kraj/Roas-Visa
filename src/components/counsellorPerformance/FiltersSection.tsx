import React from "react";

const FiltersSection: React.FC = () => {
  return (
    <div className="bg-white rounded-xl shadow p-4 space-y-4 dark:bg-gray-300">

      <div className="text-sm font-semibold">Reports — Counsellor Performance</div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        
        {/* LEFT */}
        <div className="space-y-3">
          <div>
            <label className="text-xs text-gray-500">Date Range</label>
            <input
              type="text"
              defaultValue="Last 12 months"
              className="w-full rounded-full border px-4 py-2 text-sm"
            />
          </div>

          <div>
            <label className="text-xs text-gray-500">Counsellor</label>
            <input
              type="text"
              defaultValue="All Counsellors"
              className="w-full rounded-full border px-4 py-2 text-sm"
            />
          </div>
        </div>

        {/* RIGHT */}
        <div className="space-y-3">
          <div>
            <label className="text-xs text-gray-500">Metric</label>
            <input
              type="text"
              defaultValue="Applications + Acceptances + Revenue"
              className="w-full rounded-full border px-4 py-2 text-sm"
            />
          </div>

          <div>
            <label className="text-xs text-gray-500">Sort By</label>
            <input
              type="text"
              defaultValue="Acceptance Rate (High → Low)"
              className="w-full rounded-full border px-4 py-2 text-sm"
            />
          </div>
        </div>

      </div>
    </div>
  );
};

export default FiltersSection;
