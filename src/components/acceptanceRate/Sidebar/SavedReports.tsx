import React from "react";

const reports = [
  { label: "Monthly Country Summary", updated: "Updated 2d" },
  { label: "Counsellor Conversion", updated: "Updated 5d" },
  { label: "Application Funnel", updated: "Updated 1w" },
];

const SavedReports: React.FC = () => {
  return (
    <div className="bg-white rounded-xl shadow p-4 dark:bg-gray-300">
      <div className="text-sm font-semibold mb-3">Saved Reports</div>

      <div className="space-y-2">
        {reports.map((r) => (
          <div
            key={r.label}
            className="flex justify-between bg-[#FBFEFF] px-3 py-2 rounded-lg text-sm"
          >
            <span>{r.label}</span>
            <span className="text-xs text-gray-500">{r.updated}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SavedReports;
