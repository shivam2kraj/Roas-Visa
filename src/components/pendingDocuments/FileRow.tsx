import React from "react";

const FileRow = ({
  name,
  type,
  owner,
  date,
  status,
  action1,
  action2
}: any) => {

  const badgeColor =
    status === "Approved"
      ? "bg-emerald-100 text-emerald-700"
      : status === "In Review"
      ? "bg-blue-100 text-blue-700"
      : status === "Pending"
      ? "bg-gray-100 text-gray-700"
      : "bg-red-100 text-red-700";

  return (
    <tr className="dark:text-gray-400">
      <td className="py-3 px-3">{name}</td>
      <td className="py-3 px-3">
        <span className="px-3 py-1 rounded-full bg-[#E9F7F5] text-[#0f2740] text-xs">
          {type}
        </span>
      </td>
      <td className="py-3 px-3">{owner}</td>
      <td className="py-3 px-3">{date}</td>

      <td className="py-3 px-3">
        <span className={`px-3 py-1 rounded-full text-xs ${badgeColor}`}>
          {status}
        </span>
      </td>

      <td className="py-3 px-3 flex gap-2">
        <button className="px-3 py-1 bg-[#12b4a6] text-white rounded-full text-xs">
          {action1}
        </button>
        <button className="px-3 py-1 bg-white border border-gray-200 rounded-full text-xs">
          {action2}
        </button>
      </td>
    </tr>
  );
};

export default FileRow;
