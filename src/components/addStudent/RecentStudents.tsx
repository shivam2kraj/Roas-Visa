import React from "react";

const rows = [
  { name: "Arjun Mehta", country: "Canada", intake: "Fall 2025", status: "In Progress" },
  { name: "Fatima Khan", country: "UK", intake: "Jan 2026", status: "New" },
];

const RecentStudents: React.FC = () => {
  return (
    <div>
      <h4 className="text-md font-semibold mb-4 dark:text-white">Recent Students</h4>
      <div className="overflow-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-[#12b4a6] text-white text-left rounded-t-lg dark:bg-gray-800">
              <th className="px-4 py-3 rounded-l-lg">Name</th>
              <th className="px-4 py-3">Country</th>
              <th className="px-4 py-3">Intake</th>
              <th className="px-4 py-3 rounded-r-lg">Status</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y dark:bg-gray-600 dark:divide-gray-700 dark:text-gray-300">
            {rows.map((r) => (
              <tr key={r.name} className="hover:bg-gray-50 dark:hover:bg-gray-700">
                <td className="px-4 py-3">{r.name}</td>
                <td className="px-4 py-3">{r.country}</td>
                <td className="px-4 py-3">{r.intake}</td>
                <td className="px-4 py-3">
                  <span className={`px-3 py-1 text-xs rounded-full ${r.status === "New" ? "bg-emerald-100 text-emerald-800" : "bg-blue-50 text-blue-700"}`}>
                    {r.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default RecentStudents;
