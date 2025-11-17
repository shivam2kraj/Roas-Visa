import React from "react";

const rows = [
  {
    name: "Riya Sharma",
    email: "riya@example.com",
    phone: "+91 98xxxxxxx",
    country: "Canada",
    intake: "Fall 2025",
    status: "Pending",
    lastUpdated: "2 days ago",
  },
  {
    name: "Arjun Mehta",
    email: "arjun@example.com",
    phone: "+91 97xxxxxxx",
    country: "USA",
    intake: "Spring 2026",
    status: "Accepted",
    lastUpdated: "1-20 ago",
  },
];

const Badge: React.FC<{ children: React.ReactNode; color?: string }> = ({ children, color }) => (
  <span className={`px-3 py-1 rounded-full text-xs font-medium`} style={{ background: color ?? "#12b4a6", color: "#fff" }}>{children}</span>
);

const ApplicationTable: React.FC = () => {
  return (
    <div className="overflow-auto">
      <table className="min-w-full text-sm">
        <thead>
          <tr className="bg-[#12b4a6] text-white text-left rounded-t-lg dark:bg-gray-700">
            <th className="px-4 py-3 rounded-l-lg">Name</th>
            <th className="px-4 py-3">Email</th>
            <th className="px-4 py-3">Phone</th>
            <th className="px-4 py-3">Country</th>
            <th className="px-4 py-3">Intake</th>
            <th className="px-4 py-3">Status</th>
            <th className="px-4 py-3">Last Updated</th>
            <th className="px-4 py-3">Remarks</th>
            <th className="px-4 py-3 rounded-r-lg">Actions</th>
          </tr>
        </thead>
        <tbody className="bg-white divide-y dark:bg-gray-600 dark:divide-gray-700 dark:text-gray-300">
          {rows.map((r) => (
            <tr key={r.email} className="hover:bg-gray-50 dark:hover:bg-gray-700">
              <td className="px-4 py-2">{r.name}</td>
              <td className="px-4 py-2 ">{r.email}</td>
              <td className="px-4 py-3">{r.phone}</td>
              <td className="px-4 py-3">{r.country}</td>
              <td className="px-4 py-2">{r.intake}</td>
              <td className="px-2 py-2">
                <Badge color={r.status === "Pending" ? "#FBBF24" : "#10B981"}>{r.status}</Badge>
              </td>
              <td className="px-2 py-2">{r.lastUpdated}</td>
              <td className="px-2 py-2">
                <button className="px-2 py-1 bg-slate-200 rounded-full text-xs dark:bg-gray-700 dark:text-gray-300">Documents</button>
              </td>
              <td className="px-4 py-2">
                <div className="flex gap-2">
                  <button className="px-3 py-1 bg-blue-500 text-white rounded-full text-xs">Applications</button>
                  <button className="px-3 py-1 bg-slate-200 rounded-full text-xs dark:bg-gray-700 dark:text-gray-300">Add Remark</button>
                  <button className="px-3 py-1 bg-sky-600 text-white rounded-full text-xs">Payments</button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ApplicationTable;
