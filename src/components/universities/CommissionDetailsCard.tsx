import React from "react";

const CommissionDetailsCard = () => {
  const rows = [
    { university: "University of Toronto", ug: "10%", pg: "12%", currency: "USD" },
    { university: "Manchester", ug: "8%", pg: "10%", currency: "GBP" },
    { university: "Melbourne", ug: "12%", pg: "15%", currency: "AUD" },
  ];

  return (
    <div className="bg-white rounded-xl shadow p-5 dark:bg-gray-400">

      <h3 className="text-lg font-semibold mb-4">Commission Details</h3>

      <table className="w-full text-sm">
        <thead>
          <tr className="bg-[#E9F7F5] text-[#0f2740] text-left text-xs">
            <th className="py-3 px-3">University</th>
            <th className="py-3 px-3">UG</th>
            <th className="py-3 px-3">PG</th>
            <th className="py-3 px-3">Currency</th>
          </tr>
        </thead>

        <tbody>
          {rows.map((r) => (
            <tr key={r.university} className="border-b">
              <td className="py-3 px-3">{r.university}</td>
              <td className="py-3 px-3">{r.ug}</td>
              <td className="py-3 px-3">{r.pg}</td>
              <td className="py-3 px-3">{r.currency}</td>
            </tr>
          ))}
        </tbody>
      </table>

    </div>
  );
};

export default CommissionDetailsCard;
