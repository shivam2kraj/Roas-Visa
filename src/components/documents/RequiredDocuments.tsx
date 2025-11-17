import React from "react";

type DocItem = {
  id: string;
  label: string;
  note?: string;
  status: "Pending" | "Uploaded" | "Optional";
};

const docs: DocItem[] = [
  { id: "passport", label: "Passport (First & Last Page)", status: "Pending" },
  { id: "transcripts", label: "Academic Transcripts", status: "Uploaded" },
  { id: "sop", label: "Statement of Purpose", status: "Pending" },
  { id: "ielts", label: "English Proficiency (IELTS/TOEFL)", status: "Uploaded" },
  { id: "lor", label: "Letters of Recommendation (2)", status: "Optional" },
];

const StatusBadge: React.FC<{ status: DocItem["status"] }> = ({ status }) => {
  const base = "text-xs px-3 py-1 rounded-full font-medium";
  if (status === "Uploaded") return <span className={`${base} bg-emerald-100 text-emerald-800`}>Upload</span>;
  if (status === "Pending") return <span className={`${base} bg-gray-100 text-gray-700`}>Pending</span>;
  return <span className={`${base} bg-gray-50 text-gray-600`}>Optional</span>;
};

const RequiredDocuments: React.FC = () => {
  return (
    <div className="bg-[#FBFDFD] border border-gray-100 rounded-xl p-4 dark:bg-gray-800 dark:border-gray-700">
      <div className="text-sm font-semibold dark:text-gray-300 mb-3">Required Documents</div>

      <div className="space-y-3">
        {docs.map((d) => (
          <div key={d.id} className="flex items-center justify-between bg-white rounded-lg p-3 shadow-sm dark:bg-gray-700">
            <div>
              <div className="text-sm font-medium dark:text-gray-300">{d.label}</div>
              {d.note && <div className="text-xs text-gray-500 dark:text-gray-400">{d.note}</div>}
            </div>

            <div className="flex items-center gap-3">
              <StatusBadge status={d.status} />
              <button className="text-sm px-3 py-1 rounded-md bg-blue-600 text-white">Upload</button>
            </div>
          </div>
        ))}

        <div className="mt-2 text-xs text-gray-400">
          Drag & drop files here or browse. Accepted formats: PDF, JPG, PNG. Max 10MB each.
        </div>
      </div>
    </div>
  );
};

export default RequiredDocuments;
