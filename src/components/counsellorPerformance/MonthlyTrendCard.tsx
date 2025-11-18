import React from "react";

const months = ["Jan", "Feb", "Mar", "Apr"];
const priya = [12, 10, 8, 7];
const ahmed = [10, 9, 7, 5];
const emily = [7, 8, 7, 6];
const sofia = [8, 7, 6, 5];

const MonthlyTrendCard: React.FC = () => {
  return (
    <div className="bg-white rounded-xl shadow p-4 dark:bg-gray-300 overflow-x-auto">

      <div className="text-sm font-semibold mb-3">Monthly Trend by Counsellor</div>

      <table className="w-full text-sm mb-3">
        <thead>
          <tr className="bg-[#12b4a6] text-white text-left">
            <th className="py-3 px-3">Month</th>
            <th className="py-3 px-3">Priya</th>
            <th className="py-3 px-3">Ahmed</th>
            <th className="py-3 px-3">Emily</th>
            <th className="py-3 px-3">Sofia</th>
          </tr>
        </thead>

        <tbody>
          {months.map((m, i) => (
            <tr key={m} className="border-b">
              <td className="py-3 px-3">{m}</td>
              <td className="py-3 px-3">{priya[i]}</td>
              <td className="py-3 px-3">{ahmed[i]}</td>
              <td className="py-3 px-3">{emily[i]}</td>
              <td className="py-3 px-3">{sofia[i]}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="text-[#1376d6] text-sm cursor-pointer">Download CSV</div>
    </div>
  );
};

export default MonthlyTrendCard;
