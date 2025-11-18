import React from "react";

const stats = [
  { label: "Applications", value: "352" },
  { label: "Acceptances", value: "215" },
  { label: "Revenue", value: "$82k" },
];

const QuickStats: React.FC = () => {
  return (
    <div className="bg-white rounded-xl shadow p-4 flex flex-wrap gap-2 dark:bg-gray-300">
      {stats.map((s) => (
        <div
          key={s.label}
          className="px-4 py-2 rounded-full bg-[#12b4a6] text-white text-sm flex items-center gap-2"
        >
          {s.label}
          <span className="bg-white text-[#1376d6] px-2 py-1 rounded-full text-xs">
            {s.value}
          </span>
        </div>
      ))}
    </div>
  );
};

export default QuickStats;
