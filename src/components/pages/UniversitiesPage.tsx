import React from "react";
import UniversityFilters from "../universities/UniversityFilters";
import UniversityStatsPills from "../universities/UniversityStatsPills";
import UniversityTable from "../universities/UniversityTable";
import CommissionDetailsCard from "../universities/CommissionDetailsCard";
import CreateApplicationCard from "../universities/CreateApplicationCard";
import RecentUpdatesCard from "../universities/RecentUpdatesCard";
import ShortcutsCard from "../universities/ShortcutsCard";

const UniversitiesPage = () => {
  return (
    <div className="p-6 bg-[#F6FBFB] min-h-screen space-y-6 dark:bg-gray-700">

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

        {/* LEFT 2 COLUMNS */}
        <div className="col-span-2 space-y-6">

          {/* Filters */}
          <UniversityFilters />

          {/* Stats Pills */}
          <UniversityStatsPills />

          {/* Table */}
          <UniversityTable />

          {/* Commission Details */}
          <CommissionDetailsCard />
        </div>

        {/* RIGHT SIDEBAR */}
        <div className="space-y-6">
          <CreateApplicationCard />
          <RecentUpdatesCard />
          <ShortcutsCard />
        </div>
      </div>
    </div>
  );
};

export default UniversitiesPage;
