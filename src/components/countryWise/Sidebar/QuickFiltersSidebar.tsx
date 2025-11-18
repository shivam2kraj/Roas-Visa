import React from "react";

const filters = [
  { label: "High Acceptance (>60%)", value: "8 countries" },
  { label: "Emerging Markets", value: "5 countries" },
  { label: "Backlogs Sensitive", value: "3 countries" },
];

const QuickFiltersSidebar: React.FC = () => {
  return (
    <div className="bg-white rounded-xl shadow p-4 dark:bg-gray-500">
      <div className="text-sm font-semibold mb-3 dark:text-gray-200">Quick Filters</div>

      <div className="space-y-2">
        {filters.map((f) => (
          <div key={f.label} className="flex justify-between items-center bg-[#E9F7F5] rounded-full px-3 py-2 text-sm">
            <span>{f.label}</span>
            <span className="bg-white rounded-full text-[#1376d6] text-xs px-2 py-1">{f.value}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default QuickFiltersSidebar;
