import React from "react";

const Field = ({ label, placeholder }: { label: string; placeholder: string }) => (
  <div className="flex flex-col">
    <label className="text-xs text-gray-600 mb-1 dark:text-gray-300">{label}</label>
    <input
      placeholder={placeholder}
      className="border border-gray-200 rounded-full px-4 py-2 text-sm dark:bg-gray-800 dark:border-gray-600 dark:text-white"
    />
  </div>
);

const AddStudentForm: React.FC = () => {
  return (
    <div className="space-y-4">

      {/* TWO COLUMN FORM GRID */}
      <div className="grid grid-cols-2 gap-6">
        <Field label="First Name" placeholder="e.g., Riya" />
        <Field label="Last Name" placeholder="e.g., Sharma" />

        <Field label="Email" placeholder="riya@example.com" />
        <Field label="Phone" placeholder="+91 98xxxxxxx" />

        <Field label="Date of Birth" placeholder="DD / MM / YYYY" />
        <Field label="Citizenship" placeholder="India" />

        <Field label="Current City" placeholder="Mumbai" />
        <Field label="Primary Counsellor" placeholder="Select counsellor" />
      </div>

      <Field label="Address" placeholder="Apartment, Street, Area" />

      <div>
        <label className="text-xs text-gray-600 mb-1 block dark:text-gray-300">Notes</label>
        <textarea
          placeholder="Important context, goals, constraints..."
          rows={4}
          className="w-full border border-gray-200 rounded-lg p-3 text-sm dark:bg-gray-800 dark:border-gray-600 dark:text-white"
        />
      </div>

      {/* BOTTOM ACTION BUTTONS */}
      <div className="flex items-center justify-between pt-2">
        <button className="px-4 py-2 bg-white border border-gray-200 rounded-lg">
          Cancel
        </button>

        <div className="flex gap-3">
          <button className="px-4 py-2 bg-emerald-400 text-white rounded-full">
            Save Draft
          </button>
          <button className="px-4 py-2 bg-blue-600 text-white rounded-full">
            Next Step
          </button>
        </div>
      </div>
    </div>
  );
};

export default AddStudentForm;
