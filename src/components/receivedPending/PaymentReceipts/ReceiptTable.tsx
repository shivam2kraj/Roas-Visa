import React from "react";
import ReceiptRow from "./ReceiptRow";

const receipts = [
  { receipt: "RCT-2025-1121", installment: "#1", student: "Daniel Green", amount: "$4,500", date: "22 Oct 2025", mode: "Bank Transfer", status: "Received" },
  { receipt: "RCT-2026-0133", installment: "#2", student: "Maya Chen", amount: "$4,750", date: "25 Oct 2025", mode: "Card", status: "Pending" },
];

const ReceiptTable: React.FC = () => {
  return (
    <div className="overflow-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="bg-[#12b4a6] text-white text-left dark:bg-gray-700">
            <th className="py-3 px-3">Receipt</th>
            <th className="py-3 px-3">Installment</th>
            <th className="py-3 px-3">Student</th>
            <th className="py-3 px-3">Amount</th>
            <th className="py-3 px-3">Paid On</th>
            <th className="py-3 px-3">Mode</th>
            <th className="py-3 px-3">Status</th>
          </tr>
        </thead>

        <tbody className="divide-y">
          {receipts.map((r) => (
            <ReceiptRow key={r.receipt} {...r} />
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ReceiptTable;
