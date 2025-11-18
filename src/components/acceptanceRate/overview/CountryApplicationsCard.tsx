import React from "react";

const rows = [
  { c: "Canada", a: 124, acc: 86, rate: "69%" },
  { c: "UK", a: 92, acc: 58, rate: "63%" },
  { c: "USA", a: 75, acc: 44, rate: "59%" },
  { c: "Australia", a: 61, acc: 37, rate: "61%" },
];

const CountryApplicationsCard: React.FC = () => {
  return (
    <div className="bg-white rounded-xl shadow p-4 dark:bg-gray-300">
      <div className="text-sm font-semibold mb-3">Country-wise Applications</div>

      <table className="w-full text-sm">
        <thead>
          <tr className="bg-[#12b4a6] text-white text-left">
            <th className="py-3 px-3">Country</th>
            <th className="py-3 px-3">Applications</th>
            <th className="py-3 px-3">Acceptances</th>
            <th className="py-3 px-3">Acceptance Rate</th>
          </tr>
        </thead>

        <tbody>
          {rows.map((r) => (
            <tr key={r.c} className="border-b">
              <td className="py-3 px-3">{r.c}</td>
              <td className="py-3 px-3">{r.a}</td>
              <td className="py-3 px-3">{r.acc}</td>
              <td className="py-3 px-3">
                <span className="px-3 py-1 rounded-full bg-[#E9F7F5] text-[#1376d6] text-xs">
                  {r.rate}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="text-[#1376d6] text-sm mt-3 cursor-pointer">
        View Full Country Report
      </div>
    </div>
  );
};

export default CountryApplicationsCard;
