import React from "react";

const ShortcutsCard = () => {
  const btn = (label: string) => (
    <button className="w-full p-3 rounded-full bg-[#12b4a6] text-white text-sm flex items-center justify-between px-4">
      {label}
      <span className="bg-white text-[#1376d6] rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold">
        U
      </span>
    </button>
  );

  return (
    <div className="bg-white rounded-xl shadow p-5 space-y-3 dark:bg-gray-400">
      <h3 className="text-lg font-semibold">Shortcuts</h3>

      {btn("Add University")}
      {btn("Commission Settings")}
      {btn("Application Status")}
    </div>
  );
};

export default ShortcutsCard;
