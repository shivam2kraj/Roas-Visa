import React from "react";

const items = [
  { program: "Canada — Computer Science", apps: "24 apps" },
  { program: "UK — Business Management", apps: "19 apps" },
  { program: "USA — Data Science", apps: "17 apps" },
  { program: "Australia — Nursing", apps: "15 apps" },
];

const TopProgramsCard = () => {
  return (
    <div className="bg-white rounded-xl shadow p-4 dark:bg-gray-500">
      <div className="text-sm font-semibold mb-3 dark:text-gray-200">Top Programs by Country</div>

      <div className="space-y-3 text-sm">
        {items.map((i) => (
          <div key={i.program} className="flex justify-between bg-[#FBFEFF] rounded-lg px-3 py-2 dark:bg-gray-400">
            <span>{i.program}</span>
            <span className="px-3 py-1 bg-white text-[#1376d6] text-xs rounded-full">{i.apps}</span>
          </div>
        ))}
      </div>

      <div className="text-[#1376d6] text-sm mt-4 cursor-pointer dark:text-blue-300">
        View Programs
      </div>
    </div>
  );
};

export default TopProgramsCard;
