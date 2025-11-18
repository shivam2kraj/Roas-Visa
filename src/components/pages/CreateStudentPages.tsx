import React from "react";
import AddStudentHeader from "../createStudents/AddStudentHeader";
import AddStudentTabs from "../createStudents/AddStudentTabs";
import PersonalInfoForm from "../createStudents/PersonalInfoForm";

const CreateStudentPages: React.FC = () => {
  return (
    <div className="bg-white shadow-md rounded-xl p-4 min-h-screen mb-3 mx-3 mt-3 dark:bg-gray-700">
      <AddStudentHeader />

      {/* Tabs */}
      <div className="mt-4">
        <AddStudentTabs active={1} />
      </div>

      {/* Personal Info Form */}
      <div className="mt-6">
        <PersonalInfoForm />
      </div>
    </div>
  );
};

export default CreateStudentPages;
