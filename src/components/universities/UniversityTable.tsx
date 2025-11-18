import React from "react";
import UniversityRow from "./UniversityRow";

const UniversityTable: React.FC = () => {
  const data = [
    {
      logo: "/toronto.png",
      name: "University of Toronto",
      tag: "Partner",
      country: "Canada",
      programs: "CS, Data, MBA",
      tuition: "$48,000",
      commission: "12%",
    },
    {
      logo: "/manchester.png",
      name: "University of Manchester",
      tag: "Open Intake",
      country: "UK",
      programs: "Engineering, Finance",
      tuition: "£28,000",
      commission: "10%",
    },
    {
      logo: "/melbourne.png",
      name: "University of Melbourne",
      tag: "Partner",
      country: "Australia",
      programs: "Design, Data, MBA",
      tuition: "A$42,000",
      commission: "15%",
    },
    {
      logo: "/neu.png",
      name: "Northeastern University",
      tag: "Open Intake",
      country: "USA",
      programs: "CS, IS, Analytics",
      tuition: "$39,500",
      commission: "8%",
    },
  ];

  return (
    <div className="bg-white rounded-xl shadow p-2 dark:bg-gray-400 overflow-x-auto">

      <table className="w-full text-sm  ">
        <thead>
          <tr className="bg-[#12b4a6] text-white text-left">
            <th className="py-3 px-3">University</th>
            <th className="py-3 px-3">Country</th>
            <th className="py-3 px-3">Programs</th>
            <th className="py-3 px-3">Avg Tuition</th>
            <th className="py-3 px-3">Commission</th>
            <th className="py-3 px-3">Actions</th>
          </tr>
        </thead>

        <tbody>
          {data.map((u) => (
            <UniversityRow key={u.name} {...u} />
          ))}
        </tbody>
      </table>

      <div className="flex justify-end gap-3 mt-4">
        <button className="px-4 py-2 text-sm rounded-full border">
          Application Status
        </button>
        <button className="px-4 py-2 text-sm rounded-full bg-[#1376d6] text-white">
          Next Step
        </button>
      </div>

    </div>
  );
};

export default UniversityTable;
