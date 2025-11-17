import React from "react";

const data = [
  { uni: "University of Toronto", country: "Canada", commission: "12%", terms: "Net 30", students: 42, pending: "₹4.2L" },
  { uni: "Arizona State University", country: "USA", commission: "10%", terms: "Net 45", students: 28, pending: "₹3.1L" },
];

const CommissionTable: React.FC = () => {
  return (
    <div>
      <table className="w-full text-sm">
        <thead>
          <tr className="bg-[#12b4a6] text-white text-left rounded-t-lg dark:bg-gray-700">
            <th className="px-4 py-3 rounded-l-lg">University</th>
            <th className="px-4 py-3">Country</th>
            <th className="px-4 py-3">Commission %</th>
            <th className="px-4 py-3">Payment Terms</th>
            <th className="px-4 py-3">Total Students</th>
            <th className="px-4 py-3 rounded-r-lg">Pending</th>
          </tr>
        </thead>
        <tbody className="bg-white divide-y dark:bg-gray-600 dark:divide-gray-700 dark:text-gray-300">
          {data.map(d => (
            <tr key={d.uni}>
              <td className="px-4 py-3">{d.uni}</td>
              <td className="px-4 py-3">{d.country}</td>
              <td className="px-4 py-3">{d.commission}</td>
              <td className="px-4 py-3">{d.terms}</td>
              <td className="px-4 py-3">{d.students}</td>
              <td className="px-4 py-3">{d.pending}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default CommissionTable;
