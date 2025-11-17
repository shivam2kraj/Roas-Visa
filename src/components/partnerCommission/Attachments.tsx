import React from "react";

const Attachments: React.FC = () => {
  return (
    <div className="bg-white rounded-xl shadow p-4 dark:bg-gray-600 dark:border">
      <div className="text-sm font-semibold mb-3 dark:text-gray-300">Attachments</div>

      <div className="grid grid-cols-1 gap-3">
        <div className="border border-dashed border-gray-300 rounded-lg p-4 text-center text-sm text-gray-400 dark">
          Drop rate cards or addenda
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between bg-[#FBFEFF] p-3 rounded-lg dark:bg-gray-400">
            <div className="text-sm">Toronto-RateCard-2025.pdf</div>
            <div className="flex gap-2">
              <button className="px-3 py-1 bg-white border border-gray-200 rounded-md text-sm">View</button>
              <button className="px-3 py-1 bg-red-500 text-white rounded-md text-sm">Remove</button>
            </div>
          </div>

          <div className="flex items-center justify-between bg-[#FBFEFF] p-3 rounded-lg dark:bg-gray-400">
            <div className="text-sm">Melbourne-MoU.pdf</div>
            <div className="flex gap-2">
              <button className="px-3 py-1 bg-white border border-gray-200 rounded-md text-sm">View</button>
              <button className="px-3 py-1 bg-red-500 text-white rounded-md text-sm">Remove</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Attachments;
