import React from "react";

const FeesSnapshot: React.FC = () => {
  return (
    <div className="bg-white shadow rounded-xl p-4">
      <div className="text-sm font-semibold mb-3">Fees Snapshot</div>

      <div className="space-y-2">
        <div className="flex justify-between bg-[#E9F7F5] rounded-full px-3 py-2 text-sm">
          <span>App Fee</span>
          <span className="bg-white text-[#1376d6] text-xs px-2 py-1 rounded-full">$100</span>
        </div>

        <div className="flex justify-between bg-[#E9F7F5] rounded-full px-3 py-2 text-sm">
          <span>Waivers Applied</span>
          <span className="bg-white text-[#1376d6] text-xs px-2 py-1 rounded-full">Yes</span>
        </div>

        <div className="flex justify-between bg-[#E9F7F5] rounded-full px-3 py-2 text-sm">
          <span>Next Deadline</span>
          <span className="bg-white text-[#1376d6] text-xs px-2 py-1 rounded-full">Dec 5th</span>
        </div>
      </div>
    </div>
  );
};

export default FeesSnapshot;
