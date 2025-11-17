import React from "react";

const Field = ({ label, placeholder }: any) => (
  <div className="flex flex-col w-full">
    <label className="text-xs text-gray-600 mb-1 dark:text-gray-300">{label}</label>
    <input
      className="border border-gray-200 rounded-full px-4 py-2 text-sm dark:bg-gray-700 dark:border-gray-600 dark:text-gray-300"
      placeholder={placeholder}
    />
  </div>
);

const FeesSetupForm: React.FC = () => {
  return (
    <div className="bg-white shadow rounded-xl p-4 dark:bg-gray-600">
      <div className="text-sm font-semibold mb-3 dark:text-gray-300">
        Application Fees & Payment Setup
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Field label="Base Application Fee" placeholder="$100" />
        <Field label="Currency" placeholder="USD" />
        <Field label="Fee Waiver" placeholder="Eligible for top 5% students" />
        <Field label="Late Fee" placeholder="$25 after deadline" />
      </div>

      <div className="flex justify-end mt-4">
        <button className="px-4 py-2 rounded-full bg-[#1376d6] text-white text-sm">
          Save & Continue
        </button>
      </div>
    </div>
  );
};

export default FeesSetupForm;
