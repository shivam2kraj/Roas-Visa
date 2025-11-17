import React, { useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { SidebarMenu } from "./SidebarMenu";

const Sidebar: React.FC<{ open: boolean; setOpen: (v: boolean) => void }> = ({
  open,
  setOpen,
}) => {
  const location = useLocation();

  // Auto-open only the menu that contains current path
  const [openMenus, setOpenMenus] = useState<Record<string, boolean>>(() => {
    const initial: Record<string, boolean> = {};
    SidebarMenu.forEach((item) => {
      if (item.children) {
        initial[item.label] = item.children.some(
          (child) => child.path === location.pathname
        );
      }
    });
    return initial;
  });

  const toggleMenu = (label: string) => {
    setOpenMenus((prev) => ({
      ...prev,
      [label]: !prev[label],
    }));
  };

  return (
    <aside
      className={`
        fixed lg:static top-0 left-0
        min-h-screen w-56 bg-[#0f2740] text-white p-6 z-50
        transform transition-transform duration-300
        ${open ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}
      `}
    >
      <div className="text-2xl font-bold mb-8">RAOSVISA</div>

      <nav className="flex flex-col gap-3 text-sm">
        {SidebarMenu.map((item) => (
          <div key={item.label}>

            {/*  Parent Without Children */}
            {!item.children ? (
              <NavLink
                to={item.path!}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `py-2 px-3 rounded-lg transition ${
                    isActive ? "bg-[#0b6fb0] font-semibold" : "hover:bg-white/5"
                  }`
                }
              >
                {item.label}
              </NavLink>
            ) : (
              <>
                {/* Parent (With Children) */}
                <button
                  onClick={() => toggleMenu(item.label)}
                  className={`
                    py-2 px-3 w-full text-left rounded-lg font-medium transition mb-1
                    ${
                      item.children.some(
                        (child) => child.path === location.pathname
                      )
                        ? "bg-[#0b6fb0] font-semibold"
                        : "hover:bg-white/5"
                    }
                  `}
                >
                  {item.label}
                </button>

                {/* Child Items */}
                {openMenus[item.label] && (
                  <div className="ml-4 flex flex-col gap-2 border-l border-white/20 pl-3">
                    {item.children.map((child) => (
                      <NavLink
                        key={child.label}
                        to={child.path!}
                        onClick={() => setOpen(false)}
                        className={({ isActive }) =>
                          `py-1 px-2 rounded-md transition ${
                            isActive
                              ? "bg-[#0b6fb0]"
                              : "hover:bg-white/10"
                          }`
                        }
                      >
                        {child.label}
                      </NavLink>
                    ))}
                  </div>
                )}
              </>
            )}
          </div>
        ))}
      </nav>
    </aside>
  );
};

export default Sidebar;
