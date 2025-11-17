import React from "react";

const LedgerFooterActions: React.FC = () => {
  return (
    <div className="flex items-center justify-between mt-4">
      <button className="px-4 py-2 rounded-full bg-white border border-gray-200 text-sm">Back</button>
      <div className="flex gap-2">
        <button className="px-4 py-2 rounded-full bg-[#12b4a6] text-white text-sm">Mark Commissions Complete</button>
      </div>
    </div>
  );
};

export default LedgerFooterActions;
