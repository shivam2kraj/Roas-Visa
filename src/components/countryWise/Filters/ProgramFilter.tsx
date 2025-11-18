import React from "react";

const ProgramFilter: React.FC = () => {
  return (
    <div>
      <div className="text-sm font-semibold mb-2">Program Level</div>

      <div className="flex flex-wrap gap-3">
        <button className="px-4 py-2 rounded-full bg-[#12b4a6] text-white text-sm">
          Undergraduate + Masters
        </button>
      </div>
    </div>
  );
};

export default ProgramFilter;
