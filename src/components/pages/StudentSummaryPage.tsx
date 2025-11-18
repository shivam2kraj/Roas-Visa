import React from "react";
import RegistrationTabs from "../studentSummary/RegistrationTabs";
import ApplicationManagementCard from "../studentSummary/ApplicationManagementCard";
import UniversityCommissionCard from "../studentSummary/UniversityCommissionCard";
import PaymentsSummaryCard from "../studentSummary/PaymentsSummaryCard";
import PaymentLedgerCard from "../studentSummary/PaymentLedgerCard";
import AnalyticsCard from "../studentSummary/AnalyticsCard";
import RegistrationForm from "../studentSummary/RegistrationForm";


const StudentSummaryPage: React.FC = () => {
  return (
    <div className="p-6 bg-[#F6FBFB] min-h-screen space-y-6 dark:bg-gray-700">

      {/* Registration Tabs */}
      <RegistrationTabs active={1} />
 <RegistrationForm />
      {/* Application Management */}
      <ApplicationManagementCard />

      {/* University & Commission */}
      <UniversityCommissionCard />

      {/* Payments (two boxes) */}
      <PaymentsSummaryCard />

      {/* Payment Ledger Table */}
      <PaymentLedgerCard />

      {/* Reports & Analytics */}
      <AnalyticsCard />

    </div>
  );
};

export default StudentSummaryPage;
