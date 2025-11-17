import React from "react";

const ledger = [
  { invoice: "INV-2025-0912", university: "University of Avalon", student: "Daniel Green", expected: "$1,800", received: "$0", due: "26 Oct 2025", status: "Pending" },
  { invoice: "INV-2025-0841", university: "Nordic Tech Institute", student: "Maya Chen", expected: "$2,300", received: "$1,150", due: "29 Oct 2025", status: "Partial" },
  { invoice: "INV-2025-0720", university: "Pacific State University", student: "Ravi Kumar", expected: "$3,000", received: "$3,000", due: "02 Sep 2025", status: "Settled" },
];

const statusColor: any = {
  Pending: "bg-gray-100 text-gray-700",
  Partial: "bg-blue-100 text-blue-700",
  Settled: "bg-emerald-100 text-emerald-700",
};

const LedgerTable: React.FC = () => {
  return (
    <div className="overflow-auto ">
      <table className="w-full text-sm rounded-lg">
        <thead>
          <tr className="bg-[#12b4a6] text-white text-left dark:bg-gray-700">
            <th className="py-3 px-3">Invoice</th>
            <th className="py-3 px-3">University</th>
            <th className="py-3 px-3">Student</th>
            <th className="py-3 px-3">Expected</th>
            <th className="py-3 px-3">Received</th>
            <th className="py-3 px-3">Due Date</th>
            <th className="py-3 px-3">Status</th>
          </tr>
        </thead>

        <tbody className="divide-y ">
          {ledger.map((r) => (
            <tr key={r.invoice} className="dark:text-gray-400">
              <td className="py-3 px-3">{r.invoice}</td>
              <td className="py-3 px-3">{r.university}</td>
              <td className="py-3 px-3">{r.student}</td>
              <td className="py-3 px-3">{r.expected}</td>
              <td className="py-3 px-3">{r.received}</td>
              <td className="py-3 px-3">{r.due}</td>
              <td className="py-3 px-3"><span className={`px-3 py-1 rounded-full text-xs ${statusColor[r.status]}`}>{r.status}</span></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default LedgerTable;
