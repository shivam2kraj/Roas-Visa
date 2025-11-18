import React from "react";
import HeaderTabs from "../countryWise/HeaderTabs";
import DateRangeFilter from "../countryWise/Filters/DateRangeFilter";
import ProgramFilter from "../countryWise/Filters/ProgramFilter";
import CountrySummaryCard from "../countryWise/Summary/CountrySummaryCard";
import TopProgramsCard from "../countryWise/Summary/TopProgramsCard";
import MonthlyApplicationsCard from "../countryWise/Summary/MonthlyApplicationsCard";
import CountryCommissionCard from "../countryWise/Summary/CountryCommissionCard";
import ReportFooterActions from "../countryWise/FooterActions/ReportFooterActions";
import QuickFiltersSidebar from "../countryWise/Sidebar/QuickFiltersSidebar";
import SavedViewsSidebar from "../countryWise/Sidebar/SavedViewsSidebar";
import ProgressSidebar from "../countryWise/Sidebar/ProgressSidebar";

const CountryWiseReportPages: React.FC = () => {
  return (
    <div className="p-6 bg-[#F6FBFB] min-h-screen dark:bg-gray-700">

      {/* TABS */}
      <HeaderTabs />

      {/* MAIN GRID */}
      <div
        className="
          mt-6 grid gap-6
          grid-cols-1
          lg:[grid-template-columns:70%_30%]
        "
      >
        {/* ---------------- LEFT COLUMN ---------------- */}
        <div className="space-y-6">

          {/* FILTERS */}
          <div className="bg-white rounded-xl shadow p-4 space-y-4 dark:bg-gray-500">
            <DateRangeFilter />
            <ProgramFilter />
          </div>

          {/* SUMMARY SECTIONS */}
          <CountrySummaryCard />
          <MonthlyApplicationsCard />
          <TopProgramsCard />
          <CountryCommissionCard />

          {/* FOOTER ACTIONS */}
          <ReportFooterActions />
        </div>

        {/* ---------------- RIGHT SIDEBAR ---------------- */}
        <div className="space-y-6 mx-3">
          <QuickFiltersSidebar />
          <SavedViewsSidebar />
          <ProgressSidebar />
        </div>
      </div>
    </div>
  );
};

export default CountryWiseReportPages;
