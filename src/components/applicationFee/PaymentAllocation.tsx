import React from "react";

const PaymentAllocation: React.FC = () => {
  return (
    <div className="bg-white shadow rounded-xl p-4 dark:bg-gray-600">
      <div className="text-sm font-semibold mb-3 dark:text-gray-300">
        Payment Method & Allocation
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-gray-600 dark:text-gray-300">
        <div>
          <label className="text-xs ">Preferred Method</label>
          <input
            className="w-full border border-gray-200 rounded-full px-4 py-2 text-sm"
            placeholder="Bank Transfer"
          />
        </div>

        <div>
          <label className="text-xs ">Processing Fee</label>
          <input
            className="w-full border border-gray-200 rounded-full px-4 py-2 text-sm"
            placeholder="$5 per transaction"
          />
        </div>

        <div className="col-span-1 md:col-span-2">
          <label className="text-xs ">Allocation</label>
          <input
            className="w-full border border-gray-200 rounded-full px-4 py-2 text-sm"
            placeholder="80% University / 20% Agency"
          />
        </div>
      </div>
    </div>
  );
};

export default PaymentAllocation;
