import React from "react";
import StudentsTableCard from "../studentDashboard/StudentsTableCard";
import QuickAddStudentCard from "../studentDashboard/QuickAddStudentCard";
import CreateApplicationCard from "../universities/CreateApplicationCard";
import StudentInsightsCard from "../studentDashboard/StudentInsightsCard";
import RecentActionsCard from "../studentDashboard/RecentActionsCard";
import ShortcutsCard from "../studentDashboard/ShortcutsCard";

const StudentsDashboardPage: React.FC = () => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 p-6">

      {/* LEFT SIDE (2 columns width) */}
      <div className="lg:col-span-2 space-y-6">
        <StudentsTableCard />
        <QuickAddStudentCard />
        <CreateApplicationCard />
      </div>

      {/* RIGHT SIDEBAR */}
      <div className="space-y-6">
        <StudentInsightsCard />
        <RecentActionsCard />
        <ShortcutsCard />
      </div>
    </div>
  );
};

export default StudentsDashboardPage;
