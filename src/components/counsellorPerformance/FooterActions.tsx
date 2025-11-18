import React from "react";

const FooterActions: React.FC = () => {
  return (
    <div className="flex justify-between pt-2">
      <button className="px-4 py-2 bg-white border rounded-full text-sm">
        ← Back: Acceptance Rate
      </button>

      <button className="px-4 py-2 bg-[#1376d6] text-white rounded-full text-sm">
        Next: Student Registration →
      </button>
    </div>
  );
};

export default FooterActions;
