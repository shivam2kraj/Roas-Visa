const statBox = (label: string, value: string) => (
  <div className="px-4 py-2 rounded-full bg-[#12b4a6] text-white text-sm font-semibold flex items-center gap-2">
    {label}
    <span className="bg-white text-[#1376d6] px-2 py-1 rounded-full text-xs">{value}</span>
  </div>
);

const PartnerOverviewStats = () => {
  return (
    <div className="flex flex-wrap gap-3 mb-4">
      {statBox("Total Partners", "12")}
      {statBox("Active Agreements", "6")}
      {statBox("Pending Payouts", "5")}
    </div>
  );
};

export default PartnerOverviewStats;
