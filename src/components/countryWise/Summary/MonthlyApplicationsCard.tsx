import React from "react";

const rows = [
  { month: "Jan", ca: 12, uk: 9, us: 7, au: 6 },
  { month: "Feb", ca: 14, uk: 6, us: 9, au: 5 },
  { month: "Mar", ca: 10, uk: 7, us: 5, au: 4 },
  { month: "Apr", ca: 9,  uk: 11, us: 4, au: 5 },
];

const MonthlyApplicationsCard = () => {
  return (
    <div className="bg-white rounded-xl shadow p-4 dark:bg-gray-500 overflow-x-auto">
      <div className="text-sm font-semibold mb-3 dark:text-gray-200">Monthly Applications by Country</div>

      <table className="w-full text-sm">
        <thead>
          <tr className="bg-[#12b4a6] text-white text-left">
            <th className="py-3 px-3">Month</th>
            <th className="py-3 px-3">Canada</th>
            <th className="py-3 px-3">UK</th>
            <th className="py-3 px-3">USA</th>
            <th className="py-3 px-3">Australia</th>
          </tr>
        </thead>

        <tbody className="divide-y">
          {rows.map((r) => (
            <tr key={r.month}>
              <td className="py-3 px-3">{r.month}</td>
              <td className="py-3 px-3">{r.ca}</td>
              <td className="py-3 px-3">{r.uk}</td>
              <td className="py-3 px-3">{r.us}</td>
              <td className="py-3 px-3">{r.au}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="text-[#1376d6] text-sm mt-4 cursor-pointer dark:text-blue-300">
        Download CSV
      </div>
    </div>
  );
};

export default MonthlyApplicationsCard;
