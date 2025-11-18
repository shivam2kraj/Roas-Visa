import React from "react";

const item = (text: string, time: string) => (
  <div className="bg-[#E9F7F5] p-3 rounded-lg flex justify-between items-center text-sm">
    {text}
    <span className="text-xs text-gray-500">{time}</span>
  </div>
);

const RecentUpdatesCard = () => {
  return (
    <div className="bg-white rounded-xl shadow p-5 space-y-3 dark:bg-gray-400">
      <h3 className="text-lg font-semibold">Recent Updates</h3>

      {item("New partner added", "5m ago")}
      {item("Commission revised", "20m ago")}
      {item("Intake announced", "1h ago")}
    </div>
  );
};

export default RecentUpdatesCard;
