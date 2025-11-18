import React from "react";

const tabs = ["Personal Info", "Academic", "Preferences", "Documents"];

const RegistrationTabs: React.FC<{ active: number }> = ({ active }) => {
  return (
    <div className="flex flex-wrap gap-2 mb-4">
      {tabs.map((tab, index) => {
        const i = index + 1;
        const isActive = active === i;

        return (
          <div
            key={tab}
            className={`
              flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold
              ${isActive ? "text-white" : "text-[#0f2740]"}
            `}
            style={{
              background: isActive ? "#1376d6" : "#E9F7F5",
            }}
          >
            <span
              className="w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold"
              style={{
                background: isActive ? "rgba(255,255,255,0.25)" : "#ffffff",
                color: isActive ? "#fff" : "#0f2740",
              }}
            >
              {i}
            </span>

            {tab}
          </div>
        );
      })}
    </div>
  );
};

export default RegistrationTabs;
