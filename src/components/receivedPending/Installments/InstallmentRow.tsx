import React from "react";

const statusColor: any = {
  Paid: "bg-emerald-100 text-emerald-700",
  Scheduled: "bg-blue-100 text-blue-700"
};

const InstallmentRow = ({
  no,
  date,
  amount,
  scholarship,
  net,
  status
}: any) => {
  return (
    <tr>
      <td className="py-3 px-3">{no}</td>
      <td className="py-3 px-3">{date}</td>
      <td className="py-3 px-3">{amount}</td>
      <td className="py-3 px-3">{scholarship}</td>
      <td className="py-3 px-3">{net}</td>
{/* 
      <td className="py-3 px-3">
        <span className={`px-3 py-1 rounded-full text-xs ${statusColor[status]}`}>
          {status}
        </span>
      </td> */}

      {/* <td className="py-3 px-3 flex gap-2">
        <button className="px-3 py-1 rounded-full border border-gray-200 text-xs">Edit</button>
        <button className="px-3 py-1 rounded-full bg-[#12b4a6] text-white text-xs">Mark Paid</button>
      </td> */}
    </tr>
  );
};

export default InstallmentRow;
