import React from "react";

const AttachmentsSection: React.FC = () => {
  return (
    <div className="bg-white shadow rounded-xl p-4 dark:bg-gray-600">
      <div className="text-sm font-semibold mb-3 dark:text-gray-300">Attachments</div>

      <div className="flex flex-col md:flex-row gap-4">
        <div className="flex-1">
          <div className="text-xs text-gray-600 mb-1 dark:text-gray-300">
            Drop Fee receipts or confirmations
          </div>
          <div className="border border-dashed border-gray-300 rounded-xl p-4 text-center text-gray-400 text-sm">
            Drag & drop files here
          </div>
        </div>

        <div className="w-full md:w-1/3 bg-white p-3 rounded-xl border border-gray-200 dark:bg-gray-600">
          <div className="flex items-center justify-between">
            <div className="text-sm dark:text-gray-300">Teacher-Receipt05.pdf</div>
            <button className="text-red-500 text-xs dark:text-red-400">Remove</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AttachmentsSection;
