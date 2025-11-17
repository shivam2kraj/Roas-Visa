import React from "react";

const LedgerFilters: React.FC = () => {
  return (
    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 mb-3">
      <div className="flex gap-2 items-center">
        <div className="px-3 py-2 bg-[#E9F7F5] rounded-full text-sm">All</div>
        <div className="px-3 py-2 bg-[#E9F7F5] rounded-full text-sm">Pending</div>
        <div className="px-3 py-2 bg-[#E9F7F5] rounded-full text-sm">Partial</div>
        <div className="px-3 py-2 bg-[#E9F7F5] rounded-full text-sm">Settled</div>
      </div>

      <div className="flex gap-2">
        <button className="px-3 py-2 bg-white border border-gray-200 rounded-full text-sm">Sort</button>
        <button className="px-3 py-2 bg-white border border-gray-200 rounded-full text-sm">Advanced</button>
      </div>
    </div>
  );
};

export default LedgerFilters;
