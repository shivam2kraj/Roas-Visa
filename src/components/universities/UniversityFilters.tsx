import React from "react";

const Field = ({ label, placeholder }: any) => (
  <div>
    <label className="text-xs text-gray-600">{label}</label>
    <input
      placeholder={placeholder}
      className="w-full border border-gray-200 rounded-full px-4 py-2 text-sm mt-1"
    />
  </div>
);

const UniversityFilters: React.FC = () => {
  return (
    <div className="bg-white rounded-xl shadow p-5 dark:bg-gray-400">

      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg font-semibold">Universities</h3>

        <div className="flex gap-3">
          <button className="px-4 py-2 bg-[#1376d6] text-white text-sm rounded-full">
            Add University
          </button>
          <button className="px-4 py-2 bg-[#12b4a6] text-white text-sm rounded-full">
            Manage Commissions
          </button>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <Field label="Country" placeholder="All countries" />
        <Field label="Program Level" placeholder="All levels" />
        <Field label="Intake" placeholder="Any" />
        <Field label="Tuition (Max)" placeholder="e.g., $25,000" />
      </div>
    </div>
  );
};

export default UniversityFilters;
