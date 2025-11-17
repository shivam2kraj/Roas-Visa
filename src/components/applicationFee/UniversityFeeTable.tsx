import React from "react";

const rows = [
  {
    university: "University of Toronto",
    standard: "$125",
    waiver: "$95",
    deadline: "Jan 5, 2025",
    notes: "Edit",
  },
  {
    university: "University of Melbourne",
    standard: "$110",
    waiver: "$85",
    deadline: "Feb 10, 2025",
    notes: "Edit",
  },
  {
    university: "Harvard University",
    standard: "$150",
    waiver: "None",
    deadline: "Dec 20, 2024",
    notes: "Edit",
  },
];

const UniversityFeeTable: React.FC = () => {
  return (
    <div className="bg-white shadow rounded-xl p-4 dark:bg-gray-700 overflow-x-auto">
      <div className="text-sm font-semibold mb-3 dark:text-gray-300">University-wise Application Fees</div>

      <table className="w-full text-sm">
        <thead>
          <tr className="bg-[#1376d6] text-white dark:bg-gray-800 rounded-t-lg">
            <th className="py-3 px-3 text-left">University</th>
            <th className="py-3 px-3 text-left">Standard Fee</th>
            <th className="py-3 px-3 text-left">Waiver</th>
            <th className="py-3 px-3 text-left">Deadline</th>
            <th className="py-3 px-3 text-left">Notes</th>
            <th className="py-3 px-3 text-left">Action</th>
          </tr>
        </thead>

        <tbody className="divide-y">
          {rows.map((r) => (
            <tr key={r.university} className="dark:text-gray-400">
              <td className="py-3 px-3">{r.university}</td>
              <td className="py-3 px-3">{r.standard}</td>
              <td className="py-3 px-3">{r.waiver}</td>
              <td className="py-3 px-3">{r.deadline}</td>
              <td className="py-3 px-3 text-blue-600">{r.notes}</td>

              <td className="py-3 px-3">
                <button className="px-3 py-1 bg-[#12b4a6] text-white rounded-full text-xs">
                  Attach Proof
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default UniversityFeeTable;
