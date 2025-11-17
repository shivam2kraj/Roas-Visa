import React from "react";

const Field = ({ label, placeholder }: { label: string; placeholder?: string }) => (
  <div className="flex flex-col">
    <label className="text-xs text-gray-600 mb-1 dark:text-gray-100">{label}</label>
    <input className="border border-gray-200 rounded-full px-4 py-2 text-sm " placeholder={placeholder} />
  </div>
);

const SummaryForm: React.FC = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">

      <Field label="Student" placeholder="Select student" />
      <Field label="University" placeholder="Select partner" />

      <Field label="Program" placeholder="UG Programs 2025" />
      <Field label="Currency" placeholder="USD" />

      {/* <Field label="First Due Date" placeholder="28 Oct 2025" />
      <Field label="Installment Count" placeholder="3" /> */}

      {/* <div className="md:col-span-2">
        <label className="text-xs text-gray-600 mb-1 block dark:text-gray-100">Notes</label>
        <textarea className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm" rows={2} placeholder="Notes..." />
      </div> */}

    </div>
  );
};

export default SummaryForm;
