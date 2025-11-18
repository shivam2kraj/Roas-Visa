import React from "react";

const views = [
  { label: "Top 10 Countries", value: "Updated 2d" },
  { label: "North America Focus", value: "Updated 2d" },
  { label: "EU — Winter Intake", value: "Updated 3w" },
];

const SavedViewsSidebar: React.FC = () => {
  return (
    <div className="bg-white rounded-xl shadow p-4 dark:bg-gray-500">
      <div className="text-sm font-semibold mb-3 dark:text-gray-200">Saved Views</div>

      <div className="space-y-2 text-sm">
        {views.map((v) => (
          <div key={v.label} className="flex justify-between px-3 py-2 bg-[#FBFEFF] rounded-lg">
            <span>{v.label}</span>
            <span className="text-xs text-gray-500">{v.value}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SavedViewsSidebar;
