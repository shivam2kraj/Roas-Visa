import React from "react";

const MatchedPartnersHeader: React.FC = () => {
  return (
    <div
      className="
        flex flex-wrap gap-3 mb-4
        lg:flex-nowrap lg:items-center
      "
    >
      {/* Item 1 */}
      <div className="
        px-4 py-2 rounded-full bg-[#12b4a6] text-white text-sm font-semibold
        flex items-center justify-between
      ">
        Matched Partners
        <span className="ml-2 bg-white text-[#1376d6] px-2 py-1 rounded-full text-xs">
          24
        </span>
      </div>

      {/* Item 2 */}
      <div className="
        px-4 py-2 rounded-full bg-[#12b4a6] text-white text-sm font-semibold
        flex items-center justify-between
      ">
        Selected
        <span className="ml-2 bg-white text-[#1376d6] px-2 py-1 rounded-full text-xs">
          02
        </span>
      </div>

      {/* Item 3 */}
      <div className="
        px-4 py-2 rounded-full bg-[#12b4a6] text-white text-sm font-semibold
        flex items-center justify-between
      ">
        Avg Commission
        <span className="ml-2 bg-white text-[#1376d6] px-2 py-1 rounded-full text-xs">
          11%
        </span>
      </div>
    </div>
  );
};

export default MatchedPartnersHeader;
