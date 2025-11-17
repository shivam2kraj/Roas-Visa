import React from "react";

const PreferencesInfo: React.FC = () => {
  return (
    <div className="bg-[#FBFEFF] border border-gray-100 rounded-xl p-4 dark:bg-gray-400">
      <div className="text-sm font-semibold mb-3">Preferences</div>
      <div className="text-sm text-gray-700 space-y-1">
        <div><span className="font-medium">Preferred Country:</span> Canada</div>
        <div><span className="font-medium">Intake:</span> Fall 2025</div>
        <div><span className="font-medium">Degree:</span> MS Computer Science</div>
        <div><span className="font-medium">Budget:</span> ₹25–30L</div>
      </div>
    </div>
  );
};

export default PreferencesInfo;
