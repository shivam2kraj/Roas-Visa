import React from "react";

const checklist = [
  { id: "passport", label: "Passport verified", state: "Awaiting" },
  { id: "transcript", label: "Transcripts verified", state: "Awaiting" },
  { id: "sop", label: "SOP reviewed", state: "Awaiting" },
  { id: "lors", label: "LORs validated", state: "Awaiting" },
];

const VerificationNotes: React.FC = () => {
  return (
    <div className="bg-white border border-gray-100 rounded-xl p-4 dark:bg-gray-800 dark:border-gray-700">
      <div className="text-sm font-semibold mb-3 dark:text-gray-300">Verification & Notes</div>

      <div className="mb-3">
        <label className="text-xs text-gray-600 dark:text-gray-400">Internal Notes</label>
        <textarea className="w-full mt-2 border border-gray-200 rounded-lg p-3 text-sm dark:border-gray-600 dark:bg-gray-700 dark:text-gray-300" rows={6} placeholder="Add counsellor notes for document review..." />
      </div>

      <div className="text-sm font-medium mb-2 dark:text-gray-300">Reviewed By</div>
      <div className="flex items-center gap-3 mb-4">
        <input placeholder="Counsellor Name" className="border border-gray-200 rounded-full px-3 py-2 text-sm w-full dark:border-gray-600 dark:bg-gray-700 dark:text-gray-300" />
        <input placeholder="Review Date" className="border border-gray-200 rounded-full px-3 py-2 text-sm w-40 dark:border-gray-600 dark:bg-gray-700 dark:text-gray-300" />
      </div>

      <div>
        <div className="text-sm font-medium mb-2 dark:text-gray-300">Checklist</div>
        <div className="space-y-2">
          {checklist.map((c) => (
            <div key={c.id} className="flex items-center justify-between bg-[#F8FAFB] rounded-md px-3 py-2 dark:bg-gray-500">
              <div className="text-sm dark:text-gray-300">{c.label}</div>
              <div className="text-xs text-gray-500 dark:text-gray-400">{c.state}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default VerificationNotes;
