import React from "react";

const rows = [
  {
    id: 1,
    pick: "Selected",
    university: "University of Toronto",
    tag: "Partner",
    country: "Canada",
    programs: "CS, Data, MBA",
    commission: "12%",
  },
  {
    id: 2,
    pick: "Pick",
    university: "University of Manchester",
    tag: "Open Intake",
    country: "UK",
    programs: "Engineering, Finance",
    commission: "10%",
  },
  {
    id: 3,
    pick: "Pick",
    university: "University of Melbourne",
    tag: "Partner",
    country: "Australia",
    programs: "Design, Data, MBA",
    commission: "15%",
  },
  {
    id: 4,
    pick: "Pick",
    university: "Northeastern University",
    tag: "Open Intake",
    country: "USA",
    programs: "CS, IS, Analytics",
    commission: "8%",
  },
];

const PartnerTable: React.FC = () => {
  return (
      <div className="bg-white rounded-xl shadow p-4 dark:bg-gray-700 overflow-x-auto">
      <table className="w-full text-sm ">
        <thead>
          <tr className="bg-[#1376d6] text-white text-left dark:bg-gray-800 rounded-t-lg">
            <th className="py-3 px-1">University</th>
            <th className="py-3 px-1">Country</th>
            <th className="py-3 px-1">Programs</th>
            <th className="py-3 px-1">Commission</th>
            <th className="py-3 px-1">Action</th>
          </tr>
        </thead>

        <tbody className="divide-y">
          {rows.map((r) => (
            <tr key={r.id} className="dark:text-gray-400">
              <td className="py-3 px-2 flex items-center gap-3">
                <span className="text-xs px-2 py-1 rounded-full bg-[#E9F7F5]">
                  {r.pick}
                </span>
                <div>
                  <div className="font-medium">{r.university}</div>
                  <div className="text-xs text-gray-500">{r.tag}</div>
                </div>
              </td>

              <td className="py-3 px-2">{r.country}</td>
              <td className="py-3 px-2">{r.programs}</td>
              <td className="py-3 px-2">{r.commission}</td>

              <td className="py-3 px-2 flex gap-2">
                <button className="px-3 py-1 bg-white border border-gray-200 rounded-full text-xs">
                  View
                </button>
                <button className="px-3 py-1 bg-[#12b4a6] text-white rounded-full text-xs">
                  {r.pick === "Selected" ? "Remove" : "Add"}
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <p className="mt-2 text-xs text-gray-500 dark:text-gray-300">
        Pick 3–5 partner universities to improve acceptance odds.
      </p>

      <div className="flex justify-end gap-3 mt-4">
        <button className="px-4 py-2 bg-white border border-gray-200 rounded-full text-sm">
          Back
        </button>
        <button className="px-4 py-2 bg-[#1376d6] text-white rounded-full text-sm">
          Next Step
        </button>
      </div>
    </div>
  );
};

export default PartnerTable;
