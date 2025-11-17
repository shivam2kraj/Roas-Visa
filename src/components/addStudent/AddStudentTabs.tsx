import React from "react";
import { Route, useNavigate } from "react-router-dom";

const tabs = [
  { label: "Personal Info", color: "#12b4a6", route: "/students/add" },
  { label: "Academic", color: "#1376d6", route: "/students/academic" },
  { label: "Preferences", color: "#12b4a6" , route: "/students/preferences"},
  { label: "Documents", color: "#12b4a6" , route: "/students/documents"},
  { label: "Review", color: "#12b4a6", route: "/students/review" },
];

const AddStudentTabs: React.FC<{ active: number }> = ({ active }) => {
  const navigate = useNavigate();

  const handleTabClick = (route?: string) => {
    if (route) {
      navigate(route);
    }
  };

  return (
    <div
      className="
        flex flex-wrap gap-2 mb-3
        md:gap-3           /* tablet */
        lg:gap-3           /* desktop (original) */
      "
    >
      {tabs.map(({ label, color, route }, i) => {
        const isActive = active === i + 1;

        return (
          <button
            key={label}
            className={`
              flex items-center gap-2 rounded-full font-medium
              px-3 py-1.5 text-xs               /* mobile compact */
              md:px-4 md:py-2 md:text-sm        /* tablet */
              lg:px-4 lg:py-2 lg:text-sm        /* desktop original */
              transition-all duration-200
              ${isActive ? "text-white shadow-sm" : "text-[#0f2740] bg-white "}
            `}
            type="button"
            onClick={() => handleTabClick(route)}
            style={{
              background: isActive ? color : "#E9F7F5",
            }}
          >
            {/* Number Badge */}
            <div
              className="
                w-6 h-6 rounded-full flex items-center justify-center 
                text-xs font-semibold transition-all
              "
              style={{
                background: isActive ? "rgba(255,255,255,0.25)" : "#ffffff",
                color: isActive ? "#fff" : "#0f2740",
              }}
            >
              {i + 1}
            </div>

            {/* Label */}
            <span>{label}</span>
          </button>
        );
      })}
    </div>
  );
};

export default AddStudentTabs;
