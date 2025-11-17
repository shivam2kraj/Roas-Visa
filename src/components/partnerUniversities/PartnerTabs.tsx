import React from "react";

const tabs = [
  "Personal",
  "Academic",
  "Partner Universities",
  "Documents",
  "Review",
];

const PartnerTabs: React.FC = () => {
  return (
    <div className="flex flex-wrap gap-2 mb-4">
      {tabs.map((tab, i) => (
        <div
          key={tab}
          className={`px-4 py-2 rounded-full text-sm font-medium ${
            i === 2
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

export default PartnerTabs;
