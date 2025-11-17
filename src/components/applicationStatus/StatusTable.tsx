import React from "react";

type Row = {
  name: string;
  avatar?: string;
  country: string;
  program: string;
  stage: string;
  updated: string;
};

const rows: Row[] = [
  { name: "Ananya Gupta", avatar: "/avatar1.png", country: "Canada", program: "U Toronto — MS CS", stage: "Documents", updated: "2 days ago" },
  { name: "Rohan Mehta", avatar: "/avatar2.png", country: "UK", program: "KCL — MBA", stage: "Offer", updated: "5 days ago" },
  { name: "Sara Khan", avatar: "/avatar3.png", country: "Australia", program: "UNSW — BSc Data", stage: "Visa", updated: "Yesterday" },
  { name: "Vikram Rao", avatar: "/avatar4.png", country: "Canada", program: "McGill — MEng", stage: "Academics", updated: "1 hour ago" },
];

const StageBadge = ({ label }: { label: string }) => {
  const bg = label === "Documents" ? "bg-blue-50 text-blue-700" :
             label === "Offer" ? "bg-yellow-50 text-yellow-700" :
             label === "Visa" ? "bg-emerald-50 text-emerald-700" :
             "bg-gray-50 text-gray-700";
  return <span className={`px-3 py-1 rounded-full text-xs ${bg}`}>{label}</span>;
};

const StatusTable: React.FC = () => {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="bg-[#12b4a6] text-white text-left dark:bg-gray-800 rounded-t-lg">
            <th className="py-3 px-4">Student</th>
            <th className="py-3 px-4">Country</th>
            <th className="py-3 px-4">University / Program</th>
            <th className="py-3 px-4">Stage</th>
            <th className="py-3 px-4">Last Update</th>
            <th className="py-3 px-4">Actions</th>
          </tr>
        </thead>

        <tbody className=" divide-y">
          {rows.map((r) => (
            <tr key={r.name} className="dark:text-gray-400">
              <td className="py-3 px-4 flex items-center gap-3">
                <img src={r.avatar} alt="" className="w-10 h-10 rounded-full object-cover bg-gray-200" />
                <div>{r.name}</div>
              </td>

              <td className="py-3 px-4">{r.country}</td>
              <td className="py-3 px-4">
                <div className="text-sm">{r.program}</div>
                <div className="text-xs text-gray-500 mt-1"> </div>
              </td>

              <td className="py-3 px-4"><StageBadge label={r.stage} /></td>
              <td className="py-3 px-4">{r.updated}</td>

              <td className="py-3 px-4 flex gap-2">
                <button className="px-3 py-1 bg-[#12b4a6] text-white rounded-full text-sm">Open</button>
                <button className="px-3 py-1 bg-white border border-gray-200 rounded-full text-sm">Notes</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="flex items-center justify-between mt-4 text-sm text-gray-500 dark:text-gray-300">
        <div>Showing 1–20 of 152</div>
        <div className="flex gap-2">
          <button className="px-4 py-1 rounded-full border border-gray-200 bg-white dark:bg-gray-700 dark:border-gray-600">Prev</button>
          <button className="px-4 py-1 rounded-full border border-gray-200 bg-white dark:bg-gray-700 dark:border-gray-600">Next</button>
        </div>
      </div>
    </div>
  );
};

export default StatusTable;
