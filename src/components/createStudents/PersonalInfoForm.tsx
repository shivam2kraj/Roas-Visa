import React from "react";

const Field = ({ label, placeholder }: { label: string; placeholder: string }) => (
  <div className="flex flex-col">
    <label className="text-xs text-gray-600 mb-1 dark:text-gray-300">{label}</label>
    <input
      placeholder={placeholder}
      className="border border-gray-200 rounded-full px-4 py-2 text-sm dark:text-gray-400"
    />
  </div>
);

const PersonalInfoForm: React.FC = () => {
  return (
    <div>
      {/* FORM GRID */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

        <Field label="First Name" placeholder="Enter first name" />
        <Field label="Last Name" placeholder="Enter last name" />

        <Field label="Email" placeholder="name@example.com" />
        <Field label="Phone" placeholder="+91 00000 00000" />

        <Field label="Date of Birth" placeholder="DD / MM / YYYY" />
        <Field label="Passport Number" placeholder="A1234567" />

        <Field label="Current Country" placeholder="Select country" />
        <Field label="City" placeholder="Enter city" />
      </div>

      {/* BUTTONS */}
      <div className="flex justify-between items-center mt-6">
        <button className="px-4 py-2 border rounded-full text-sm dark:bg-gray-400">Cancel</button>

        <div className="flex gap-3">
          <button className="px-5 py-2 rounded-full bg-[#12b4a6] text-white text-sm">
            Save & Exit
          </button>

          <button className="px-5 py-2 rounded-full bg-[#1376d6] text-white text-sm">
            Next Step
          </button>
        </div>
      </div>
    </div>
  );
};

export default PersonalInfoForm;
