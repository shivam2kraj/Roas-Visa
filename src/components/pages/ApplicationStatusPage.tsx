import React from "react";
import StatusHeader from "../applicationStatus/StatusHeader";
import StatusTabs from "../applicationStatus/StatusTabs";
import StatusSearchBar from "../applicationStatus/StatusSearchBar";
import StatusTable from "../applicationStatus/StatusTable";
import StatusOverview from "../applicationStatus/StatusOverview";


const ApplicationStatusPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#F6FBFB] p-6 dark:bg-gray-700">
      <div className="mx-auto w-full">
        <StatusHeader />
        <div className="mt-4">
          <StatusTabs active="In Progress" />
        </div>

        <div className="mt-4 grid gap-4">
          <div className="bg-white rounded-xl shadow p-4 dark:bg-gray-600">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <StatusSearchBar />
              <div className="flex gap-3">
                <button className="px-4 py-2 rounded-full bg-white border border-gray-200 text-sm">View All Students</button>
                <button className="px-4 py-2 rounded-full bg-[#1376d6] text-white text-sm">Add New Student</button>
              </div>
            </div>

            <div className="mt-4">
              <StatusTable />
            </div>
          </div>

          <StatusOverview />
        </div>
      </div>
    </div>
  );
};

export default ApplicationStatusPage;
