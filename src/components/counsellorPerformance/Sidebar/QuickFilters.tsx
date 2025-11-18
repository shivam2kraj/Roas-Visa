import React from "react";

const filters = [
  { label: "Acceptance ≥ 85%", value: "4 counsellors" },
  { label: "High Revenue", value: "5 tags" },
  { label: "Low Activity", value: "Last 30d" },
];

const QuickFilters: React.FC = () => {
  return (
    <div className="bg-white rounded-xl shadow p-4 space-y-2 dark:bg-gray-300">
      <div className="text-sm font-semibold mb-2">Quick Filters</div>

      {filters.map((f) => (
        <div
          key={f.label}
          className="flex justify-between bg-[#E9F7F5] px-3 py-2 rounded-full text-sm"
        >
          <span>{f.label}</span>
          <span className="bg-white px-2 py-1 rounded-full text-xs text-[#1376d6]">
            {f.value}
          </span>
        </div>
      ))}
    </div>
  );
};

export default QuickFilters;
