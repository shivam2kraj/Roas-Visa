import React from "react";

const docList = [
  { label: "Resume", status: "Uploaded", file: "Resume.pdf" },
  { label: "Passport", status: "Pending", file: null },
  { label: "Transcripts", status: "Uploaded", file: "Semi1.pdf" },
  { label: "Degree Certificate", status: "Pending", file: null },
  { label: "SOP", status: "Pending", file: null },
  { label: "LORs", status: "Pending", file: null },
  { label: "Financials", status: "Uploaded", file: "BankStmt.pdf" },
];

const DocumentsInfo: React.FC = () => {
  return (
    <div className="bg-[#FBFEFF] border border-gray-100 rounded-xl p-4 dark:bg-gray-400">
      <div className="text-sm font-semibold mb-3">Documents</div>

      <div className="space-y-2">
        {docList.map((d) => (
          <div key={d.label} className="flex items-center justify-between bg-white rounded-md p-2">
            <div className="text-sm">{d.label}</div>
            <div>
              {d.file ? (
                <span className="text-xs bg-[#E9F7F5] text-[#0f2740] px-3 py-1 rounded-full">{d.file}</span>
              ) : (
                <span className="text-xs bg-gray-100 text-gray-600 px-3 py-1 rounded-full">Pending</span>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default DocumentsInfo;
