import React from "react";

const tabs = [
  "Personal",
  "Academics",
  "Partner Universities",
  "Commission Details",
  "Application Fees",
  "Documents",
];

const FeesTabs: React.FC = () => {
  return (
    <div className="flex flex-wrap gap-2">
      {tabs.map((tab, i) => (
        <div
          key={tab}
          className={`px-4 py-2 rounded-full text-sm font-medium ${
            tab === "Application Fees"
              ? "bg-[#1376d6] text-white"
              : "bg-[#E9F7F5] text-[#0f2740]"
          }`}
        >
          {tab}
        </div>
      ))}
    </div>
  );
};

export default FeesTabs;
