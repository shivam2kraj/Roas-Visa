import React from "react";
import HeaderTabs from "../counsellorPerformance/HeaderTabs";
import MetricPills from "../counsellorPerformance/MetricPills";
import LeaderboardCard from "../counsellorPerformance/LeaderboardCard";
import MonthlyTrendCard from "../counsellorPerformance/MonthlyTrendCard";
import FocusAreasCard from "../counsellorPerformance/FocusAreasCard";
import CounsellorFeesCard from "../counsellorPerformance/CounsellorFeesCard";
import FiltersSection from "../counsellorPerformance/FiltersSection";
import FooterActions from "../counsellorPerformance/FooterActions";
import QuickFilters from "../counsellorPerformance/Sidebar/QuickFilters";
import SavedViews from "../counsellorPerformance/Sidebar/SavedViews";
import ProgressSidebar from "../counsellorPerformance/Sidebar/ProgressSidebar";


const ReportsCounsellorPerformancePage: React.FC = () => {
  return (
    <div className="p-6 bg-[#F6FBFB] min-h-screen dark:bg-gray-700">

      <HeaderTabs />

      <div
        className="
          mt-6 grid gap-6
          grid-cols-1
          lg:[grid-template-columns:70%_30%]
        "
      >
        {/* LEFT COLUMN */}
        <div className="space-y-6">
          <FiltersSection />
          <MetricPills />

          <LeaderboardCard />
          <MonthlyTrendCard />
          <FocusAreasCard />
          <CounsellorFeesCard />

          <FooterActions />
        </div>

        {/* RIGHT SIDEBAR */}
        <div className="space-y-6 mx-3">
          <QuickFilters />
          <SavedViews />
          <ProgressSidebar />
        </div>
      </div>
    </div>
  );
};

export default ReportsCounsellorPerformancePage;
