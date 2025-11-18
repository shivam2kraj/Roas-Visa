import React from "react";

const rows = [
  { name: "Priya N.", apps: 58, acc: 41, rate: "71%", days: 12 },
  { name: "Daniel R.", apps: 47, acc: 30, rate: "64%", days: 15 },
  { name: "Aisha K.", apps: 39, acc: 27, rate: "69%", days: 11 },
];

const CounsellorPerformanceCard: React.FC = () => {
  return (
    <div className="bg-white rounded-xl shadow p-4 dark:bg-gray-300">
      <div className="text-sm font-semibold mb-3">Counsellor Performance</div>

      <table className="w-full text-sm">
        <thead>
          <tr className="bg-[#12b4a6] text-white text-left">
            <th className="py-3 px-3">Counsellor</th>
            <th className="py-3 px-3">Applications</th>
            <th className="py-3 px-3">Acceptances</th>
            <th className="py-3 px-3">Conversion</th>
            <th className="py-3 px-3">Avg. Processing Days</th>
          </tr>
        </thead>

        <tbody>
          {rows.map((r) => (
            <tr key={r.name} className="border-b">
              <td className="py-3 px-3">{r.name}</td>
              <td className="py-3 px-3">{r.apps}</td>
              <td className="py-3 px-3">{r.acc}</td>
              <td className="py-3 px-3">{r.rate}</td>
              <td className="py-3 px-3">{r.days}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="text-gray-500 text-xs mt-2">
        Top 3 counsellors · Last 12 months
      </div>

      <div className="text-[#1376d6] text-sm mt-3 cursor-pointer">
        Open Performance Report
      </div>
    </div>
  );
};

export default CounsellorPerformanceCard;
