import React from "react";

const tabs = [
  "Overview",
  "Country-wise",
  "Acceptance",
  "Performance",
];

const HeaderTabs: React.FC = () => {
  return (
    <div className="flex flex-wrap gap-2 mb-3">
      {tabs.map((t, i) => (
        <div
          key={t}
          className={`px-4 py-2 rounded-full text-sm font-medium cursor-pointer ${
            i === 1
              ? "bg-[#1376d6] text-white"
              : "bg-[#E9F7F5] text-[#0f2740]"
          }`}
        >
          {t}
        </div>
      ))}
    </div>
  );
};

export default HeaderTabs;
