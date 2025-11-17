import React from "react";

const snapshot = [
  { label: "Status", value: "New" },
  { label: "Lead Source", value: "Walk-in" },
  { label: "Assigned To", value: "Unassigned" },
];

const ApplicantSnapshot: React.FC = () => {
  return (
    <div>
      <h4 className="text-md font-semibold mb-4 dark:text-white">Applicant Snapshot</h4>

      <div className="space-y-3">
        {snapshot.map((s) => (
          <div key={s.label} className="flex items-center justify-between bg-[#E9F7F5] rounded-full px-4 py-2">
            <div className="text-sm text-[#0f2740]">{s.label}</div>
            <div className="text-xs bg-white px-3 py-1 rounded-full border border-gray-200 text-gray-600">{s.value}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ApplicantSnapshot;
