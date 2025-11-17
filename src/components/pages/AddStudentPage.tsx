import React from "react";
import AddStudentHeader from "../addStudent/AddStudentHeader";
import AddStudentTabs from "../addStudent/AddStudentTabs";
import AddStudentForm from "../addStudent/AddStudentForm";
import CreateApplication from "../addStudent/CreateApplication";
import ApplicantSnapshot from "../addStudent/ApplicantSnapshot";
import RecentStudents from "../addStudent/RecentStudents";
import StepGuidance from "../addStudent/StepGuidance";
import QuickActions from "../addStudent/QuickActions";
import Attachments from "../addStudent/Attachments";
import FloatingStatus from "../FloatingStatus";

const AddStudentPage: React.FC = () => {
  return (
    <>
      <div
        className="
          grid gap-6 p-3
          grid-cols-1          /* mobile */
          md:grid-cols-2       /* tablet */
          lg:grid-cols-3       /* desktop (original layout) */
        "
      >
        {/* LEFT SIDE MAIN CONTENT */}
        <div
          className="
            space-y-6 
            md:col-span-2        /* tablet: left content = 2 columns */
            lg:col-span-2        /* desktop: same original layout */
          "
        >
          <div className="bg-white rounded-xl shadow p-6 dark:bg-gray-700">
            <AddStudentHeader />
            <AddStudentTabs active={1} />
            <AddStudentForm />
          </div>

          <div className="bg-white rounded-xl shadow p-6 dark:bg-gray-700">
            <CreateApplication />
          </div>

          <div className="bg-white rounded-xl shadow p-6 dark:bg-gray-700">
            <ApplicantSnapshot />
          </div>

          <div className="bg-white rounded-xl shadow p-6 dark:bg-gray-700">
            <RecentStudents />
          </div>
        </div>

        {/* RIGHT SIDEBAR */}
        <div
          className="
            space-y-6 
            md:col-span-2        /* tablet: sidebar goes below main area */
            lg:col-span-1        /* desktop: original sidebar position */
          "
        >
          <div className="bg-white rounded-xl shadow p-6 dark:bg-gray-700">
            <StepGuidance />
          </div>

          <div className="bg-white rounded-xl shadow p-6 dark:bg-gray-700">
            <QuickActions />
          </div>

          <div className="bg-white rounded-xl shadow p-6 dark:bg-gray-700">
            <Attachments />
          </div>
        </div>
      </div>
      <FloatingStatus />
    </>
  );
};

export default AddStudentPage;
