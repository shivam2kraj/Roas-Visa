// __define-ocg__
import React from "react";
import OverviewHeader from "../acceptanceRate/overview/OverviewHeader";
import FiltersSection from "../acceptanceRate/overview/FiltersSection";
import CountryApplicationsCard from "../acceptanceRate/overview/CountryApplicationsCard";
import AcceptanceTrendsCard from "../acceptanceRate/overview/AcceptanceTrendsCard";
import CounsellorPerformanceCard from "../acceptanceRate/overview/CounsellorPerformanceCard";
import FooterActions from "../acceptanceRate/overview/FooterActions";
import QuickStats from "../acceptanceRate/Sidebar/QuickStats";
import SavedReports from "../acceptanceRate/Sidebar/SavedReports";
import ProgressSidebar from "../acceptanceRate/Sidebar/ProgressSidebar";


const ReportsOverviewPage: React.FC = () => {
  return (
    <div className="p-6 bg-[#F6FBFB] min-h-screen dark:bg-gray-600">

      {/* Page Header */}
      <OverviewHeader />

      <div
        className="
          mt-6 grid gap-6
          grid-cols-1
          lg:[grid-template-columns:70%_30%]
        "
      >
        {/* LEFT COLUMN */}
        <div className="space-y-6">

          {/* Filters */}
          <FiltersSection />

          {/* Cards */}
          <CountryApplicationsCard />
          <AcceptanceTrendsCard />
          <CounsellorPerformanceCard />

          {/* Footer */}
          <FooterActions />
        </div>

        {/* RIGHT SIDEBAR */}
        <div className="space-y-6 mx-3">
          <QuickStats />
          <SavedReports />
          <ProgressSidebar />
        </div>
      </div>
    </div>
  );
};

export default ReportsOverviewPage;
