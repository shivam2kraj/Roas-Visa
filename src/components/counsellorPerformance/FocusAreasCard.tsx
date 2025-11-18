import React from "react";

const focus = [
  { label: "Follow-up within 48h", value: "+12%" },
  { label: "Backlog-sensitive routing", value: "+9%" },
  { label: "Scholarship guidance", value: "+5%" },
  { label: "IELTS prep referrals", value: "+4%" },
];

const FocusAreasCard: React.FC = () => {
  return (
    <div className="bg-white rounded-xl shadow p-4 dark:bg-gray-300">

      <div className="text-sm font-semibold mb-3">Focus Areas</div>

      <div className="space-y-3">
        {focus.map((f) => (
          <div
            key={f.label}
            className="flex justify-between bg-[#FBFEFF] px-3 py-2 rounded-lg text-sm dark:bg-gray-200"
          >
            <span>{f.label}</span>
            <span className="text-[#1376d6] font-semibold">{f.value}</span>
          </div>
        ))}
      </div>

      <div className="text-[#1376d6] text-sm mt-3 cursor-pointer">
        View Playbooks
      </div>
    </div>
  );
};

export default FocusAreasCard;
