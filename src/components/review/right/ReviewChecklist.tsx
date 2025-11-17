import React from "react";

const items = [
  { label: "Personal Info", status: "Verified" },
  { label: "Academic", status: "Verified" },
  { label: "Preferences", status: "Verified" },
  { label: "Documents", status: "4/7" },
  { label: "Payment", status: "Pending" },
];

const ReviewChecklist: React.FC = () => {
  return (
    <div className="bg-white rounded-xl shadow p-4">
      <div className="text-sm font-semibold mb-3">Review & Confirm</div>
      <div className="space-y-2">
        {items.map((it) => (
          <div key={it.label} className="flex items-center justify-between bg-[#E9F7F5] rounded-full px-3 py-2">
            <div className="text-sm">{it.label}</div>
            <div className="text-xs bg-white text-[#1376d6] px-3 py-1 rounded-full">{it.status}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ReviewChecklist;
