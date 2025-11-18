import React from "react";

const FooterActions: React.FC = () => {
  return (
    <div className="flex justify-between items-center pt-2">
      <button className="text-sm px-4 py-2 rounded-full bg-white border">
        ← Back
      </button>

      <button className="text-sm px-4 py-2 rounded-full bg-[#1376d6] text-white">
        Next: Counsellor Performance →
      </button>
    </div>
  );
};

export default FooterActions;
