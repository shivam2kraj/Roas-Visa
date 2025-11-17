import React from "react";

const CommissionHeader: React.FC = () => {
    return (
        <div className="bg-white rounded-xl shadow p-4 dark:bg-gray-600 dark:border flex flex-col md:flex-row items-start md:items-center justify-between gap-3">
            <div>
                <div className="text-sm font-semibold dark:text-gray-300">Commission Details for Selected Universities</div>
                <div className="text-xs text-gray-500 mt-1 dark:text-gray-100">Review commission rates and payout terms before proceeding to Documents.</div>
            </div>

            <div className="flex gap-2">
                <button className="px-4 py-2 rounded-full bg-[#E9F7F5] text-sm">Filters</button>
                <button className="px-4 py-2 rounded-full bg-[#1376d6] text-white text-sm">Save & Continue</button>
            </div>
        </div>
    );
};

export default CommissionHeader;
