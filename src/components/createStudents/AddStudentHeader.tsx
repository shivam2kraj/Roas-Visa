import React from "react";

const AddStudentHeader: React.FC = () => {
  return (
    <div className="flex justify-between items-center">
      <h2 className="text-md font-semibold dark:text-gray-300">Add New Student</h2>

      <div className="flex gap-3">
        <button className="px-4 py-2 rounded-full border text-sm dark:bg-gray-400">
          Back to List
        </button>

        <button className="px-4 py-2 rounded-full bg-[#12b4a6] text-white text-sm">
          Save Draft
        </button>
      </div>
    </div>
  );
};

export default AddStudentHeader;
