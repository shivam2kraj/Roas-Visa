import React from "react";

const StatusBadge = ({ text }: { text: string }) => (
  <span className="px-3 py-1 text-xs rounded-full bg-[#E9F7F5] text-[#1376d6] whitespace-nowrap">
    {text}
  </span>
);

const ActionButton = ({ label }: { label: string }) => (
  <button className="px-3 py-1 rounded-full bg-[#1376d6] text-white text-xs whitespace-nowrap">
    {label}
  </button>
);

const ApplicationManagementCard: React.FC = () => {
  const rows = [
    {
      name: "Riya Sharma",
      email: "riya@example.com",
      phone: "+91 98xxxxxxx",
      country: "Canada",
      intake: "Fall 2025",
      status: "Pending",
      remark: "Awaiting IELTS score",
      updated: "2 days ago",
    },
    {
      name: "Arjun Mehta",
      email: "arjun@example.com",
      phone: "+91 97xxxxxxx",
      country: "USA",
      intake: "Spring 2026",
      status: "Accepted",
      remark: "I-20 received",
      updated: "1 week ago",
    },
  ];

  return (
    <div className="bg-white rounded-xl shadow p-5 dark:bg-gray-500">

      <div className="text-lg font-semibold mb-4">Application Management</div>

      {/* TABLE WRAPPER FOR RESPONSIVENESS */}
      <div className="overflow-x-auto">
        <table className="w-full text-sm ">
          
          {/* HEADER */}
          <thead>
            <tr className="bg-[#12b4a6] text-white text-xs">
              <th className="py-3 px-3 text-left">Name</th>
              <th className="py-3 px-3 text-left">Email</th>
              <th className="py-3 px-3 text-left">Phone</th>
              <th className="py-3 px-3 text-left">Country</th>
              <th className="py-3 px-3 text-left">Intake</th>
              <th className="py-3 px-3 text-left">Status</th>
              <th className="py-3 px-3 text-left">Last Updated</th>
              <th className="py-3 px-3 text-right">Actions</th>
            </tr>
          </thead>

          {/* BODY */}
          <tbody>
            {rows.map((row, idx) => (
              <tr key={idx} className="border-b last:border-b-0">
                <td className="py-3 px-3">{row.name}</td>
                <td className="py-3 px-3">{row.email}</td>
                <td className="py-3 px-3">{row.phone}</td>
                <td className="py-3 px-3">{row.country}</td>
                <td className="py-3 px-3">{row.intake}</td>

                <td className="py-3 px-3">
                  <div className="flex flex-col gap-1">
                    <StatusBadge text={row.status} />
                    <span className="text-xs text-gray-500 dark:text-gray-400">{row.remark}</span>
                  </div>
                </td>

                <td className="py-3 px-3 text-xs text-gray-600 whitespace-nowrap dark:text-gray-300">
                  {row.updated}
                </td>

                <td className="py-3 px-3">
                  <div className="flex gap-2 justify-end">
                    <ActionButton label="Documents" />
                    <ActionButton label="Applications" />
                    <ActionButton label="Add Remark" />
                    <ActionButton label="Payments" />
                  </div>
                </td>
              </tr>
            ))}
          </tbody>

        </table>
      </div>
    </div>
  );
};

export default ApplicationManagementCard;
