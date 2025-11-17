import React from "react";

const Field = ({ label, placeholder }: { label: string; placeholder?: string }) => (
  <div className="flex flex-col">
    <label className="text-xs text-gray-600 mb-1 dark:text-gray-300">{label}</label>
    <input
      className="border border-gray-200 rounded-full px-4 py-2 text-sm w-full dark:bg-gray-800 dark:border-gray-600 dark:text-white"
      placeholder={placeholder}
    />
  </div>
);

const CreateApplication: React.FC = () => {
  return (
    <div>
      <h4 className="text-md font-semibold mb-4 dark:text-white">Create Application</h4>

      <p className="text-xs text-gray-500 mb-3 dark:text-gray-300">
        Convert this student into an application by selecting a destination, intake, and target universities.
      </p>

      {/* Responsive Form Grid */}
      <div className="
        grid gap-4
        grid-cols-1      /* mobile */
        sm:grid-cols-2   /* tablet */
        lg:grid-cols-2   /* desktop (unchanged) */
      ">
        <Field label="Destination Country" placeholder="Select country" />
        <Field label="Intake" placeholder="e.g., Fall 2025" />
        <Field label="Program Level" placeholder="Bachelors / Masters / MBA" />
        <Field label="Budget Range" placeholder="Tuition per year" />
      </div>

      {/* Target Universities */}
      <div className="mt-3">
        <label className="text-xs text-gray-600 mb-1 block dark:text-gray-300">Target Universities</label>
        <input
          className="w-full border border-gray-200 rounded-full px-4 py-2 text-sm dark:bg-gray-800 dark:border-gray-600 dark:text-white"
          placeholder="Add up to 5 universities"
        />
      </div>

      {/* Preferred Programs */}
      <div className="mt-3">
        <label className="text-xs text-gray-600 mb-1 block dark:text-gray-300 ">Preferred Programs</label>
        <input
          className="w-full border border-gray-200 rounded-full px-4 py-2 text-sm dark:bg-gray-800 dark:border-gray-600 dark:text-white"
          placeholder="Program keywords (e.g., Computer Science)"
        />
      </div>

      {/* Responsive Button Group */}
      <div
        className="
          flex flex-wrap gap-3 mt-4
          sm:flex-nowrap     /* tablet keeps single row */
        "
      >
        <button className="px-4 py-2 bg-blue-600 text-white rounded-full text-sm w-full sm:w-auto">
          Create Application
        </button>
        <button className="px-4 py-2 bg-emerald-400 text-white rounded-full text-sm w-full sm:w-auto">
          Go to Documents
        </button>
        <button className="px-4 py-2 bg-white border border-gray-200 rounded-full text-sm w-full sm:w-auto">
          Application Status
        </button>
      </div>

      {/* Status Section */}
      <div className="mt-4 space-y-2">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between bg-[#12b4a6] text-white rounded-full px-4 py-2">
          <div className="text-sm">Application ID</div>
          <div className="text-xs bg-white text-[#0f2740] px-3 py-1 rounded-full mt-1 sm:mt-0">
            Will be generated
          </div>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between bg-[#12b4a6] text-white rounded-full px-4 py-2">
          <div className="text-sm">Stage</div>
          <div className="text-xs bg-white text-[#0f2740] px-3 py-1 rounded-full mt-1 sm:mt-0">
            Draft
          </div>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between bg-[#12b4a6] text-white rounded-full px-4 py-2">
          <div className="text-sm">Next</div>
          <div className="text-xs bg-white text-[#0f2740] px-3 py-1 rounded-full mt-1 sm:mt-0">
            Upload Documents
          </div>
        </div>
      </div>
    </div>
  );
};

export default CreateApplication;
