import React from "react";

const pill = (label: string, value: string) => (
  <div className="px-4 py-2 bg-[#E9F7F5] rounded-full flex items-center gap-2 text-sm font-semibold">
    {label}
    <span className="bg-white px-2 py-1 rounded-full text-[#1376d6] text-xs">
      {value}
    </span>
  </div>
);

const UniversityStatsPills: React.FC = () => {
  return (
    <div className="flex flex-wrap gap-3">
      {pill("Partnered", "46")}
      {pill("Open Intakes", "18")}
      {pill("Avg. Commission", "12%")}
    </div>
  );
};

export default UniversityStatsPills;
