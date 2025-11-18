import React from "react";

const InsightRow = ({ label, value }: { label: string; value: string }) => (
  <div className="flex justify-between items-center bg-[#12b4a6] text-white px-4 py-2 rounded-lg">
    <span className="text-sm">{label}</span>
    <span className="bg-white text-[#0f2740] text-sm px-3 py-1 rounded-full">
      {value}
    </span>
  </div>
);

const StudentInsightsCard: React.FC = () => {
  return (
    <div className="bg-white rounded-xl shadow p-5 space-y-3">
      <h3 className="text-md font-semibold mb-2">Student Insights</h3>

      <InsightRow label="Total Students" value="148" />
      <InsightRow label="Active Applications" value="56" />
      <InsightRow label="Pending Docs" value="24" />
    </div>
  );
};

export default StudentInsightsCard;
