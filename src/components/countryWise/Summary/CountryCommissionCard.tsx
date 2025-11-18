import React from "react";

const data = [
  { country: "Canada", fees: "$82,400", commission: "$12,360", outstanding: "$1,300" },
  { country: "UK",     fees: "$83,800", commission: "$8,570",  outstanding: "$2,900" },
  { country: "USA",    fees: "$54,600", commission: "$3,190",  outstanding: "$2,300" },
  { country: "Australia", fees: "$49,200", commission: "$7,380", outstanding: "$1,950" },
];

const CountryCommissionCard = () => {
  return (
    <div className="bg-white rounded-xl shadow p-4 dark:bg-gray-500 overflow-x-auto">
      <div className="text-sm font-semibold mb-3 dark:text-gray-200">Country-wise Commission & Fees</div>

      <table className="w-full text-sm">
        <thead>
          <tr className="bg-[#12b4a6] text-white text-left">
            <th className="py-3 px-3">Country</th>
            <th className="py-3 px-3">Total Fees</th>
            <th className="py-3 px-3">Commission</th>
            <th className="py-3 px-3">Outstanding</th>
          </tr>
        </thead>

        <tbody className="divide-y">
          {data.map((d) => (
            <tr key={d.country}>
              <td className="py-3 px-3">{d.country}</td>
              <td className="py-3 px-3">{d.fees}</td>
              <td className="py-3 px-3">{d.commission}</td>
              <td className="py-3 px-3">{d.outstanding}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="text-[#1376d6] text-sm mt-4 cursor-pointer dark:text-blue-300">
        Open Payments Report
      </div>
    </div>
  );
};

export default CountryCommissionCard;
