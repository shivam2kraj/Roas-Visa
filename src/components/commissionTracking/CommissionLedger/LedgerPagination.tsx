import React from "react";

const LedgerPagination: React.FC = () => {
  return (
    <div className="flex items-center justify-between mt-3 text-sm text-gray-500 dark:text-gray-300">
      <div>3 records</div>
      <div className="flex gap-2">
        <button className="px-4 py-1 rounded-full bg-white border border-gray-200 dark:bg-gray-500">Prev</button>
        <button className="px-4 py-1 rounded-full bg-white border border-gray-200 dark:bg-gray-500">Next</button>
      </div>
    </div>
  );
};

export default LedgerPagination;
