import React from "react";

const box =
  "border rounded-xl bg-white h-40 shadow flex items-center justify-center text-gray-400 text-sm dark:bg-gray-400 dark:text-gray-200";

const AnalyticsCard: React.FC = () => {
  return (
    <div className="bg-white rounded-xl shadow p-5 dark:bg-gray-500">

      <div className="text-lg font-semibold mb-4">Reports & Analytics</div>

      <div className="grid md:grid-cols-3 gap-4">

        <div className={box}>Country-wise Application Distribution</div>
        <div className={box}>Accepted vs Rejected vs Pending</div>
        <div className={box}>Top Performing Counsellors</div>

        <div className={box}>Applications by Month</div>
        <div className={box}>Commission by Country & University</div>
        <div className={box}>Performance Overview</div>

      </div>

    </div>
  );
};

export default AnalyticsCard;
