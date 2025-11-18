import React from "react";

const MetricPills: React.FC = () => {
  return (
    <div className="flex flex-wrap gap-2">
      
      <div className="px-4 py-2 bg-[#1376d6] text-white rounded-full text-sm">
        All
      </div>

      <div className="px-4 py-2 bg-[#E9F7F5] text-sm rounded-full">
        Top Performers
      </div>

      <div className="px-4 py-2 bg-[#E9F7F5] text-sm rounded-full">
        Needs Attention
      </div>

      <div className="px-4 py-2 bg-[#E9F7F5] text-sm rounded-full">
        New Joiners
      </div>

      {/* RIGHT SIDE METRICS */}
      <div className="flex-1" />

      <div className="px-4 py-2 bg-[#12b4a6] text-white rounded-full text-sm flex gap-2 items-center">
        Avg Acceptance <span className="bg-white text-[#1376d6] px-2 py-1 rounded-full">62%</span>
      </div>

      <div className="px-4 py-2 bg-[#12b4a6] text-white rounded-full text-sm flex gap-2 items-center">
        Total Applications <span className="bg-white text-[#1376d6] px-2 py-1 rounded-full">428</span>
      </div>

      <div className="px-4 py-2 bg-[#12b4a6] text-white rounded-full text-sm flex gap-2 items-center">
        Revenue (12m) <span className="bg-white text-[#1376d6] px-2 py-1 rounded-full">$21,540</span>
      </div>
    </div>
  );
};

export default MetricPills;
