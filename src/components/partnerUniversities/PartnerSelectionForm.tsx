import React from "react";

const Field = ({ label, placeholder }: any) => (
  <div className="flex flex-col w-full">
    <label className="text-xs text-gray-600 mb-1 dark:text-gray-300">{label}</label>
    <input
      placeholder={placeholder}
      className="border border-gray-200 rounded-full px-4 py-2 text-sm dark:bg-gray-700 dark:border-gray-600 dark:text-gray-300"
    />
  </div>
);

const PartnerSelectionForm: React.FC = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-white rounded-xl shadow p-4 mb-4 dark:bg-gray-600">
      <Field label="Country" placeholder="Canada" />
      <Field label="Program Level" placeholder="Postgraduate" />
      <Field label="Intake" placeholder="Fall 2025" />
      <Field label="Budget (Max Tuition)" placeholder="$45,000" />
    </div>
  );
};

export default PartnerSelectionForm;
