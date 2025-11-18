import React from "react";

const rows = [
  { rank: 1, name: "Priya Singh", apps: 58, acc: 33, rate: "81%", rev: "$8,800" },
  { rank: 2, name: "Ahmed Khan", apps: 78, acc: 54, rate: "69%", rev: "$7,200" },
  { rank: 3, name: "Emily Chen", apps: 64, acc: 41, rate: "68%", rev: "$6,120" },
  { rank: 4, name: "Sofia Garcia", apps: 58, acc: 34, rate: "59%", rev: "$5,430" },
  { rank: 5, name: "Daniel Weber", apps: 48, acc: 24, rate: "55%", rev: "$4,280" },
];

const LeaderboardCard: React.FC = () => {
  return (
    <div className="bg-white rounded-xl shadow p-4 dark:bg-gray-300 overflow-x-auto">

      <div className="flex justify-between text-sm font-semibold mb-3">
        <span>Leaderboard</span>
        <span className="cursor-pointer text-[#1376d6]">View Full Leaderboard</span>
      </div>

      <table className="w-full text-sm">
        <thead>
          <tr className="bg-[#12b4a6] text-white text-left">
            <th className="py-3 px-3">Rank</th>
            <th className="py-3 px-3">Counsellor</th>
            <th className="py-3 px-3">Apps</th>
            <th className="py-3 px-3">Acceptances</th>
            <th className="py-3 px-3">Acceptance Rate</th>
            <th className="py-3 px-3">Revenue</th>
          </tr>
        </thead>

        <tbody>
          {rows.map((r) => (
            <tr key={r.rank} className="border-b">
              <td className="py-3 px-3">#{r.rank}</td>
              <td className="py-3 px-3">{r.name}</td>
              <td className="py-3 px-3">{r.apps}</td>
              <td className="py-3 px-3">{r.acc}</td>
              <td className="py-3 px-3">{r.rate}</td>
              <td className="py-3 px-3">{r.rev}</td>
            </tr>
          ))}
        </tbody>
      </table>

    </div>
  );
};

export default LeaderboardCard;
