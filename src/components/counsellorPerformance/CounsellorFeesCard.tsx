import React from "react";

const rows = [
  { name: "Priya Singh", fees: "$12,400", comm: "$1,860", out: "$320" },
  { name: "Ahmed Khan", fees: "$10,800", comm: "$1,620", out: "$530" },
  { name: "Emily Chen", fees: "$9,650", comm: "$1,440", out: "$300" },
  { name: "Sofia Garcia", fees: "$8,900", comm: "$1,320", out: "$280" },
];

const CounsellorFeesCard: React.FC = () => {
  return (
    <div className="bg-white rounded-xl shadow p-4 dark:bg-gray-300">

      <div className="text-sm font-semibold mb-3">Counsellor-wise Commission & Fees</div>

      <table className="w-full text-sm">
        <thead>
          <tr className="bg-[#12b4a6] text-white text-left">
            <th className="py-3 px-3">Counsellor</th>
            <th className="py-3 px-3">Total Fees</th>
            <th className="py-3 px-3">Commission</th>
            <th className="py-3 px-3">Outstanding</th>
          </tr>
        </thead>

        <tbody>
          {rows.map((r) => (
            <tr key={r.name} className="border-b">
              <td className="py-3 px-3">{r.name}</td>
              <td className="py-3 px-3">{r.fees}</td>
              <td className="py-3 px-3">{r.comm}</td>
              <td className="py-3 px-3">{r.out}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="text-[#1376d6] text-sm mt-3 cursor-pointer">
        Open Payments Report
      </div>
    </div>
  );
};

export default CounsellorFeesCard;
