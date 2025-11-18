import React from "react";
// import DocumentsTabs from "../documents/DocumentsTabs";
import RequiredDocuments from "../documents/RequiredDocuments";
import VerificationNotes from "../documents/VerificationNotes";
import UploadedFiles from "../documents/UploadedFiles";
import RightSidebar from "../documents/RightSidebar";
import AddStudentTabs from "../addStudent/AddStudentTabs";
import FloatingStatus from "../FloatingStatus";

const DocumentsPage: React.FC = () => {
  return (
    <div className="p-4 md:p-6">
      <AddStudentTabs active={4} />
      {/* <DocumentsHeader /> */}

      {/* <div className="mt-6">
        <DocumentsTabs active="Documents" />
      </div> */}

      {/* ---------- RESPONSIVE GRID ---------- */}
      <div
        className="
          mt-6 grid gap-4 
          grid-cols-1
          lg:[grid-template-columns:72%_28%]
        "
      >
        {/* ---------- LEFT CONTENT ---------- */}
        <div className="space-y-6">
          <div className="bg-white rounded-xl shadow p-5 dark:bg-gray-800">
            <div className="text-lg font-semibold dark:text-white">
              Documents & Verification
            </div>

            <div className="mt-4 grid gap-4">
              {/* In mobile: stack vertically */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <RequiredDocuments />
                <VerificationNotes />
              </div>

              <div>
                <UploadedFiles />
              </div>
            </div>
          </div>
        </div>

        {/* ---------- RIGHT SIDEBAR ---------- */}
        <div className="lg:block w-full">
          <RightSidebar />
        </div>
      </div>
      <FloatingStatus/>
    </div>
  );
};

export default DocumentsPage;
