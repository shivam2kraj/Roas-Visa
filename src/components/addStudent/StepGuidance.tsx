// __define-ocg__
import React from "react";

const steps = [
  { label: "Personal Info", status: "Fill" },
  { label: "Academic", status: "Next" },
  { label: "Preferences", status: "Later" },
  { label: "Documents", status: "Later" },
  { label: "Review", status: "Final" },
];

const StepGuidance: React.FC = () => {
  return (
    <div>
      <h4 className="text-md font-semibold mb-4 dark:text-white">Step Guidance</h4>
      <div className="space-y-3">
        {steps.map((s) => (
          <div key={s.label} className="flex items-center justify-between bg-[#E9F7F5] rounded-full px-4 py-2">
            <div className="text-sm font-medium text-[#0f2740]">{s.label}</div>
            <div className="text-xs px-3 py-1 rounded-full bg-white border border-gray-200 text-gray-600">{s.status}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default StepGuidance;
