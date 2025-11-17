import React from "react";
import AddStudentTabs from "../addStudent/AddStudentTabs";
import StudentRegistrationCard from "../review/StudentRegistrationCard";
import PaymentsSnapshot from "../review/PaymentsSnapshot";
import ApplicationsTable from "../review/ApplicationsTable";
import RightPanel from "../review/RightPanel";
import FloatingStatus from "../FloatingStatus";

const ReviewPage: React.FC = () => {
  return (
    <div className="p-6 bg-[#F6FBFB]  dark:bg-gray-600 mx-3">
      <AddStudentTabs active={5} /> {/* Review is step 5 */}
      <div className="mt-6 grid gap-6  grid-cols-1 
          lg:[grid-template-columns:72%_28%]"
        //    style={{ gridTemplateColumns: "68% 32%" }}
      >
        {/* Left column (main) */}
        <div className="space-y-6">
          <StudentRegistrationCard />

          <PaymentsSnapshot />

          <ApplicationsTable />
        </div>

        {/* Right column (sidebar) */}
        <div>
          <RightPanel />
        </div>
      </div>
      <FloatingStatus/>
    </div>
  );
};

export default ReviewPage;
