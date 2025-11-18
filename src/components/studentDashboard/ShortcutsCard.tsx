import React from "react";

const ShortcutBtn = ({ label, icon }: { label: string; icon: string }) => (
  <button className="flex justify-between items-center w-full bg-[#12b4a6] text-white px-4 py-2 rounded-lg text-sm">
    <span>{label}</span>
    <span className="bg-white text-[#0f2740] px-2 py-1 rounded-full text-xs font-semibold">
      {icon}
    </span>
  </button>
);

const ShortcutsCard: React.FC = () => {
  return (
    <div className="bg-white rounded-xl shadow p-5 space-y-3">
      <h3 className="text-md font-semibold mb-2">Shortcuts</h3>

      <ShortcutBtn label="Add Student" icon="N" />
      <ShortcutBtn label="Documents" icon="G" />
      <ShortcutBtn label="Application Status" icon="S" />
    </div>
  );
};

export default ShortcutsCard;
