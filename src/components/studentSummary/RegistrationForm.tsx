import React from "react";

const RegistrationForm: React.FC = () => {
  return (
    <div className="bg-white rounded-xl shadow p-5 dark:bg-gray-500">

      {/* Title */}
      <div className="text-lg font-semibold mb-4">Student Registration</div>

      {/* INPUT GRID */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="text-xs text-gray-600 dark:text-gray-300">Full Name</label>
          <input
            placeholder="Name"
            className="mt-1 border border-gray-200 rounded-full px-4 py-2 text-sm w-full"
          />
        </div>

        <div>
          <label className="text-xs text-gray-600 dark:text-gray-300">Email</label>
          <input
            placeholder="email@example.com"
            className="mt-1 border border-gray-200 rounded-full px-4 py-2 text-sm w-full"
          />
        </div>

        <div>
          <label className="text-xs text-gray-600 dark:text-gray-300">Phone</label>
          <input
            placeholder="+91 90000 00000"
            className="mt-1 border border-gray-200 rounded-full px-4 py-2 text-sm w-full"
          />
        </div>

        <div>
          <label className="text-xs text-gray-600 dark:text-gray-300">Password</label>
          <input
            type="password"
            className="mt-1 border border-gray-200 rounded-full px-4 py-2 text-sm w-full"
          />
        </div>
      </div>

      {/* ACTION BUTTONS */}
      <div className="flex items-center justify-end gap-3 mt-5">
        <button className="px-5 py-2 bg-white border border-gray-300 rounded-full text-sm">
          Cancel
        </button>

        <button className="px-5 py-2 bg-[#1376d6] text-white rounded-full text-sm">
          Next Step
        </button>

        <button className="px-5 py-2 bg-[#12b4a6] text-white rounded-full text-sm ml-auto">
          Save Draft
        </button>
      </div>
    </div>
  );
};

export default RegistrationForm;
