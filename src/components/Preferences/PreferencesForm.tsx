import React from "react";

const Field = ({ label, placeholder }: { label: string; placeholder: string }) => (
  <div className="flex flex-col w-full">
    <label className="text-xs text-gray-600 mb-1 dark:text-gray-300">{label}</label>
    <input
      placeholder={placeholder}
      className="border border-gray-200 rounded-full px-4 py-2 text-sm w-full dark:bg-gray-700 dark:border-gray-600 dark:text-gray-300"
    />
  </div>
);

const TextareaField = ({ label, placeholder }: { label: string; placeholder: string }) => (
  <div className="flex flex-col w-full">
    <label className="text-xs text-gray-600 mb-1 dark:text-gray-300">{label}</label>
    <textarea
      placeholder={placeholder}
      rows={3}
      className="border border-gray-200 rounded-lg px-4 py-2 text-sm w-full dark:bg-gray-700 dark:border-gray-600 dark:text-gray-300"
    />
  </div>
);

const PreferencesForm: React.FC = () => {
  return (
    <div className="bg-white p-6 rounded-xl shadow space-y-5 dark:bg-gray-800">

      {/* Preferred Countries */}
      <Field label="Preferred Countries" placeholder="USA, Canada, UK" />

      {/* Target Universities */}
      <TextareaField label="Target Universities" placeholder="Add multiple universities..." />

      {/* Two-column grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Field label="Intake Month" placeholder="September" />
        <Field label="Intake Year" placeholder="2025" />
        <Field label="Program Level" placeholder="Masters" />
        <Field label="Field of Study" placeholder="Computer Science" />
        <Field label="Budget Range" placeholder="₹20L - ₹35L" />
        <Field label="Scholarship Preference" placeholder="Yes" />
      </div>

      {/* Additional Preferences */}
      <TextareaField
        label="Additional Preferences"
        placeholder="Campus size, city preference, climate..."
      />

      {/* Blue Progress Line */}
      <div className="w-full h-[3px] bg-blue-600 rounded-full"></div>

      {/* Buttons row */}
      <div className="flex justify-between items-center">
        <button className="px-6 py-2 border border-gray-300 rounded-full text-sm bg-white">
          Back
        </button>

        <div className="flex gap-3">
          <button className="px-5 py-2 bg-emerald-500 text-white rounded-full text-sm">
            Save Draft
          </button>
          <button className="px-5 py-2 bg-blue-600 text-white rounded-full text-sm">
            Next Step
          </button>
        </div>
      </div>
    </div>
  );
};

export default PreferencesForm;

