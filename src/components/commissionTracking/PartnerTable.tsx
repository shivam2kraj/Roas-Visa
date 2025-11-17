import React from "react";

const partners = [
  { name: "University of Avalon", country: "UK", commission: "12%", expected: "$1,800", received: "$0", status: "Pending" },
  { name: "Nordic Tech Institute", country: "Sweden", commission: "10%", expected: "$2,300", received: "$1,150", status: "Partial" },
  { name: "Pacific State University", country: "USA", commission: "15%", expected: "$3,000", received: "$3,000", status: "Settled" },
];

const statusColors: any = {
  Pending: "bg-gray-100 text-gray-700",
  Partial: "bg-blue-100 text-blue-700",
  Settled: "bg-emerald-100 text-emerald-700"
};

const PartnerTable: React.FC = () => {
  return (
    <div className="overflow-x-auto ">
      <table className="w-full text-sm mt-3 rounded-lg">
        <thead>
          <tr className="bg-[#12b4a6] text-white text-left dark:bg-gray-700">
            <th className="py-3 px-3">University</th>
            <th className="py-3 px-3">Country</th>
            <th className="py-3 px-3">Commission %</th>
            <th className="py-3 px-3">Expected</th>
            <th className="py-3 px-3">Received</th>
            <th className="py-3 px-3">Status</th>
          </tr>
        </thead>

        <tbody className="divide-y">
          {partners.map((p) => (
            <tr key={p.name} className="dark:text-gray-400">
              <td className="py-3 px-3">{p.name}</td>
              <td className="py-3 px-3">{p.country}</td>
              <td className="py-3 px-3">{p.commission}</td>
              <td className="py-3 px-3">{p.expected}</td>
              <td className="py-3 px-3">{p.received}</td>

              <td className="py-3 px-3">
                <span className={`px-3 py-1 rounded-full text-xs ${statusColors[p.status]}`}>
                  {p.status}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default PartnerTable;
