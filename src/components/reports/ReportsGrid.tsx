import React from "react";

const ReportsGrid: React.FC = () => {
  return (
    <>
      <div className="flex gap-3 mb-4">
        <button className="px-3 py-1 border rounded-full text-sm dark:text-gray-300">Time Range</button>
        <button className="px-3 py-1 border rounded-full text-sm dark:text-gray-300">Country</button>
        <button className="px-3 py-1 border rounded-full text-sm dark:text-gray-300">University</button>
        <button className="px-3 py-1 border rounded-full text-sm dark:text-gray-300">Counsellor</button>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="h-40 border border-dashed border-gray-200 rounded-lg flex items-center justify-center text-gray-400">Country-wise Application Distribution</div>
        <div className="h-40 border border-dashed border-gray-200 rounded-lg flex items-center justify-center text-gray-400">Accepted vs Rejected vs Pending</div>
        <div className="h-40 border border-dashed border-gray-200 rounded-lg flex items-center justify-center text-gray-400">Commission by Country / University</div>
        <div className="h-40 border border-dashed border-gray-200 rounded-lg flex items-center justify-center text-gray-400">Top Performing Counsellors</div>
      </div>
    </>
  );
};

export default ReportsGrid;
