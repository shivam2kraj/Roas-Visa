import React from "react";

const rows = [
  {
    university: "UoT",
    student: "Priya Sharma",
    amount: "₹29,000",
    dueDate: "12 Nov 2025",
    status: "Due",
  },
  {
    university: "ASU",
    student: "Arjun Mehta",
    amount: "₹36,000",
    dueDate: "23 Oct 2025",
    status: "Paid",
  },
];

const PaymentLedgerCard: React.FC = () => {
  return (
    <div className="bg-white rounded-xl shadow p-5 dark:bg-gray-500">

      <div className="text-lg font-semibold mb-4">Payment Ledger</div>

      <table className="w-full text-sm overflow-x-auto">
        <thead>
          <tr className="bg-[#12b4a6] text-white text-left text-xs">
            <th className="py-3 px-3">University</th>
            <th className="py-3 px-3">Student</th>
            <th className="py-3 px-3">Amount</th>
            <th className="py-3 px-3">Due Date</th>
            <th className="py-3 px-3">Status</th>
            <th className="py-3 px-3 text-right">Receipt</th>
          </tr>
        </thead>

        <tbody>
          {rows.map((r) => (
            <tr key={r.student} className="border-b">
              <td className="py-3 px-3">{r.university}</td>
              <td className="py-3 px-3">{r.student}</td>
              <td className="py-3 px-3">{r.amount}</td>
              <td className="py-3 px-3">{r.dueDate}</td>
              <td className="py-3 px-3">
                <span
                  className={`px-3 py-1 rounded-full text-xs ${
                    r.status === "Paid"
                      ? "bg-green-100 text-green-700"
                      : "bg-red-100 text-red-700"
                  }`}
                >
                  {r.status}
                </span>
              </td>
              <td className="py-3 px-3 text-right">
                <button className="px-3 py-1 bg-[#1376d6] text-white rounded-full text-xs">
                  {r.status === "Paid" ? "View" : "Upload"}
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

    </div>
  );
};

export default PaymentLedgerCard;
