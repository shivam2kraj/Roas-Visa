import React from "react";

const Stat = ({ label, value }: { label: string; value: string }) => (
  <div className="px-4 py-2 bg-[#12b4a6] rounded-full text-white text-sm font-semibold flex items-center gap-2 ">
    {label}
    <span className="bg-white text-[#1376d6] px-2 py-1 text-xs rounded-full">{value}</span>
  </div>
);

const SummaryStats: React.FC = () => {
  return (
    <div className="flex flex-wrap gap-3">
      <Stat label="Total Tuition" value="$12,000" />
      <Stat label="No. of Installments" value="3" />
      <Stat label="Outstanding" value="$9,450" />
    </div>
  );
};

export default SummaryStats;
