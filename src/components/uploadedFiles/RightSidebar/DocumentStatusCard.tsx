import React from "react";

const DocumentStatusCard: React.FC = () => {
  return (
    <div className="bg-white rounded-xl shadow p-4 space-y-3 dark:bg-gray-800">
      <div className="text-sm font-semibold dark:text-gray-300">Document Status</div>

      <StatusRow label="Pending" />
      <StatusRow label="In Review" />
      <StatusRow label="Approved" />
    </div>
  );
};

const StatusRow = ({ label }: { label: string }) => (
  <div className="flex items-center justify-between bg-[#FBFEFF] rounded-full px-3 py-2 text-sm">
    <div>{label}</div>
    <div className="w-2 h-2 rounded-full bg-[#12b4a6]" />
  </div>
);

export default DocumentStatusCard;
