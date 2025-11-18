import React from "react";

const rows = [
  {
    university: "University of Toronto",
    country: "Canada",
    commission: "12%",
    paymentTerm: "Net 30",
    totalStudents: 47,
    pending: "₹2,41L",
  },
  {
    university: "Arizona State University",
    country: "USA",
    commission: "10%",
    paymentTerm: "Net 45",
    totalStudents: 23,
    pending: "₹1,32L",
  },
];

const UniversityCommissionCard: React.FC = () => {
  return (
    <div className="bg-white rounded-xl shadow p-5 dark:bg-gray-500 ">

      <div className="text-lg font-semibold mb-4">University & Commission</div>

      <table className="w-full text-sm overflow-x-auto">
        <thead>
          <tr className="bg-[#12b4a6] text-white text-left text-xs">
            <th className="py-3 px-3">University</th>
            <th className="py-3 px-3">Country</th>
            <th className="py-3 px-3">Commission %</th>
            <th className="py-3 px-3">Payment Terms</th>
            <th className="py-3 px-3">Total Students</th>
            <th className="py-3 px-3">Pending</th>
          </tr>
        </thead>

        <tbody>
          {rows.map((r) => (
            <tr key={r.university} className="border-b">
              <td className="py-3 px-3">{r.university}</td>
              <td className="py-3 px-3">{r.country}</td>
              <td className="py-3 px-3">{r.commission}</td>
              <td className="py-3 px-3">{r.paymentTerm}</td>
              <td className="py-3 px-3">{r.totalStudents}</td>
              <td className="py-3 px-3">{r.pending}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default UniversityCommissionCard;
