import React from "react";

const StatusSearchBar: React.FC = () => {
  return (
    <div className="flex flex-wrap items-center gap-3 w-full">
      <input
        placeholder="Search by name, university"
        className="flex-1 max-w-lg border border-gray-200 rounded-full px-4 py-2 text-sm"
      />
      <button className="px-3 py-2 rounded-full bg-[#E9F7F5] text-[#0f2740] text-sm">Filters</button>
    </div>
  );
};

export default StatusSearchBar;
