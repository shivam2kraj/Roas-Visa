import React from "react";

const pillList = ["All Pending", "Student", "Counsellor", "Staff", "Overdue"];

const FileFilters: React.FC = () => {
  return (
    <div className="bg-white shadow rounded-xl p-4 space-y-4 dark:bg-gray-600">

      {/* Search + Sort */}
      <div className="flex flex-col md:flex-row items-center gap-3">
        <input
          className="flex-1 border border-gray-200 rounded-full px-4 py-2 text-sm"
          placeholder="Search files by name, type, owner"
        />

        <div className="flex gap-2">
          <button className="px-4 py-2 bg-white border border-gray-200 rounded-full text-sm">Sort</button>
          <button className="px-4 py-2 bg-white border border-gray-200 rounded-full text-sm">Advanced</button>
        </div>
      </div>

      {/* Pills */}
      <div className="flex flex-wrap gap-2">
        {pillList.map((p) => (
          <button
            key={p}
            className={`
              px-4 py-1.5 rounded-full text-sm
              ${p === "All" ? "bg-[#12b4a6] text-white" : "bg-[#E9F7F5] text-[#0f2740]"}
            `}
          >
            {p}
          </button>
        ))}
      </div>

    </div>
  );
};

export default FileFilters;
