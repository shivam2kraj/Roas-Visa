import React from "react";
import FileRow from "./FileRow";

const files = [
  {
    name: "SOP_final.pdf",
    type: "SOP",
    owner: "Student",
    date: "08 Oct 2025",
    status: "In Review",
    action1: "Preview",
    action2: "Replace"
  },
  {
    name: "Transcript_2024.pdf",
    type: "Transcript",
    owner: "Counsellor",
    date: "07 Oct 2025",
    status: "Approved",
    action1: "Preview",
    action2: "Download"
  },
  {
    name: "Passport_scan.jpg",
    type: "Passport",
    owner: "Staff",
    date: "05 Oct 2025",
    status: "Pending",
    action1: "Preview",
    action2: "Replace"
  },
  {
    name: "LOR_Prof_A.pdf",
    type: "LOR",
    owner: "Professor",
    date: "03 Oct 2025",
    status: "Approved",
    action1: "Preview",
    action2: "Download"
  },
];

const FileTable: React.FC = () => {
  return (
    <div className="bg-white rounded-xl shadow p-4 dark:bg-gray-700 overflow-x-auto">

      <table className="w-full text-sm">
        <thead>
          <tr className="bg-[#12b4a6] text-white text-left dark:bg-gray-800 rounded-t-lg">
            <th className="py-3 px-3">File</th>
            <th className="py-3 px-3">Type</th>
            <th className="py-3 px-3">Owner</th>
            <th className="py-3 px-3">Date</th>
            <th className="py-3 px-3">Status</th>
            <th className="py-3 px-3">Actions</th>
          </tr>
        </thead>

        <tbody className="divide-y">
          {files.map((file) => (
            <FileRow key={file.name} {...file} />
          ))}
        </tbody>
      </table>

    </div>
  );
};

export default FileTable;
