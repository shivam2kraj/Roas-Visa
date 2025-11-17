import React from "react";

const ReceiptPagination: React.FC = () => {
  return (
    <div className="flex items-center justify-between mt-3 text-sm text-gray-500 dark:text-gray-300">
      <span>2 records</span>

      <div className="flex gap-2">
        <button className="px-4 py-1 rounded-full border">Prev</button>
        <button className="px-4 py-1 rounded-full border">Next</button>
      </div>
    </div>
  );
};

export default ReceiptPagination;
