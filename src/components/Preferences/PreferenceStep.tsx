import React from "react";
import AddStudentTabs from "../addStudent/AddStudentTabs";
import ApplicationTable from "../studentRegistration/ApplicationTable";
import CommissionTable from "../commission/CommissionTable";
import PaymentsSection from "../payments/PaymentsSection";
import ReportsGrid from "../reports/ReportsGrid";
import FloatingStatus from "../FloatingStatus";
import PreferencesForm from "./PreferencesForm";



const PreferenceStep: React.FC = () => {
  return (
    <div className="space-y-3">
      <div className="bg-white rounded-xl shadow p-6 dark:bg-gray-800">
        <h2 className="text-lg font-semibold mb-4 dark:text-gray-300">Student Registration</h2>
        <AddStudentTabs active={3} />
        <PreferencesForm />
      </div>

      <div className="bg-white rounded-xl shadow p-6 dark:bg-gray-800">
        <h3 className="font-semibold mb-4 dark:text-gray-300">Application Management</h3>
        <ApplicationTable />
      </div>

      <div className="bg-white rounded-xl shadow p-6 dark:bg-gray-800">
        <h3 className="font-semibold mb-4 dark:text-gray-300">University & Commission</h3>
        <CommissionTable />
      </div>

      <div className="bg-white rounded-xl shadow p-6 dark:bg-gray-800">
        <PaymentsSection />
      </div>

      <div className="bg-white rounded-xl shadow p-6 dark:bg-gray-800">
        <h3 className="font-semibold mb-4 dark:text-gray-300 ">Reports & Analytics</h3>
        <ReportsGrid />
      </div>

      <FloatingStatus />
    </div>
  );
};

export default PreferenceStep;
