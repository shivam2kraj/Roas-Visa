import React from "react";

const saved = [
  { label: "Quarterly Review", time: "Updated 4d" },
  { label: "New Joiners", time: "Updated 1w" },
  { label: "Revenue Focus", time: "Updated 2w" },
];

const SavedViews: React.FC = () => {
  return (
    <div className="bg-white rounded-xl shadow p-4 space-y-2 dark:bg-gray-300">
      <div className="text-sm font-semibold mb-3">Saved Views</div>

      {saved.map((s) => (
        <div
          key={s.label}
          className="flex justify-between bg-[#FBFEFF] px-3 py-2 rounded-lg text-sm"
        >
          <span>{s.label}</span>
          <span className="text-xs text-gray-500">{s.time}</span>
        </div>
      ))}
    </div>
  );
};

export default SavedViews;
