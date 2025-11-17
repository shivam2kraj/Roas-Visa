import React from "react";

const AssigneeSection: React.FC = () => {
  return (
    <div className="bg-white rounded-xl shadow p-4">
      <div className="text-sm font-semibold mb-3">Assignee</div>

      <div className="text-sm text-gray-700">
        <div><span className="font-medium">Counsellor</span></div>
        <div className="mt-2">Priya N.</div>
        <div className="text-xs text-gray-500">Owner</div>
      </div>
    </div>
  );
};

export default AssigneeSection;
