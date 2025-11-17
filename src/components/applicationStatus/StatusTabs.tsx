import React from "react";

const tabs = ["In Progress", "Offers", "Visa Granted"];

const StatusTabs: React.FC<{ active?: string }> = ({ active = "In Progress" }) => {
  return (
    <div className="flex gap-3 items-center">
      {tabs.map((t) => (
        <div
          key={t}
          className={`px-4 py-2 rounded-full text-sm font-medium ${
            t === active ? "bg-[#12b4a6] text-white" : "bg-[#E9F7F5] text-[#0f2740]"
          }`}
        >
          {t} <span className="ml-2 bg-white text-[#1376d6] px-2 py-0.5 rounded-full text-xs">{
            t === "In Progress" ? 32 : t === "Offers" ? 12 : 8
          }</span>
        </div>
      ))}
    </div>
  );
};

export default StatusTabs;
