import React from "react";

const CreateApplicationCard = () => {
  return (
    <div className="bg-white rounded-xl shadow p-5 dark:bg-gray-400">
      <h3 className="text-lg font-semibold mb-3">Create Application</h3>

      <div className="space-y-3">
        <div>
          <label className="text-xs text-gray-600">Student</label>
          <input
            className="mt-1 border rounded-full px-4 py-2 w-full text-sm"
            placeholder="Select student"
          />
        </div>

        <div>
          <label className="text-xs text-gray-600">Intake</label>
          <input
            className="mt-1 border rounded-full px-4 py-2 w-full text-sm"
            placeholder="e.g., Fall 2025"
          />
        </div>

        <div>
          <label className="text-xs text-gray-600">Chosen Universities</label>
          <div className="px-4 py-2 border rounded-full bg-gray-50 text-sm">
            0 selected
          </div>
        </div>
      </div>

      <div className="flex gap-3 mt-4">
        <button className="px-4 py-2 bg-[#1376d6] text-white rounded-full">
          Create Application
        </button>
        <button className="px-4 py-2 bg-[#12b4a6] text-white rounded-full">
          Go to Documents
        </button>
      </div>
    </div>
  );
};

export default CreateApplicationCard;
