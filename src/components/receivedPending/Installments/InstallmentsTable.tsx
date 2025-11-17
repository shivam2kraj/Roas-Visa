import React from "react";
import InstallmentRow from "./InstallmentRow";

const installments = [
  { no: 1, date: "20 Oct 2025", amount: "$4,500", scholarship: "$1,000", net: "$3,500", status: "Paid" },
  { no: 2, date: "25 Oct 2025", amount: "$4,750", scholarship: "$0", net: "$4,750", status: "Scheduled" },
  { no: 3, date: "30 Oct 2025", amount: "$4,750", scholarship: "$0", net: "$4,750", status: "Paid" }
];

const InstallmentsTable: React.FC = () => {
  return (
    <div className="bg-white rounded-xl shadow p-4 dark:bg-gray-400 ">

      <div className="flex items-center justify-between">
        <div className="text-sm font-semibold">Breakdown</div>

        <div className="flex gap-2">
          <button className="px-4 py-2 rounded-full bg-white border border-gray-200 text-sm">
            Export Plan
          </button>
          <button className="px-4 py-2 rounded-full bg-[#12b4a6] text-white text-sm">
            Send to Student
          </button>
        </div>
      </div>

      <div className="mt-4 overflow-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-[#12b4a6] text-white text-left dark:bg-gray-700">
              <th className="py-3 px-3">Installment</th>
              <th className="py-3 px-3">Due Date</th>
              <th className="py-3 px-3">Amount</th>
              <th className="py-3 px-3">Received</th>
              <th className="py-3 px-3">Pending</th>
              {/* <th className="py-3 px-3">Status</th>
              <th className="py-3 px-3">Action</th> */}
            </tr>
          </thead>

          <tbody className="divide-y ">
            {installments.map((i) => (
              <InstallmentRow key={i.no} {...i} />
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default InstallmentsTable;
