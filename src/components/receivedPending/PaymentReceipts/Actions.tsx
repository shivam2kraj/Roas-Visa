import React from "react";

const Actions: React.FC = () => {
  return (
    <div className="flex justify-between mt-4">
    <button className="px-4 py-2 rounded-full bg-white border text-sm">Back</button>

      <button className="px-4 py-2 rounded-full bg-[#1376d6] text-white text-sm">
        Go to Received / Pending
      </button>
    </div>
  );
};

export default Actions;
