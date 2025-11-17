import React from "react";

const ProgressBar = ({ value }: { value: number }) => (
  <div className="w-full bg-gray-100 rounded-full h-3 overflow-hidden">
    <div className="h-3 bg-[#12b4a6]" style={{ width: `${Math.round(value * 100)}%` }} />
  </div>
);

const StatusCard: React.FC<{ title: string; avg?: string; badges: string[]; progress: number }> = ({ title, avg, badges, progress }) => {
  return (
    <div className="bg-white rounded-xl shadow p-4 dark:bg-gray-600">
      <div className="flex items-center justify-between">
        <div className="text-sm font-semibold dark:text-gray-300">{title}</div>
        {avg && <div className="text-xs text-gray-500 dark:text-gray-300">{avg}</div>}
      </div>

      <div className="mt-3">
        <ProgressBar value={progress} />
      </div>

      <div className="mt-3 flex flex-wrap gap-2">
        {badges.map((b) => (
          <div key={b} className="px-3 py-1 bg-[#E9F7F5] text-[#0f2740] rounded-full text-xs">{b}</div>
        ))}
      </div>
    </div>
  );
};

export default StatusCard;
