import React from "react";

const rows = [
  { name: "SOP_draft.pdf", type: "SOP", uploadedBy: "Student", date: "08 Oct 2025", status: "In Review" },
  { name: "Transcript_2024.pdf", type: "Transcript", uploadedBy: "Counsellor", date: "07 Oct 2025", status: "Approved" },
];

const UploadedFiles: React.FC = () => {
  return (
    <div className="mt-4 bg-white border border-gray-100 rounded-xl p-4 dark:bg-gray-800 dark:border-gray-700">
      <div className="text-sm font-semibold mb-3 dark:text-gray-300">Uploaded Files</div>

      <div className="overflow-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left text-xs text-gray-500 dark:text-gray-400">
              <th className="pb-2">File Name</th>
              <th className="pb-2">Type</th>
              <th className="pb-2">Uploaded By</th>
              <th className="pb-2">Date</th>
              <th className="pb-2">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100 dark:divide-gray-700">
            {rows.map((r) => (
              <tr key={r.name} className="hover:bg-gray-50 dark:hover:bg-gray-700 dark:text-gray-300">
                <td className="py-3">{r.name}</td>
                <td className="py-3 text-gray-600 dark:text-gray-400">{r.type}</td>
                <td className="py-3">{r.uploadedBy}</td>
                <td className="py-3">{r.date}</td>
                <td className="py-3">
                  <span className={`px-3 py-1 rounded-full text-xs ${r.status === "Approved" ? "bg-emerald-100 text-emerald-800" : "bg-yellow-100 text-yellow-800"}`}>
                    {r.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-4 flex justify-end gap-3">
        <button className="px-4 py-2 bg-white border border-gray-200 rounded-md">Back to Fees</button>
        <button className="px-4 py-2 bg-blue-600 text-white rounded-md">Submit Application</button>
      </div>
    </div>
  );
};

export default UploadedFiles;
