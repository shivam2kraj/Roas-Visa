import React from "react";

const statusColor: any = {
  Paid: "bg-emerald-100 text-emerald-700",
  Pending: "bg-gray-100 text-gray-700",
  Overdue: "bg-red-100 text-red-700"
};

const ReceiptRow = ({
  receipt,
  installment,
  student,
  amount,
  date,
  mode,
  status
}: any) => {
  return (
    <tr>
      <td className="py-3 px-3">{receipt}</td>
      <td className="py-3 px-3">{installment}</td>
      <td className="py-3 px-3">{student}</td>
      <td className="py-3 px-3">{amount}</td>
      <td className="py-3 px-3">{date}</td>
      <td className="py-3 px-3">{mode}</td>

      <td className="py-3 px-3">
        <span className={`px-3 py-1 rounded-full text-xs ${statusColor[status]}`}>
          {status}
        </span>
      </td>
    </tr>
  );
};

export default ReceiptRow;
