import React from "react";

const tabLabels = ["Personal", "Academics", "Preferences", "Documents", "Review"];

const tabColors = {
  active: "bg-[#1376d6] text-white",
  inactive: "bg-[#E9F7F5] text-[#0f2740]",
};

const AddStudentTabs: React.FC<{ active: number }> = ({ active }) => {
  return (
    <div className="flex items-center gap-3 w-full bg-[#0f2740]/0">
      <div className="w-full flex gap-3 bg-[#12b4a6] rounded-full px-2 py-1">
        {tabLabels.map((label, i) => (
          <div
            key={label}
            className={`px-4 py-2 text-sm font-medium rounded-full whitespace-nowrap ${
              active === i + 1 ? tabColors.active : tabColors.inactive
            }`}
          >
            {label}
          </div>
        ))}
      </div>
    </div>
  );
};

export default AddStudentTabs;
