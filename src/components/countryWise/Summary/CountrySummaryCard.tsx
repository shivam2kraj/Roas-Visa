import React from "react";

const data = [
  { country: "Canada", apps: 124, acc: 88, rate: "62%", days: 14 },
  { country: "United Kingdom", apps: 92, acc: 67, rate: "73%", days: 19 },
  { country: "United States", apps: 75, acc: 44, rate: "58%", days: 13 },
  { country: "Australia", apps: 61, acc: 37, rate: "60%", days: 15 },
  { country: "Germany", apps: 48, acc: 30, rate: "62%", days: 17 },
];

const CountrySummaryCard = () => {
  return (
    <div className="bg-white rounded-xl shadow p-4 dark:bg-gray-500 overflow-x-auto">
      <div className="text-sm font-semibold mb-3 dark:text-gray-200">Country Summary</div>

      <table className="w-full text-sm">
        <thead>
          <tr className="bg-[#12b4a6] text-white text-left">
            <th className="py-3 px-3">Country</th>
            <th className="py-3 px-3">Applications</th>
            <th className="py-3 px-3">Acceptances</th>
            <th className="py-3 px-3">Acceptance Rate</th>
            <th className="py-3 px-3">Avg. Processing Days</th>
          </tr>
        </thead>

        <tbody className="divide-y">
          {data.map((d) => (
            <tr key={d.country}>
              <td className="py-3 px-3">{d.country}</td>
              <td className="py-3 px-3">{d.apps}</td>
              <td className="py-3 px-3">{d.acc}</td>
              <td className="py-3 px-3">{d.rate}</td>
              <td className="py-3 px-3">{d.days}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="text-[#1376d6] text-sm mt-4 cursor-pointer dark:text-blue-300">
        View All Countries
      </div>
    </div>
  );
};

export default CountrySummaryCard;
