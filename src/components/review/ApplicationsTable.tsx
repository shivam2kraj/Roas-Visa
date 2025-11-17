import React from "react";

const rows = [
  { uni: "University of Toronto", program: "MS CS", intake: "Fall 2025", status: "Draft", action: "Open" },
  { uni: "ASU", program: "MS CS", intake: "Fall 2025", status: "Pending", action: "View" },
];

const ApplicationsTable: React.FC = () => {
  return (
    <div className="bg-white rounded-xl shadow p-4 dark:bg-gray-700 overflow-x-auto">
      <div className="text-sm font-semibold mb-3 dark:text-gray-300">Applications</div>

      <table className="w-full text-sm">
        <thead>
          <tr className="bg-[#12b4a6] text-white text-left dark:bg-gray-800 rounded-t-lg">
            <th className="py-3 px-3">University</th>
            <th className="py-3 px-3">Program</th>
            <th className="py-3 px-3">Intake</th>
            <th className="py-3 px-3">Status</th>
            <th className="py-3 px-3">Action</th>
          </tr>
        </thead>

        <tbody className="divide-y">
          {rows.map((r) => (
            <tr key={r.uni} className="dark:text-gray-400">
              <td className="py-3 px-3">{r.uni}</td>
              <td className="py-3 px-3">{r.program}</td>
              <td className="py-3 px-3">{r.intake}</td>
              <td className="py-3 px-3">
                <span className="px-3 py-1 rounded-full text-xs bg-gray-100 text-gray-700">{r.status}</span>
              </td>
              <td className="py-3 px-3">
                <button className="px-3 py-1 bg-[#12b4a6] text-white rounded-full text-sm">{r.action}</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ApplicationsTable;
