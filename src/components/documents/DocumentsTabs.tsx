import React from "react";

const tabs = [
  "Personal",
  "Academic",
  "Partner Universities",
  "Commission Details",
  "Application Fees",
  "Documents",
];

const DocumentsTabs: React.FC<{ active?: string }> = ({ active = "Documents" }) => {
  return (
    <div className="flex flex-wrap gap-3">
      {tabs.map((t) => {
        const activeStyle = t === active ? "bg-[#12b4a6] text-white" : "bg-[#E9F7F5] text-[#0f2740]";
        return (
          <div
            key={t}
            className={`px-4 py-2 rounded-full text-sm font-medium ${activeStyle}`}
          >
            {t}
          </div>
        );
      })}
    </div>
  );
};

export default DocumentsTabs;
