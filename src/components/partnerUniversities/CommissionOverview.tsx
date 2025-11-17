import React from "react";

const data = [
  { uni: "University of Toronto", ug: "10%", pg: "12%", curr: "USD" },
  { uni: "Manchester", ug: "8%", pg: "10%", curr: "GBP" },
  { uni: "Melbourne", ug: "12%", pg: "15%", curr: "AUD" },
];

const CommissionOverview: React.FC = () => {
  return (
    <div className="bg-white rounded-xl shadow p-4 mt-5 dark:bg-gray-700">
      <div className="text-sm font-semibold mb-3 dark:text-gray-300">Commission Overview</div>

      <table className="w-full text-sm">
        <thead className="bg-[#12b4a6] text-white dark:bg-gray-800 rounded-t-lg">
          <tr>
            <th className="py-2 px-3">University</th>
            <th className="py-2 px-3">UG</th>
            <th className="py-2 px-3">PG</th>
            <th className="py-2 px-3">Currency</th>
          </tr>
        </thead>

        <tbody className="divide-y">
          {data.map((d) => (
            <tr key={d.uni} className="dark:text-gray-400">
              <td className="py-3 px-3">{d.uni}</td>
              <td className="py-3 px-3">{d.ug}</td>
              <td className="py-3 px-3">{d.pg}</td>
              <td className="py-3 px-3">{d.curr}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default CommissionOverview;
