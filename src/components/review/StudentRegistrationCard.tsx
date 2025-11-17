import React from "react";
import PersonalInfo from "./sections/PersonalInfo";
import AcademicInfo from "./sections/AcademicInfo";
import PreferencesInfo from "./sections/PreferencesInfo";
import DocumentsInfo from "./sections/DocumentsInfo";
import ActionButtons from "./sections/ActionButtons";


const StudentRegistrationCard: React.FC = () => {
  return (
    <div className="bg-white rounded-xl shadow p-5 dark:bg-gray-600 dark:border">
      <div className="flex gap-6">
        {/* Left large content */}
        <div className="flex-1 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <PersonalInfo />
            <AcademicInfo />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <PreferencesInfo />
            <DocumentsInfo />
          </div>

          {/* progress bar */}
          <div className="w-full h-1.5 bg-gray-100 rounded-full mt-1 dark:bg-gray-50">
            <div className="h-1.5 bg-blue-600 rounded-full" style={{ width: "82%" }} />
          </div>

          <ActionButtons />
        </div>
      </div>
    </div>
  );
};

export default StudentRegistrationCard;
