import React from "react";

const Pagination: React.FC = () => {
  return (
    <div className="flex items-center justify-between text-sm text-gray-500 px-1 dark:text-gray-300">
      <div>Showing 1–4 of 12 files</div>

      <div className="flex gap-2">
        <button className="px-4 py-1 rounded-full bg-white border border-gray-200 dark:bg-gray-700 dark:border-gray-600">Prev</button>
        <button className="px-4 py-1 rounded-full bg-white border border-gray-200 dark:bg-gray-700 dark:border-gray-600">Next</button>
      </div>
    </div>
  );
};

export default Pagination;
