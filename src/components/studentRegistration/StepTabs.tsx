import React from "react";
import { useNavigate } from "react-router-dom";

const tabs = [
  { label: "Personal Info", color: "#12b4a6", route: "/students/add" },
  { label: "Academic", color: "#1376d6", route: "/students/academic" },
  { label: "Preferences", color: "#12b4a6", route: "/students/preferences" },
  { label: "Documents", color: "#12b4a6" },
];

const StepTabs: React.FC<{ active?: number }> = ({ active = 1 }) => {
  const navigate = useNavigate();

  const handleTabClick = (route?: string) => {
    if (route) {
      navigate(route);
    }
  };

  return (
    <div className="flex gap-3 mb-6">
      {tabs.map(({ label, color, route }, i) => (
        <button
          key={label}
          className={`flex items-center gap-2 px-5 py-2 rounded-full text-sm font-medium ${
            active === i + 1 ? "text-white" : "text-[#0f2740] bg-white"
          }`}
          type="button"
          onClick={() => handleTabClick(route)}
          style={{
            background: active === i + 1 ? color : "#E9F7F5",
            boxShadow: active === i + 1 ? "0 2px 6px rgba(0,0,0,0.08)" : undefined,
          }}
        >
          <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-semibold`} style={{
            background: active === i + 1 ? "rgba(255,255,255,0.2)" : "#ffffff",
            color: active === i + 1 ? "#fff" : "#0f2740",
          }}>{i+1}</div>
          {label}
        </button>
      ))}
    </div>
  );
};

export default StepTabs;
