import React from "react";

const data = [
  { label: "Q1 2025", value: "58%" },
  { label: "Q2 2025", value: "61%" },
  { label: "Q3 2025", value: "64%" },
  { label: "Q4 2025", value: "68%" },
];

const AcceptanceTrendsCard: React.FC = () => {
  return (
    <div className="bg-white rounded-xl shadow p-4 dark:bg-gray-300">
      <div className="text-sm font-semibold mb-3">Acceptance Rate Trends</div>

      <div className="space-y-3 text-sm">
        {data.map((item) => (
          <div
            key={item.label}
            className="flex justify-between bg-[#FBFEFF] rounded-lg px-3 py-2 dark:bg-gray-200"
          >
            <span>{item.label}</span>
            <span className="px-3 py-1 rounded-full bg-white text-[#1376d6] text-xs">
              {item.value}
            </span>
          </div>
        ))}
      </div>

      <div className="text-[#1376d6] text-sm mt-3 cursor-pointer">
        Open Acceptance Report
      </div>
    </div>
  );
};

export default AcceptanceTrendsCard;
