import React from "react";

const boxClass =
  "bg-white rounded-xl shadow p-4 flex flex-col justify-center text-center dark:bg-gray-500";

const PaymentsSummaryCard: React.FC = () => {
  return (
    <div className="grid md:grid-cols-2 gap-4">

      <div className={boxClass}>
        <div className="text-xs text-gray-500 dark:text-gray-400">Total Commission Received</div>
        <div className="text-xl font-bold text-[#12b4a6]">₹8,40,000</div>
      </div>

      <div className={boxClass}>
        <div className="text-xs text-gray-500 dark:text-gray-400">Total Pending</div>
        <div className="text-xl font-bold text-[#1376d6] dark:text-blue-300">₹2,15,000</div>
      </div>

      <div className={boxClass}>
        <div className="text-xs text-gray-500 dark:text-gray-400">UoT — Total</div>
        <div className="text-xl font-bold">₹3,20,000</div>
      </div>

      <div className={boxClass}>
        <div className="text-xs text-gray-500 dark:text-gray-400">ASU — Total</div>
        <div className="text-xl font-bold">₹1,10,000</div>
      </div>

    </div>
  );
};

export default PaymentsSummaryCard;
