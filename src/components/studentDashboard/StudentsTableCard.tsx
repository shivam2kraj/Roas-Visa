import React from "react";

const students = [
  {
    name: "Riya Sharma",
    country: "Canada",
    intake: "Fall 2025",
    counsellor: "Ajay Patel",
    status: "In Progress",
  },
  {
    name: "Arjun Mehta",
    country: "UK",
    intake: "Jan 2026",
    counsellor: "Priya N.",
    status: "New",
  },
  {
    name: "Fatima Khan",
    country: "Australia",
    intake: "Fall 2026",
    counsellor: "Vikram S.",
    status: "Shortlist",
  },
  {
    name: "Chen Wei",
    country: "USA",
    intake: "Fall 2026",
    counsellor: "Anita G.",
    status: "Offer",
  },
];

const StatusPill = ({ label }: { label: string }) => (
  <span className="px-3 py-1 rounded-full bg-[#E9F7F5] text-[#1376d6] text-xs">
    {label}
  </span>
);

const StudentsTableCard: React.FC = () => {
  return (
    <div className="bg-white rounded-xl shadow p-5">

      <div className="flex gap-3 mb-4">
        <button className="px-4 py-2 rounded-full bg-[#1376d6] text-white text-sm">
          Add New Student
        </button>
        <button className="px-4 py-2 rounded-full bg-[#12b4a6] text-white text-sm">
          Create Application
        </button>
      </div>

      <div className="flex gap-2 mb-4 text-xs">
        <button className="px-3 py-1 bg-gray-200 rounded-full">Filters</button>
        <button className="px-3 py-1 bg-[#12b4a6] text-white rounded-full">Active</button>
        <button className="px-3 py-1 bg-gray-200 rounded-full">Pending</button>
        <button className="px-3 py-1 bg-gray-200 rounded-full">Archived</button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-[#12b4a6] text-white text-xs">
              <th className="py-3 px-2 text-left">Student</th>
              <th className="py-3 px-2 text-left">Country</th>
              <th className="py-3 px-2 text-left">Intake</th>
              <th className="py-3 px-2 text-left">Counsellor</th>
              <th className="py-3 px-2 text-left">Status</th>
              <th className="py-3 px-2 text-left">Actions</th>
            </tr>
          </thead>

          <tbody>
            {students.map((s, idx) => (
              <tr key={idx} className="border-b">
                <td className="py-3 px-2">{s.name}</td>
                <td className="py-3 px-2">{s.country}</td>
                <td className="py-3 px-2">{s.intake}</td>
                <td className="py-3 px-2">{s.counsellor}</td>
                <td className="py-3 px-2">
                  <StatusPill label={s.status} />
                </td>
                <td className="py-3 px-2">
                  <button className="px-3 py-1 bg-[#1376d6] text-white rounded-full text-xs">
                    Docs
                  </button>
                </td>
              </tr>
            ))}
          </tbody>

        </table>
      </div>

    </div>
  );
};

export default StudentsTableCard;
