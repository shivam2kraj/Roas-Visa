import React from "react";

const ReceiptFilters: React.FC = () => {
  return (
    <div className="flex flex-wrap gap-2 justify-between mb-3">
      <div className="flex gap-2">
        <button className="px-3 py-1 rounded-full bg-[#12b4a6] text-white text-sm">All</button>
        <button className="px-3 py-1 rounded-full bg-[#E9F7F5] text-sm">Pending</button>
        <button className="px-3 py-1 rounded-full bg-[#E9F7F5] text-sm">Paid</button>
        <button className="px-3 py-1 rounded-full bg-[#E9F7F5] text-sm">Overdue</button>
      </div>

      <div className="flex gap-2">
        <button className="px-3 py-1 rounded-full border text-sm">Sort</button>
        <button className="px-3 py-1 rounded-full border text-sm">Advanced</button>
      </div>
    </div>
  );
};

export default ReceiptFilters;
