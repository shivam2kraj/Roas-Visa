import React from "react";

const Field = ({ label, placeholder }: any) => (
  <div>
    <label className="text-xs text-gray-600">{label}</label>
    <input className="w-full border rounded-full px-4 py-2 text-sm mt-1" placeholder={placeholder} />
  </div>
);

const QuickAddStudentCard: React.FC = () => {
  return (
    <div className="bg-white rounded-xl shadow p-5">
      <h3 className="text-md font-semibold mb-4">Quick Add Student</h3>

      <div className="grid grid-cols-2 gap-4">
        <Field label="Full Name" placeholder="Enter full name" />
        <Field label="Email" placeholder="email@example.com" />
        <Field label="Phone" placeholder="+91 ..." />
        <Field label="Intake" placeholder="Select" />
      </div>

      <div className="mt-3">
        <label className="text-xs text-gray-600">Notes</label>
        <textarea className="w-full border rounded-xl px-4 py-2 text-sm mt-1 h-20" />
      </div>

      <div className="flex justify-end gap-3 mt-4">
        <button className="px-4 py-2 border rounded-full text-sm">Save Draft</button>
        <button className="px-4 py-2 bg-[#1376d6] text-white rounded-full text-sm">
          Add & Continue
        </button>
      </div>
    </div>
  );
};

export default QuickAddStudentCard;
