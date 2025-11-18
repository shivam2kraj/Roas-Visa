import React from "react";

const ActionRow = ({ label, time }: { label: string; time: string }) => (
  <div className="flex justify-between items-center bg-[#E9F7F5] px-4 py-2 rounded-lg">
    <span className="text-sm text-[#0f2740]">{label}</span>
    <span className="bg-white text-[#1376d6] text-xs px-3 py-1 rounded-full shadow-sm">
      {time}
    </span>
  </div>
);

const RecentActionsCard: React.FC = () => {
  return (
    <div className="bg-white rounded-xl shadow p-5 space-y-3">
      <h3 className="text-md font-semibold mb-2">Recent Actions</h3>

      <ActionRow label="New student added" time="2m ago" />
      <ActionRow label="Docs uploaded" time="10m ago" />
      <ActionRow label="Commission updated" time="1h ago" />
    </div>
  );
};

export default RecentActionsCard;
