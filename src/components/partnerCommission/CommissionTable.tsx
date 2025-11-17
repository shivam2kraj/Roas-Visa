import React from "react";

type Row = {
  university: string;
  ug?: string;
  pg?: string;
  doctoral?: string;
  schedule: string;
};

const rows: Row[] = [
  { university: "University of Toronto", ug: "10%", pg: "12%", doctoral: "—", schedule: "50% on enrollment, 50% after 30 days" },
  { university: "University Manchester", ug: "8%", pg: "10%", doctoral: "—", schedule: "100% after 60 days" },
  { university: "University of Melbourne", ug: "12%", pg: "15%", doctoral: "—", schedule: "40% on enrollment, 60% after 45 days" },
];

const CommissionTable: React.FC = () => {
  return (
    <div className="bg-white rounded-xl shadow p-4 dark:bg-gray-600 dark:border">
      <div className="text-sm font-semibold mb-3 dark:text-gray-300">Commission Rates</div>

      <div className="overflow-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-[#12b4a6] text-white rounded-t-lg dark:bg-gray-700">
              <th className="py-3 px-3 text-left">University</th>
              <th className="py-3 px-3 text-left">UG</th>
              <th className="py-3 px-3 text-left">PG</th>
              <th className="py-3 px-3 text-left">Doctoral</th>
              <th className="py-3 px-3 text-left">Payment Schedule</th>
              <th className="py-3 px-3 text-left">Notes</th>
              <th className="py-3 px-3 text-left">Action</th>
            </tr>
          </thead>

        <tbody className="bg-white divide-y dark:bg-gray-600 dark:divide-gray-700 dark:text-gray-300">
            {rows.map((r) => (
              <tr key={r.university}>
                <td className="py-3 px-3 flex items-center gap-3">
                  <img src="/avatar-university.png" alt="" className="w-8 h-8 rounded-md object-cover bg-gray-100"/>
                  <div>
                    <div className="font-medium">{r.university}</div>
                    <div className="text-xs text-gray-500 dark:text-gray-400">Partner</div>
                  </div>
                </td>
                <td className="py-3 px-3">{r.ug}</td>
                <td className="py-3 px-3">{r.pg}</td>
                <td className="py-3 px-3">{r.doctoral}</td>
                <td className="py-3 px-3 max-w-xs text-sm text-gray-700 dark:text-white">{r.schedule}</td>
                <td className="py-3 px-3">
                  <button className="px-3 py-1 bg-white border border-gray-200 rounded-full text-sm">Edit</button>
                </td>
                <td className="py-3 px-3">
                  <button className="px-3 py-1 bg-[#12b4a6] text-white rounded-full text-sm">Attach Rate Card</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default CommissionTable;
